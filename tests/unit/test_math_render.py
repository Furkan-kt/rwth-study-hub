"""Unit tests for shared/math_render.py (LaTeX-to-HTML compiler)."""
import importlib.util
import os
import unittest

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MATH_RENDER_PATH = os.path.join(ROOT, 'shared', 'math_render.py')

spec = importlib.util.spec_from_file_location('rwth_math_render', MATH_RENDER_PATH)
mr = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mr)


class TestMathRenderUnit(unittest.TestCase):
    def setUp(self):
        mr.UNKNOWN_CMDS.clear()

    def test_fraction_and_greek_symbols(self):
        html = mr.tex_to_html(r'\frac{\omega}{2\pi}')
        self.assertIn('m-frac', html)
        self.assertIn('ω', html)
        self.assertIn('π', html)
        self.assertEqual(len(mr.UNKNOWN_CMDS), 0)

    def test_blackboard_bold_and_scripts(self):
        html = mr.tex_to_html(r'x \in \mathbb{R}^{n}')
        self.assertIn('ℝ', html)
        self.assertIn('<sup', html)
        self.assertEqual(len(mr.UNKNOWN_CMDS), 0)

    def test_square_root_and_nth_root(self):
        sq = mr.tex_to_html(r'\sqrt{x^2 + y^2}')
        nth = mr.tex_to_html(r'\sqrt[3]{8}')
        self.assertIn('m-sqrt', sq)
        self.assertIn('m-sqrt', nth)
        self.assertIn('3', nth)
        self.assertEqual(len(mr.UNKNOWN_CMDS), 0)

    def test_convert_all_math_inline_and_display(self):
        src = r'Inline: \(e^{j\omega t}\) and display: \[\int_{-\infty}^{\infty} x(t)\,dt\]'
        out = mr.convert_all_math(src)
        self.assertNotIn(r'\(', out)
        self.assertNotIn(r'\[', out)
        self.assertIn('∫', out)
        self.assertIn('∞', out)
        self.assertEqual(len(mr.UNKNOWN_CMDS), 0)

    def test_escape_html_text_prevents_raw_tags(self):
        escaped = mr.escape_html_text('a < b & c > d')
        self.assertEqual(escaped, 'a &lt; b &amp; c &gt; d')

    def test_unknown_command_is_recorded(self):
        mr.tex_to_html(r'\nonexistentrwthcmd{x}')
        self.assertIn('nonexistentrwthcmd', mr.UNKNOWN_CMDS)

    def test_matrices_and_binom_use_phrasing_spans_never_table(self):
        cases = [
            r'\mathbf{B}(x, y, z) = \begin{pmatrix} 0 \\ 0 \\ B_0 \end{pmatrix}',
            r'\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}',
            r'\begin{vmatrix} a & b \\ c & d \end{vmatrix}',
            r'f(x) = \begin{cases} 0, & x < 0 \\ x, & x \ge 0 \end{cases}',
            r'\begin{aligned} A &= B \\ &= C \end{aligned}',
            r'\begin{array}{cc|c} 1 & 0 & 2 \\ 0 & 1 & 3 \end{array}',
            r'\frac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}',
        ]
        for tex in cases:
            out = mr.tex_to_html(tex, False)
            self.assertNotIn('<table', out, f'Flow <table> emitted for {tex}')
            self.assertNotIn('<tr', out, f'<tr> emitted for {tex}')
            self.assertNotIn('<td', out, f'<td> emitted for {tex}')
            self.assertIn('m-mat-tbl', out)
            self.assertIn('m-mat-row', out)
            self.assertIn('m-mat-cell', out)
        self.assertEqual(len(mr.UNKNOWN_CMDS), 0)

    def test_inline_matrix_inside_paragraph_stays_phrasing_valid(self):
        src = r'<p>Alan \(\mathbf{B}(x, y, z) = \begin{pmatrix} 0 \\ 0 \\ B_0 \end{pmatrix}\) veriliyor.</p>'
        out = mr.convert_all_math(src)
        self.assertNotIn('<table', out)
        self.assertIn('m-mat m-pmat', out)
        self.assertIn('B<sub>0</sub>', out)


if __name__ == '__main__':
    unittest.main()
