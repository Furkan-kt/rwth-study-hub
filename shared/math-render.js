(function (global) {
  'use strict';

  function readBrace(s, i) {
    if (s[i] !== '{') return ['', i];
    var depth = 0;
    var start = i + 1;
    var k = i;
    while (k < s.length) {
      if (s[k] === '\\' && k + 1 < s.length) {
        k += 2;
        continue;
      }
      if (s[k] === '{') depth++;
      else if (s[k] === '}') {
        depth--;
        if (depth === 0) return [s.slice(start, k), k + 1];
      }
      k++;
    }
    return [s.slice(start), s.length];
  }

  function readAtom(s, i) {
    while (i < s.length && s[i] === ' ') i++;
    if (i >= s.length) return ['', i];
    if (s[i] === '{') return readBrace(s, i);
    if (s[i] === '\\') {
      var m = /^(\\[A-Za-z]+|\\.)/.exec(s.slice(i));
      if (m) return [m[0], i + m[0].length];
    }
    return [s[i], i + 1];
  }

  function escapeHtmlText(txt) {
    return txt
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\\_/g, '_')
      .replace(/\\%/g, '%')
      .replace(/\\&/g, '&')
      .replace(/\\#/g, '#')
      .replace(/\\\$/g, '$')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  var SYMBOLS = {
    alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ',
    epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ',
    Theta: 'Θ', iota: 'ι', kappa: 'κ', lambda: 'λ', Lambda: 'Λ', mu: 'μ',
    nu: 'ν', xi: 'ξ', Xi: 'Ξ', pi: 'π', varpi: 'ϖ', Pi: 'Π',
    rho: 'ρ', varrho: 'ϱ', sigma: 'σ', varsigma: 'ς', Sigma: 'Σ',
    tau: 'τ', upsilon: 'υ', Upsilon: 'Υ', phi: 'φ', varphi: 'φ', Phi: 'Φ',
    chi: 'χ', psi: 'ψ', Psi: 'Ψ', omega: 'ω', Omega: 'Ω',
    sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc',
    arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan',
    sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', coth: 'coth',
    exp: 'exp', ln: 'ln', log: 'log', lg: 'lg', lb: 'lb',
    lim: 'lim', limsup: 'lim sup', liminf: 'lim inf',
    sup: 'sup', inf: 'inf', max: 'max', min: 'min',
    det: 'det', dim: 'dim', ker: 'ker', deg: 'deg', gcd: 'gcd',
    arg: 'arg', sgn: 'sgn', mod: 'mod', bmod: 'mod',
    Re: 'Re', Im: 'Im', Pr: 'Pr',
    int: '∫', iint: '∬', iiint: '∭', oint: '∮', oiint: '∯', idotsint: '∫⋯∫',
    sum: '∑', prod: '∏', coprod: '∐', bigcup: '⋃', bigcap: '⋂',
    bigsqcup: '⊔', bigoplus: '⊕', bigotimes: '⊗', bigvee: '⋁', bigwedge: '⋀',
    partial: '∂', nabla: '∇', infty: '∞', ell: 'ℓ', hbar: 'ℏ',
    imath: 'ı', jmath: 'ȷ', prime: '′',
    Sha: 'Ш', comb: 'Ш',
    cdot: '<span class="m-cdot">·</span>', times: '×', div: '÷', pm: '±', mp: '∓',
    ast: '*', star: '*', bullet: '•', circ: '∘',
    oplus: '⊕', otimes: '⊗', odot: '⊙',
    parallel: '∥', perp: '⊥', mid: '|', nmid: '∤', angle: '∠', mho: '℧',
    vert: '|', Vert: '∥', lvert: '|', rvert: '|', lVert: '∥', rVert: '∥',
    langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉',
    colon: ':', backslash: '∖',
    le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', cong: '≅', sim: '∼', simeq: '≃', propto: '∝',
    doteq: '≐', triangleq: '≜', coloneqq: '≔', eqqcolon: '≕',
    ll: '≪', gg: '≫', in: '∈', notin: '∉', ni: '∋',
    subset: '⊂', subseteq: '⊆', supset: '⊃', supseteq: '⊇',
    subsetneq: '⊊', supsetneq: '⊋',
    cup: '∪', cap: '∩', sqcup: '⊔', sqcap: '⊓', uplus: '⊎',
    setminus: '∖', emptyset: '∅', varnothing: '∅',
    forall: '∀', exists: '∃', nexists: '∄', neg: '¬', lnot: '¬',
    land: '∧', lor: '∨', wedge: '∧', vee: '∨',
    therefore: '∴', because: '∵',
    checkmark: '✓', square: '□', triangle: '△', top: '⊤', bot: '⊥',
    to: '→', gets: '←', rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    rightleftharpoons: '⇌', rightsquigarrow: '⇝',
    hookrightarrow: '↪', hookleftarrow: '↩',
    rightharpoonup: '⇀', rightharpoondown: '⇁',
    longrightarrow: '⟶', longleftarrow: '⟵', longleftrightarrow: '⟷',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    Longrightarrow: '⟹', Longleftarrow: '⟸', Longleftrightarrow: '⟺',
    implies: '⟹', impliedby: '⟸', iff: '⟺',
    mapsto: '↦', longmapsto: '⟼',
    nearrow: '↗', searrow: '↘', uparrow: '↑', downarrow: '↓',
    updownarrow: '↕', Updownarrow: '⇕',
    dots: '…', ldots: '…', cdots: '⋯', vdots: '⋮', ddots: '⋱',
    dotsc: '…', dotsb: '⋯', dotsm: '⋯', dotsi: '⋯',
    quad: '&emsp;', qquad: '&emsp;&emsp;', enspace: '&ensp;',
    thinspace: '<span class="m-thsp"></span>', negthinspace: '',
    displaystyle: '', textstyle: '', scriptstyle: '', scriptscriptstyle: '',
    limits: '', nolimits: ''
  };

  var MATHBB = {
    R: 'ℝ', C: 'ℂ', Z: 'ℤ', N: 'ℕ', Q: 'ℚ', P: 'ℙ', E: '𝔼',
    D: '𝔻', B: '𝔹', K: '𝕂', F: '𝔽', S: '𝕊',
    '1': '𝟙', T: '𝕋', I: '𝕀', A: '𝔸', H: 'ℍ', L: '𝕃'
  };

  var DELIM_CMDS = {
    left: 1, right: 1, middle: 1, Bigg: 1, Big: 1, bigg: 1, big: 1,
    Bigl: 1, Bigr: 1, bigl: 1, bigr: 1, Biggl: 1, Biggr: 1,
    bigm: 1, Bigm: 1, biggm: 1, Biggm: 1
  };

  var BIGOP_SYM_LIMITS = {
    sum: 1, prod: 1, coprod: 1, bigcup: 1, bigcap: 1,
    bigsqcup: 1, bigoplus: 1, bigotimes: 1, bigvee: 1, bigwedge: 1
  };

  var BIGOP_WORD_LIMITS = {
    lim: 1, limsup: 1, liminf: 1, sup: 1, inf: 1, max: 1, min: 1
  };

  var BIGOP_INTS = {
    int: 1, iint: 1, iiint: 1, oint: 1, oiint: 1, idotsint: 1
  };

  var RADICAL_SVG = '<svg class="m-rad-svg" viewBox="0 0 12 24" preserveAspectRatio="none"><path d="M0.5 14 L3.8 23 L10.5 0.7 L12 0.7" fill="none" stroke="currentColor" stroke-width="1.45" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>';

  function readOptionalScripts(s, i) {
    var sub = null, sup = null, forceLimits = null;
    var n = s.length;
    while (i < n) {
      var saved = i;
      while (i < n && s[i] === ' ') i++;
      if (s.slice(i, i + 7) === '\\limits' && (i + 7 >= n || !/[A-Za-z]/.test(s[i + 7]))) {
        forceLimits = true;
        i += 7;
        continue;
      }
      if (s.slice(i, i + 9) === '\\nolimits' && (i + 9 >= n || !/[A-Za-z]/.test(s[i + 9]))) {
        forceLimits = false;
        i += 9;
        continue;
      }
      if (i < n && s[i] === '_' && sub === null) {
        var rSub = readAtom(s, i + 1);
        sub = rSub[0];
        i = rSub[1];
        continue;
      }
      if (i < n && s[i] === '^' && sup === null) {
        var rSup = readAtom(s, i + 1);
        sup = rSup[0];
        i = rSup[1];
        continue;
      }
      i = saved;
      break;
    }
    return { sub: sub, sup: sup, forceLimits: forceLimits, next: i };
  }

  function splitMatrixRows(body) {
    var rows = [], cur = [], depth = 0, envDepth = 0, i = 0;
    while (i < body.length) {
      if (body.slice(i, i + 7) === '\\begin{') {
        envDepth++;
        cur.push('\\begin{');
        i += 7;
      } else if (body.slice(i, i + 5) === '\\end{') {
        envDepth = Math.max(0, envDepth - 1);
        cur.push('\\end{');
        i += 5;
      } else if (body[i] === '\\' && i + 1 < body.length && (body[i + 1] === '{' || body[i + 1] === '}')) {
        cur.push(body.slice(i, i + 2));
        i += 2;
      } else if (body[i] === '{') {
        depth++;
        cur.push('{');
        i++;
      } else if (body[i] === '}') {
        depth = Math.max(0, depth - 1);
        cur.push('}');
        i++;
      } else if (depth === 0 && envDepth === 0 && body.slice(i, i + 2) === '\\\\') {
        rows.push(cur.join('').trim());
        cur = [];
        i += 2;
        var mSp = /^\s*\[[^\]]*\]/.exec(body.slice(i));
        if (mSp) i += mSp[0].length;
      } else {
        cur.push(body[i]);
        i++;
      }
    }
    var tail = cur.join('').trim();
    if (tail) rows.push(tail);
    return rows;
  }

  function splitCells(row) {
    var cells = [], cur = [], depth = 0, envDepth = 0, i = 0;
    while (i < row.length) {
      if (row.slice(i, i + 7) === '\\begin{') {
        envDepth++;
        cur.push('\\begin{');
        i += 7;
      } else if (row.slice(i, i + 5) === '\\end{') {
        envDepth = Math.max(0, envDepth - 1);
        cur.push('\\end{');
        i += 5;
      } else if (row[i] === '\\' && i + 1 < row.length && '&{}'.indexOf(row[i + 1]) !== -1) {
        cur.push(row.slice(i, i + 2));
        i += 2;
      } else if (row[i] === '{') {
        depth++;
        cur.push('{');
        i++;
      } else if (row[i] === '}') {
        depth = Math.max(0, depth - 1);
        cur.push('}');
        i++;
      } else if (depth === 0 && envDepth === 0 && row[i] === '&') {
        cells.push(cur.join('').trim());
        cur = [];
        i++;
      } else {
        cur.push(row[i]);
        i++;
      }
    }
    cells.push(cur.join('').trim());
    return cells;
  }

  function findMatchingEnd(s, startIdx, env) {
    var beginTag = '\\begin{' + env + '}';
    var endTag = '\\end{' + env + '}';
    var depth = 1;
    var pos = startIdx;
    while (pos < s.length) {
      var nb = s.indexOf(beginTag, pos);
      var ne = s.indexOf(endTag, pos);
      if (ne === -1) return [s.length, s.length];
      if (nb !== -1 && nb < ne) {
        depth++;
        pos = nb + beginTag.length;
      } else {
        depth--;
        if (depth === 0) return [ne, ne + endTag.length];
        pos = ne + endTag.length;
      }
    }
    return [s.length, s.length];
  }

  function texToHtml(s, isDisplay) {
    if (!s) return '';
    // Prevent double-escaping pre-encoded &lt; / &gt; inside LaTeX math
    s = s.replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    var disp = !!isDisplay;
    var out = [];
    var i = 0;
    var n = s.length;
    while (i < n) {
      var ch = s[i];
      if (ch === '\\') {
        if (i + 1 < n && ',;:! |{}&%#_$'.indexOf(s[i + 1]) !== -1) {
          var nxt = s[i + 1];
          if (nxt === ',') out.push('<span class="m-thsp"></span>');
          else if (nxt === ';' || nxt === ':' || nxt === ' ') out.push('&nbsp;');
          else if (nxt === '!') { /* neg thin space */ }
          else if (nxt === '|') out.push('∥');
          else if (nxt === '&') out.push('&amp;');
          else if ('{}%#_'.indexOf(nxt) !== -1) out.push(nxt);
          else if (nxt === '$') out.push('&#36;');
          i += 2;
          continue;
        }
        if (i + 1 < n && s[i + 1] === '\\') {
          out.push('<br>');
          i += 2;
          var mSp = /^\s*\[[^\]]*\]/.exec(s.slice(i));
          if (mSp) i += mSp[0].length;
          continue;
        }
        var m = /^\\([A-Za-z]+)/.exec(s.slice(i));
        if (!m) {
          out.push(i + 1 < n ? escapeHtmlText(s[i + 1]) : '');
          i += 2;
          continue;
        }
        var cmd = m[1];
        i += m[0].length;

        if (cmd === 'displaystyle') { disp = true; continue; }
        if (cmd === 'textstyle') { disp = false; continue; }

        if (BIGOP_SYM_LIMITS[cmd] || BIGOP_WORD_LIMITS[cmd]) {
          var isWordOp = !!BIGOP_WORD_LIMITS[cmd];
          var sc = readOptionalScripts(s, i);
          i = sc.next;
          var symHtml = SYMBOLS[cmd];
          var symCls = isWordOp ? 'm-bigop-sym m-bigop-word' : 'm-bigop-sym';
          var useStack = (sc.forceLimits === true) || (disp && sc.forceLimits !== false);
          if (sc.sub !== null || sc.sup !== null) {
            var subH = sc.sub !== null ? texToHtml(sc.sub, false) : '';
            var supH = sc.sup !== null ? texToHtml(sc.sup, false) : '';
            if (useStack) {
              var topPart = sc.sup !== null
                ? '<span class="m-lim-top">' + supH + '</span>'
                : '<span class="m-lim-top m-lim-empty">&nbsp;</span>';
              var botPart = sc.sub !== null
                ? '<span class="m-lim-bot">' + subH + '</span>'
                : '<span class="m-lim-bot m-lim-empty">&nbsp;</span>';
              out.push('<span class="m-bigop-stack">' + topPart + '<span class="' + symCls + '">' + symHtml + '</span>' + botPart + '</span>');
            } else if (sc.sub !== null && sc.sup !== null) {
              out.push('<span class="m-bigop-inline"><span class="' + symCls + '">' + symHtml + '</span><span class="m-subsup"><span class="m-sup">' + supH + '</span><span class="m-sub">' + subH + '</span></span></span>');
            } else if (sc.sub !== null) {
              out.push('<span class="m-bigop-inline"><span class="' + symCls + '">' + symHtml + '</span><sub>' + subH + '</sub></span>');
            } else {
              out.push('<span class="m-bigop-inline"><span class="' + symCls + '">' + symHtml + '</span><sup>' + supH + '</sup></span>');
            }
          } else {
            out.push(isWordOp ? '<span class="m-op">' + symHtml + '</span>' : '<span class="m-bigop">' + symHtml + '</span>');
          }
          continue;
        }

        if (BIGOP_INTS[cmd]) {
          var scInt = readOptionalScripts(s, i);
          i = scInt.next;
          var intSym = SYMBOLS[cmd];
          if (scInt.sub !== null && scInt.sup !== null) {
            out.push('<span class="m-int-wrap"><span class="m-int-sym">' + intSym + '</span><span class="m-subsup"><span class="m-sup">' + texToHtml(scInt.sup, false) + '</span><span class="m-sub">' + texToHtml(scInt.sub, false) + '</span></span></span>');
          } else if (scInt.sub !== null) {
            out.push('<span class="m-int-wrap"><span class="m-int-sym">' + intSym + '</span><sub class="m-int-sub">' + texToHtml(scInt.sub, false) + '</sub></span>');
          } else if (scInt.sup !== null) {
            out.push('<span class="m-int-wrap"><span class="m-int-sym">' + intSym + '</span><sup class="m-int-sup">' + texToHtml(scInt.sup, false) + '</sup></span>');
          } else {
            out.push('<span class="m-int-sym">' + intSym + '</span>');
          }
          continue;
        }

        if (DELIM_CMDS[cmd]) {
          while (i < n && s[i] === ' ') i++;
          if (i < n) {
            if (s.slice(i, i + 2) === '\\{') { out.push('{'); i += 2; }
            else if (s.slice(i, i + 2) === '\\}') { out.push('}'); i += 2; }
            else if (s.slice(i, i + 2) === '\\|') { out.push('∥'); i += 2; }
            else if (s.slice(i, i + 7) === '\\langle') { out.push('⟨'); i += 7; }
            else if (s.slice(i, i + 7) === '\\rangle') { out.push('⟩'); i += 7; }
            else if (s.slice(i, i + 5) === '\\vert') { out.push('<span class="m-delim">|</span>'); i += 5; }
            else if (s.slice(i, i + 5) === '\\Vert') { out.push('<span class="m-delim">∥</span>'); i += 5; }
            else if (s.slice(i, i + 6) === '\\lvert') { out.push('<span class="m-delim">|</span>'); i += 6; }
            else if (s.slice(i, i + 6) === '\\rvert') { out.push('<span class="m-delim">|</span>'); i += 6; }
            else if (s.slice(i, i + 6) === '\\lVert') { out.push('<span class="m-delim">∥</span>'); i += 6; }
            else if (s.slice(i, i + 6) === '\\rVert') { out.push('<span class="m-delim">∥</span>'); i += 6; }
            else if (s.slice(i, i + 7) === '\\lfloor') { out.push('⌊'); i += 7; }
            else if (s.slice(i, i + 7) === '\\rfloor') { out.push('⌋'); i += 7; }
            else if (s.slice(i, i + 6) === '\\lceil') { out.push('⌈'); i += 6; }
            else if (s.slice(i, i + 6) === '\\rceil') { out.push('⌉'); i += 6; }
            else if (s[i] === '.') { i += 1; }
            else { out.push('<span class="m-delim">' + escapeHtmlText(s[i]) + '</span>'); i += 1; }
          }
          continue;
        }

        if (cmd === 'begin') {
          while (i < n && s[i] === ' ') i++;
          var envRes = readBrace(s, i);
          var env = envRes[0];
          i = envRes[1];
          var bounds = findMatchingEnd(s, i, env);
          var body = s.slice(i, bounds[0]);
          i = bounds[1];
          var barAfter = null;
          if (env === 'array') {
            body = body.replace(/^\s+/, '');
            if (body[0] === '{') {
              var specRes = readBrace(body, 0);
              var spec = specRes[0];
              body = body.slice(specRes[1]);
              if (spec.indexOf('|') !== -1) barAfter = spec.indexOf('|') - 1;
            }
          }
          var cellDisp = (env === 'aligned' || env === 'align' || env === 'align*');
          var rows = splitMatrixRows(body);
          var rowsHtml = [];
          for (var rIdx = 0; rIdx < rows.length; rIdx++) {
            var cells = splitCells(rows[rIdx]);
            var cellsHtml = [];
            for (var cIdx = 0; cIdx < cells.length; cIdx++) {
              var cls = (barAfter !== null && cIdx === barAfter) ? 'm-mat-cell m-bar' : 'm-mat-cell';
              cellsHtml.push('<span class="' + cls + '">' + texToHtml(cells[cIdx], cellDisp) + '</span>');
            }
            rowsHtml.push('<span class="m-mat-row">' + cellsHtml.join('') + '</span>');
          }
          var tbl = '<span class="m-mat-tbl">' + rowsHtml.join('') + '</span>';
          var envMap = {
            pmatrix: 'm-mat m-pmat',
            bmatrix: 'm-mat m-bmat',
            vmatrix: 'm-mat m-vmat',
            Bmatrix: 'm-mat m-Bmat',
            Vmatrix: 'm-mat m-Vmat',
            smallmatrix: 'm-mat m-smat',
            matrix: 'm-mat',
            cases: 'm-mat m-cases',
            dcases: 'm-mat m-cases',
            aligned: 'm-mat m-aligned',
            align: 'm-mat m-aligned',
            'align*': 'm-mat m-aligned'
          };
          var clsEnv = envMap[env] || 'm-mat';
          out.push('<span class="' + clsEnv + '">' + tbl + '</span>');
          continue;
        }

        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac' || cmd === 'cfrac') {
          while (i < n && s[i] === ' ') i++;
          var numRes = readAtom(s, i);
          var num = numRes[0]; i = numRes[1];
          while (i < n && s[i] === ' ') i++;
          var denRes = readAtom(s, i);
          var den = denRes[0]; i = denRes[1];
          var fCls = cmd === 'tfrac' ? 'm-frac m-tfrac' : 'm-frac';
          out.push('<span class="' + fCls + '"><span class="m-num">' + texToHtml(num, false) + '</span><span class="m-den">' + texToHtml(den, false) + '</span></span>');
          continue;
        }

        if (cmd === 'binom' || cmd === 'dbinom' || cmd === 'tbinom') {
          while (i < n && s[i] === ' ') i++;
          var bNumRes = readAtom(s, i);
          var bNum = bNumRes[0]; i = bNumRes[1];
          while (i < n && s[i] === ' ') i++;
          var bDenRes = readAtom(s, i);
          var bDen = bDenRes[0]; i = bDenRes[1];
          out.push('<span class="m-mat m-pmat m-binom"><span class="m-mat-tbl"><span class="m-mat-row"><span class="m-mat-cell">' + texToHtml(bNum, false) + '</span></span><span class="m-mat-row"><span class="m-mat-cell">' + texToHtml(bDen, false) + '</span></span></span></span>');
          continue;
        }

        if (cmd === 'pmod') {
          var pmRes = readAtom(s, i); i = pmRes[1];
          out.push(' (mod ' + texToHtml(pmRes[0], false) + ')');
          continue;
        }

        if (cmd === 'sqrt') {
          while (i < n && s[i] === ' ') i++;
          var idxHtml = '';
          if (i < n && s[i] === '[') {
            var endBr = s.indexOf(']', i + 1);
            if (endBr !== -1) {
              idxHtml = '<span class="m-sqrt-idx">' + texToHtml(s.slice(i + 1, endBr), false) + '</span>';
              i = endBr + 1;
            }
          }
          var sqRes = readAtom(s, i);
          i = sqRes[1];
          out.push('<span class="m-sqrt">' + idxHtml + '<span class="m-rad" aria-hidden="true">' + RADICAL_SVG + '</span><span class="m-radbody">' + texToHtml(sqRes[0], false) + '</span></span>');
          continue;
        }

        var atomRes;
        if (cmd === 'underline') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-ul">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'overline' || cmd === 'bar') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-ol">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'vec') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-vec">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'hat' || cmd === 'widehat') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-hat">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'dot') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-dot">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'ddot') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-ddot">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'tilde' || cmd === 'widetilde') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-tilde">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'mathbf' || cmd === 'textbf' || cmd === 'boldsymbol') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<strong>' + texToHtml(atomRes[0], false) + '</strong>');
          continue;
        }
        if (cmd === 'textit' || cmd === 'mathit') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<em>' + texToHtml(atomRes[0], false) + '</em>');
          continue;
        }
        if (cmd === 'text' || cmd === 'textrm' || cmd === 'mathsf' || cmd === 'mathtt') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-txt">' + escapeHtmlText(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'operatorname' || cmd === 'mathrm') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-op">' + escapeHtmlText(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'mathcal' || cmd === 'mathscr') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-cal">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'mathbb') {
          atomRes = readAtom(s, i); i = atomRes[1];
          var kBb = atomRes[0].trim();
          out.push(MATHBB[kBb] || escapeHtmlText(atomRes[0]));
          continue;
        }
        if (cmd === 'cancel') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-cancel">' + texToHtml(atomRes[0], false) + '</span>');
          continue;
        }
        if (cmd === 'stackrel' || cmd === 'overset') {
          var tRes = readAtom(s, i); i = tRes[1];
          var bRes = readAtom(s, i); i = bRes[1];
          out.push('<span class="m-stack"><span class="m-stacktop">' + texToHtml(tRes[0], false) + '</span><span class="m-stackbot">' + texToHtml(bRes[0], false) + '</span></span>');
          continue;
        }
        if (cmd === 'underset') {
          var ubRes = readAtom(s, i); i = ubRes[1];
          var utRes = readAtom(s, i); i = utRes[1];
          out.push('<span class="m-stack"><span class="m-stackbot">' + texToHtml(utRes[0], false) + '</span><span class="m-stacktop">' + texToHtml(ubRes[0], false) + '</span></span>');
          continue;
        }
        if (cmd === 'xrightarrow') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-xarr"><span class="m-xtop">' + texToHtml(atomRes[0], false) + '</span><span class="m-xline">───▶</span></span>');
          continue;
        }
        if (cmd === 'xleftarrow') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-xarr"><span class="m-xtop">' + texToHtml(atomRes[0], false) + '</span><span class="m-xline">◀───</span></span>');
          continue;
        }
        if (cmd === 'underbrace') {
          atomRes = readAtom(s, i); i = atomRes[1];
          var ubLbl = '';
          while (i < n && s[i] === ' ') i++;
          if (i < n && s[i] === '_') {
            var lblRes = readAtom(s, i + 1);
            ubLbl = lblRes[0]; i = lblRes[1];
          }
          out.push('<span class="m-ub"><span class="m-ubmain">' + texToHtml(atomRes[0], disp) + '</span><span class="m-ublbl">' + texToHtml(ubLbl, false) + '</span></span>');
          continue;
        }
        if (cmd === 'overbrace') {
          atomRes = readAtom(s, i); i = atomRes[1];
          var obLbl = '';
          while (i < n && s[i] === ' ') i++;
          if (i < n && s[i] === '^') {
            var obLblRes = readAtom(s, i + 1);
            obLbl = obLblRes[0]; i = obLblRes[1];
          }
          var obLblHtml = obLbl ? '<span class="m-oblbl">' + texToHtml(obLbl, false) + '</span>' : '';
          out.push('<span class="m-ob">' + obLblHtml + '<span class="m-obmain">' + texToHtml(atomRes[0], disp) + '</span></span>');
          continue;
        }
        if (cmd === 'boxed') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-boxed">' + texToHtml(atomRes[0], disp) + '</span>');
          continue;
        }
        if (cmd === 'color' || cmd === 'textcolor') {
          var colRes = readAtom(s, i); i = colRes[1];
          if (cmd === 'textcolor') {
            var bodyRes = readAtom(s, i); i = bodyRes[1];
            out.push('<span style="color:' + escapeHtmlText(colRes[0]) + '">' + texToHtml(bodyRes[0], false) + '</span>');
          }
          continue;
        }
        if (cmd === 'phantom' || cmd === 'hspace' || cmd === 'vspace') {
          atomRes = readAtom(s, i); i = atomRes[1];
          if (cmd === 'hspace') out.push('&nbsp;');
          continue;
        }
        if (cmd === 'not') {
          while (i < n && s[i] === ' ') i++;
          if (s.slice(i, i + 6) === '\\equiv') { out.push('≢'); i += 6; }
          else if (i < n && s[i] === '=') { out.push('≠'); i += 1; }
          else if (s.slice(i, i + 3) === '\\in') { out.push('∉'); i += 3; }
          else out.push('¬');
          continue;
        }
        if (cmd === 'multimap' || cmd === 'fcorr' || cmd === 'circbullet') {
          out.push('<span class="m-fcorr">∘─●</span>');
          continue;
        }
        if (cmd === 'rcorr') {
          out.push('<span class="m-fcorr">●─∘</span>');
          continue;
        }
        if (Object.prototype.hasOwnProperty.call(SYMBOLS, cmd)) {
          out.push(SYMBOLS[cmd]);
          // Consume command-terminating space after \nabla and \partial when directly followed by an identifier (so \nabla f -> ∇f, \partial x -> ∂x)
          if ((cmd === 'nabla' || cmd === 'partial') && i < n && s[i] === ' ') {
            var nextCh = i + 1 < n ? s[i + 1] : '';
            if (/[A-Za-z0-9(\[{]/.test(nextCh) || (nextCh === '\\' && /^\\(?:mathbf|vec|hat|bar|tilde|overline|underline|mathcal|mathbb|alpha|beta|gamma|delta|epsilon|varepsilon|theta|lambda|mu|nu|xi|pi|rho|sigma|tau|phi|varphi|psi|omega|Omega|Phi|Psi|Gamma|Delta|Theta|Lambda|Sigma|Pi|Xi|ell|partial)\b/.test(s.slice(i + 1)))) {
              i++;
            }
          }
          continue;
        }
        out.push(cmd);
        continue;
      } else if (ch === '^' || ch === '_') {
        var scAny = readOptionalScripts(s, i);
        i = scAny.next;
        if (scAny.sub !== null && scAny.sup !== null) {
          out.push('<span class="m-subsup"><span class="m-sup">' + texToHtml(scAny.sup, false) + '</span><span class="m-sub">' + texToHtml(scAny.sub, false) + '</span></span>');
        } else if (scAny.sup !== null) {
          out.push('<sup>' + texToHtml(scAny.sup, false) + '</sup>');
        } else if (scAny.sub !== null) {
          out.push('<sub>' + texToHtml(scAny.sub, false) + '</sub>');
        }
        continue;
      } else if (ch === '{') {
        var bInner = readBrace(s, i); i = bInner[1];
        out.push(texToHtml(bInner[0], disp));
        continue;
      } else if (ch === '-') {
        out.push('−');
        i++;
        continue;
      } else if (ch === '<') {
        out.push('&lt;');
        i++;
        continue;
      } else if (ch === '>') {
        out.push('&gt;');
        i++;
        continue;
      } else if (ch === '&') {
        out.push('&amp;');
        i++;
        continue;
      } else {
        out.push(ch);
        i++;
      }
    }
    return out.join('');
  }

  function addSentenceGaps(htmlStr) {
    // Clearly separate a sentence-ending period after inline math from a following inline math expression
    return htmlStr.replace(/(<\/span>)\.[ \t]+((?:<(?:strong|em)>)?<span class="m-inline">)/g, '$1.<span class="m-sent-gap"></span>$2');
  }

  function convertHtml(htmlStr) {
    if (!htmlStr || typeof htmlStr !== 'string') return htmlStr;
    var rendered = htmlStr.replace(/\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$|\\\(([\s\S]+?)\\\)/g, function (_, disp1, disp2, inl) {
      if (disp1 !== undefined) return '<div class="m-disp">' + texToHtml(disp1, true) + '</div>';
      if (disp2 !== undefined) return '<div class="m-disp">' + texToHtml(disp2, true) + '</div>';
      return '<span class="m-inline">' + texToHtml(inl, false) + '</span>';
    });
    return addSentenceGaps(rendered);
  }

  function renderMathInElement(rootEl) {
    if (!rootEl || typeof document === 'undefined') return;
    var mathRe = /\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$|\\\(([\s\S]+?)\\\)/;
    if (!mathRe.test(rootEl.textContent || '')) return;
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) {
      var p = node.parentNode;
      if (!p) continue;
      var tag = p.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'PRE' || tag === 'TEXTAREA') continue;
      if (p.closest && p.closest('.m-inline, .m-disp')) continue;
      if (mathRe.test(node.nodeValue)) nodes.push(node);
    }
    for (var k = 0; k < nodes.length; k++) {
      var txtNode = nodes[k];
      var val = txtNode.nodeValue;
      var esc = val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      var span = document.createElement('span');
      var htmlOut = esc.replace(/\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$|\\\(([\s\S]+?)\\\)/g, function (_, d1, d2, inl) {
        var raw = d1 !== undefined ? d1 : (d2 !== undefined ? d2 : inl);
        raw = raw.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
        if (d1 !== undefined || d2 !== undefined) return '<div class="m-disp">' + texToHtml(raw, true) + '</div>';
        return '<span class="m-inline">' + texToHtml(raw, false) + '</span>';
      });
      span.innerHTML = addSentenceGaps(htmlOut);
      var frag = document.createDocumentFragment();
      while (span.firstChild) frag.appendChild(span.firstChild);
      if (txtNode.parentNode) txtNode.parentNode.replaceChild(frag, txtNode);
    }
  }

  global.RWTHMath = {
    texToHtml: texToHtml,
    convertHtml: convertHtml
  };
  global.renderMathInElement = renderMathInElement;
})(window);
