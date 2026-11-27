import importlib.util
import os
import re
import sys

uebung_root = r'C:\Users\hp victus\.gemini\antigravity\scratch\rwth-study-hub\et3\uebung'
et3_root = os.path.normpath(os.path.join(uebung_root, '..'))
shared_math_css_path = os.path.normpath(os.path.join(et3_root, '..', 'shared', 'math.css'))
et3_css_path = os.path.join(et3_root, 'styles.css')
uebung_css_path = os.path.join(uebung_root, 'uebung.css')
et3_build_path = os.path.join(et3_root, 'build.py')

standalone_path = os.path.join(et3_root, 'ET3-Uebung-Master.html')
artifact_path = r'C:\Users\hp victus\.gemini\antigravity\brain\366b8b18-ff64-46ca-bce7-506d7f669d62\et3-uebung-master.html'

js_order = [
    'section-u0-overview.js',
    'section-u1-kap1.js',
    'section-u2-kap2.js',
    'section-u3-kap3.js',
    'section-u4a-sampling-dtft.js',
    'section-u4b-ztrans-dft.js',
    'section-u5-labs-quiz.js',
    'app.js',
]

BANNED_PHRASES = [
    'zaten bildiğin gibi',
    'hatırlayacağın üzere',
    'burası kolay',
    'burası basit',
    'kolayca görülebilir ki',
    'bariz bir şekilde',
    'benzer şekilde bulunur',
    'sadeleştirirsek doğrudan çıkar',
]


def load_et3_math_engine():
    spec = importlib.util.spec_from_file_location('et3_build', et3_build_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    et3_mod = load_et3_math_engine()
    missing = [name for name in js_order if not os.path.isfile(os.path.join(uebung_root, 'js', name))]
    if missing:
        print('ERROR: Missing JS module files in et3/uebung/js/:', ', '.join(missing), file=sys.stderr)
        sys.exit(1)

    for p in (shared_math_css_path, et3_css_path, uebung_css_path):
        assert os.path.isfile(p), f'Missing CSS file: {p}'

    idx_path = os.path.join(uebung_root, 'index.html')
    idx_html = open(idx_path, encoding='utf-8').read()

    html_secs = set(re.findall(r'id="(sec-u-[^"]+)"', idx_html))
    nav_secs = set(re.findall(r'data-sec="(sec-u-[^"]+)"', idx_html))
    js_secs = set()
    leftover_cmds = set()
    banned_hits = []
    bundled_js_parts = []

    for name in js_order:
        raw = open(os.path.join(uebung_root, 'js', name), encoding='utf-8').read()
        low = raw.lower()
        for bp in BANNED_PHRASES:
            if bp in low:
                banned_hits.append((name, bp))
        if name != 'app.js':
            js_secs.update(re.findall(r"UEBUNG_SECTIONS\['(sec-u-[^']+)'\]", raw))
            stray_dollar = [m.start() for m in re.finditer(r'(?<!\$)\$(?![\$\{])', raw)]
            open_p, close_p = len(re.findall(r'(?<!\\)\\\(', raw)), len(re.findall(r'(?<!\\)\\\)', raw))
            open_b, close_b = len(re.findall(r'(?<!\\)\\\[', raw)), len(re.findall(r'(?<!\\)\\\]', raw))
            raw_blocks = re.findall(r'String\.raw`', raw)
            bt_ok = (len(raw_blocks) * 2 == raw.count('`')) if raw_blocks else False

            assert len(stray_dollar) == 0, f'Stray $ in {name} at positions {stray_dollar[:5]}'
            assert open_p == close_p and open_b == close_b, (
                f'Unbalanced math delimiters in {name}: \\(/\\)={open_p}/{close_p}, \\[/\\]={open_b}/{close_b}'
            )
            assert bt_ok, f'Unbalanced backticks in {name} (String.raw blocks={len(raw_blocks)}, backticks={raw.count("`")})'

            et3_mod.UNKNOWN_CMDS.clear()
            converted = et3_mod.convert_all_math(raw)
            for c in re.findall(r'\\[A-Za-z]+', converted):
                leftover_cmds.add((name, c))
            assert not et3_mod.UNKNOWN_CMDS, f'Unsupported LaTeX commands in {name}: {sorted(et3_mod.UNKNOWN_CMDS)}'
            bundled_js_parts.append(f'/* === {name} === */\n' + converted)
        else:
            accidental_math = re.findall(r'(?<!\\)\\[\(\)\[\]]', raw)
            assert not accidental_math, f'app.js must have ZERO raw LaTeX delimiters (found {accidental_math[:5]})'
            bundled_js_parts.append(f'/* === {name} === */\n' + raw)

    assert len(html_secs) == 7, f'Expected 7 sections in uebung/index.html, found {len(html_secs)}: {sorted(html_secs)}'
    assert html_secs == nav_secs == js_secs, (
        f'Section mismatch! html:{html_secs} nav:{nav_secs} js:{js_secs}'
    )
    assert not leftover_cmds, f'Leftover raw \\command after convert_all_math: {sorted(leftover_cmds)}'
    assert not banned_hits, f'Banned ders-anlatim-neon phrases detected: {banned_hits}'

    math_css = open(shared_math_css_path, encoding='utf-8').read()
    et3_css = open(et3_css_path, encoding='utf-8').read()
    uebung_css = open(uebung_css_path, encoding='utf-8').read()

    m_body = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S)
    assert m_body, 'Could not locate "<!-- Modular content scripts" marker in uebung/index.html'
    body_inner = m_body.group(1)
    # Rewrite relative links for standalone file residing in et3/ (order matters: specific ../ first, then ../../!)
    body_inner = body_inner.replace('href="../kgu/index.html"', 'href="ET3-KGU-Master.html"')
    body_inner = body_inner.replace('href="../index.html"', 'href="ET3-Master.html"')
    body_inner = body_inner.replace('href="../../index.html"', 'href="../index.html"')

    final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="et3-uebung-master-v1-k1k4">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RWTH Aachen ET3 Übung — Aufgabe 1.1–4.27 Sıfırdan Çözümler &amp; Pratik (ders-anlatim-neon)</title>
  <style>
{math_css}
{et3_css}
{uebung_css}
  </style>
</head>
<body>
{body_inner}
<script>
{chr(10).join(bundled_js_parts)}
</script>
<!-- artifact-status -->
</body>
</html>
"""

    ext_refs = re.findall(r'<(?:script|link)\b[^>]*(?:src|href)\s*=\s*["\']https?://', final_html, re.I)
    assert not ext_refs, f'External http/https <script> or <link> detected: {ext_refs}'
    assert final_html.count('<script>') == 1 and final_html.count('</script>') == 1, 'Expected single bundled <script> tag'
    assert '<!-- artifact-status -->' in final_html, 'Missing <!-- artifact-status --> marker'

    os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
    with open(standalone_path, 'w', encoding='utf-8') as f:
        f.write(final_html)
    with open(artifact_path, 'w', encoding='utf-8') as f:
        f.write(final_html)

    print(
        f'ALL CHECKS PASSED! Sections: {len(html_secs)}, '
        f'Script tags: {final_html.count("<script>")}/{final_html.count("</script>")}, '
        f'Size: {len(final_html)} chars'
    )


if __name__ == '__main__':
    main()
