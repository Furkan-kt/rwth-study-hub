import base64, os, re, glob

root = os.path.dirname(os.path.abspath(__file__))
shared_math_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'math.css'))
shared_study_ui_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'study-ui.css'))
brand_icon_svg_path = os.path.normpath(os.path.join(root, '..', 'assets', 'icon.svg'))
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

assert os.path.isfile(shared_math_css_path), f'Missing shared math CSS: {shared_math_css_path}'
assert os.path.isfile(shared_study_ui_css_path), f'Missing shared study UI CSS: {shared_study_ui_css_path}'
assert os.path.isfile(brand_icon_svg_path), f'Missing brand icon SVG: {brand_icon_svg_path}'
icon_data_uri = 'data:image/svg+xml;base64,' + base64.b64encode(
    open(brand_icon_svg_path, 'rb').read()
).decode('ascii')

css = open(os.path.join(root, 'styles.css'), encoding='utf-8').read()
math_css = open(shared_math_css_path, encoding='utf-8').read()
shared_dir = os.path.dirname(shared_study_ui_css_path)
shared_notebook_js_path = os.path.join(shared_dir, 'notebook-mode.js')
assert os.path.isfile(shared_notebook_js_path), f'Missing shared notebook JS: {shared_notebook_js_path}'
study_ui_css = re.sub(
    r"url\(['\"]?\./fonts/([^'\")]+)['\"]?\)",
    lambda m: "url('data:font/woff2;base64," + base64.b64encode(open(os.path.join(shared_dir, 'fonts', m.group(1)), 'rb').read()).decode('ascii') + "')",
    open(shared_study_ui_css_path, encoding='utf-8').read(),
)
bundled_js_parts.append('/* === shared/notebook-mode.js === */\n' + open(shared_notebook_js_path, encoding='utf-8').read())

body_inner = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S).group(1)
body_inner = body_inner.replace('src="../assets/icon.svg"', f'src="{icon_data_uri}"')
final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="v2-glossary-compare">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0B0F17" />
  <title>RWTH Aachen GET1 — 25.11.2026 LSK Master Çalışma Platformu</title>
  <link rel="icon" type="image/svg+xml" href="{icon_data_uri}" />
  <script id="rwth-theme-init">(function(){{try{{var d=document.documentElement;if(localStorage.getItem('rwth_hub_theme_v1')==='dark')d.classList.add('dark');if(localStorage.getItem('rwth_sidebar_collapsed_v1')==='1')d.classList.add('sidebar-collapsed');if(localStorage.getItem('rwth_hub_notebook_mode_v1')!=='academic')d.classList.add('notebook-mode');}}catch(e){{}}}})();</script>
  <style>
{css}
{math_css}
{study_ui_css}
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

os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
open(standalone_path, 'w', encoding='utf-8').write(final_html)
open(artifact_path, 'w', encoding='utf-8').write(final_html)
print(f'ALL CHECKS PASSED! Modules: {len(html_secs)}, Script tags: {final_html.count("<script>")}/{final_html.count("</script>")}, Size: {len(final_html)} chars')
