#!/usr/bin/env python3
"""
Unified Unit & Integration Test Runner for RWTH Study Hub.
Usage:
    python tests/run_tests.py
"""
import os
import sys
import unittest

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
TESTS_DIR = os.path.join(ROOT, 'tests')


def main():
    print('=== RWTH Study Hub: Running Unit & Integration Tests ===')
    loader = unittest.TestLoader()
    suite = loader.discover(start_dir=TESTS_DIR, pattern='test_*.py', top_level_dir=TESTS_DIR)
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)


if __name__ == '__main__':
    main()
