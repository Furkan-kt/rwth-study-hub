import base64
import importlib.util
import os
import re
import sys

uebung_root = os.path.dirname(os.path.abspath(__file__))
et3_root = os.path.normpath(os.path.join(uebung_root, '..'))
shared_math_css_path = os.path.normpath(os.path.join(et3_root, '..', 'shared', 'math.css'))
shared_study_ui_css_path = os.path.normpath(os.path.join(et3_root, '..', 'shared', 'study-ui.css'))
brand_icon_svg_path = os.path.normpath(os.path.join(et3_root, '..', 'assets', 'icon.svg'))
et3_css_path = os.path.join(et3_root, 'styles.css')
uebung_css_path = os.path.join(uebung_root, 'uebung.css')
et3_build_path = os.path.join(et3_root, 'build.py')

standalone_path = os.path.join(et3_root, 'ET3-Uebung-Master.html')
_artifact_dir = os.environ.get('RWTH_ARTIFACT_DIR', '').strip()
artifact_path = os.path.join(_artifact_dir, 'et3-uebung-master.html') if _artifact_dir else None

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
    assert not banned_hits, f'Banned didactic phrases detected: {banned_hits}'

    assert os.path.isfile(brand_icon_svg_path), f'Missing brand icon SVG: {brand_icon_svg_path}'
    assert os.path.isfile(shared_study_ui_css_path), f'Missing shared study UI CSS: {shared_study_ui_css_path}'
    icon_data_uri = 'data:image/svg+xml;base64,' + base64.b64encode(
        open(brand_icon_svg_path, 'rb').read()
    ).decode('ascii')

    math_css = open(shared_math_css_path, encoding='utf-8').read()
    et3_css = open(et3_css_path, encoding='utf-8').read()
    uebung_css = open(uebung_css_path, encoding='utf-8').read()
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

    m_body = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S)
    assert m_body, 'Could not locate "<!-- Modular content scripts" marker in uebung/index.html'
    body_inner = m_body.group(1)
    # Rewrite relative links for standalone file residing in et3/ (order matters: specific ../ first, then ../../!)
    body_inner = body_inner.replace('href="../kgu/index.html"', 'href="ET3-KGU-Master.html"')
    body_inner = body_inner.replace('href="../index.html"', 'href="ET3-Master.html"')
    body_inner = body_inner.replace('href="../../strategies/index.html', 'href="../strategies/index.html')
    body_inner = body_inner.replace('href="../../index.html', 'href="../index.html')
    body_inner = body_inner.replace('src="../../assets/icon.svg"', f'src="{icon_data_uri}"')

    final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="et3-uebung-master-v1-k1k4">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0B0F17" />
  <title>RWTH Aachen ET3 Übung — Aufgabe 1.1–4.27 Adım Adım Çözümler &amp; Pratik</title>
  <link rel="icon" type="image/svg+xml" href="{icon_data_uri}" />
  <script id="rwth-theme-init">(function(){{try{{var d=document.documentElement;if(localStorage.getItem('rwth_hub_theme_v1')==='dark')d.classList.add('dark');if(localStorage.getItem('rwth_sidebar_collapsed_v1')==='1')d.classList.add('sidebar-collapsed');if(localStorage.getItem('rwth_hub_notebook_mode_v1')!=='academic')d.classList.add('notebook-mode');}}catch(e){{}}}})();</script>
  <style>
{math_css}
{et3_css}
{uebung_css}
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
    assert 'href="../../' not in final_html, 'Unrewritten ../../ href detected in standalone HTML!'

    with open(standalone_path, 'w', encoding='utf-8') as f:
        f.write(final_html)
    if artifact_path:
        os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
        with open(artifact_path, 'w', encoding='utf-8') as f:
            f.write(final_html)

    print(
        f'ALL CHECKS PASSED! Sections: {len(html_secs)}, '
        f'Script tags: {final_html.count("<script>")}/{final_html.count("</script>")}, '
        f'Size: {len(final_html)} chars'
    )


if __name__ == '__main__':
    main()
