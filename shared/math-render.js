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
    cdot: '·', times: '×', div: '÷', pm: '±', mp: '∓',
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

  var MATHBB = { R: 'ℝ', C: 'ℂ', Z: 'ℤ', N: 'ℕ', Q: 'ℚ', P: 'ℙ', E: '𝔼', D: '𝔻', B: '𝔹', K: '𝕂', F: '𝔽', S: '𝕊' };

  var DELIM_CMDS = {
    left: 1, right: 1, middle: 1, Bigg: 1, Big: 1, bigg: 1, big: 1,
    Bigl: 1, Bigr: 1, bigl: 1, bigr: 1, Biggl: 1, Biggr: 1,
    bigm: 1, Bigm: 1, biggm: 1, Biggm: 1
  };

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

  function texToHtml(s) {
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
          var rows = splitMatrixRows(body);
          var rowsHtml = [];
          for (var rIdx = 0; rIdx < rows.length; rIdx++) {
            var cells = splitCells(rows[rIdx]);
            var tds = [];
            for (var cIdx = 0; cIdx < cells.length; cIdx++) {
              var cls = (barAfter !== null && cIdx === barAfter) ? ' class="m-bar"' : '';
              tds.push('<td' + cls + '>' + texToHtml(cells[cIdx]) + '</td>');
            }
            rowsHtml.push('<tr>' + tds.join('') + '</tr>');
          }
          var tbl = '<table class="m-mat-tbl">' + rowsHtml.join('') + '</table>';
          var envMap = {
            pmatrix: 'm-mat m-pmat',
            bmatrix: 'm-mat m-bmat',
            vmatrix: 'm-mat m-bmat',
            cases: 'm-mat m-cases',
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
          out.push('<span class="' + fCls + '"><span class="m-num">' + texToHtml(num) + '</span><span class="m-den">' + texToHtml(den) + '</span></span>');
          continue;
        }

        if (cmd === 'binom' || cmd === 'dbinom' || cmd === 'tbinom') {
          while (i < n && s[i] === ' ') i++;
          var bNumRes = readAtom(s, i);
          var bNum = bNumRes[0]; i = bNumRes[1];
          while (i < n && s[i] === ' ') i++;
          var bDenRes = readAtom(s, i);
          var bDen = bDenRes[0]; i = bDenRes[1];
          out.push('<span class="m-mat m-pmat"><table class="m-mat-tbl"><tr><td>' + texToHtml(bNum) + '</td></tr><tr><td>' + texToHtml(bDen) + '</td></tr></table></span>');
          continue;
        }

        if (cmd === 'pmod') {
          var pmRes = readAtom(s, i); i = pmRes[1];
          out.push(' (mod ' + texToHtml(pmRes[0]) + ')');
          continue;
        }

        if (cmd === 'sqrt') {
          while (i < n && s[i] === ' ') i++;
          var idxHtml = '';
          if (i < n && s[i] === '[') {
            var endBr = s.indexOf(']', i + 1);
            if (endBr !== -1) {
              idxHtml = '<sup style="font-size:0.72em;margin-right:-2px">' + texToHtml(s.slice(i + 1, endBr)) + '</sup>';
              i = endBr + 1;
            }
          }
          var sqRes = readAtom(s, i);
          i = sqRes[1];
          out.push('<span class="m-sqrt">' + idxHtml + '<span class="m-rad">√</span><span class="m-radbody">' + texToHtml(sqRes[0]) + '</span></span>');
          continue;
        }

        var atomRes;
        if (cmd === 'underline') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-ul">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'overline' || cmd === 'bar') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-ol">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'vec') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-vec">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'hat' || cmd === 'widehat') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-hat">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'dot') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-dot">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'ddot') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-ddot">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'tilde' || cmd === 'widetilde') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-tilde">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'mathbf' || cmd === 'textbf') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<strong>' + texToHtml(atomRes[0]) + '</strong>');
          continue;
        }
        if (cmd === 'textit' || cmd === 'mathit') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<em>' + texToHtml(atomRes[0]) + '</em>');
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
          out.push('<span class="m-cal">' + texToHtml(atomRes[0]) + '</span>');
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
          out.push('<span class="m-cancel">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'stackrel' || cmd === 'overset') {
          var tRes = readAtom(s, i); i = tRes[1];
          var bRes = readAtom(s, i); i = bRes[1];
          out.push('<span class="m-stack"><span class="m-stacktop">' + texToHtml(tRes[0]) + '</span><span class="m-stackbot">' + texToHtml(bRes[0]) + '</span></span>');
          continue;
        }
        if (cmd === 'underset') {
          var ubRes = readAtom(s, i); i = ubRes[1];
          var utRes = readAtom(s, i); i = utRes[1];
          out.push('<span class="m-stack"><span class="m-stackbot">' + texToHtml(utRes[0]) + '</span><span class="m-stacktop">' + texToHtml(ubRes[0]) + '</span></span>');
          continue;
        }
        if (cmd === 'xrightarrow') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-xarr"><span class="m-xtop">' + texToHtml(atomRes[0]) + '</span><span class="m-xline">───▶</span></span>');
          continue;
        }
        if (cmd === 'xleftarrow') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-xarr"><span class="m-xtop">' + texToHtml(atomRes[0]) + '</span><span class="m-xline">◀───</span></span>');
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
          out.push('<span class="m-ub"><span class="m-ubmain">' + texToHtml(atomRes[0]) + '</span><span class="m-ublbl">' + texToHtml(ubLbl) + '</span></span>');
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
          var obLblHtml = obLbl ? '<span class="m-oblbl">' + texToHtml(obLbl) + '</span>' : '';
          out.push('<span class="m-ob">' + obLblHtml + '<span class="m-obmain">' + texToHtml(atomRes[0]) + '</span></span>');
          continue;
        }
        if (cmd === 'boxed') {
          atomRes = readAtom(s, i); i = atomRes[1];
          out.push('<span class="m-boxed">' + texToHtml(atomRes[0]) + '</span>');
          continue;
        }
        if (cmd === 'color' || cmd === 'textcolor') {
          var colRes = readAtom(s, i); i = colRes[1];
          if (cmd === 'textcolor') {
            var bodyRes = readAtom(s, i); i = bodyRes[1];
            out.push('<span style="color:' + escapeHtmlText(colRes[0]) + '">' + texToHtml(bodyRes[0]) + '</span>');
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
          continue;
        }
        out.push(cmd);
        continue;
      } else if (ch === '^') {
        var supRes = readAtom(s, i + 1); i = supRes[1];
        out.push('<sup>' + texToHtml(supRes[0]) + '</sup>');
        continue;
      } else if (ch === '_') {
        var subRes = readAtom(s, i + 1); i = subRes[1];
        out.push('<sub>' + texToHtml(subRes[0]) + '</sub>');
        continue;
      } else if (ch === '{') {
        var bInner = readBrace(s, i); i = bInner[1];
        out.push(texToHtml(bInner[0]));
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

  function convertHtml(htmlStr) {
    if (!htmlStr || typeof htmlStr !== 'string') return htmlStr;
    return htmlStr.replace(/\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$|\\\(([\s\S]+?)\\\)/g, function (_, disp1, disp2, inl) {
      if (disp1 !== undefined) return '<div class="m-disp">' + texToHtml(disp1) + '</div>';
      if (disp2 !== undefined) return '<div class="m-disp">' + texToHtml(disp2) + '</div>';
      return '<span class="m-inline">' + texToHtml(inl) + '</span>';
    });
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
      span.innerHTML = esc.replace(/\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$|\\\(([\s\S]+?)\\\)/g, function (_, d1, d2, inl) {
        var raw = d1 !== undefined ? d1 : (d2 !== undefined ? d2 : inl);
        raw = raw.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
        if (d1 !== undefined || d2 !== undefined) return '<div class="m-disp">' + texToHtml(raw) + '</div>';
        return '<span class="m-inline">' + texToHtml(raw) + '</span>';
      });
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
