import base64
import os
import re
import sys

iz_root = os.path.dirname(os.path.abspath(__file__))
homa3_root = os.path.normpath(os.path.join(iz_root, '..'))
shared_dir = os.path.normpath(os.path.join(homa3_root, '..', 'shared'))
shared_study_ui_css_path = os.path.join(shared_dir, 'study-ui.css')
shared_notebook_js_path = os.path.join(shared_dir, 'notebook-mode.js')
brand_icon_svg_path = os.path.normpath(os.path.join(homa3_root, '..', 'assets', 'icon.svg'))
homa3_css_path = os.path.join(homa3_root, 'styles.css')
iz_css_path = os.path.join(iz_root, 'izlenecekler.css')
standalone_path = os.path.join(homa3_root, 'HOMA3-Izlenecekler-Master.html')

FORBIDDEN_CALC_WORD = 'ca' + 'sio'


def fail(msg):
    print(f'ERROR: {msg}', file=sys.stderr)
    sys.exit(1)


def main():
    for p in (
        shared_study_ui_css_path,
        shared_notebook_js_path,
        brand_icon_svg_path,
        homa3_css_path,
        iz_css_path,
        os.path.join(iz_root, 'index.html'),
        os.path.join(iz_root, 'js', 'data.js'),
        os.path.join(iz_root, 'js', 'app.js'),
    ):
        if not os.path.isfile(p):
            fail(f'Missing required file: {p}')

    idx_html = open(os.path.join(iz_root, 'index.html'), encoding='utf-8').read()
    homa3_css = open(homa3_css_path, encoding='utf-8').read()
    iz_css = open(iz_css_path, encoding='utf-8').read()
    study_ui_css = re.sub(
        r"url\(['\"]?\./fonts/([^'\")]+)['\"]?\)",
        lambda m: "url('data:font/woff2;base64,"
        + base64.b64encode(open(os.path.join(shared_dir, 'fonts', m.group(1)), 'rb').read()).decode('ascii')
        + "')",
        open(shared_study_ui_css_path, encoding='utf-8').read(),
    )
    data_js = open(os.path.join(iz_root, 'js', 'data.js'), encoding='utf-8').read()
    app_js = open(os.path.join(iz_root, 'js', 'app.js'), encoding='utf-8').read()
    notebook_js = open(shared_notebook_js_path, encoding='utf-8').read()

    # Rewrite studyLinks inside bundled data_js for standalone file living in homa3/
    data_js_standalone = (
        data_js
        .replace("'../index.html'", "'HOMA3-Master.html'")
        .replace("'../uebung-kgu/index.html'", "'HOMA3-Uebung-KGU-Master.html'")
        .replace("'../../strategies/index.html?course=homa3'", "'../strategies/index.html?course=homa3'")
    )

    icon_data_uri = 'data:image/svg+xml;base64,' + base64.b64encode(
        open(brand_icon_svg_path, 'rb').read()
    ).decode('ascii')

    m_body = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S)
    if not m_body:
        fail('Could not locate "<!-- Modular content scripts" marker in homa3/izlenecekler/index.html')

    body_inner = (
        m_body.group(1)
        .replace('href="../index.html"', 'href="HOMA3-Master.html"')
        .replace('href="../uebung-kgu/index.html"', 'href="HOMA3-Uebung-KGU-Master.html"')
        .replace('href="../../strategies/index.html', 'href="../strategies/index.html')
        .replace('href="../../index.html', 'href="../index.html')
        .replace('src="../../assets/icon.svg"', f'src="{icon_data_uri}"')
    )

    final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="homa3-izlenecekler-master-v1">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0B0F17" />
  <title>RWTH Aachen HÖMA 3 — İzlenecekler (Kap. 1–9 Video Sırası · TR / DE / EN)</title>
  <link rel="icon" type="image/svg+xml" href="{icon_data_uri}" />
  <script id="rwth-theme-init">(function(){{try{{var d=document.documentElement;if(localStorage.getItem('rwth_hub_theme_v1')==='dark')d.classList.add('dark');if(localStorage.getItem('rwth_sidebar_collapsed_v1')==='1')d.classList.add('sidebar-collapsed');if(localStorage.getItem('rwth_hub_notebook_mode_v1')!=='academic')d.classList.add('notebook-mode');}}catch(e){{}}}})();</script>
  <style>
{homa3_css}
{study_ui_css}
{iz_css}
  </style>
</head>
<body>
{body_inner}
<script>
/* === data.js === */
{data_js_standalone}
/* === app.js === */
{app_js}
/* === shared/notebook-mode.js === */
{notebook_js}
</script>
<!-- artifact-status -->
</body>
</html>
"""

    ext_refs = re.findall(r'<(?:script|link)\b[^>]*(?:src|href)\s*=\s*["\']https?://', final_html, re.I)
    if ext_refs:
        fail(f'External http/https <script> or <link> detected: {ext_refs}')
    if FORBIDDEN_CALC_WORD in final_html.lower():
        fail(f'Forbidden calculator reference detected in {standalone_path}')

    with open(standalone_path, 'w', encoding='utf-8') as f:
        f.write(final_html)

    vid_count = len(re.findall(r"v\('", data_js))
    print(f'ALL CHECKS PASSED! Videos: {vid_count}, Size: {len(final_html)} chars -> {standalone_path}')


if __name__ == '__main__':
    main()
