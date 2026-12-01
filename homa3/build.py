import base64
import os
import re
import sys

root = r'C:\Users\hp victus\.gemini\antigravity\scratch\rwth-study-hub\homa3'
shared_math_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'math.css'))
shared_study_ui_css_path = os.path.normpath(os.path.join(root, '..', 'shared', 'study-ui.css'))
brand_icon_svg_path = os.path.normpath(os.path.join(root, '..', 'assets', 'icon.svg'))
artifact_path = r'C:\Users\hp victus\.gemini\antigravity\brain\3ce554c1-5672-4e91-acd7-6046b3dc8333\homa3-master.html'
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


def read_brace(s, i):
    assert s[i] == '{', f'Expected {{ at index {i} in: {s[max(0, i-15):i+25]}'
    depth = 0
    start = i + 1
    k = i
    while k < len(s):
        if s[k] == '\\' and k + 1 < len(s):
            k += 2
            continue
        if s[k] == '{':
            depth += 1
        elif s[k] == '}':
            depth -= 1
            if depth == 0:
                return s[start:k], k + 1
        k += 1
    return s[start:], len(s)


def read_atom(s, i):
    while i < len(s) and s[i] == ' ':
        i += 1
    if i >= len(s):
        return '', i
    if s[i] == '{':
        return read_brace(s, i)
    if s[i] == '\\':
        m = re.match(r'\\[A-Za-z]+|\\.', s[i:])
        if m:
            tok = m.group(0)
            return tok, i + len(tok)
    return s[i], i + 1


def escape_html_text(txt):
    txt = txt.replace(r'\_', '_').replace(r'\%', '%').replace(r'\&', '&').replace(r'\#', '#').replace(r'\$', '$')
    return txt.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


SYMBOLS = {
    # Greek
    'alpha': 'α', 'beta': 'β', 'gamma': 'γ', 'Gamma': 'Γ', 'delta': 'δ', 'Delta': 'Δ',
    'epsilon': 'ε', 'varepsilon': 'ε', 'zeta': 'ζ', 'eta': 'η', 'theta': 'θ', 'vartheta': 'ϑ',
    'Theta': 'Θ', 'iota': 'ι', 'kappa': 'κ', 'lambda': 'λ', 'Lambda': 'Λ', 'mu': 'μ',
    'nu': 'ν', 'xi': 'ξ', 'Xi': 'Ξ', 'pi': 'π', 'varpi': 'ϖ', 'Pi': 'Π',
    'rho': 'ρ', 'varrho': 'ϱ', 'sigma': 'σ', 'varsigma': 'ς', 'Sigma': 'Σ',
    'tau': 'τ', 'upsilon': 'υ', 'Upsilon': 'Υ', 'phi': 'φ', 'varphi': 'φ', 'Phi': 'Φ',
    'chi': 'χ', 'psi': 'ψ', 'Psi': 'Ψ', 'omega': 'ω', 'Omega': 'Ω',
    # Operators & Math Functions
    'sin': 'sin', 'cos': 'cos', 'tan': 'tan', 'cot': 'cot', 'sec': 'sec', 'csc': 'csc',
    'arcsin': 'arcsin', 'arccos': 'arccos', 'arctan': 'arctan',
    'sinh': 'sinh', 'cosh': 'cosh', 'tanh': 'tanh', 'coth': 'coth',
    'exp': 'exp', 'ln': 'ln', 'log': 'log', 'lg': 'lg', 'lb': 'lb',
    'lim': 'lim', 'limsup': 'lim sup', 'liminf': 'lim inf',
    'sup': 'sup', 'inf': 'inf', 'max': 'max', 'min': 'min',
    'det': 'det', 'dim': 'dim', 'ker': 'ker', 'deg': 'deg', 'gcd': 'gcd',
    'arg': 'arg', 'sgn': 'sgn', 'mod': 'mod', 'bmod': 'mod',
    'Re': 'Re', 'Im': 'Im', 'Pr': 'Pr',
    # Calculus & Big Ops
    'int': '∫', 'iint': '∬', 'iiint': '∭', 'oint': '∮', 'oiint': '∯', 'idotsint': '∫⋯∫',
    'sum': '∑', 'prod': '∏', 'coprod': '∐', 'bigcup': '⋃', 'bigcap': '⋂',
    'bigsqcup': '⊔', 'bigoplus': '⊕', 'bigotimes': '⊗', 'bigvee': '⋁', 'bigwedge': '⋀',
    'partial': '∂', 'nabla': '∇', 'infty': '∞', 'ell': 'ℓ', 'hbar': 'ℏ',
    'imath': 'ı', 'jmath': 'ȷ', 'prime': '′',
    'Sha': 'Ш', 'comb': 'Ш',
    # Arithmetic & Symbols
    'cdot': '·', 'times': '×', 'div': '÷', 'pm': '±', 'mp': '∓',
    'ast': '*', 'star': '*', 'bullet': '•', 'circ': '∘',
    'oplus': '⊕', 'otimes': '⊗', 'odot': '⊙',
    'parallel': '∥', 'perp': '⊥', 'mid': '|', 'nmid': '∤', 'angle': '∠', 'mho': '℧',
    'vert': '|', 'Vert': '∥', 'lvert': '|', 'rvert': '|', 'lVert': '∥', 'rVert': '∥',
    'langle': '⟨', 'rangle': '⟩', 'lfloor': '⌊', 'rfloor': '⌋', 'lceil': '⌈', 'rceil': '⌉',
    'colon': ':', 'backslash': '∖',
    # Relations & Sets
    'le': '≤', 'leq': '≤', 'ge': '≥', 'geq': '≥', 'neq': '≠', 'ne': '≠',
    'approx': '≈', 'equiv': '≡', 'cong': '≅', 'sim': '∼', 'simeq': '≃', 'propto': '∝',
    'doteq': '≐', 'triangleq': '≜', 'coloneqq': '≔', 'eqqcolon': '≕',
    'll': '≪', 'gg': '≫', 'in': '∈', 'notin': '∉', 'ni': '∋',
    'subset': '⊂', 'subseteq': '⊆', 'supset': '⊃', 'supseteq': '⊇',
    'subsetneq': '⊊', 'supsetneq': '⊋',
    'cup': '∪', 'cap': '∩', 'sqcup': '⊔', 'sqcap': '⊓', 'uplus': '⊎',
    'setminus': '∖', 'emptyset': '∅', 'varnothing': '∅',
    'forall': '∀', 'exists': '∃', 'nexists': '∄', 'neg': '¬', 'lnot': '¬',
    'land': '∧', 'lor': '∨', 'wedge': '∧', 'vee': '∨',
    'therefore': '∴', 'because': '∵',
    'checkmark': '✓', 'square': '□', 'triangle': '△', 'top': '⊤', 'bot': '⊥',
    # Arrows & Correspondences & Ellipses
    'to': '→', 'gets': '←', 'rightarrow': '→', 'leftarrow': '←', 'leftrightarrow': '↔',
    'rightleftharpoons': '⇌', 'rightsquigarrow': '⇝',
    'hookrightarrow': '↪', 'hookleftarrow': '↩',
    'rightharpoonup': '⇀', 'rightharpoondown': '⇁',
    'longrightarrow': '⟶', 'longleftarrow': '⟵', 'longleftrightarrow': '⟷',
    'Rightarrow': '⇒', 'Leftarrow': '⇐', 'Leftrightarrow': '⇔',
    'Longrightarrow': '⟹', 'Longleftarrow': '⟸', 'Longleftrightarrow': '⟺',
    'implies': '⟹', 'impliedby': '⟸', 'iff': '⟺',
    'mapsto': '↦', 'longmapsto': '⟼',
    'nearrow': '↗', 'searrow': '↘', 'uparrow': '↑', 'downarrow': '↓',
    'updownarrow': '↕', 'Updownarrow': '⇕',
    'dots': '…', 'ldots': '…', 'cdots': '⋯', 'vdots': '⋮', 'ddots': '⋱',
    'dotsc': '…', 'dotsb': '⋯', 'dotsm': '⋯', 'dotsi': '⋯',
    # Spacing & Layout Directives
    'quad': '&emsp;', 'qquad': '&emsp;&emsp;', 'enspace': '&ensp;',
    'thinspace': '<span class="m-thsp"></span>', 'negthinspace': '',
    'displaystyle': '', 'textstyle': '', 'scriptstyle': '', 'scriptscriptstyle': '',
    'limits': '', 'nolimits': '',
}

MATHBB = {
    'R': 'ℝ', 'C': 'ℂ', 'Z': 'ℤ', 'N': 'ℕ', 'Q': 'ℚ',
    'P': 'ℙ', 'E': '𝔼', 'D': '𝔻', 'B': '𝔹', 'K': '𝕂', 'F': '𝔽', 'S': '𝕊',
}
UNKNOWN_CMDS = set()


def split_matrix_rows(body):
    rows, cur, depth, env_depth, i = [], [], 0, 0, 0
    while i < len(body):
        if body[i:i + 7] == '\\begin{':
            env_depth += 1
            cur.append('\\begin{')
            i += 7
        elif body[i:i + 5] == '\\end{':
            env_depth = max(0, env_depth - 1)
            cur.append('\\end{')
            i += 5
        elif body[i] == '\\' and i + 1 < len(body) and body[i + 1] in '{}':
            cur.append(body[i:i + 2])
            i += 2
        elif body[i] == '{':
            depth += 1
            cur.append('{')
            i += 1
        elif body[i] == '}':
            depth = max(0, depth - 1)
            cur.append('}')
            i += 1
        elif depth == 0 and env_depth == 0 and body[i:i + 2] == '\\\\':
            rows.append(''.join(cur).strip())
            cur = []
            i += 2
            m_sp = re.match(r'\s*\[[^\]]*\]', body[i:])
            if m_sp:
                i += len(m_sp.group(0))
        else:
            cur.append(body[i])
            i += 1
    tail = ''.join(cur).strip()
    if tail:
        rows.append(tail)
    return rows


def split_cells(row):
    cells, cur, depth, env_depth, i = [], [], 0, 0, 0
    while i < len(row):
        if row[i:i + 7] == '\\begin{':
            env_depth += 1
            cur.append('\\begin{')
            i += 7
        elif row[i:i + 5] == '\\end{':
            env_depth = max(0, env_depth - 1)
            cur.append('\\end{')
            i += 5
        elif row[i] == '\\' and i + 1 < len(row) and row[i + 1] in '&{}':
            cur.append(row[i:i + 2])
            i += 2
        elif row[i] == '{':
            depth += 1
            cur.append('{')
            i += 1
        elif row[i] == '}':
            depth = max(0, depth - 1)
            cur.append('}')
            i += 1
        elif depth == 0 and env_depth == 0 and row[i] == '&':
            cells.append(''.join(cur).strip())
            cur = []
            i += 1
        else:
            cur.append(row[i])
            i += 1
    cells.append(''.join(cur).strip())
    return cells


def find_matching_end(s, start_idx, env):
    begin_tag = f'\\begin{{{env}}}'
    end_tag = f'\\end{{{env}}}'
    depth = 1
    pos = start_idx
    while pos < len(s):
        nb = s.find(begin_tag, pos)
        ne = s.find(end_tag, pos)
        if ne == -1:
            return len(s), len(s)
        if nb != -1 and nb < ne:
            depth += 1
            pos = nb + len(begin_tag)
        else:
            depth -= 1
            if depth == 0:
                return ne, ne + len(end_tag)
            pos = ne + len(end_tag)
    return len(s), len(s)


def tex_to_html(s):
    out, i, n = [], 0, len(s)
    while i < n:
        ch = s[i]
        if ch == '\\':
            if i + 1 < n and s[i + 1] in ',;:! |{}&%#_$':
                nxt = s[i + 1]
                if nxt == ',':
                    out.append('<span class="m-thsp"></span>')
                elif nxt in ';: ':
                    out.append('&nbsp;')
                elif nxt == '!':
                    pass
                elif nxt == '|':
                    out.append('∥')
                elif nxt == '&':
                    out.append('&amp;')
                elif nxt in '{}%#_':
                    out.append(nxt)
                elif nxt == '$':
                    out.append('&#36;')
                i += 2
                continue
            if i + 1 < n and s[i + 1] == '\\':
                out.append('<br>')
                i += 2
                m_sp = re.match(r'\s*\[[^\]]*\]', s[i:])
                if m_sp:
                    i += len(m_sp.group(0))
                continue
            m = re.match(r'\\([A-Za-z]+)', s[i:])
            if not m:
                out.append(escape_html_text(s[i + 1]) if i + 1 < n else '')
                i += 2
                continue
            cmd = m.group(1)
            i += len(m.group(0))

            if cmd in (
                'left', 'right', 'middle', 'Bigg', 'Big', 'bigg', 'big',
                'Bigl', 'Bigr', 'bigl', 'bigr', 'Biggl', 'Biggr',
                'bigm', 'Bigm', 'biggm', 'Biggm',
            ):
                while i < n and s[i] == ' ':
                    i += 1
                if i < n:
                    if s[i:i + 2] == r'\{':
                        out.append('{')
                        i += 2
                    elif s[i:i + 2] == r'\}':
                        out.append('}')
                        i += 2
                    elif s[i:i + 2] == r'\|':
                        out.append('∥')
                        i += 2
                    elif s[i:i + 7] == r'\langle':
                        out.append('⟨')
                        i += 7
                    elif s[i:i + 7] == r'\rangle':
                        out.append('⟩')
                        i += 7
                    elif s[i:i + 5] == r'\vert':
                        out.append('<span class="m-delim">|</span>')
                        i += 5
                    elif s[i:i + 5] == r'\Vert':
                        out.append('<span class="m-delim">∥</span>')
                        i += 5
                    elif s[i:i + 6] == r'\lvert':
                        out.append('<span class="m-delim">|</span>')
                        i += 6
                    elif s[i:i + 6] == r'\rvert':
                        out.append('<span class="m-delim">|</span>')
                        i += 6
                    elif s[i:i + 6] == r'\lVert':
                        out.append('<span class="m-delim">∥</span>')
                        i += 6
                    elif s[i:i + 6] == r'\rVert':
                        out.append('<span class="m-delim">∥</span>')
                        i += 6
                    elif s[i:i + 7] == r'\lfloor':
                        out.append('⌊')
                        i += 7
                    elif s[i:i + 7] == r'\rfloor':
                        out.append('⌋')
                        i += 7
                    elif s[i:i + 6] == r'\lceil':
                        out.append('⌈')
                        i += 6
                    elif s[i:i + 6] == r'\rceil':
                        out.append('⌉')
                        i += 6
                    elif s[i] == '.':
                        i += 1
                    else:
                        out.append(f'<span class="m-delim">{escape_html_text(s[i])}</span>')
                        i += 1
                continue

            if cmd == 'begin':
                while i < n and s[i] == ' ':
                    i += 1
                env, i = read_brace(s, i)
                end_pos, next_i = find_matching_end(s, i, env)
                body = s[i:end_pos]
                i = next_i
                assert '&amp;' not in body, f'Literal &amp; inside \\begin{{{env}}}! Use raw & instead.'
                bar_after = None
                if env == 'array':
                    body = body.lstrip()
                    if body.startswith('{'):
                        spec, k2 = read_brace(body, 0)
                        body = body[k2:]
                        if '|' in spec:
                            bar_after = spec.index('|') - 1
                rows_html = []
                for r in split_matrix_rows(body):
                    tds = []
                    for ci, c in enumerate(split_cells(r)):
                        cls = ' class="m-bar"' if (bar_after is not None and ci == bar_after) else ''
                        tds.append(f'<td{cls}>{tex_to_html(c)}</td>')
                    rows_html.append('<tr>' + ''.join(tds) + '</tr>')
                tbl = f'<table class="m-mat-tbl">{"".join(rows_html)}</table>'
                env_map = {
                    'pmatrix': 'm-mat m-pmat',
                    'bmatrix': 'm-mat m-bmat',
                    'vmatrix': 'm-mat m-bmat',
                    'cases': 'm-mat m-cases',
                    'aligned': 'm-mat m-aligned',
                    'align': 'm-mat m-aligned',
                    'align*': 'm-mat m-aligned',
                }
                cls_env = env_map.get(env, 'm-mat')
                out.append(f'<span class="{cls_env}">{tbl}</span>')
                continue

            if cmd in ('frac', 'dfrac', 'tfrac', 'cfrac'):
                while i < n and s[i] == ' ':
                    i += 1
                num, i = read_atom(s, i)
                while i < n and s[i] == ' ':
                    i += 1
                den, i = read_atom(s, i)
                cls = 'm-frac m-tfrac' if cmd == 'tfrac' else 'm-frac'
                out.append(f'<span class="{cls}"><span class="m-num">{tex_to_html(num)}</span><span class="m-den">{tex_to_html(den)}</span></span>')
                continue

            if cmd in ('binom', 'dbinom', 'tbinom'):
                while i < n and s[i] == ' ':
                    i += 1
                num, i = read_atom(s, i)
                while i < n and s[i] == ' ':
                    i += 1
                den, i = read_atom(s, i)
                out.append(f'<span class="m-mat m-pmat"><table class="m-mat-tbl"><tr><td>{tex_to_html(num)}</td></tr><tr><td>{tex_to_html(den)}</td></tr></table></span>')
                continue

            if cmd == 'sqrt':
                while i < n and s[i] == ' ':
                    i += 1
                idx_html = ''
                if i < n and s[i] == '[':
                    end_br = s.find(']', i + 1)
                    if end_br != -1:
                        idx_html = f'<sup style="font-size:0.72em;margin-right:-2px">{tex_to_html(s[i + 1:end_br])}</sup>'
                        i = end_br + 1
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-sqrt">{idx_html}<span class="m-rad">√</span><span class="m-radbody">{tex_to_html(arg)}</span></span>')
                continue

            if cmd == 'underline':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-ul">{tex_to_html(arg)}</span>')
                continue
            if cmd in ('overline', 'bar'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-ol">{tex_to_html(arg)}</span>')
                continue
            if cmd == 'vec':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-vec">{tex_to_html(arg)}</span>')
                continue
            if cmd in ('hat', 'widehat'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-hat">{tex_to_html(arg)}</span>')
                continue
            if cmd == 'dot':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-dot">{tex_to_html(arg)}</span>')
                continue
            if cmd == 'ddot':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-ddot">{tex_to_html(arg)}</span>')
                continue
            if cmd in ('tilde', 'widetilde'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-tilde">{tex_to_html(arg)}</span>')
                continue
            if cmd in ('mathbf', 'textbf'):
                arg, i = read_atom(s, i)
                out.append(f'<strong>{tex_to_html(arg)}</strong>')
                continue
            if cmd in ('textit', 'mathit'):
                arg, i = read_atom(s, i)
                out.append(f'<em>{tex_to_html(arg)}</em>')
                continue
            if cmd in ('text', 'textrm', 'mathsf', 'mathtt'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-txt">{escape_html_text(arg)}</span>')
                continue
            if cmd in ('operatorname', 'mathrm'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-op">{escape_html_text(arg)}</span>')
                continue
            if cmd in ('mathcal', 'mathscr'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-cal">{tex_to_html(arg)}</span>')
                continue
            if cmd == 'mathbb':
                arg, i = read_atom(s, i)
                out.append(MATHBB.get(arg.strip(), escape_html_text(arg)))
                continue
            if cmd == 'cancel':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-cancel">{tex_to_html(arg)}</span>')
                continue
            if cmd in ('stackrel', 'overset'):
                top, i = read_atom(s, i)
                bot, i = read_atom(s, i)
                out.append(f'<span class="m-stack"><span class="m-stacktop">{tex_to_html(top)}</span><span class="m-stackbot">{tex_to_html(bot)}</span></span>')
                continue
            if cmd == 'underset':
                bot, i = read_atom(s, i)
                top, i = read_atom(s, i)
                out.append(f'<span class="m-stack"><span class="m-stackbot">{tex_to_html(top)}</span><span class="m-stacktop">{tex_to_html(bot)}</span></span>')
                continue
            if cmd == 'xrightarrow':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-xarr"><span class="m-xtop">{tex_to_html(arg)}</span><span class="m-xline">───▶</span></span>')
                continue
            if cmd == 'xleftarrow':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-xarr"><span class="m-xtop">{tex_to_html(arg)}</span><span class="m-xline">◀───</span></span>')
                continue
            if cmd == 'underbrace':
                arg, i = read_atom(s, i)
                lbl = ''
                while i < n and s[i] == ' ':
                    i += 1
                if i < n and s[i] == '_':
                    lbl, i = read_atom(s, i + 1)
                out.append(f'<span class="m-ub"><span class="m-ubmain">{tex_to_html(arg)}</span><span class="m-ublbl">{tex_to_html(lbl)}</span></span>')
                continue
            if cmd == 'overbrace':
                arg, i = read_atom(s, i)
                lbl = ''
                while i < n and s[i] == ' ':
                    i += 1
                if i < n and s[i] == '^':
                    lbl, i = read_atom(s, i + 1)
                lbl_html = f'<span class="m-oblbl">{tex_to_html(lbl)}</span>' if lbl else ''
                out.append(f'<span class="m-ob">{lbl_html}<span class="m-obmain">{tex_to_html(arg)}</span></span>')
                continue
            if cmd == 'boxed':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-boxed">{tex_to_html(arg)}</span>')
                continue
            if cmd == 'pmod':
                arg, i = read_atom(s, i)
                out.append(f' (mod {tex_to_html(arg)})')
                continue
            if cmd in ('color', 'textcolor'):
                col, i = read_atom(s, i)
                if cmd == 'textcolor':
                    body_c, i = read_atom(s, i)
                    out.append(f'<span style="color:{escape_html_text(col)}">{tex_to_html(body_c)}</span>')
                continue
            if cmd in ('phantom', 'hspace', 'vspace'):
                arg, i = read_atom(s, i)
                if cmd == 'hspace':
                    out.append('&nbsp;')
                continue
            if cmd == 'not':
                while i < n and s[i] == ' ':
                    i += 1
                if s[i:i + 6] == r'\equiv':
                    out.append('≢')
                    i += 6
                elif i < n and s[i] == '=':
                    out.append('≠')
                    i += 1
                elif s[i:i + 3] == r'\in':
                    out.append('∉')
                    i += 3
                else:
                    out.append('¬')
                continue
            if cmd in ('multimap', 'fcorr', 'circbullet'):
                out.append('<span class="m-fcorr">∘─●</span>')
                continue
            if cmd == 'rcorr':
                out.append('<span class="m-fcorr">●─∘</span>')
                continue

            if cmd in SYMBOLS:
                out.append(SYMBOLS[cmd])
                continue

            UNKNOWN_CMDS.add(cmd)
            out.append(cmd)
            continue

        elif ch == '^':
            arg, i = read_atom(s, i + 1)
            out.append(f'<sup>{tex_to_html(arg)}</sup>')
            continue
        elif ch == '_':
            arg, i = read_atom(s, i + 1)
            out.append(f'<sub>{tex_to_html(arg)}</sub>')
            continue
        elif ch == '{':
            inner, i = read_brace(s, i)
            out.append(tex_to_html(inner))
            continue
        elif ch == '-':
            out.append('−')
            i += 1
            continue
        elif ch == '<':
            out.append('&lt;')
            i += 1
            continue
        elif ch == '>':
            out.append('&gt;')
            i += 1
            continue
        elif ch == '&':
            out.append('&amp;')
            i += 1
            continue
        else:
            out.append(ch)
            i += 1
    return ''.join(out)


def convert_all_math(html_str):
    def repl(m):
        if m.group(1) is not None:
            return f'<span class="m-inline">{tex_to_html(m.group(1))}</span>'
        return f'<div class="m-disp">{tex_to_html(m.group(2))}</div>'
    return re.sub(r'\\\((.+?)\\\)|\\\[(.+?)\\\]', repl, html_str, flags=re.S)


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

            converted = convert_all_math(raw)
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
    assert os.path.isfile(shared_notebook_js_path), f'Missing shared notebook JS: {shared_notebook_js_path}'
    math_css = open(shared_math_css_path, encoding='utf-8').read()
    css = open(css_path, encoding='utf-8').read()
    study_ui_css = re.sub(
        r"url\(['\"]?\./fonts/([^'\")]+)['\"]?\)",
        lambda m: "url('data:font/woff2;base64," + base64.b64encode(open(os.path.join(shared_dir, 'fonts', m.group(1)), 'rb').read()).decode('ascii') + "')",
        open(shared_study_ui_css_path, encoding='utf-8').read(),
    )
    bundled_js_parts.append('/* === shared/notebook-mode.js === */\n' + open(shared_notebook_js_path, encoding='utf-8').read())
    m_body = re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S)
    assert m_body, 'Could not locate "<!-- Modular content scripts" marker in homa3/index.html'
    body_inner = (
        m_body.group(1)
        .replace('href="uebung-kgu/index.html"', 'href="HOMA3-Uebung-KGU-Master.html"')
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

    os.makedirs(os.path.dirname(artifact_path), exist_ok=True)
    with open(standalone_path, 'w', encoding='utf-8') as f:
        f.write(final_html)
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
