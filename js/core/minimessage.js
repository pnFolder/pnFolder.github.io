// Показывает настоящие тексты плагина так, как их увидит игрок: цвета, градиенты, жирный, подсказки при наведении.
// Это MiniMessage в упрощённом виде: нужного плагину хватает, остальные теги выводятся как обычный текст.
(function (global) {
  const NAMED = { black:'#000000', dark_blue:'#0000AA', dark_green:'#00AA00', dark_aqua:'#00AAAA', dark_red:'#AA0000', dark_purple:'#AA00AA',
    gold:'#FFAA00', gray:'#AAAAAA', dark_gray:'#555555', blue:'#5555FF', green:'#55FF55', aqua:'#55FFFF', red:'#FF5555', light_purple:'#FF55FF',
    yellow:'#FFFF55', white:'#FFFFFF' };
  const FLAGS = { bold:'b', b:'b', italic:'i', i:'i', em:'i', underlined:'u', u:'u', strikethrough:'s', st:'s', obfuscated:'o', obf:'o' };

  /** Значение строки из файла настроек: снимает кавычки YAML. */
  function unquote(s) {
    s = s.trim();
    if (s.startsWith("'") && s.endsWith("'") && s.length > 1) return s.slice(1, -1).replace(/''/g, "'");
    if (s.startsWith('"') && s.endsWith('"') && s.length > 1) return s.slice(1, -1).replace(/\\"/g, '"');
    return s;
  }
  /** Строки сообщения: одна строка или список. */
  function lines(node) {
    if (node.kind === 'scalar') return [unquote(node.head)];
    if (node.kind !== 'list') return [];
    return node.body.split('\n').filter(l => /^\s*-\s?/.test(l)).map(l => unquote(l.replace(/^\s*-\s?/, '')));
  }

  function hexToRgb(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
  function mix(stops, t) {
    if (stops.length === 1) return stops[0];
    const pos = t * (stops.length - 1), i = Math.min(Math.floor(pos), stops.length - 2), f = pos - i;
    const a = hexToRgb(stops[i]), b = hexToRgb(stops[i + 1]);
    return '#' + a.map((x, k) => Math.round(x + (b[k] - x) * f).toString(16).padStart(2, '0')).join('');
  }
  function colorOf(name) {
    name = name.toLowerCase();
    return /^#[0-9a-f]{6}$/.test(name) ? name : NAMED[name] || null;
  }

  function scan(src, from) { // конец тега, начатого в from, с учётом кавычек в аргументах
    let quote = null;
    for (let j = from + 1; j < src.length; j++) {
      const c = src[j];
      if (quote) { if (c === quote) quote = null; }
      else if ((c === "'" || c === '"') && src[j - 1] === ':') quote = c;
      else if (c === '>') return j;
      else if (c === '<') return -1;
    }
    return -1;
  }

  function parse(src) {
    const segs = [], stack = [];
    const style = () => { const s = {}; for (const e of stack) Object.assign(s, e.style || {}); return s; };
    const push = text => { if (text) segs.push({ text, style: style() }); };
    let buf = '';
    for (let i = 0; i < src.length; ) {
      if (src[i] !== '<') { buf += src[i++]; continue; }
      const end = scan(src, i);
      const body = end < 0 ? null : src.slice(i + 1, end);
      const m = body && /^(\/?)(#[0-9a-fA-F]{6}|[a-z_]+)(?::([\s\S]*))?$/.exec(body);
      const name = m && m[2].toLowerCase(), closing = m && m[1] === '/';
      const known = m && (name.startsWith('#') || NAMED[name] || FLAGS[name] || ['color', 'colour', 'c', 'gradient', 'reset', 'newline', 'br', 'click', 'hover', 'font', 'key', 'lang'].includes(name));
      if (!known) { buf += src[i++]; continue; }
      push(buf); buf = '';
      i = end + 1;
      if (closing) {
        let k = stack.length - 1; while (k >= 0 && stack[k].name !== name) k--;
        if (k >= 0) {
          const e = stack.splice(k)[0];
          if (e.gradient) applyGradient(segs, e);
        }
        continue;
      }
      const arg = m[3];
      if (name === 'newline' || name === 'br') { segs.push({ br: true }); continue; }
      if (name === 'reset') { stack.length = 0; continue; }
      if (name === 'gradient') { stack.push({ name, gradient: (arg || '#ffffff:#ffffff').split(':').map(c => colorOf(c) || '#ffffff'), from: segs.length }); continue; }
      if (name === 'color' || name === 'colour' || name === 'c') { stack.push({ name, style: { color: colorOf(arg || '') } }); continue; }
      if (name.startsWith('#')) { stack.push({ name, style: { color: name } }); continue; }
      if (NAMED[name]) { stack.push({ name, style: { color: NAMED[name] } }); continue; }
      if (FLAGS[name]) { stack.push({ name, style: { [FLAGS[name]]: true } }); continue; }
      if (name === 'hover') { const t = /^show_text:([\s\S]*)$/.exec(arg || ''); stack.push({ name, style: { hover: t ? hoverText(unquote(t[1])) : null } }); continue; }
      stack.push({ name, style: {} });
    }
    push(buf);
    while (stack.length) { const e = stack.pop(); if (e.gradient) applyGradient(segs, e); }
    return segs;
  }
  function hoverText(s) { return s.replace(/<newline>|<br>/g, '\n').replace(/<[^>]*>/g, '').replace(/\n\s+/g, '\n').trim(); }

  function applyGradient(segs, e) {
    const part = segs.splice(e.from), chars = part.filter(s => !s.br).reduce((n, s) => n + [...s.text].length, 0);
    let at = 0; const out = [];
    for (const s of part) {
      if (s.br) { out.push(s); continue; }
      if (s.style.color) { out.push(s); at += [...s.text].length; continue; }
      for (const ch of s.text) { out.push({ text: ch, style: Object.assign({}, s.style, { color: mix(e.gradient, chars < 2 ? 0 : at / (chars - 1)) }) }); at++; }
    }
    segs.push(...out);
  }

  /** Подставляет {имя}: неизвестные остаются как есть. */
  function fill(text, vars) { return text.replace(/\{(\w+)\}/g, (all, k) => (k in vars ? vars[k] : all)); }

  function toDom(text, vars) {
    const frag = document.createDocumentFragment();
    for (const s of parse(fill(text.replace(/^\[message\]\s?/, ''), vars || {}))) {
      if (s.br) { frag.append(document.createElement('br')); continue; }
      const e = document.createElement('span'); e.textContent = s.text;
      const st = s.style;
      if (st.color) e.style.color = st.color;
      if (st.b) e.style.fontWeight = '700';
      if (st.i) e.style.fontStyle = 'italic';
      if (st.u || st.s) e.style.textDecoration = [st.u ? 'underline' : '', st.s ? 'line-through' : ''].join(' ');
      if (st.hover) { e.title = st.hover; e.className = 'hov'; }
      frag.append(e);
    }
    return frag;
  }
  global.MiniMessage = { lines, toDom, unquote };
})(window);
