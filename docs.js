// Оболочка документации: страницы из pages.js, живые куски настроек и сообщений из defaults.js, подсказки при наведении.
(function () {
  const trees = {};
  const tree = file => trees[file] || (trees[file] = index(YamlTree.load(window.PNAUTH_DEFAULTS[file].text)));
  function index(t) {
    t.byPath = new Map(); t.byLine = new Map();
    (function walk(nodes) { for (const n of nodes) { t.byPath.set(n.path, n); t.byLine.set(n.start, n); if (n.children) walk(n.children); } })(t.root);
    return t;
  }
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ---------- подсказки ---------- */
  function kindOf(n) {
    if (n.kind === 'section') return 'раздел';
    if (n.kind === 'list') return 'список';
    if (n.kind === 'block') return 'текст в несколько строк';
    const v = n.head;
    if (/^(true|false)$/.test(v)) return 'включить или выключить';
    if (/^-?\d+$/.test(v)) return 'число';
    if (/^\d+(ms|s|m|h|d)$/.test(v)) return 'время: 500ms, 10s, 5m, 1h, 1d';
    return 'текст';
  }
  function defaultOf(n) {
    if (n.kind === 'section') return null;
    const v = n.kind === 'scalar' ? n.head : n.body.split('\n').map(s => s.trim()).filter(Boolean).join('  ');
    return v === '' ? '(пусто)' : v;
  }
  const tip = document.getElementById('tip');
  function showTip(target, event) {
    const n = tree(target.dataset.f).byPath.get(target.dataset.p); if (!n) return;
    tip.replaceChildren(el('b', null, n.path));
    const text = n.comment.length ? n.comment.join('\n') : (n.path.startsWith('messages') ? 'Текст сообщения для игрока. Его можно переписать: оформление как в MiniMessage.' : 'Отдельного описания нет.');
    const d = el('div', null, text); d.style.whiteSpace = 'pre-wrap'; tip.append(d, el('span', 't', kindOf(n)));
    const def = defaultOf(n);
    if (def) { const x = el('div', 'd', 'По умолчанию '); x.append(el('em', null, def.length > 80 ? def.slice(0, 80) + '…' : def)); tip.append(x); }
    tip.style.display = 'block'; moveTip(event);
  }
  function moveTip(e) {
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(e.clientX + 18, innerWidth - w - 12)) + 'px';
    tip.style.top = (e.clientY + 24 + h > innerHeight ? Math.max(8, e.clientY - h - 16) : e.clientY + 24) + 'px';
  }
  document.addEventListener('mouseover', e => { const t = e.target.closest('[data-p]'); if (t) showTip(t, e); });
  document.addEventListener('mousemove', e => { if (tip.style.display === 'block') moveTip(e); });
  document.addEventListener('mouseout', e => { if (e.target.closest('[data-p]')) tip.style.display = 'none'; });

  /* ---------- куски настоящих файлов ---------- */
  function cfg(node) {
    const f = node.getAttribute('f'), p = node.getAttribute('p'), t = tree(f), n = node.hasAttribute('all') ? { start: 0, end: t.lines.length } : t.byPath.get(p);
    const pre = el('pre', 'cfg');
    if (!n) { pre.append(el('span', 'l', 'Нет настройки ' + p + ' в ' + f)); return pre; }
    const hl = new Set((node.getAttribute('hl') || '').split(',').map(s => s.trim()).filter(Boolean));
    const comments = node.hasAttribute('c');
    const cap = el('div', 'cap'); cap.append(el('b', null, f)); if (node.getAttribute('cap')) cap.append(el('span', null, node.getAttribute('cap')));
    cap.append(window.copyButton(() => shown.join('\n'))); pre.append(cap);
    const base = t.lines[n.start].length - t.lines[n.start].trimStart().length, shown = [];
    for (let i = n.start; i < n.end; i++) {
      const raw = t.lines[i], trimmed = raw.trim();
      if (trimmed === '' || (trimmed.startsWith('#') && !comments)) continue;
      const line = el('span', 'l'), owner = t.byLine.get(i), text = raw.slice(Math.min(base, raw.length - raw.trimStart().length));
      shown.push(text);
      if (trimmed.startsWith('#')) line.append(el('span', 'com', text));
      else if (owner) {
        const idx = text.indexOf(owner.key) + owner.key.length, k = el('span', 'key', text.slice(0, idx)); k.dataset.f = f; k.dataset.p = owner.path;
        const rest = text.slice(idx), m = /^(:\s*)(.*)$/.exec(rest);
        line.append(k);
        if (m && m[2]) { line.append(m[1]); const v = el('span', /^-?\d/.test(m[2]) ? 'num' : /^(true|false)$/.test(m[2]) ? 'num' : 'val', m[2]); line.append(v); } else line.append(rest);
        if (hl.has(owner.path)) line.classList.add('hl');
      } else line.append(el('span', 'val', text));
      pre.append(line);
    }
    return pre;
  }
  const inline = node => { const s = el('span', 'k', node.getAttribute('p')); s.dataset.f = node.getAttribute('f'); s.dataset.p = node.getAttribute('p'); return s; };

  /* ---------- настоящие сообщения плагина ---------- */
  const DEFAULT_VARS = { player:'Steve', minutes:'10', timeout_duration:'2:58', service:'Telegram', provider:'Telegram', min:'8', max:'64', time:'0:45', ip:'203.0.113.7', reason:'вы нажали «Не я»', account:'@steve_mc', secret:'JBSWY3DPEHPK3PXP', id:'telegram' };
  function msg(node) {
    const f = node.getAttribute('f'), p = node.getAttribute('p'), n = tree(f).byPath.get(p), vars = Object.assign({}, DEFAULT_VARS);
    (node.getAttribute('v') || '').split(';').filter(Boolean).forEach(kv => { const i = kv.indexOf('='); vars[kv.slice(0, i)] = kv.slice(i + 1); });
    const box = document.createDocumentFragment();
    if (!n) { box.append(el('div', 'line', '[нет сообщения ' + p + ']')); return box; }
    for (const text of MiniMessage.lines(n)) {
      if (text === '' || /^\[message\]\s*$/.test(text)) { box.append(el('div', node.hasAttribute('plain') ? 'line' : 'gap')); continue; }
      const line = el('div', 'line'); line.append(MiniMessage.toDom(text, vars));
      line.dataset.f = f; line.dataset.p = p; box.append(line);
    }
    return box;
  }
  /** <tg f p btn="buttons.a,buttons.b"> — настоящее сообщение Telegram-бота с настоящими кнопками. */
  function tg(node) {
    const f = node.getAttribute('f'), t = tree(f), n = t.byPath.get(node.getAttribute('p')), vars = Object.assign({ place: 'Москва, Россия', methods: 'пароль' }, DEFAULT_VARS);
    const wrap = el('div', 'msg'), bub = el('div', 'bub');
    wrap.append(el('div', 'av', 'Б'), bub); bub.append(el('small', null, 'Бот сервера'));
    const body = el('div'); body.style.whiteSpace = 'pre-wrap';
    const html = (n ? MiniMessage.lines(n) : ['нет сообщения']).join('\n').replace(/\{(\w+)\}/g, (a, k) => (k in vars ? vars[k] : a))
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/&lt;(\/?)(b|i|u|s|code|blockquote)&gt;/g, '<$1$2>');
    body.innerHTML = html; body.querySelectorAll('blockquote').forEach(b => { b.style.cssText = 'margin:6px 0;padding:2px 0 2px 10px;border-left:3px solid #229ed9;color:inherit'; });
    body.querySelectorAll('code').forEach(c => { c.style.cssText = 'font-family:ui-monospace,monospace;background:var(--code);padding:0 5px;border-radius:5px'; });
    bub.append(body);
    const btns = (node.getAttribute('btn') || '').split(',').filter(Boolean);
    if (btns.length) { const row = el('div', 'btns'); btns.forEach(b => { const x = t.byPath.get(b); row.append(el('span', null, x ? MiniMessage.unquote(x.head) : b)); }); bub.append(row); }
    return wrap;
  }
  const you = node => el('div', 'you', node.textContent);

  /* ---------- проверка ника ---------- */
  function nickTest() {
    const re = new RegExp(tree('protection/accounts.yml').byPath.get('nickname.pattern').head.replace(/^['"]|['"]$/g, ''));
    const box = el('div', 'demo'), input = el('input'), res = el('span', 'res');
    input.value = 'Steve_01'; input.placeholder = 'Введите ник'; input.setAttribute('aria-label', 'Ник для проверки');
    const upd = () => { const ok = re.test(input.value); res.className = 'res ' + (ok ? 'ok' : 'no'); res.textContent = ok ? 'Подходит' : 'Не подходит'; };
    input.oninput = upd; upd();
    box.append(el('div', 'lab', 'Попробуйте разные ники: проверка идёт по настоящему правилу ' + re.source), input, res);
    return box;
  }

  function enhance(root) {
    root.querySelectorAll('cfg').forEach(n => n.replaceWith(cfg(n)));
    root.querySelectorAll('k').forEach(n => n.replaceWith(inline(n)));
    root.querySelectorAll('msg').forEach(n => n.replaceWith(msg(n)));
    root.querySelectorAll('tg').forEach(n => n.replaceWith(tg(n)));
    root.querySelectorAll('you').forEach(n => n.replaceWith(you(n)));
    root.querySelectorAll('nick-test').forEach(n => n.replaceWith(nickTest()));
    root.querySelectorAll('.mc .line[data-p]').forEach(x => x.classList.add('hov-src'));
  }

  /* ---------- навигация ---------- */

  /* ---------- «Все настройки»: каждая настройка текущих файлов с объяснением ---------- */
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const MM = /<\/?(color|gradient|bold|italic|underlined|white|red|green|yellow|gray|aqua|gold|#[0-9a-f]{6})/i;
  const slug = file => 'cfg-' + file.replace(/[\/.]/g, '-');
  function describe(n, parent) {
    if (n.comment.length) return n.comment.join('\n');
    if (n.path.startsWith('messages')) return 'Текст сообщения для игрока. Его можно переписать: оформление как в MiniMessage, переменные в фигурных скобках подставляет плагин.';
    if (parent && parent.comment.length) return 'Относится к разделу «' + parent.key + '»: ' + parent.comment.join(' ');
    return 'Параметр раздела «' + (parent ? parent.key : 'файла') + '». Значение по умолчанию подходит большинству серверов.';
  }
  function settingHtml(f, n, parent) {
    const def = defaultOf(n);
    let h = `<div class="set" id="set-${esc(n.path)}"><div class="c1"><code class="path" title="Нажмите, чтобы скопировать путь" data-copy="${esc(n.path)}">${esc(n.path)}</code><span class="type">${esc(kindOf(n))}</span></div><div class="c2">`;
    h += `<div class="desc">${esc(describe(n, parent))}</div>`;
    if (n.kind === 'scalar') h += `<div class="def"><span>По умолчанию</span><code>${esc(def)}</code></div>`;
    else if (n.kind !== 'section') h += `<div class="def"><span>По умолчанию</span></div><pre class="val">${esc(n.body.replace(/^\n+/, '') || '(пусто)')}</pre>`;
    if (n.path.startsWith('messages') && n.kind !== 'section' && MM.test(n.kind === 'scalar' ? n.head : n.body)) h += `<div class="pv"><msg f="${f}" p="${esc(n.path)}"></msg></div>`;
    return h + '</div></div>';
  }
  function flatLeaves(nodes, acc) { for (const n of nodes) { if (n.kind === 'section') flatLeaves(n.children, acc); else acc.push(n); } return acc; }
  function sectionHtml(f, nodes, level, parent) {
    let out = '', rows = '';
    const flush = () => { if (rows) { out += `<div class="rows">${rows}</div>`; rows = ''; } };
    for (const n of nodes) {
      if (n.kind !== 'section') { rows += settingHtml(f, n, parent); continue; }
      flush();
      if (n.path === 'messages') {
        const all = flatLeaves(n.children, []);
        out += `<details class="msgs"><summary>Тексты сообщений <span>${all.length}</span></summary><p class="hint">Каждый текст можно переписать. Цвета и стили задаются тегами MiniMessage, а слова в фигурных скобках плагин заменяет на данные игрока.</p><div class="rows">${all.map(x => settingHtml(f, x, n)).join('')}</div></details>`;
        continue;
      }
      const tag = 'h' + Math.min(level, 4);
      out += `<${tag} id="sec-${esc(n.path)}"><code>${esc(n.path)}</code></${tag}>` + (n.comment.length ? `<p class="sechint">${esc(n.comment.join(' '))}</p>` : '') + sectionHtml(f, n.children, level + 1, n);
    }
    flush();
    return out;
  }
  const settingsRows = [];
  for (const [file, info] of Object.entries(window.PNAUTH_DEFAULTS)) {
    const t = tree(file), leaves = t.leaves.filter(n => !n.path.startsWith('messages')), texts = t.leaves.length - leaves.length;
    settingsRows.push({ file, description: info.description, settings: leaves.length, texts });
    PAGES.push({ id: slug(file), group: 'Все настройки', title: file, lead: info.description.charAt(0).toUpperCase() + info.description.slice(1) + '.',
      html: `<p class="stat"><b>${leaves.length}</b> настроек${texts ? `, <b>${texts}</b> текстов сообщений` : ''}. Нажмите на название настройки, чтобы скопировать путь. Для списка используйте поиск (Ctrl K).</p>`
        + (t.header.length ? `<p>${esc(t.header.join(' '))}</p>` : '')
        + `<details class="whole"><summary>Весь файл целиком, с подсказками при наведении</summary><cfg f="${file}" all c cap="${esc(info.description)}"></cfg></details>`
        + sectionHtml(file, t.root, 2, null) });
  }
  PAGES.splice(PAGES.findIndex(p => p.group === 'Все настройки'), 0, { id: 'settings', group: 'Все настройки', title: 'Как читать настройки', lead: 'Все файлы настроек pnAuth: что за что отвечает, какие значения допустимы и какие стоят по умолчанию.',
    html: `<h2>Устройство настроек</h2><p>Настройки лежат в папке <code>plugins/pnAuth</code>. Каждый файл отвечает за свою часть плагина. Правка применяется командой <code>/auth reload</code>, перезапускать прокси не нужно.</p>`
      + `<h2>Как читать страницу настройки</h2><p>У каждой настройки есть путь (например <code>session.lifetime</code> значит: в разделе <code>session</code> параметр <code>lifetime</code>), тип значения, объяснение и значение по умолчанию. Типы:</p>`
      + `<table><tr><th>Тип</th><th>Как писать</th></tr><tr><td>включить или выключить</td><td><code>true</code> или <code>false</code></td></tr><tr><td>число</td><td>Целое число, например <code>8</code></td></tr><tr><td>время</td><td>Число и единица: <code>500ms</code>, <code>10s</code>, <code>5m</code>, <code>1h</code>, <code>1d</code></td></tr><tr><td>текст</td><td>Любая строка; значения со спецсимволами берите в кавычки</td></tr><tr><td>список</td><td>Строки с дефисом, одна запись на строку; пустой список — <code>[]</code></td></tr><tr><td>раздел</td><td>Группа настроек с отступом</td></tr></table>`
      + `<div class="callout"><b>Секреты не пишите в файл</b>Для паролей и токенов можно указать <code>\${ENV:ИМЯ}</code>: значение возьмётся из переменной окружения.</div>`
      + `<h2>Файлы</h2><table><tr><th>Файл</th><th>Что внутри</th><th>Настроек</th></tr>` + settingsRows.map(r => `<tr><td><a href="#/${slug(r.file)}"><code>${esc(r.file)}</code></a></td><td>${esc(r.description)}</td><td>${r.settings}${r.texts ? ' и ' + r.texts + ' текстов' : ''}</td></tr>`).join('') + `</table>` });

  /* ---------- поиск по документации и настройкам (Ctrl K) ---------- */
  let entries;
  function buildIndex() {
    entries = PAGES.filter(p => !p.id.startsWith('cfg-')).map(p => ({ kind: 'page', id: p.id, title: p.title, sub: (p.plugin ? p.plugin + ' · ' : '') + (p.lead || ''), hay: (p.title + ' ' + (p.lead || '') + ' ' + p.html.replace(/<[^>]+>/g, ' ')).toLowerCase() }));
    for (const file of Object.keys(window.PNAUTH_DEFAULTS)) {
      const t = tree(file), byPath = t.byPath;
      for (const n of t.leaves) entries.push({ kind: 'set', id: slug(file), file, path: n.path, title: n.path, sub: describe(n, null).split('\n')[0], hay: (n.path + ' ' + n.comment.join(' ') + (n.kind === 'scalar' ? ' ' + n.head : '')).toLowerCase() });
    }
  }
  const pal = document.getElementById('pal'), pq = document.getElementById('pq'), resBox = document.getElementById('res');
  let hits = [], sel = 0;
  function search() {
    const words = pq.value.toLowerCase().split(/\s+/).filter(Boolean); resBox.replaceChildren();
    if (!words.length) { hits = entries.filter(e => e.kind === 'page').slice(0, 12); }
    else {
      hits = entries.map(e => { if (!words.every(w => e.hay.includes(w))) return null; let sc = 0; for (const w of words) { if (e.title.toLowerCase() === w) sc += 50; else if (e.title.toLowerCase().includes(w)) sc += 20; if (e.kind === 'page') sc += 10; } return { e, sc }; })
        .filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 40).map(x => x.e);
    }
    sel = 0;
    hits.forEach((h, i) => {
      const a = el('a', i === 0 ? 'on' : ''); a.href = '#/' + h.id + (h.path ? ':' + h.path : '');
      a.append(el('b', null, h.title), el('span', null, (h.kind === 'set' ? h.file + ' · ' : '') + h.sub.slice(0, 140))); a.onclick = () => close(); resBox.append(a);
    });
    if (!hits.length) resBox.append(el('p', 'none', 'Ничего не найдено. Попробуйте другое слово.'));
  }
  const open = () => { if (!entries) buildIndex(); pal.hidden = false; pq.value = ''; search(); pq.focus(); };
  const close = () => { pal.hidden = true; };
  document.getElementById('open').onclick = open; pq.addEventListener('input', search);
  pal.addEventListener('mousedown', e => { if (e.target === pal) close(); });
  pq.addEventListener('keydown', e => {
    const items = [...resBox.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(items.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); items.forEach((x, i) => x.classList.toggle('on', i === sel)); items[sel] && items[sel].scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter' && items[sel]) { items[sel].click(); location.hash = items[sel].getAttribute('href'); }
    else if (e.key === 'Escape') close();
  });
  document.addEventListener('keydown', e => {
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName))) { e.preventDefault(); open(); }
    else if (e.key === 'Escape' && !pal.hidden) close();
  });
  document.addEventListener('click', e => { const c = e.target.closest('[data-copy]'); if (c) { navigator.clipboard.writeText(c.dataset.copy); c.classList.add('copied'); setTimeout(() => c.classList.remove('copied'), 900); } });

  /* ---------- навигация ---------- */
  const meta = p => p.plugin !== undefined ? p : { plugin: 'pnAuth', section: p.group === 'Все настройки' ? 'settings' : p.group === 'Обновления' ? 'log' : 'docs' };
  const sameCtx = (a, b) => meta(a).plugin === meta(b).plugin && meta(a).section === meta(b).section;
  const hasSide = p => ['docs', 'settings'].includes(meta(p).section);
  const route = () => { const raw = location.hash.replace(/^#\//, ''), i = raw.indexOf(':'); return i < 0 ? { id: raw, anchor: null } : { id: raw.slice(0, i), anchor: decodeURIComponent(raw.slice(i + 1)) }; };
  const current = () => PAGES.find(p => p.id === route().id) || PAGES.find(p => p.id === 'plugins');
  function nav() {
    const box = document.getElementById('nav'), cur = current(), m = meta(cur), pl = window.SITE_PLUGINS.find(x => x.id === m.plugin);
    box.replaceChildren(); document.querySelector('.wrap').classList.remove('wide');
    const entry = x => '#/' + (x.docs ? 'start' : 'p-' + x.id);
    const sw = el('div', 'plsw'), btn = el('button', 'plbtn'), menu = el('div', 'plmenu');
    const badge = x => { const b = el('span', 'badge'); b.innerHTML = window.pluginIcon(x && x.id); return b; };
    const info = el('span', 'pinfo'); info.append(el('b', null, pl ? pl.id : 'Все плагины'), el('small', null, pl ? pl.kind + ' · ' + pl.platform : window.SITE_PLUGINS.length + ' плагинов'));
    btn.append(badge(pl), info, el('i', null, '⌄'));
    const all = el('a', pl ? '' : 'on'); all.href = '#/plugins'; all.append(badge(null), el('span', 'pinfo')); all.lastChild.append(el('b', null, 'Все плагины'), el('small', null, 'Каталог и свежие выпуски')); menu.append(all);
    window.SITE_PLUGINS.forEach(x => { const a = el('a', pl && x.id === pl.id ? 'on' : ''); a.href = entry(x); const t = el('span', 'pinfo'); t.append(el('b', null, x.id), el('small', null, x.kind)); a.append(badge(x), t); menu.append(a); });
    menu.hidden = true; btn.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; sw.classList.toggle('open', !menu.hidden); };
    menu.onclick = () => { menu.hidden = true; sw.classList.remove('open'); };
    sw.append(btn, menu); box.append(sw);
    if (!pl) { document.querySelector('.wrap').classList.add('wide'); box.append(el('h4', null, 'Плагины')); window.SITE_PLUGINS.forEach(x => { const a = el('a', null, x.id); a.href = entry(x); box.append(a); }); return; }
    const pages = PAGES.filter(p => meta(p).plugin === pl.id);
    for (const g of [...new Set(pages.map(p => p.group))]) {
      const items = pages.filter(p => p.group === g), mk = p => { const a = el('a', p.id === cur.id ? 'on' : '', p.nav || p.title); a.href = '#/' + p.id; return a; };
      if (g === 'Все настройки') { const det = el('details', 'grp'), sum = el('summary', null, g); det.open = items.some(p => p.id === cur.id); det.append(sum); items.forEach(p => det.append(mk(p))); box.append(det); continue; }
      if (g !== pl.id) box.append(el('h4', null, g));
      items.forEach(p => box.append(mk(p)));
    }
  }
  document.addEventListener('click', e => { const sw = document.querySelector('.plsw'); if (sw && !sw.contains(e.target)) { sw.querySelector('.plmenu').hidden = true; sw.classList.remove('open'); } });
  let spy;
  function toc(main) {
    const box = document.getElementById('toc'); box.replaceChildren();
    const heads = [...main.querySelectorAll('h2, h3')].filter(h => !h.closest('.rows, .notes')).slice(0, 40);
    if (spy) spy.disconnect();
    // Версия в журнале видна справа, даже когда она одна.
    if (heads.length < 2 && !heads.some(h => h.dataset.date)) return;
    box.append(el('b', null, 'На этой странице'));
    const links = heads.map((h, i) => { h.dataset.i = i; const a = el('a', h.tagName === 'H3' ? 'sub' : '', h.dataset.title || h.textContent); a.href = '#'; a.onclick = e => { e.preventDefault(); h.scrollIntoView({ behavior: 'smooth' }); }; if (h.dataset.date) { a.classList.add('dated'); a.append(el('small', null, '(' + h.dataset.date + ')')); } box.append(a); return a; });
    spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.remove('on')); links[+e.target.dataset.i].classList.add('on'); } }), { rootMargin: '-80px 0px -70% 0px' });
    heads.forEach(h => spy.observe(h));
    links[0].classList.add('on');
  }
  /* ---------- ссылки на заголовки, настройки и версии ---------- */
  function anchors(main) {
    const used = new Set();
    main.querySelectorAll('h2, h3').forEach(h => {
      if (h.closest('.log, .rows, .hero, .intro, .phead, .card') || h.id) return;
      let id = 'h-' + h.textContent.toLowerCase().replace(/[^a-zа-яё0-9]+/g, '-').replace(/^-|-$/g, '');
      while (used.has(id)) id += '-2';
      used.add(id); h.id = id;
    });
    main.querySelectorAll('h2[id], h3[id], .set[id] .c1').forEach(x => {
      const b = el('button', 'alink'); b.type = 'button'; b.dataset.link = x.closest('.set') ? x.closest('.set').id.slice(4) : x.id; b.title = 'Ссылка на это место'; b.setAttribute('aria-label', b.title); x.append(b);
    });
  }
  function focusOn(target) {
    if (target.matches('li')) target.closest('.folded')?.classList.remove('folded');
    for (let box = target.closest('details'); box; box = box.parentElement.closest('details')) box.open = true;
    const version = target.closest('.log section')?.querySelector('.vmore'); if (version && !version.classList.contains('open')) version.click();
    const detail = target.matches('li') && target.querySelector('.detail'); if (detail && detail.hidden) target.querySelector('.more').click();
    document.querySelectorAll('.flash').forEach(x => x.classList.remove('flash'));
    void target.offsetWidth; target.classList.add('flash');
    const tall = target.offsetHeight > innerHeight * .6;
    target.scrollIntoView({ block: tall || target.matches('h2, h3') ? 'start' : 'center', behavior: 'instant' });
  }
  let toastTimer;
  function toast(text) {
    let box = document.getElementById('toast');
    if (!box) { box = el('div'); box.id = 'toast'; box.setAttribute('role', 'status'); document.body.append(box); }
    box.textContent = text; box.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => box.classList.remove('on'), 1800);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-link]'); if (!b) return;
    const anchor = b.dataset.link;
    history.replaceState(null, '', '#/' + current().id + ':' + encodeURIComponent(anchor));
    const target = document.getElementById('set-' + anchor) || document.getElementById(anchor);
    if (target) { document.querySelectorAll('.flash').forEach(x => x.classList.remove('flash')); void target.offsetWidth; target.classList.add('flash'); }
    (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject())
      .then(() => toast('Ссылка скопирована'), () => toast('Ссылка в адресной строке'));
  });

  document.addEventListener('click', e => {
    const a = e.target.closest('a.commit:not([data-out])'); if (!a) return;
    e.preventDefault();
    const target = document.querySelector('[id^="c-' + a.dataset.sha + '"]');
    if (target) { history.replaceState(null, '', '#/' + current().id + ':' + target.id); focusOn(target); }
  });

  function render() {
    const p = current(), r = route(), main = document.getElementById('page');
    main.innerHTML = (p.hero ? '' : `<span class="kicker">${p.group}</span><h1></h1><p class="lead"></p>`) + p.html;
    const lead = main.querySelector(':scope > .lead'); if (lead && !p.lead) lead.classList.add('empty');
    if (!p.hero) { main.querySelector('h1').textContent = p.title; main.querySelector('.lead').textContent = p.lead || ''; }
    enhance(main);
    window.enhanceBlocks(main);
    const same = PAGES.filter(q => sameCtx(q, p)), i = same.indexOf(p), prev = same[i - 1], next = same[i + 1], row = el('div', 'next');
    const link = (q, label) => { if (!q) return el('span'); const a = el('a'); a.href = '#/' + q.id; a.append(el('small', null, label), q.title); return a; };
    row.append(link(prev, '← Назад'), link(next, 'Дальше →')); main.append(row);
    nav(); toc(main); document.title = p.title + ' — ' + (meta(p).plugin || 'pnFolder');
    anchors(main, p);
    const target = r.anchor && (document.getElementById('set-' + r.anchor) || document.getElementById(r.anchor) || (/^c-[0-9a-f]+$/.test(r.anchor) && main.querySelector('[id^="' + r.anchor + '"]')));
    if (target) focusOn(target); else scrollTo({ top: 0, behavior: 'instant' });
  }
  const ICONS = {
    GitHub: '<path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/>',
    Telegram: '<path d="M21.9 4.1 18.6 20c-.2 1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.3 13.4l-5-1.6c-1-.3-1.1-1 .2-1.5L20.700 3.200c.9-.3 1.700.2 1.200.900z"/>',
    Discord: '<path d="M20.3 4.4A19 19 0 0 0 15.600 3l-.6 1.300a17.500 17.500 0 0 0-6 0L8.400 3a19 19 0 0 0-4.700 1.400C.700 8.900-.100 13.300.300 17.600a19 19 0 0 0 5.800 2.900l1.200-2c-.7-.2-1.300-.5-1.900-.9l.5-.4a13.600 13.600 0 0 0 11.600 0l.5.4c-.6.400-1.200.7-1.900.9l1.200 2a19 19 0 0 0 5.800-2.900c.5-5-.8-9.300-3.300-13.200zM8.700 15c-1.100 0-2-1-2-2.200s.9-2.200 2-2.200 2 1 2 2.200-.9 2.200-2 2.200zm6.600 0c-1.100 0-2-1-2-2.200s.9-2.200 2-2.200 2 1 2 2.200-.9 2.200-2 2.200z"/>' };
  const ln = document.getElementById('links');
  (window.SITE_LINKS || []).forEach(l => {
    const a = el('a', l.url ? '' : 'soon'); a.title = l.url ? l.name : l.name + ': ссылка скоро появится'; a.setAttribute('aria-label', a.title);
    if (l.url) { a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; } else a.addEventListener('click', e => e.preventDefault());
    a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">' + (ICONS[l.name] || '') + '</svg>'; ln.append(a);
  });
  document.getElementById('theme').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); };
  document.getElementById('burger').onclick = e => { e.stopPropagation(); document.body.classList.toggle('menu'); };
  document.addEventListener('click', e => { if (!e.target.closest('aside.nav') || e.target.closest('a')) document.body.classList.remove('menu'); });
  addEventListener('hashchange', render); render();
})();
