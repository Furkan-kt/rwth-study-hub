#!/usr/bin/env python3
"""
Unified single-command builder for all 7 RWTH Study Hub standalone Master HTML portals.
Usage:
    python build_all.py
Optional environment variable:
    RWTH_ARTIFACT_DIR  If set, each build script also copies its Master HTML output there.
"""
import os
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.abspath(__file__))

BUILD_SCRIPTS = [
    ('ET3 Master', os.path.join('et3', 'build.py'), os.path.join('et3', 'ET3-Master.html')),
    ('ET3 Übung Master', os.path.join('et3', 'uebung', 'build.py'), os.path.join('et3', 'ET3-Uebung-Master.html')),
    ('ET3 KGÜ Master', os.path.join('et3', 'kgu', 'build.py'), os.path.join('et3', 'ET3-KGU-Master.html')),
    ('GET1 LSK Master', os.path.join('get1', 'build.py'), os.path.join('get1', 'GET1-LSK-Master.html')),
    ('HÖMA 3 Master', os.path.join('homa3', 'build.py'), os.path.join('homa3', 'HOMA3-Master.html')),
    ('HÖMA 3 Übung & KGÜ Master', os.path.join('homa3', 'uebung-kgu', 'build.py'), os.path.join('homa3', 'HOMA3-Uebung-KGU-Master.html')),
    ('HÖMA 3 İzlenecekler Master', os.path.join('homa3', 'izlenecekler', 'build.py'), os.path.join('homa3', 'HOMA3-Izlenecekler-Master.html')),
]


def main():
    t0 = time.time()
    print(f'=== RWTH Study Hub: Building {len(BUILD_SCRIPTS)} standalone Master portals ===')
    failed = []

    for label, rel_script, rel_output in BUILD_SCRIPTS:
        script_path = os.path.join(ROOT, rel_script)
        out_path = os.path.join(ROOT, rel_output)
        if not os.path.isfile(script_path):
            print(f'[FAIL] {label}: missing {rel_script}', file=sys.stderr)
            failed.append(label)
            continue

        print(f'\n--- [{label}] {rel_script} ---')
        res = subprocess.run(
            [sys.executable, script_path],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding='utf-8',
            errors='replace',
        )
        if res.stdout:
            print(res.stdout.strip())
        if res.returncode != 0:
            if res.stderr:
                print(res.stderr.strip(), file=sys.stderr)
            print(f'[FAIL] {label} exited with code {res.returncode}', file=sys.stderr)
            failed.append(label)
            continue

        if not os.path.isfile(out_path):
            print(f'[FAIL] {label}: expected output missing at {rel_output}', file=sys.stderr)
            failed.append(label)
            continue

        html = open(out_path, encoding='utf-8').read()
        if 'href="../../' in html:
            print(f'[FAIL] {label}: unrewritten relative ../../ href found in {rel_output}', file=sys.stderr)
            failed.append(label)

    elapsed = time.time() - t0
    print(f'\n=== Summary ({elapsed:.2f}s) ===')
    if failed:
        print(f'FAILED ({len(failed)}/{len(BUILD_SCRIPTS)}): {", ".join(failed)}', file=sys.stderr)
        sys.exit(1)

    print(f'ALL {len(BUILD_SCRIPTS)} STANDALONE MASTER PORTALS BUILT & VERIFIED SUCCESSFULLY!')


if __name__ == '__main__':
    main()
