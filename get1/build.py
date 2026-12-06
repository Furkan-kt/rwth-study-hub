import base64, os, re, glob

root = os.path.dirname(os.path.abspath(__file__))
shared_math_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'math.css'))
shared_study_ui_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'study-ui.css'))
brand_icon_svg_path = os.path.normpath(os.path.join(root, '..', 'assets', 'icon.svg'))
_artifact_dir = os.environ.get('RWTH_ARTIFACT_DIR', '').strip()
artifact_path = os.path.join(_artifact_dir, 'get1-lsk-master.html') if _artifact_dir else None
standalone_path = os.path.join(root, 'GET1-LSK-Master.html')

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
shared_hub_tools_js_path = os.path.join(shared_dir, 'hub-tools.js')
assert os.path.isfile(shared_notebook_js_path), f'Missing shared notebook JS: {shared_notebook_js_path}'
assert os.path.isfile(shared_hub_tools_js_path), f'Missing shared hub-tools JS: {shared_hub_tools_js_path}'
study_ui_css = re.sub(
    r"url\(['\"]?\./fonts/([^'\")]+)['\"]?\)",
    lambda m: "url('data:font/woff2;base64," + base64.b64encode(open(os.path.join(shared_dir, 'fonts', m.group(1)), 'rb').read()).decode('ascii') + "')",
    open(shared_study_ui_css_path, encoding='utf-8').read(),
)
bundled_js_parts.append('/* === shared/notebook-mode.js === */\n' + open(shared_notebook_js_path, encoding='utf-8').read())
bundled_js_parts.append("/* === shared/hub-tools.js === */\nwindow.__RWTH_HUB_ROOT = '../';\n" + open(shared_hub_tools_js_path, encoding='utf-8').read())

body_inner = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S).group(1)
body_inner = body_inner.replace('src="../assets/icon.svg"', f'src="{icon_data_uri}"')
final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="v2-glossary-compare">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0B0F17" />
  <title>RWTH Aachen GET1 — LSK 1–3 &amp; Klausur (17 Şub) Master Çalışma Platformu</title>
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

open(standalone_path, 'w', encoding='utf-8').write(final_html)
if artifact_path:
    os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
    open(artifact_path, 'w', encoding='utf-8').write(final_html)
print(f'ALL CHECKS PASSED! Modules: {len(html_secs)}, Script tags: {final_html.count("<script>")}/{final_html.count("</script>")}, Size: {len(final_html)} chars')
