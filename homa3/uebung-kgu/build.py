import base64
import importlib.util
import os
import re
import sys

uk_root = os.path.dirname(os.path.abspath(__file__))
homa3_root = os.path.normpath(os.path.join(uk_root, '..'))
shared_math_css_path = os.path.normpath(os.path.join(homa3_root, '..', 'shared', 'math.css'))
shared_study_ui_css_path = os.path.normpath(os.path.join(homa3_root, '..', 'shared', 'study-ui.css'))
brand_icon_svg_path = os.path.normpath(os.path.join(homa3_root, '..', 'assets', 'icon.svg'))
homa3_css_path = os.path.join(homa3_root, 'styles.css')
uk_css_path = os.path.join(uk_root, 'uebung-kgu.css')
homa3_build_path = os.path.join(homa3_root, 'build.py')

standalone_path = os.path.join(homa3_root, 'HOMA3-Uebung-KGU-Master.html')
_artifact_dir = os.environ.get('RWTH_ARTIFACT_DIR', '').strip()
artifact_path = os.path.join(_artifact_dir, 'homa3-uebung-kgu-master.html') if _artifact_dir else None

FORBIDDEN_CALC_WORD = 'ca' + 'sio'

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


def fail(msg):
    print(f'ERROR: {msg}', file=sys.stderr)
    sys.exit(1)


def load_homa3_math_engine():
    if not os.path.isfile(homa3_build_path):
        fail(f'Missing parent HÖMA 3 math engine: {homa3_build_path}')
    spec = importlib.util.spec_from_file_location('homa3_build', homa3_build_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def inject_section_html(body_str, sec_id, content):
    pattern = re.compile(
        r'(<section\b[^>]*\bid="' + re.escape(sec_id) + r'"[^>]*>)\s*(</section>)'
    )
    new_body, count = pattern.subn(
        lambda m: m.group(1) + '\n' + content + '\n' + m.group(2),
        body_str,
    )
    if count != 1:
        fail(f'Expected 1 empty <section id="{sec_id}"> slot in index.html, matched {count}')
    return new_body


def scan_forbidden_word_in_uk():
    hits = []
    for dirpath, _dirnames, filenames in os.walk(uk_root):
        for fn in filenames:
            if not fn.lower().endswith(('.html', '.css', '.js', '.py')):
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, uk_root)
            content = open(full, encoding='utf-8').read()
            if FORBIDDEN_CALC_WORD in content.lower():
                hits.append(rel)
    return hits


def main():
    homa3_mod = load_homa3_math_engine()

    for p in (shared_math_css_path, homa3_css_path, uk_css_path):
        if not os.path.isfile(p):
            fail(f'Missing CSS file: {p}')

    idx_path = os.path.join(uk_root, 'index.html')
    if not os.path.isfile(idx_path):
        fail(f'Missing index.html: {idx_path}')
    idx_html = open(idx_path, encoding='utf-8').read()

    # Dynamically discover section JS files listed in index.html so Blatt 6+ plugs in cleanly
    section_scripts = re.findall(r'<script\s+src="js/(section-uk[^"]+\.js)"\s*></script>', idx_html)
    if not section_scripts:
        fail('No js/section-uk*.js script tags found in homa3/uebung-kgu/index.html')

    app_js_path = os.path.join(uk_root, 'js', 'app.js')
    missing = [name for name in section_scripts if not os.path.isfile(os.path.join(uk_root, 'js', name))]
    if not os.path.isfile(app_js_path):
        missing.append('app.js')
    if missing:
        fail('Missing JS module files in homa3/uebung-kgu/js/: ' + ', '.join(missing))

    html_secs = set(re.findall(r'id="(sec-huk-[^"]+)"', idx_html))
    nav_secs = set(re.findall(r'data-sec="(sec-huk-[^"]+)"', idx_html))
    if not html_secs:
        fail('No sec-huk-* <section> slots found in index.html')
    if html_secs != nav_secs:
        fail(f'HTML/Nav section mismatch! html-nav={html_secs - nav_secs}, nav-html={nav_secs - html_secs}')

    rendered_sections = {}
    leftover_cmds = set()
    banned_hits = []
    total_stray_dollar = 0
    unknown_cmds_all = set()

    sec_assign_re = re.compile(
        r"""(?:window\.)?HM3_UK_SECTIONS\[['"](sec-huk-[^'"]+)['"]\]\s*=\s*String\.raw`([^`]*)`""",
        re.S,
    )

    for name in section_scripts:
        raw = open(os.path.join(uk_root, 'js', name), encoding='utf-8').read()
        low = raw.lower()
        for bp in BANNED_PHRASES:
            if bp in low:
                banned_hits.append((name, bp))
        if FORBIDDEN_CALC_WORD in low:
            fail(f'Forbidden calculator reference in {name}')

        stray_dollar = [m.start() for m in re.finditer(r'(?<!\$)\$(?![\$\{])', raw)]
        total_stray_dollar += len(stray_dollar)
        if stray_dollar:
            fail(f'Stray $ in {name} at positions {stray_dollar[:5]}')

        open_p, close_p = len(re.findall(r'(?<!\\)\\\(', raw)), len(re.findall(r'(?<!\\)\\\)', raw))
        open_b, close_b = len(re.findall(r'(?<!\\)\\\[', raw)), len(re.findall(r'(?<!\\)\\\]', raw))
        if open_p != close_p or open_b != close_b:
            fail(f'Unbalanced math delimiters in {name}: \\(/\\)={open_p}/{close_p}, \\[/\\]={open_b}/{close_b}')

        raw_blocks = re.findall(r'String\.raw`', raw)
        if not raw_blocks or len(raw_blocks) * 2 != raw.count('`'):
            fail(f'Unbalanced backticks in {name} (String.raw blocks={len(raw_blocks)}, backticks={raw.count("`")})')

        matches = list(sec_assign_re.finditer(raw))
        if len(matches) != len(raw_blocks):
            fail(
                f'Parsed {len(matches)} HM3_UK_SECTIONS assignments in {name}, '
                f'expected {len(raw_blocks)} (matching String.raw blocks)'
            )

        for m in matches:
            sec_id = m.group(1)
            sec_raw_html = m.group(2)
            if sec_id in rendered_sections:
                fail(f'Duplicate section definition for {sec_id} in {name}')
            homa3_mod.UNKNOWN_CMDS.clear()
            converted = homa3_mod.convert_all_math(sec_raw_html)
            if homa3_mod.UNKNOWN_CMDS:
                unknown_cmds_all.update(homa3_mod.UNKNOWN_CMDS)
                fail(f'Unsupported LaTeX commands in {name} ({sec_id}): {sorted(homa3_mod.UNKNOWN_CMDS)}')
            for c in re.findall(r'\\[A-Za-z]+', converted):
                leftover_cmds.add((name, sec_id, c))
            unrendered_delims = re.findall(r'(?<!\\)\\[\(\)\[\]]', converted)
            if unrendered_delims:
                fail(f'Unrendered LaTeX delimiters in {name} ({sec_id}): {unrendered_delims[:5]}')
            rendered_sections[sec_id] = converted

    js_secs = set(rendered_sections.keys())
    if html_secs != js_secs:
        fail(
            f'Section mismatch! html({len(html_secs)}) vs js({len(js_secs)})\n'
            f'  missing in js: {sorted(html_secs - js_secs)}\n'
            f'  extra in js: {sorted(js_secs - html_secs)}'
        )
    if leftover_cmds:
        fail(f'Leftover raw \\command after convert_all_math: {sorted(leftover_cmds)}')

    app_raw = open(app_js_path, encoding='utf-8').read()
    app_low = app_raw.lower()
    for bp in BANNED_PHRASES:
        if bp in app_low:
            banned_hits.append(('app.js', bp))
    if FORBIDDEN_CALC_WORD in app_low:
        fail('Forbidden calculator reference in app.js')
    accidental_math = re.findall(r'(?<!\\)\\[\(\)\[\]]', app_raw)
    if accidental_math:
        fail(f'app.js must have ZERO raw LaTeX delimiters (found {accidental_math[:5]})')

    if banned_hits:
        fail(f'Banned didactic phrases detected: {banned_hits}')

    if not os.path.isfile(shared_study_ui_css_path):
        fail(f'Missing shared study UI CSS: {shared_study_ui_css_path}')
    shared_dir = os.path.dirname(shared_study_ui_css_path)
    shared_notebook_js_path = os.path.join(shared_dir, 'notebook-mode.js')
    shared_hub_tools_js_path = os.path.join(shared_dir, 'hub-tools.js')
    if not os.path.isfile(shared_notebook_js_path):
        fail(f'Missing shared notebook JS: {shared_notebook_js_path}')
    if not os.path.isfile(shared_hub_tools_js_path):
        fail(f'Missing shared hub-tools JS: {shared_hub_tools_js_path}')
    math_css = open(shared_math_css_path, encoding='utf-8').read()
    homa3_css = open(homa3_css_path, encoding='utf-8').read()
    uk_css = open(uk_css_path, encoding='utf-8').read()
    study_ui_css = re.sub(
        r"url\(['\"]?\./fonts/([^'\")]+)['\"]?\)",
        lambda m: "url('data:font/woff2;base64," + base64.b64encode(open(os.path.join(shared_dir, 'fonts', m.group(1)), 'rb').read()).decode('ascii') + "')",
        open(shared_study_ui_css_path, encoding='utf-8').read(),
    )
    notebook_js_raw = open(shared_notebook_js_path, encoding='utf-8').read()
    hub_tools_js_raw = open(shared_hub_tools_js_path, encoding='utf-8').read()

    m_body = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S)
    if not m_body:
        fail('Could not locate "<!-- Modular content scripts" marker in homa3/uebung-kgu/index.html')
    body_inner = m_body.group(1)

    # Inject pre-rendered section HTML directly into each <section id="sec-huk-...">
    for sec_id, content in rendered_sections.items():
        body_inner = inject_section_html(body_inner, sec_id, content)

    if not os.path.isfile(brand_icon_svg_path):
        fail(f'Missing brand icon SVG: {brand_icon_svg_path}')
    icon_data_uri = 'data:image/svg+xml;base64,' + base64.b64encode(
        open(brand_icon_svg_path, 'rb').read()
    ).decode('ascii')

    # Rewrite relative links for standalone file residing in homa3/ (supports #hash anchors too!)
    body_inner = body_inner.replace('href="../index.html', 'href="HOMA3-Master.html')
    body_inner = body_inner.replace('href="../izlenecekler/index.html', 'href="HOMA3-Izlenecekler-Master.html')
    body_inner = body_inner.replace('href="../../strategies/index.html', 'href="../strategies/index.html')
    body_inner = body_inner.replace('href="../../index.html', 'href="../index.html')
    body_inner = body_inner.replace('src="../../assets/icon.svg"', f'src="{icon_data_uri}"')

    final_html = f"""<!DOCTYPE html>
<html lang="tr" data-build="homa3-uebung-kgu-master-v1">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0B0F17" />
  <title>RWTH Aachen HÖMA 3 — Birleşik Übung &amp; KGÜ Portalı (Blatt 1–9 + Teil 1 Fragenkatalog)</title>
  <link rel="icon" type="image/svg+xml" href="{icon_data_uri}" />
  <script id="rwth-theme-init">(function(){{try{{var d=document.documentElement;if(localStorage.getItem('rwth_hub_theme_v1')==='dark')d.classList.add('dark');if(localStorage.getItem('rwth_sidebar_collapsed_v1')==='1')d.classList.add('sidebar-collapsed');if(localStorage.getItem('rwth_hub_notebook_mode_v1')!=='academic')d.classList.add('notebook-mode');}}catch(e){{}}}})();</script>
  <style>
{math_css}
{homa3_css}
{uk_css}
{study_ui_css}
  </style>
</head>
<body>
{body_inner}
<script>
/* === app.js === */
{app_raw}
/* === shared/notebook-mode.js === */
{notebook_js_raw}
/* === shared/hub-tools.js === */
window.__RWTH_HUB_ROOT = '../';
{hub_tools_js_raw}
</script>
<!-- artifact-status -->
</body>
</html>
"""

    ext_refs = re.findall(r'<(?:script|link)\b[^>]*(?:src|href)\s*=\s*["\']https?://', final_html, re.I)
    if ext_refs:
        fail(f'External http/https <script> or <link> detected: {ext_refs}')
    if final_html.count('<script>') != 1 or final_html.count('<script id="rwth-theme-init">') != 1 or final_html.count('</script>') != 2:
        fail(f'Expected 1 head init script + 1 bundled <script> tag, found {final_html.count("<script")}/{final_html.count("</script>")}')
    if '<!-- artifact-status -->' not in final_html:
        fail('Missing <!-- artifact-status --> marker')
    if 'href="../../' in final_html:
        fail('Unrewritten ../../ href detected in standalone HTML!')
    if FORBIDDEN_CALC_WORD in final_html.lower():
        fail(f'Forbidden calculator reference detected in {standalone_path}')

    forbidden_uk_hits = scan_forbidden_word_in_uk()
    if forbidden_uk_hits:
        fail(f'Forbidden calculator references found in homa3/uebung-kgu/: {forbidden_uk_hits}')

    with open(standalone_path, 'w', encoding='utf-8') as f:
        f.write(final_html)
    if artifact_path:
        os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
        with open(artifact_path, 'w', encoding='utf-8') as f:
            f.write(final_html)

    print(
        f'ALL CHECKS PASSED! Sections: {len(html_secs)} ({len(section_scripts)} files), '
        f'Script tags: {final_html.count("<script>")}/{final_html.count("</script>")}, '
        f'UNKNOWN_CMDS: {len(unknown_cmds_all)}, Leftover \\cmd: {len(leftover_cmds)}, '
        f'Stray $: {total_stray_dollar}, External CDN refs: {len(ext_refs)}, '
        f'Forbidden calc refs: {len(forbidden_uk_hits)}, Banned phrases: {len(banned_hits)}, '
        f'Size: {len(final_html)} chars'
    )


if __name__ == '__main__':
    main()
