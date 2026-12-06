"""Integration tests for RWTH Study Hub:
- PWA manifest & Service Worker PRECACHE_PATHS integrity
- Local asset link integrity across all portal HTML shells
- Standalone Master HTML build outputs
- End-to-end JS Unit + Integration tests (srs/engine.js, srs/data.js, math-render.js) via headless browser
"""
import functools
import http.server
import json
import os
import re
import shutil
import socketserver
import subprocess
import threading
import unittest

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))


def find_headless_browser():
    candidates = [
        shutil.which('chrome'),
        shutil.which('msedge'),
        shutil.which('chromium'),
        shutil.which('google-chrome'),
        r'C:\Program Files\Google\Chrome\Application\chrome.exe',
        r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
        r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    ]
    for path in candidates:
        if path and os.path.isfile(path):
            return path
    return None


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


class TestProjectIntegrityIntegration(unittest.TestCase):
    def test_manifest_is_valid_and_icons_exist(self):
        manifest_path = os.path.join(ROOT, 'manifest.webmanifest')
        self.assertTrue(os.path.isfile(manifest_path), 'manifest.webmanifest missing')
        with open(manifest_path, encoding='utf-8') as f:
            data = json.load(f)
        self.assertIn('name', data)
        self.assertIn('icons', data)
        self.assertGreaterEqual(len(data['icons']), 1)
        for icon in data['icons']:
            icon_path = os.path.normpath(os.path.join(ROOT, icon['src']))
            self.assertTrue(os.path.isfile(icon_path), f"Manifest icon missing: {icon['src']}")

    def test_service_worker_precache_paths_all_exist(self):
        sw_path = os.path.join(ROOT, 'sw.js')
        with open(sw_path, encoding='utf-8') as f:
            sw = f.read()
        m = re.search(r'const\s+PRECACHE_PATHS\s*=\s*\[(.*?)\];', sw, re.S)
        self.assertIsNotNone(m, 'Could not find PRECACHE_PATHS in sw.js')
        entries = re.findall(r"'([^']+)'", m.group(1))
        self.assertGreater(len(entries), 30, 'PRECACHE_PATHS unexpectedly small')

        missing = []
        for entry in entries:
            rel = entry[2:] if entry.startswith('./') else entry
            if not rel:
                target = os.path.join(ROOT, 'index.html')
            elif rel.endswith('/'):
                target = os.path.join(ROOT, rel, 'index.html')
            else:
                target = os.path.join(ROOT, rel)
            if not os.path.isfile(os.path.normpath(target)):
                missing.append(entry)
        self.assertEqual(missing, [], f'sw.js PRECACHE_PATHS contains missing files: {missing}')

    def test_portal_html_local_assets_resolve(self):
        html_files = [
            'index.html',
            'srs/index.html',
            'planner/index.html',
            'strategies/index.html',
            'et3/index.html',
            'et3/uebung/index.html',
            'et3/kgu/index.html',
            'homa3/index.html',
            'homa3/uebung-kgu/index.html',
            'homa3/izlenecekler/index.html',
            'get1/index.html',
        ]
        broken = []
        attr_re = re.compile(r'''(?:href|src)=["']([^"']+)["']''')
        for rel_html in html_files:
            full_html = os.path.join(ROOT, rel_html)
            self.assertTrue(os.path.isfile(full_html), f'Missing portal HTML: {rel_html}')
            base_dir = os.path.dirname(full_html)
            content = open(full_html, encoding='utf-8').read()
            # Strip <script> contents to avoid false positives from JS template strings
            content_no_js = re.sub(r'<script\b[^>]*>.*?</script>', '', content, flags=re.S | re.I)
            for ref in attr_re.findall(content_no_js):
                if ref.startswith(('http://', 'https://', '#', 'mailto:', 'data:', 'javascript:')):
                    continue
                clean_ref = ref.split('?', 1)[0].split('#', 1)[0]
                if not clean_ref:
                    continue
                target = os.path.normpath(os.path.join(base_dir, clean_ref))
                if not (os.path.isfile(target) or os.path.isdir(target)):
                    broken.append((rel_html, ref))
        self.assertEqual(broken, [], f'Broken local links found: {broken}')

    def test_standalone_master_portals_exist_and_clean(self):
        expected_masters = [
            'et3/ET3-Master.html',
            'et3/ET3-Uebung-Master.html',
            'et3/ET3-KGU-Master.html',
            'get1/GET1-LSK-Master.html',
            'homa3/HOMA3-Master.html',
            'homa3/HOMA3-Uebung-KGU-Master.html',
            'homa3/HOMA3-Izlenecekler-Master.html',
        ]
        for rel in expected_masters:
            p = os.path.join(ROOT, rel)
            self.assertTrue(os.path.isfile(p), f'Standalone build missing: {rel}')
            html = open(p, encoding='utf-8').read()
            self.assertNotIn('href="../../', html, f'Unrewritten relative link in {rel}')

    def test_js_unit_and_integration_suites_in_headless_browser(self):
        browser = find_headless_browser()
        self.assertIsNotNone(browser, 'Chrome or Edge is required to execute tests/runner.html')

        handler = functools.partial(QuietHandler, directory=ROOT)
        httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            url = f'http://127.0.0.1:{port}/tests/runner.html'
            proc = subprocess.run(
                [
                    browser,
                    '--headless=new',
                    '--disable-gpu',
                    '--no-sandbox',
                    '--virtual-time-budget=4000',
                    '--dump-dom',
                    url,
                ],
                capture_output=True,
                text=True,
                encoding='utf-8',
                errors='replace',
                timeout=30,
            )
            self.assertEqual(proc.returncode, 0, f'Headless browser failed: {proc.stderr[:400]}')
            m = re.search(r'<script[^>]+id="test-results-json"[^>]*>(.*?)</script>', proc.stdout, re.S)
            self.assertIsNotNone(m, 'Test report JSON not found in runner.html DOM output')
            report = json.loads(m.group(1).strip())
            self.assertGreaterEqual(report.get('total', 0), 12, 'Expected at least 12 JS tests to execute')
            failures = []
            for suite in report.get('suites', []):
                for tc in suite.get('cases', []):
                    if not tc.get('passed'):
                        failures.append(f"{suite['name']} :: {tc['name']} -> {tc.get('error')}")
            self.assertEqual(report.get('failed', 1), 0, 'JS test failures:\n' + '\n'.join(failures))
        finally:
            httpd.shutdown()
            httpd.server_close()


if __name__ == '__main__':
    unittest.main()
