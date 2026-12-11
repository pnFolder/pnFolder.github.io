// Подсветка кода: Java, Kotlin, JavaScript, JSON, Bash. Токены: комментарии, строки, аннотации, ключевые слова, типы, числа, вызовы методов.
(function () {
  const KW = {
    java: 'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch synchronized this throw throws try void volatile while var record sealed permits yield',
    kotlin: 'as break class continue do else for fun if in interface is null object package return super this throw try typealias val var when while override open abstract data sealed companion suspend private public internal protected import by init lateinit const inline',
    js: 'async await break case catch class const continue default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while yield',
    json: '', bash: 'if then else elif fi for while do done case esac function in export echo cd sudo',
  };
  const ALIAS = { java: 'java', kt: 'kotlin', kotlin: 'kotlin', js: 'js', javascript: 'js', ts: 'js', json: 'json', bash: 'bash', sh: 'bash', shell: 'bash', console: 'bash' };
  const LIT = new Set(['true', 'false', 'null', 'undefined']);
  window.highlightCode = (lang, text) => {
    const l = ALIAS[String(lang).toLowerCase()]; if (!l) return null;
    const kw = new Set(KW[l].split(' ')), out = document.createDocumentFragment();
    const hash = l === 'bash';
    const re = new RegExp([
      hash ? '(#.*)' : '(\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)',               // 1 комментарий
      '("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\.|[^`\\\\])*`)', // 2 строка
      '(@[A-Za-z_][\\w.]*)',                                           // 3 аннотация
      '(\\b\\d[\\d_]*(?:\\.\\d+)?[fFdDlL]?\\b|\\b0x[0-9a-fA-F]+\\b)',  // 4 число
      '([A-Za-z_$][\\w$]*)',                                           // 5 слово
      hash ? '(--?[a-z][\\w-]*)' : '()',                                // 6 флаг
    ].join('|'), 'g');
    const put = (c, s) => { if (!c) out.append(s); else { const e = document.createElement('span'); e.className = 't-' + c; e.textContent = s; out.append(e); } };
    let i = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > i) put('', text.slice(i, m.index));
      const s = m[0]; i = m.index + s.length;
      if (m[1]) put('com', s); else if (m[2]) put(l === 'json' && /^\s*:/.test(text.slice(i)) ? 'key' : 'str', s);
      else if (m[3]) put('ann', s); else if (m[4]) put('num', s);
      else if (m[5]) {
        const next = text.slice(i).match(/^\s*(\()/), prev = text[m.index - 1];
        if (kw.has(s)) put('kw', s); else if (LIT.has(s)) put('lit', s);
        else if (/^[A-Z]/.test(s) && !/^[A-Z0-9_]+$/.test(s)) put('type', s);
        else if (/^[A-Z][A-Z0-9_]+$/.test(s)) put('const', s);
        else if (next) put('fn', s); else if (prev === '.') put('prop', s); else put('', s);
      } else if (m[6]) put('flag', s); else put('', s);
      if (!s) re.lastIndex++;
    }
    if (i < text.length) put('', text.slice(i));
    return out;
  };
})();
