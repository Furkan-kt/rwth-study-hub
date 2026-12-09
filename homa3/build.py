import base64
import os
import re
import sys

root = os.path.dirname(os.path.abspath(__file__))
shared_math_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'math.css'))
shared_study_ui_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'study-ui.css'))
brand_icon_svg_path = os.path.normpath(os.path.join(root, '..', 'assets', 'icon.svg'))
_artifact_dir = os.environ.get('RWTH_ARTIFACT_DIR', '').strip()
artifact_path = os.path.join(_artifact_dir, 'homa3-master.html') if _artifact_dir else None
standalone_path = os.path.join(root, 'HOMA3-Master.html')

FORBIDDEN_CALC_WORD = 'ca' + 'sio'

js_order = [
    'section-overview-detector.js',
    'section-glossary-compare.js',
    'section-k1-vektoranalysis.js',
    'section-k2-kurvenintegrale.js',
    'section-k3-integrale.js',
    'section-k4-ebene.js',
    'section-k7-folgen.js',
    'section-k8-fourier.js',
    'section-k9-stochastik.js',
    'section-practice-quiz.js',
    'app.js',
]


import importlib.util as _ilu
_shared_mr_path = os.path.normpath(os.path.join(root, '..', 'shared', 'math_render.py'))
_mr_spec = _ilu.spec_from_file_location('rwth_shared_math_render', _shared_mr_path)
_mr_mod = _ilu.module_from_spec(_mr_spec)
_mr_spec.loader.exec_module(_mr_mod)
SYMBOLS = _mr_mod.SYMBOLS
MATHBB = _mr_mod.MATHBB
UNKNOWN_CMDS = _mr_mod.UNKNOWN_CMDS
tex_to_html = _mr_mod.tex_to_html
convert_all_math = _mr_mod.convert_all_math



def scan_forbidden_word_in_homa3():
    hits = []
    for dirpath, _dirnames, filenames in os.walk(root):
        for fn in filenames:
            if not fn.lower().endswith(('.html', '.css', '.js', '.py')):
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, root)
            content = open(full, encoding='utf-8').read()
            if FORBIDDEN_CALC_WORD in content.lower():
                hits.append(rel)
    return hits


def main():
    missing = [name for name in js_order if not os.path.isfile(os.path.join(root, 'js', name))]
    if missing:
        print('ERROR: Missing JS module files in homa3/js/:', ', '.join(missing), file=sys.stderr)
        sys.exit(1)

    assert os.path.isfile(shared_math_css_path), f'Missing shared math CSS: {shared_math_css_path}'

    idx_path = os.path.join(root, 'index.html')
    css_path = os.path.join(root, 'styles.css')
    idx_html = open(idx_path, encoding='utf-8').read()

    html_secs = set(re.findall(r'id="(sec-hm3-[^"]+)"', idx_html))
    nav_secs = set(re.findall(r'data-sec="(sec-hm3-[^"]+)"', idx_html))
    js_secs = set()
    leftover_cmds = set()
    bundled_js_parts = []
    total_stray_dollar = 0

    for name in js_order:
        raw = open(os.path.join(root, 'js', name), encoding='utf-8').read()
        if name != 'app.js':
            js_secs.update(re.findall(r"SECTIONS\['(sec-hm3-[^']+)'\]", raw))
            stray_dollar = [m.start() for m in re.finditer(r'(?<!\$)\$(?![\$\{])', raw)]
            total_stray_dollar += len(stray_dollar)
            open_p, close_p = len(re.findall(r'\\\(', raw)), len(re.findall(r'\\\)', raw))
            open_b, close_b = len(re.findall(r'\\\[', raw)), len(re.findall(r'\\\]', raw))
            raw_blocks = re.findall(r'String\.raw`', raw)
            bt_ok = (len(raw_blocks) * 2 == raw.count('`')) if raw_blocks else False

            assert len(stray_dollar) == 0, f'Stray $ in {name} at positions {stray_dollar[:5]}'
            assert open_p == close_p and open_b == close_b, (
                f'Unbalanced math delimiters in {name}: \\(/\\)={open_p}/{close_p}, \\[/\\]={open_b}/{close_b}'
            )
            assert bt_ok, f'Unbalanced backticks in {name} (String.raw blocks={len(raw_blocks)}, backticks={raw.count("`")})'

            converted = (
                convert_all_math(raw)
                .replace('href="uebung-kgu/index.html', 'href="HOMA3-Uebung-KGU-Master.html')
                .replace('href="izlenecekler/index.html', 'href="HOMA3-Izlenecekler-Master.html')
            )
            for c in re.findall(r'\\[A-Za-z]+', converted):
                leftover_cmds.add((name, c))
            assert not UNKNOWN_CMDS, f'Unsupported LaTeX commands in {name}: {sorted(UNKNOWN_CMDS)}'
            bundled_js_parts.append(f'/* === {name} === */\n' + converted)
        else:
            accidental_math = re.findall(r'(?<!\\)\\[\(\)\[\]]', raw)
            assert not accidental_math, f'app.js must have ZERO raw LaTeX delimiters (found {accidental_math[:5]})'
            bundled_js_parts.append(f'/* === {name} === */\n' + raw)

    assert len(html_secs) == 19, f'Expected 19 sections in index.html, found {len(html_secs)}: {sorted(html_secs)}'
    assert html_secs == nav_secs == js_secs, (
        f'Section mismatch!\n  html:{len(html_secs)} nav:{len(nav_secs)} js:{len(js_secs)}\n  '
        f'html-js:{html_secs - js_secs} js-html:{js_secs - html_secs}\n  '
        f'nav-js:{nav_secs - js_secs} js-nav:{js_secs - nav_secs}'
    )
    assert not leftover_cmds, f'Leftover raw \\command after convert_all_math: {sorted(leftover_cmds)}'

    assert os.path.isfile(brand_icon_svg_path), f'Missing brand icon SVG: {brand_icon_svg_path}'
    icon_data_uri = 'data:image/svg+xml;base64,' + base64.b64encode(
        open(brand_icon_svg_path, 'rb').read()
    ).decode('ascii')

    assert os.path.isfile(shared_study_ui_css_path), f'Missing shared study UI CSS: {shared_study_ui_css_path}'
    shared_dir = os.path.dirname(shared_study_ui_css_path)
    shared_notebook_js_path = os.path.join(shared_dir, 'notebook-mode.js')
    shared_hub_tools_js_path = os.path.join(shared_dir, 'hub-tools.js')
    assert os.path.isfile(shared_notebook_js_path), f'Missing shared notebook JS: {shared_notebook_js_path}'
    assert os.path.isfile(shared_hub_tools_js_path), f'Missing shared hub-tools JS: {shared_hub_tools_js_path}'
    math_css = open(shared_math_css_path, encoding='utf-8').read()
    css = open(css_path, encoding='utf-8').read()
    study_ui_css = re.sub(
        r"url\(['\"]?\./fonts/([^'\")]+)['\"]?\)",
        lambda m: "url('data:font/woff2;base64," + base64.b64encode(open(os.path.join(shared_dir, 'fonts', m.group(1)), 'rb').read()).decode('ascii') + "')",
        open(shared_study_ui_css_path, encoding='utf-8').read(),
    )
    bundled_js_parts.append('/* === shared/notebook-mode.js === */\n' + open(shared_notebook_js_path, encoding='utf-8').read())
    bundled_js_parts.append("/* === shared/hub-tools.js === */\nwindow.__RWTH_HUB_ROOT = '../';\n" + open(shared_hub_tools_js_path, encoding='utf-8').read())
    m_body = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S)
    assert m_body, 'Could not locate "<!-- Modular content scripts" marker in homa3/index.html'
    body_inner = (
        m_body.group(1)
        .replace('href="uebung-kgu/index.html"', 'href="HOMA3-Uebung-KGU-Master.html"')
        .replace('href="izlenecekler/index.html"', 'href="HOMA3-Izlenecekler-Master.html"')
        .replace('src="../assets/icon.svg"', f'src="{icon_data_uri}"')
    )

    final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="homa3-master-v1">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0B0F17" />
  <title>RWTH Aachen HÖMA 3 — Höhere Mathematik III Master Çalışma Platformu (Kap. 1–4, 7–9)</title>
  <link rel="icon" type="image/svg+xml" href="{icon_data_uri}" />
  <script id="rwth-theme-init">(function(){{try{{var d=document.documentElement;if(localStorage.getItem('rwth_hub_theme_v1')==='dark')d.classList.add('dark');if(localStorage.getItem('rwth_sidebar_collapsed_v1')==='1')d.classList.add('sidebar-collapsed');if(localStorage.getItem('rwth_hub_notebook_mode_v1')!=='academic')d.classList.add('notebook-mode');}}catch(e){{}}}})();</script>
  <style>
{math_css}
{css}
{study_ui_css}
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
    assert final_html.count('<script>') == 1 and final_html.count('<script id="rwth-theme-init">') == 1 and final_html.count('</script>') == 2, 'Expected 1 head init script + 1 bundled <script> tag'
    assert '<!-- artifact-status -->' in final_html, 'Missing <!-- artifact-status --> marker'
    assert FORBIDDEN_CALC_WORD not in final_html.lower(), f'Forbidden calculator reference detected in {standalone_path}'

    with open(standalone_path, 'w', encoding='utf-8') as f:
        f.write(final_html)
    if artifact_path:
        os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
        with open(artifact_path, 'w', encoding='utf-8') as f:
            f.write(final_html)

    forbidden_hits = scan_forbidden_word_in_homa3()
    assert not forbidden_hits, f'Forbidden calculator references found in homa3/: {forbidden_hits}'

    print(
        f'ALL CHECKS PASSED! Modules: {len(html_secs)}, '
        f'Script tags: {final_html.count("<script>")}/{final_html.count("</script>")}, '
        f'UNKNOWN_CMDS: {len(UNKNOWN_CMDS)}, Leftover \\cmd: {len(leftover_cmds)}, '
        f'Stray $: {total_stray_dollar}, External CDN refs: {len(ext_refs)}, '
        f'Forbidden calc refs: {len(forbidden_hits)}, '
        f'Size: {len(final_html)} chars'
    )


if __name__ == '__main__':
    main()
