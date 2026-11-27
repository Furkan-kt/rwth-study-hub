import os, re, glob

root = r'C:\Users\hp victus\.gemini\antigravity\scratch\get1-lsk-prep'
artifact_path = r'C:\Users\hp victus\.gemini\antigravity\brain\366b8b18-ff64-46ca-bce7-506d7f669d62\get1-lsk-master.html'
standalone_path = os.path.join(root, 'GET1-LSK-Master.html')

def read_brace(s, i):
    assert s[i] == '{'
    depth = 0
    start = i + 1
    k = i
    while k < len(s):
        if s[k] == '\\' and k + 1 < len(s):
            k += 2
            continue
        if s[k] == '{':
            depth += 1
        elif s[k] == '}':
            depth -= 1
            if depth == 0:
                return s[start:k], k + 1
        k += 1
    return s[start:], len(s)

def read_atom(s, i):
    while i < len(s) and s[i] == ' ':
        i += 1
    if i >= len(s):
        return '', i
    if s[i] == '{':
        return read_brace(s, i)
    if s[i] == '\\':
        m = re.match(r'\\[A-Za-z]+|\\.', s[i:])
        if m:
            tok = m.group(0)
            return tok, i + len(tok)
    return s[i], i + 1

SYMBOLS = {
    'alpha':'α','beta':'β','gamma':'γ','delta':'δ','Delta':'Δ','epsilon':'ε','varepsilon':'ε',
    'eta':'η','theta':'θ','kappa':'κ','lambda':'λ','mu':'μ','pi':'π','rho':'ρ','sigma':'σ',
    'tau':'τ','phi':'φ','varphi':'φ','Phi':'Φ','omega':'ω','Omega':'Ω','Sigma':'Σ',
    'cdot':'·','times':'×','pm':'±','mp':'∓','parallel':'∥','circ':'°','infty':'∞',
    'le':'≤','ge':'≥','neq':'≠','approx':'≈','equiv':'≡','ll':'≪','gg':'≫','in':'∈',
    'to':'→','leftarrow':'←','leftrightarrow':'↔','Rightarrow':'⇒','Longrightarrow':'⟹',
    'implies':'⟹','Longleftrightarrow':'⟺','iff':'⟺','longrightarrow':'⟶',
    'nearrow':'↗','searrow':'↘','dots':'…','vdots':'⋮','angle':'∠','mid':'|','mho':'℧',
    'nabla':'▽','quad':'&emsp;','qquad':'&emsp;&emsp;','sin':'sin','cos':'cos','tan':'tan',
    'ln':'ln','det':'det','arg':'arg','max':'max','int':'∫','sum':'∑','displaystyle':'',
}
MATHBB = {'R':'ℝ','C':'ℂ','Z':'ℤ','N':'ℕ','Q':'ℚ'}

def split_matrix_rows(body):
    rows, cur, depth, i = [], [], 0, 0
    while i < len(body):
        if body[i] == '{': depth += 1; cur.append('{'); i += 1
        elif body[i] == '}': depth -= 1; cur.append('}'); i += 1
        elif depth == 0 and body[i:i+2] == '\\\\':
            rows.append(''.join(cur).strip()); cur = []; i += 2
        else: cur.append(body[i]); i += 1
    tail = ''.join(cur).strip()
    if tail: rows.append(tail)
    return rows

def split_cells(row):
    cells, cur, depth, i = [], [], 0, 0
    while i < len(row):
        if row[i] == '{': depth += 1; cur.append('{'); i += 1
        elif row[i] == '}': depth -= 1; cur.append('}'); i += 1
        elif depth == 0 and row[i] == '&':
            cells.append(''.join(cur).strip()); cur = []; i += 1
        else: cur.append(row[i]); i += 1
    cells.append(''.join(cur).strip())
    return cells

def tex_to_html(s):
    out, i, n = [], 0, len(s)
    while i < n:
        ch = s[i]
        if ch == '\\':
            if i + 1 < n and s[i+1] in ',;:! |{}':
                nxt = s[i+1]
                if nxt == ',': out.append('<span class="m-thsp"></span>')
                elif nxt in ';: ': out.append('&nbsp;')
                elif nxt == '!': pass
                elif nxt == '|': out.append('∥')
                elif nxt in '{}': out.append(nxt)
                i += 2; continue
            if i + 1 < n and s[i+1] == '\\':
                out.append('<br>'); i += 2; continue
            m = re.match(r'\\([A-Za-z]+)', s[i:])
            if not m:
                out.append(s[i+1] if i+1 < n else ''); i += 2; continue
            cmd = m.group(1); i += len(m.group(0))
            if cmd in ('left','right','Big','big'):
                while i < n and s[i] == ' ': i += 1
                if i < n:
                    if s[i:i+2] == '\\{': out.append('{'); i += 2
                    elif s[i:i+2] == '\\}': out.append('}'); i += 2
                    elif s[i:i+2] == '\\|': out.append('∥'); i += 2
                    elif s[i] == '.': i += 1
                    else: out.append(f'<span class="m-delim">{s[i]}</span>'); i += 1
                continue
            if cmd == 'begin':
                while i < n and s[i] == ' ': i += 1
                env, i = read_brace(s, i)
                end_tag = f'\\end{{{env}}}'
                end_pos = s.find(end_tag, i)
                body = s[i:end_pos] if end_pos != -1 else s[i:]
                i = (end_pos + len(end_tag)) if end_pos != -1 else n
                bar_after = None
                if env == 'array':
                    body = body.lstrip()
                    if body.startswith('{'):
                        spec, k2 = read_brace(body, 0); body = body[k2:]
                        if '|' in spec: bar_after = spec.index('|') - 1
                rows_html = []
                for r in split_matrix_rows(body):
                    tds = []
                    for ci, c in enumerate(split_cells(r)):
                        cls = ' class="m-bar"' if (bar_after is not None and ci == bar_after) else ''
                        tds.append(f'<td{cls}>{tex_to_html(c)}</td>')
                    rows_html.append('<tr>' + ''.join(tds) + '</tr>')
                tbl = f'<table class="m-mat-tbl">{"".join(rows_html)}</table>'
                cls_env = 'm-mat m-pmat' if env == 'pmatrix' else ('m-mat m-bmat' if env == 'bmatrix' else 'm-mat')
                out.append(f'<span class="{cls_env}">{tbl}</span>'); continue
            if cmd in ('frac','dfrac','tfrac'):
                while i < n and s[i] == ' ': i += 1
                num, i = read_atom(s, i)
                while i < n and s[i] == ' ': i += 1
                den, i = read_atom(s, i)
                cls = 'm-frac m-tfrac' if cmd == 'tfrac' else 'm-frac'
                out.append(f'<span class="{cls}"><span class="m-num">{tex_to_html(num)}</span><span class="m-den">{tex_to_html(den)}</span></span>'); continue
            if cmd == 'sqrt':
                while i < n and s[i] == ' ': i += 1
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radbody">{tex_to_html(arg)}</span></span>'); continue
            if cmd == 'underline':
                arg, i = read_atom(s, i); out.append(f'<span class="m-ul">{tex_to_html(arg)}</span>'); continue
            if cmd == 'overline':
                arg, i = read_atom(s, i); out.append(f'<span class="m-ol">{tex_to_html(arg)}</span>'); continue
            if cmd == 'vec':
                arg, i = read_atom(s, i); out.append(f'<span class="m-vec">{tex_to_html(arg)}</span>'); continue
            if cmd == 'hat':
                arg, i = read_atom(s, i); out.append(f'<span class="m-hat">{tex_to_html(arg)}</span>'); continue
            if cmd in ('mathbf','textbf'):
                arg, i = read_atom(s, i); out.append(f'<strong>{tex_to_html(arg)}</strong>'); continue
            if cmd in ('text','operatorname'):
                arg, i = read_atom(s, i); out.append(f'<span class="m-txt">{arg}</span>'); continue
            if cmd == 'mathbb':
                arg, i = read_atom(s, i); out.append(MATHBB.get(arg.strip(), arg)); continue
            if cmd == 'cancel':
                arg, i = read_atom(s, i); out.append(f'<span class="m-cancel">{tex_to_html(arg)}</span>'); continue
            if cmd == 'xrightarrow':
                arg, i = read_atom(s, i); out.append(f'<span class="m-xarr"><span class="m-xtop">{tex_to_html(arg)}</span><span class="m-xline">───▶</span></span>'); continue
            if cmd == 'underbrace':
                arg, i = read_atom(s, i); lbl = ''
                while i < n and s[i] == ' ': i += 1
                if i < n and s[i] == '_': lbl, i = read_atom(s, i + 1)
                out.append(f'<span class="m-ub"><span class="m-ubmain">{tex_to_html(arg)}</span><span class="m-ublbl">{tex_to_html(lbl)}</span></span>'); continue
            if cmd in SYMBOLS:
                out.append(SYMBOLS[cmd]); continue
            out.append(cmd); continue
        elif ch == '^':
            arg, i = read_atom(s, i + 1); out.append(f'<sup>{tex_to_html(arg)}</sup>'); continue
        elif ch == '_':
            arg, i = read_atom(s, i + 1); out.append(f'<sub>{tex_to_html(arg)}</sub>'); continue
        elif ch == '{':
            inner, i = read_brace(s, i); out.append(tex_to_html(inner)); continue
        elif ch == '-':
            out.append('−'); i += 1; continue
        else:
            out.append(ch); i += 1
    return ''.join(out)

def convert_all_math(html_str):
    def repl(m):
        if m.group(1) is not None:
            return f'<span class="m-inline">{tex_to_html(m.group(1))}</span>'
        return f'<div class="m-disp">{tex_to_html(m.group(2))}</div>'
    return re.sub(r'\\\((.+?)\\\)|\\\[(.+?)\\\]', repl, html_str, flags=re.S)

js_order = [
    'section-overview.js',
    'section-glossary.js',
    'section-compare.js',
    'section-casio.js',
    'section-complex.js',
    'section-linalg.js',
    'section-et1-kap234.js',
    'section-et1-kap5a.js',
    'section-et1-kap5b.js',
    'section-extra-quiz.js',
    'app.js',
]

# Audit sections & delimiters first!
idx_html = open(os.path.join(root, 'index.html'), encoding='utf-8').read()
html_secs = set(re.findall(r'id="(sec-[^"]+)"', idx_html))
nav_secs = set(re.findall(r'data-sec="(sec-[^"]+)"', idx_html))
js_secs = set()
leftover_cmds = set()
bundled_js_parts = []

for name in js_order:
    raw = open(os.path.join(root, 'js', name), encoding='utf-8').read()
    js_secs.update(re.findall(r"SECTIONS\['(sec-[^']+)'\]", raw))
    stray_dollar = [m.start() for m in re.finditer(r'(?<!\$)\$(?![\$\{])', raw)]
    open_p, close_p = len(re.findall(r'\\\(', raw)), len(re.findall(r'\\\)', raw))
    open_b, close_b = len(re.findall(r'\\\[', raw)), len(re.findall(r'\\\]', raw))
    raw_blocks = re.findall(r'String\.raw`', raw)
    bt_ok = (len(raw_blocks) * 2 == raw.count('`')) if raw_blocks else True
    assert len(stray_dollar) == 0, f'Stray $ in {name}'
    assert open_p == close_p and open_b == close_b, f'Unbalanced math in {name}: {open_p}/{close_p}, {open_b}/{close_b}'
    assert bt_ok, f'Unbalanced backticks in {name} (raw:{len(raw_blocks)}, bt:{raw.count("`")})'
    if name != 'app.js':
        converted = convert_all_math(raw)
        for c in re.findall(r'\\[A-Za-z]+', converted):
            leftover_cmds.add((name, c))
        bundled_js_parts.append(f'/* === {name} === */\n' + converted)
    else:
        bundled_js_parts.append(f'/* === {name} === */\n' + raw)

assert html_secs == nav_secs == js_secs, f'Section mismatch! html:{html_secs} nav:{nav_secs} js:{js_secs}'
assert not leftover_cmds, f'Leftover LaTeX cmds: {leftover_cmds}'

css = open(os.path.join(root, 'styles.css'), encoding='utf-8').read()
math_css = """
/* Built-in Zero-CDN Publication-Grade Math CSS */
.m-inline { font-family: 'Cambria Math', 'STIX Two Math', Georgia, serif; font-size: 1.04em; white-space: nowrap; }
.m-disp { font-family: 'Cambria Math', 'STIX Two Math', Georgia, serif; font-size: 1.12em; text-align: center; margin: 10px 0; overflow-x: auto; padding: 4px 2px; line-height: 1.5; }
.m-txt { font-family: var(--font-sans); font-style: normal; font-size: 0.92em; }
.m-thsp { display: inline-block; width: 0.16em; }
.m-frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 2px; line-height: 1.15; font-size: 0.94em; }
.m-tfrac { font-size: 0.82em; }
.m-num { border-bottom: 1.3px solid currentColor; padding: 0 3px 1px; text-align: center; }
.m-den { padding: 1px 3px 0; text-align: center; }
.m-sqrt { display: inline-flex; align-items: stretch; vertical-align: middle; margin: 0 2px; }
.m-rad { font-size: 1.15em; line-height: 1; padding-right: 1px; }
.m-radbody { border-top: 1.3px solid currentColor; padding: 1px 3px 0 2px; }
.m-ul { text-decoration: underline; text-underline-offset: 2px; }
.m-ol { text-decoration: overline; }
.m-vec { position: relative; display: inline-block; padding-top: 2px; }
.m-vec::before { content: '→'; position: absolute; top: -0.58em; left: 50%; transform: translateX(-50%); font-size: 0.68em; line-height: 1; }
.m-hat { position: relative; display: inline-block; }
.m-hat::before { content: '^'; position: absolute; top: -0.45em; left: 50%; transform: translateX(-50%); font-size: 0.72em; }
.m-cancel { text-decoration: line-through; text-decoration-color: #dc2626; text-decoration-thickness: 1.8px; opacity: 0.78; }
.m-mat { display: inline-flex; align-items: center; vertical-align: middle; margin: 0 3px; padding: 2px 5px; }
.m-pmat { border-left: 2px solid currentColor; border-right: 2px solid currentColor; border-radius: 10px / 50%; }
.m-bmat { border-left: 2px solid currentColor; border-right: 2px solid currentColor; }
.m-mat-tbl { border-collapse: collapse; width: auto !important; margin: 0; }
.m-mat-tbl td { border: none !important; background: transparent !important; padding: 2px 7px !important; text-align: center !important; vertical-align: middle !important; }
.m-mat-tbl td.m-bar { border-right: 1.6px solid currentColor !important; padding-right: 10px !important; }
.m-ub { display: inline-flex; flex-direction: column; align-items: center; vertical-align: top; margin: 0 2px; }
.m-ubmain { border-bottom: 1.5px solid var(--rwth-blue); padding: 0 3px 1px; }
.m-ublbl { font-family: var(--font-sans); font-size: 0.72em; color: var(--text-muted); margin-top: 2px; }
.m-xarr { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 6px; line-height: 1; }
.m-xtop { font-size: 0.74em; color: var(--rwth-blue); font-weight: 700; margin-bottom: 1px; }
.m-xline { font-size: 0.88em; letter-spacing: -1px; }
.m-delim { font-size: 1.15em; }
"""

body_inner = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S).group(1)
final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="v2-glossary-compare">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RWTH Aachen GET1 — 25.11.2026 LSK Master Çalışma Platformu</title>
  <style>
{css}
{math_css}
  </style>
</head>
<body>
{body_inner}
<script>
{chr(10).join(bundled_js_parts)}
</script>
</body>
</html>
"""

open(standalone_path, 'w', encoding='utf-8').write(final_html)
open(artifact_path, 'w', encoding='utf-8').write(final_html)
print(f'ALL CHECKS PASSED! Modules: {len(html_secs)}, Script tags: {final_html.count("<script>")}/{final_html.count("</script>")}, Size: {len(final_html)} chars')
