// Умное оформление обычного текста: страницы из одного списка (требования, ограничения), строки «Слово: пояснение», пути «/npc → NPC → …», разделы-карточки с иконками.
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const P = {
    server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.500 5l-3 14"/>',
    plugin: '<path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4H4a2 2 0 1 1 0-4h2V6h4z"/>',
    book: '<path d="M5 4h13a1 1 0 0 1 1 1v14H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM4 17a2 2 0 0 1 2-2h13"/>',
    download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
    warn: '<path d="M12 4 3 20h18zM12 10v4M12 17h.01"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>',
    click: '<path d="M9 3v3M4.500 6.500l2 2M3 12h3M13 13l7 2.500-3 1.500-1.500 3z"/>',
    cart: '<circle cx="9" cy="20" r="1.500"/><circle cx="18" cy="20" r="1.500"/><path d="M3 4h2.500l2.200 11h11l2-8H7"/>',
    text: '<path d="M5 6h14M12 6v13M9 19h6"/>',
    eye: '<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    term: '<path d="m5 8 5 4-5 4M12 17h7"/>',
    shield: '<path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6z"/>',
    shapes: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><circle cx="17" cy="7.500" r="3.500"/><path d="m7.500 14 4 6h-8z"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    stand: '<path d="M12 3v18M7 21h10M6 8l6-3 6 3"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500 18 18M18 6l-2.500 2.500M8.500 15.500 6 18"/>',
  };
  const RULES = [
    [/экипир|брон|шлем|защит|предмет/, 'shield'], [/стойк/, 'stand'], [/\bтип|вид моба|моб/, 'shapes'], [/свойств|параметр|смещен|поз[аы]/, 'sliders'], [/копирован|клон|дублир/, 'copy'], [/слежен|видим|дальност/, 'eye'],
    [/сервер|paper|spigot|velocity|bungee|purpur|folia|proxy/, 'server'], [/java|jdk|kotlin|gradle/, 'code'], [/библиотек|library/, 'book'], [/плагин|plugin|packetevents/, 'plugin'],
    [/скача|загруз|положите|поставьте|установ/, 'download'], [/прав[оа]|permission|доступ/, 'key'], [/огранич|нельзя|не работает|ошибк|опасн|мощн/, 'warn'],
    [/клик|действи|нажат/, 'click'], [/торгов|цен|сделк|товар/, 'cart'], [/голограмм|текст|надпис/, 'text'], [/видим|внешност|скин|вид\b/, 'eye'], [/скорост|удобств|быстр/, 'bolt'],
    [/игрок|ник|npc/, 'user'], [/команд|консол/, 'term'], [/настро|конфиг|файл|параметр/, 'gear'],
  ];
  const icon = (text, fallback) => { const t = (text || '').toLowerCase(); const r = RULES.find(x => x[0].test(t)); return r ? r[1] : (fallback || 'spark'); };
  const svg = name => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || P.spark) + '</svg>';
  window.pnIcon = (text, fallback) => svg(icon(text, fallback));

  // Страница из одного списка: карточки с иконками.
  function listPage(root, title) {
    const body = [...root.children].filter(n => !n.matches('.kicker, h1, .lead, .next, .progress'));
    const lists = body.filter(n => n.tagName === 'UL');
    if (lists.length !== 1 || body.some(n => n !== lists[0] && n.tagName !== 'P' && n.tagName !== 'DIV')) return;
    const ul = lists[0], limits = /огранич|известн|проблем|важно/i.test(title), reqs = /требован|совместим|зависим/i.test(title);
    if (!limits && !reqs && ul.children.length < 2) return;
    ul.classList.add('cardlist'); if (limits) ul.classList.add('warnlist');
    [...ul.children].forEach((li, i) => {
      const ic = el('span', 'cico'); ic.innerHTML = svg(limits ? 'warn' : icon(li.textContent, 'check'));
      const body = el('div', 'cbody'); while (li.firstChild) body.append(li.firstChild); li.append(ic, body);
      if (limits) {   // первая фраза как заголовок карточки
        const t = body.firstChild; if (t && t.nodeType === 3) { const m = /^(.{12,110}?[.:])\s+(\S[\s\S]*)$/.exec(t.textContent); if (m) { const h = el('b', 'chead', m[1]); t.textContent = m[2]; body.prepend(h, document.createElement('br')); } }
      }
    });
  }
  // Перечисление через запятую в первом предложении превращаем в плашки-теги.
  function pillify(dd) {
    const html = dd.innerHTML; let depth = 0, tag = false, end = -1;
    for (let i = 0; i < html.length; i++) { const c = html[i]; if (c === '<') tag = true; else if (c === '>') tag = false; else if (!tag) { if (c === '(' || c === '«') depth++; else if (c === ')' || c === '»') depth--; else if (c === '.' && depth <= 0 && (html[i + 1] === ' ' || i === html.length - 1) && !/\d/.test(html[i - 1] || '')) { end = i; break; } } }
    const head = end < 0 ? html : html.slice(0, end), rest = end < 0 ? '' : html.slice(end + 1).trim();
    const parts = []; let cur = ''; depth = 0; tag = false;
    for (const c of head) { if (c === '<') tag = true; else if (c === '>') tag = false; if (!tag) { if (c === '(' || c === '«') depth++; if (c === ')' || c === '»') depth--; } if (c === ',' && depth <= 0 && !tag) { parts.push(cur.trim()); cur = ''; } else cur += c; }
    parts.push(cur.trim());
    const text = x => { const d = document.createElement('div'); d.innerHTML = x; return d.textContent; };
    if (parts.length < 3 || parts.some(x => !x || text(x).length > 60)) return;
    dd.innerHTML = '<div class="pills">' + parts.map(x => `<span>${x}</span>`).join('') + '</div>' + (rest ? `<p class="drest">${rest}</p>` : '');
  }
  // «Слово: пояснение» подряд (2 и больше) = таблица определений.
  function defs(root) {
    const re = /^([A-Za-zА-Яа-яЁё][^:.→/]{1,26}):\s/, isDef = n => n && n.tagName === 'P' && n.firstChild && n.firstChild.nodeType === 3 && re.test(n.firstChild.textContent);
    const kids = [...root.children];
    for (let i = 0; i < kids.length; i++) {
      if (!isDef(kids[i])) continue;
      const run = []; for (let j = i; isDef(kids[j]); j++) run.push(kids[j]);
      i += run.length - 1; if (run.length < 2) continue;
      const box = el('div', 'defs'); run[0].before(box);
      run.forEach(p => { const m = re.exec(p.firstChild.textContent); p.firstChild.textContent = p.firstChild.textContent.slice(m[0].length); const row = el('div', 'def'); row.append(el('span', 'dt', m[1]), (() => { const d = el('div', 'dd'); while (p.firstChild) d.append(p.firstChild); pillify(d); return d; })()); box.append(row); p.remove(); });
    }
  }
  // «/npc → NPC → «Действия»» превращаем в цепочку шагов.
  function crumbs(root) {
    root.querySelectorAll(':scope > p').forEach(p => {
      const html = p.innerHTML, k = html.search(/\.(\s|$)/), head = k < 0 ? html : html.slice(0, k), rest = k < 0 ? '' : html.slice(k + 1);
      if ((head.match(/ → /g) || []).length < 1 || /<a /.test(head) || head.length > 160) return;
      const bar = head.split(' → ').map(x => `<span>${x}</span>`).join('<i>›</i>');
      p.innerHTML = `<span class="crumbs">${bar}</span>` + (rest ? `<span class="after">${rest.trim()}</span>` : ''); p.classList.add('hascrumbs');
    });
  }
  // Каждый раздел (заголовок h3 и всё до следующего) — карточка с иконкой.
  function sections(root) {
    const heads = [...root.children].filter(n => n.tagName === 'H3');
    if (heads.length < 2) return;
    heads.forEach(h => {
      const sec = el('section', 'sec'), head = el('header'), ic = el('span', 'cico'); ic.innerHTML = svg(icon(h.textContent));
      h.before(sec); const items = []; for (let n = h.nextElementSibling; n && !/^H[23]$/.test(n.tagName) && !n.matches('.next, .sec'); n = n.nextElementSibling) items.push(n);
      head.append(ic, h); sec.append(head, ...items);
    });
  }
  // Клавиши и кнопки мыши в тексте (ЛКМ, Shift+ПКМ, Q, Tab) рисуем как клавиши.
  function keys(root) {
    const re = /(?:(?:Shift|Ctrl|Alt)\+)*(?:ЛКМ|ПКМ|СКМ|Shift\+(?:левый|правый)|Shift|Ctrl|Alt|Tab|Enter|Esc|F\d{1,2})(?![\wА-Яа-яё])|(?<![\wА-Яа-яё])Q(?![\wА-Яа-яё])/g;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('code, pre, a, kbd, h1, h2, h3, h4, button, .crumbs, .dt, .tt, script, style') ? NodeFilter.FILTER_REJECT : re.test(n.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      re.lastIndex = 0; const t = n.textContent, f = document.createDocumentFragment(); let i = 0, m;
      while ((m = re.exec(t))) { f.append(t.slice(i, m.index)); const k = el('kbd', null, m[0].split('+').join(' + ')); f.append(k); i = m.index + m[0].length; }
      f.append(t.slice(i)); n.replaceWith(f);
    });
  }
  window.smartContent = root => {
    const h1 = root.querySelector(':scope > h1'); if (!h1) return;
    listPage(root, h1.textContent); defs(root); crumbs(root); sections(root); keys(root);
    // страница из одного-двух абзацев — информационная плашка
    const body = [...root.children].filter(n => !n.matches('.kicker, h1, .lead, .next'));
    if (body.length && body.length <= 2 && body.every(n => n.tagName === 'P')) body.forEach(n => n.classList.add('infocard'));
  };
})();
