"""
Unified Zero-CDN Publication-Grade LaTeX-to-HTML Renderer for RWTH Study Hub.
1-to-1 Python mirror of shared/math-render.js used by all build.py scripts
(GET1, ET3, ET3 Übung, ET3 KGÜ, HÖMA 3, HÖMA 3 Übung/KGÜ).
"""
import re

UNKNOWN_CMDS = set()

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
    'cdot': '<span class="m-cdot">·</span>', 'times': '×', 'div': '÷', 'pm': '±', 'mp': '∓',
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
    # Arrows & Ellipses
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
    'R': 'ℝ', 'C': 'ℂ', 'Z': 'ℤ', 'N': 'ℕ', 'Q': 'ℚ', 'P': 'ℙ', 'E': '𝔼',
    'D': '𝔻', 'B': '𝔹', 'K': '𝕂', 'F': '𝔽', 'S': '𝕊',
    '1': '𝟙', 'T': '𝕋', 'I': '𝕀', 'A': '𝔸', 'H': 'ℍ', 'L': '𝕃',
}

DELIM_CMDS = {
    'left', 'right', 'middle', 'Bigg', 'Big', 'bigg', 'big',
    'Bigl', 'Bigr', 'bigl', 'bigr', 'Biggl', 'Biggr',
    'bigm', 'Bigm', 'biggm', 'Biggm',
}

BIGOP_SYM_LIMITS = {
    'sum', 'prod', 'coprod', 'bigcup', 'bigcap',
    'bigsqcup', 'bigoplus', 'bigotimes', 'bigvee', 'bigwedge',
}

BIGOP_WORD_LIMITS = {
    'lim', 'limsup', 'liminf', 'sup', 'inf', 'max', 'min',
}

BIGOP_INTS = {
    'int', 'iint', 'iiint', 'oint', 'oiint', 'idotsint',
}

RADICAL_SVG = (
    '<svg class="m-rad-svg" viewBox="0 0 12 24" preserveAspectRatio="none">'
    '<path d="M0.5 14 L3.8 23 L10.5 0.7 L12 0.7" fill="none" stroke="currentColor" '
    'stroke-width="1.45" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>'
    '</svg>'
)

_PREFIX_IDENT_CMD_RE = re.compile(
    r'^\\(?:mathbf|vec|hat|bar|tilde|overline|underline|mathcal|mathbb|'
    r'alpha|beta|gamma|delta|epsilon|varepsilon|theta|lambda|mu|nu|xi|pi|rho|sigma|tau|'
    r'phi|varphi|psi|omega|Omega|Phi|Psi|Gamma|Delta|Theta|Lambda|Sigma|Pi|Xi|ell|partial)\b'
)


def read_brace(s, i):
    if i >= len(s) or s[i] != '{':
        return '', i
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
    txt = txt.replace('&lt;', '<').replace('&gt;', '>')
    txt = txt.replace(r'\_', '_').replace(r'\%', '%').replace(r'\&', '&').replace(r'\#', '#').replace(r'\$', '$')
    return txt.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def read_optional_scripts(s, i):
    sub, sup, force_limits = None, None, None
    n = len(s)
    while i < n:
        saved = i
        while i < n and s[i] == ' ':
            i += 1
        if s[i:i + 7] == r'\limits' and (i + 7 >= n or not s[i + 7].isalpha()):
            force_limits = True
            i += 7
            continue
        if s[i:i + 9] == r'\nolimits' and (i + 9 >= n or not s[i + 9].isalpha()):
            force_limits = False
            i += 9
            continue
        if i < n and s[i] == '_' and sub is None:
            sub, i = read_atom(s, i + 1)
            continue
        if i < n and s[i] == '^' and sup is None:
            sup, i = read_atom(s, i + 1)
            continue
        i = saved
        break
    return sub, sup, force_limits, i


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


def tex_to_html(s, is_display=False):
    if not s:
        return ''
    s = s.replace('&lt;', '<').replace('&gt;', '>')
    disp = bool(is_display)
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

            if cmd == 'displaystyle':
                disp = True
                continue
            if cmd == 'textstyle':
                disp = False
                continue

            if cmd in BIGOP_SYM_LIMITS or cmd in BIGOP_WORD_LIMITS:
                is_word = cmd in BIGOP_WORD_LIMITS
                sub, sup, force_limits, i = read_optional_scripts(s, i)
                sym_html = SYMBOLS[cmd]
                sym_cls = 'm-bigop-sym m-bigop-word' if is_word else 'm-bigop-sym'
                use_stack = (force_limits is True) or (disp and force_limits is not False)
                if sub is not None or sup is not None:
                    sub_h = tex_to_html(sub, False) if sub is not None else ''
                    sup_h = tex_to_html(sup, False) if sup is not None else ''
                    if use_stack:
                        top_part = f'<span class="m-lim-top">{sup_h}</span>' if sup is not None else '<span class="m-lim-top m-lim-empty">&nbsp;</span>'
                        bot_part = f'<span class="m-lim-bot">{sub_h}</span>' if sub is not None else '<span class="m-lim-bot m-lim-empty">&nbsp;</span>'
                        out.append(f'<span class="m-bigop-stack">{top_part}<span class="{sym_cls}">{sym_html}</span>{bot_part}</span>')
                    elif sub is not None and sup is not None:
                        out.append(f'<span class="m-bigop-inline"><span class="{sym_cls}">{sym_html}</span><span class="m-subsup"><span class="m-sup">{sup_h}</span><span class="m-sub">{sub_h}</span></span></span>')
                    elif sub is not None:
                        out.append(f'<span class="m-bigop-inline"><span class="{sym_cls}">{sym_html}</span><sub>{sub_h}</sub></span>')
                    else:
                        out.append(f'<span class="m-bigop-inline"><span class="{sym_cls}">{sym_html}</span><sup>{sup_h}</sup></span>')
                else:
                    out.append(f'<span class="m-op">{sym_html}</span>' if is_word else f'<span class="m-bigop">{sym_html}</span>')
                continue

            if cmd in BIGOP_INTS:
                sub, sup, _fl, i = read_optional_scripts(s, i)
                int_sym = SYMBOLS[cmd]
                if sub is not None and sup is not None:
                    out.append(f'<span class="m-int-wrap"><span class="m-int-sym">{int_sym}</span><span class="m-subsup"><span class="m-sup">{tex_to_html(sup, False)}</span><span class="m-sub">{tex_to_html(sub, False)}</span></span></span>')
                elif sub is not None:
                    out.append(f'<span class="m-int-wrap"><span class="m-int-sym">{int_sym}</span><sub class="m-int-sub">{tex_to_html(sub, False)}</sub></span>')
                elif sup is not None:
                    out.append(f'<span class="m-int-wrap"><span class="m-int-sym">{int_sym}</span><sup class="m-int-sup">{tex_to_html(sup, False)}</sup></span>')
                else:
                    out.append(f'<span class="m-int-sym">{int_sym}</span>')
                continue

            if cmd in DELIM_CMDS:
                while i < n and s[i] == ' ':
                    i += 1
                if i < n:
                    if s[i:i + 2] == r'\{':
                        out.append('{'); i += 2
                    elif s[i:i + 2] == r'\}':
                        out.append('}'); i += 2
                    elif s[i:i + 2] == r'\|':
                        out.append('∥'); i += 2
                    elif s[i:i + 7] == r'\langle':
                        out.append('⟨'); i += 7
                    elif s[i:i + 7] == r'\rangle':
                        out.append('⟩'); i += 7
                    elif s[i:i + 5] == r'\vert':
                        out.append('<span class="m-delim">|</span>'); i += 5
                    elif s[i:i + 5] == r'\Vert':
                        out.append('<span class="m-delim">∥</span>'); i += 5
                    elif s[i:i + 6] == r'\lvert':
                        out.append('<span class="m-delim">|</span>'); i += 6
                    elif s[i:i + 6] == r'\rvert':
                        out.append('<span class="m-delim">|</span>'); i += 6
                    elif s[i:i + 6] == r'\lVert':
                        out.append('<span class="m-delim">∥</span>'); i += 6
                    elif s[i:i + 6] == r'\rVert':
                        out.append('<span class="m-delim">∥</span>'); i += 6
                    elif s[i:i + 7] == r'\lfloor':
                        out.append('⌊'); i += 7
                    elif s[i:i + 7] == r'\rfloor':
                        out.append('⌋'); i += 7
                    elif s[i:i + 6] == r'\lceil':
                        out.append('⌈'); i += 6
                    elif s[i:i + 6] == r'\rceil':
                        out.append('⌉'); i += 6
                    elif s[i] == '.':
                        i += 1
                    else:
                        out.append(f'<span class="m-delim">{escape_html_text(s[i])}</span>'); i += 1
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
                cell_disp = env in ('aligned', 'align', 'align*')
                rows_html = []
                for r in split_matrix_rows(body):
                    cells_html = []
                    for ci, c in enumerate(split_cells(r)):
                        cls = 'm-mat-cell m-bar' if (bar_after is not None and ci == bar_after) else 'm-mat-cell'
                        cells_html.append(f'<span class="{cls}">{tex_to_html(c, cell_disp)}</span>')
                    rows_html.append('<span class="m-mat-row">' + ''.join(cells_html) + '</span>')
                tbl = f'<span class="m-mat-tbl">{"".join(rows_html)}</span>'
                env_map = {
                    'pmatrix': 'm-mat m-pmat',
                    'bmatrix': 'm-mat m-bmat',
                    'vmatrix': 'm-mat m-vmat',
                    'Bmatrix': 'm-mat m-Bmat',
                    'Vmatrix': 'm-mat m-Vmat',
                    'smallmatrix': 'm-mat m-smat',
                    'matrix': 'm-mat',
                    'cases': 'm-mat m-cases',
                    'dcases': 'm-mat m-cases',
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
                out.append(f'<span class="{cls}"><span class="m-num">{tex_to_html(num, False)}</span><span class="m-den">{tex_to_html(den, False)}</span></span>')
                continue

            if cmd in ('binom', 'dbinom', 'tbinom'):
                while i < n and s[i] == ' ':
                    i += 1
                num, i = read_atom(s, i)
                while i < n and s[i] == ' ':
                    i += 1
                den, i = read_atom(s, i)
                out.append(
                    f'<span class="m-mat m-pmat m-binom"><span class="m-mat-tbl">'
                    f'<span class="m-mat-row"><span class="m-mat-cell">{tex_to_html(num, False)}</span></span>'
                    f'<span class="m-mat-row"><span class="m-mat-cell">{tex_to_html(den, False)}</span></span>'
                    f'</span></span>'
                )
                continue

            if cmd == 'sqrt':
                while i < n and s[i] == ' ':
                    i += 1
                idx_html = ''
                if i < n and s[i] == '[':
                    end_br = s.find(']', i + 1)
                    if end_br != -1:
                        idx_html = f'<span class="m-sqrt-idx">{tex_to_html(s[i + 1:end_br], False)}</span>'
                        i = end_br + 1
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-sqrt">{idx_html}<span class="m-rad" aria-hidden="true">{RADICAL_SVG}</span><span class="m-radbody">{tex_to_html(arg, False)}</span></span>')
                continue

            if cmd == 'underline':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-ul">{tex_to_html(arg, False)}</span>')
                continue
            if cmd in ('overline', 'bar'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-ol">{tex_to_html(arg, False)}</span>')
                continue
            if cmd == 'vec':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-vec">{tex_to_html(arg, False)}</span>')
                continue
            if cmd in ('hat', 'widehat'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-hat">{tex_to_html(arg, False)}</span>')
                continue
            if cmd == 'dot':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-dot">{tex_to_html(arg, False)}</span>')
                continue
            if cmd == 'ddot':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-ddot">{tex_to_html(arg, False)}</span>')
                continue
            if cmd in ('tilde', 'widetilde'):
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-tilde">{tex_to_html(arg, False)}</span>')
                continue
            if cmd in ('mathbf', 'textbf', 'boldsymbol'):
                arg, i = read_atom(s, i)
                out.append(f'<strong>{tex_to_html(arg, False)}</strong>')
                continue
            if cmd in ('textit', 'mathit'):
                arg, i = read_atom(s, i)
                out.append(f'<em>{tex_to_html(arg, False)}</em>')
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
                out.append(f'<span class="m-cal">{tex_to_html(arg, False)}</span>')
                continue
            if cmd == 'mathbb':
                arg, i = read_atom(s, i)
                out.append(MATHBB.get(arg.strip(), escape_html_text(arg)))
                continue
            if cmd == 'cancel':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-cancel">{tex_to_html(arg, False)}</span>')
                continue
            if cmd in ('stackrel', 'overset'):
                top, i = read_atom(s, i)
                bot, i = read_atom(s, i)
                out.append(f'<span class="m-stack"><span class="m-stacktop">{tex_to_html(top, False)}</span><span class="m-stackbot">{tex_to_html(bot, False)}</span></span>')
                continue
            if cmd == 'underset':
                bot, i = read_atom(s, i)
                top, i = read_atom(s, i)
                out.append(f'<span class="m-stack"><span class="m-stackbot">{tex_to_html(top, False)}</span><span class="m-stacktop">{tex_to_html(bot, False)}</span></span>')
                continue
            if cmd == 'xrightarrow':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-xarr"><span class="m-xtop">{tex_to_html(arg, False)}</span><span class="m-xline">───▶</span></span>')
                continue
            if cmd == 'xleftarrow':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-xarr"><span class="m-xtop">{tex_to_html(arg, False)}</span><span class="m-xline">◀───</span></span>')
                continue
            if cmd == 'underbrace':
                arg, i = read_atom(s, i)
                lbl = ''
                while i < n and s[i] == ' ':
                    i += 1
                if i < n and s[i] == '_':
                    lbl, i = read_atom(s, i + 1)
                out.append(f'<span class="m-ub"><span class="m-ubmain">{tex_to_html(arg, disp)}</span><span class="m-ublbl">{tex_to_html(lbl, False)}</span></span>')
                continue
            if cmd == 'overbrace':
                arg, i = read_atom(s, i)
                lbl = ''
                while i < n and s[i] == ' ':
                    i += 1
                if i < n and s[i] == '^':
                    lbl, i = read_atom(s, i + 1)
                lbl_html = f'<span class="m-oblbl">{tex_to_html(lbl, False)}</span>' if lbl else ''
                out.append(f'<span class="m-ob">{lbl_html}<span class="m-obmain">{tex_to_html(arg, disp)}</span></span>')
                continue
            if cmd == 'boxed':
                arg, i = read_atom(s, i)
                out.append(f'<span class="m-boxed">{tex_to_html(arg, disp)}</span>')
                continue
            if cmd == 'pmod':
                arg, i = read_atom(s, i)
                out.append(f' (mod {tex_to_html(arg, False)})')
                continue
            if cmd in ('color', 'textcolor'):
                col, i = read_atom(s, i)
                if cmd == 'textcolor':
                    body_c, i = read_atom(s, i)
                    out.append(f'<span style="color:{escape_html_text(col)}">{tex_to_html(body_c, False)}</span>')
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
                    out.append('≢'); i += 6
                elif i < n and s[i] == '=':
                    out.append('≠'); i += 1
                elif s[i:i + 3] == r'\in':
                    out.append('∉'); i += 3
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
                if cmd in ('nabla', 'partial') and i < n and s[i] == ' ':
                    nxt_ch = s[i + 1] if i + 1 < n else ''
                    if (nxt_ch and (nxt_ch.isalnum() or nxt_ch in '([{')) or (nxt_ch == '\\' and _PREFIX_IDENT_CMD_RE.match(s[i + 1:])):
                        i += 1
                continue

            UNKNOWN_CMDS.add(cmd)
            out.append(cmd)
            continue

        elif ch in ('^', '_'):
            sub, sup, _fl, i = read_optional_scripts(s, i)
            if sub is not None and sup is not None:
                out.append(f'<span class="m-subsup"><span class="m-sup">{tex_to_html(sup, False)}</span><span class="m-sub">{tex_to_html(sub, False)}</span></span>')
            elif sup is not None:
                out.append(f'<sup>{tex_to_html(sup, False)}</sup>')
            elif sub is not None:
                out.append(f'<sub>{tex_to_html(sub, False)}</sub>')
            continue
        elif ch == '{':
            inner, i = read_brace(s, i)
            out.append(tex_to_html(inner, disp))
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


def add_sentence_gaps(html_str):
    return re.sub(
        r'(</span>)\.[ \t]+((?:<(?:strong|em)>)?<span class="m-inline">)',
        r'\1.<span class="m-sent-gap"></span>\2',
        html_str,
    )


def convert_all_math(html_str):
    def repl(m):
        if m.group(1) is not None:
            return f'<span class="m-inline">{tex_to_html(m.group(1), False)}</span>'
        if m.group(2) is not None:
            return f'<div class="m-disp">{tex_to_html(m.group(2), True)}</div>'
        return f'<div class="m-disp">{tex_to_html(m.group(3), True)}</div>'
    rendered = re.sub(r'\\\((.+?)\\\)|\\\[(.+?)\\\]|\$\$(.+?)\$\$', repl, html_str, flags=re.S)
    return add_sentence_gaps(rendered)
