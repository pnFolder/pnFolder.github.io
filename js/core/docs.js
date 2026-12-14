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
    body.querySelectorAll('code').forEach(c => { c.style.cssText = 'font-family:var(--mono);background:var(--code);padding:0 5px;border-radius:5px'; });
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
    root.querySelectorAll('defaults-files').forEach(n => n.replaceWith(window.makeBlock('files', 'plugins/pnAuth/ | Папка плагина\n' + (() => { const seen = new Set(); return Object.entries(window.PNAUTH_DEFAULTS).sort(([a], [b]) => a.includes('/') - b.includes('/') || a.localeCompare(b)).map(([file, info]) => { const [dir, name] = file.includes('/') ? file.split('/') : ['', file]; const head = dir && !seen.has(dir) ? (seen.add(dir), `  ${dir}/ | Раздел настроек\n`) : ''; return head + (dir ? '    ' : '  ') + name + ' | ' + info.description; }).join('\n'); })())));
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
  // Ищет по страницам, разделам и настройкам. Понимает ё/е, окончания слов, раскладку (ghbdtn = привет), подсвечивает совпадения, помнит недавние запросы.
  const norm = s => s.toLowerCase().replace(/ё/g, 'е');
  const stem = w => w.length > 4 ? w.replace(/(ами|ями|ого|его|ому|ему|ых|их|ый|ий|ой|ая|яя|ое|ее|ые|ие|ую|юю|ов|ев|ей|ам|ям|ах|ях|ом|ем|ым|им|а|я|ы|и|у|ю|е|о|ь)$/, '') : w;
  const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`", RU = 'йцукенгшщзхъфывапролджэячсмитьбюё';
  const flip = s => [...s].map(c => { let i = EN.indexOf(c); if (i >= 0) return RU[i]; i = RU.indexOf(c); return i >= 0 ? EN[i] : c; }).join('');
  const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const KIND = { page: 'Страница', head: 'Раздел', set: 'Настройка' };
  let entries;
  function buildIndex() {
    entries = [];
    for (const p of PAGES.filter(p => !p.id.startsWith('cfg-'))) {
      const text = plain(p.html), where = (p.plugin ? p.plugin + ' · ' : '') + p.group;
      entries.push({ kind: 'page', id: p.id, title: p.title, sub: p.lead || '', where, text, hay: norm(p.title + ' ' + (p.lead || '') + ' ' + text) });
      const re = /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g; let m;
      while ((m = re.exec(p.html))) {
        const t = plain(m[3]); if (!t) continue;
        const own = /id="([^"]+)"/.exec(m[2]);
        entries.push({ kind: 'head', id: p.id, anchor: own ? own[1] : 'h-' + t.toLowerCase().replace(/[^a-zа-яё0-9]+/g, '-').replace(/^-|-$/g, ''), title: t, sub: '', where: p.title, text: '', hay: norm(t + ' ' + p.title) });
      }
    }
    for (const p of PAGES) {
      const re = /<(?:details|div) class="apim[^"]*" id="([^"]+)" data-cls="([^"]*)" data-name="([^"]*)" data-sig="([^"]*)"/g; let m;
      const un = x => x.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      while ((m = re.exec(p.html))) entries.push({ kind: 'head', id: p.id, anchor: m[1], title: un(m[4]), sub: '', where: p.title + ' · ' + m[2], text: '', hay: norm(un(m[4]) + ' ' + m[3] + ' ' + m[2] + ' ' + p.title) });
    }
    for (const file of Object.keys(window.PNAUTH_DEFAULTS)) {
      const t = tree(file);
      for (const n of t.leaves) entries.push({ kind: 'set', id: slug(file), file, anchor: n.path, title: n.path, sub: describe(n, null).split('\n')[0], where: file, text: '', hay: norm(n.path + ' ' + n.comment.join(' ') + (n.kind === 'scalar' ? ' ' + n.head : '')) });
    }
  }
  const pal = document.getElementById('pal'), pq = document.getElementById('pq'), resBox = document.getElementById('res');
  let hits = [], sel = 0;
  const recent = () => { try { return JSON.parse(localStorage.getItem('recent') || '[]'); } catch (e) { return []; } };
  const remember = q => { q = q.trim(); if (q.length < 2) return; localStorage.setItem('recent', JSON.stringify([q, ...recent().filter(x => x !== q)].slice(0, 6))); };
  function mark(text, words) {
    const f = document.createDocumentFragment(), low = norm(text); let i = 0;
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'g'); let m;
    while ((m = re.exec(low))) { if (m.index > i) f.append(text.slice(i, m.index)); f.append(el('mark', null, text.slice(m.index, m.index + m[0].length))); i = m.index + m[0].length; if (!m[0]) re.lastIndex++; }
    f.append(text.slice(i)); return f;
  }
  function run(q) {
    const words = norm(q).split(/\s+/).filter(Boolean).map(stem);
    const out = [];
    for (const e of entries) {
      if (!words.every(w => e.hay.includes(w))) continue;
      const ti = norm(e.title); let sc = { page: 10, head: 6, set: 0 }[e.kind];
      for (const w of words) { if (ti === w) sc += 50; else if (ti.startsWith(w)) sc += 30; else if (ti.includes(w)) sc += 20; else if (norm(e.sub).includes(w)) sc += 5; }
      out.push({ e, sc });
    }
    return { words, list: out.sort((a, b) => b.sc - a.sc).slice(0, 40).map(x => x.e) };
  }
  function search() {
    resBox.replaceChildren(); sel = 0;
    const q = pq.value.trim();
    let words = [], note = '';
    if (!q) {
      const rc = recent();
      if (rc.length) { resBox.append(el('p', 'grp', 'Недавние запросы')); rc.forEach(r => { const a = el('a', 'rec', r); a.href = '#'; a.onclick = ev => { ev.preventDefault(); pq.value = r; search(); pq.focus(); }; resBox.append(a); }); }
      resBox.append(el('p', 'grp', 'Страницы'));
      hits = entries.filter(e => e.kind === 'page').slice(0, 12);
    } else {
      let r = run(q);
      if (!r.list.length) { const f = flip(q); if (f !== q) { const r2 = run(f); if (r2.list.length) { r = r2; note = 'Раскладка исправлена: ' + f; } } }
      hits = r.list; words = r.words;
    }
    if (note) resBox.append(el('p', 'grp', note));
    hits.forEach((h, i) => {
      const a = el('a', i === 0 ? 'on' : ''); a.href = '#/' + h.id + (h.anchor ? ':' + h.anchor : '');
      const t = el('b'), tt = el('span'); tt.append(words.length ? mark(h.title, words) : h.title); t.append(tt, el('i', 'k ' + h.kind, KIND[h.kind]));
      let sub = h.sub; if (h.kind === 'page' && words.length) { const k = norm(h.text).indexOf(words[0]); if (k > 0 && !norm(h.sub).includes(words[0])) sub = '…' + h.text.slice(Math.max(0, k - 50), k + 90) + '…'; }
      const s = el('span'); if (h.kind !== 'set') s.append(el('em', null, h.where));
      const line = sub.slice(0, 150); s.append((h.kind === 'page' ? '' : h.kind === 'set' ? h.file + ' · ' : '') , words.length ? mark(line, words) : line);
      a.append(t, s); a.onclick = () => { remember(pq.value); close(); }; resBox.append(a);
    });
    if (q && !hits.length) resBox.append(el('p', 'none', 'Ничего не найдено. Попробуйте другое слово или часть названия.'));
    if (q) resBox.append(el('p', 'cnt', 'Найдено: ' + hits.length + (hits.length === 40 ? '+' : '') + '  ·  ↑↓ выбор  ·  Enter открыть  ·  Esc закрыть'));
  }
  const open = () => { if (!entries) buildIndex(); pal.hidden = false; pq.value = ''; search(); pq.focus(); };
  const close = () => { pal.hidden = true; };
  document.getElementById('open').onclick = open; pq.addEventListener('input', search);
  pal.addEventListener('mousedown', e => { if (e.target === pal) close(); });
  pq.addEventListener('keydown', e => {
    const items = [...resBox.querySelectorAll('a:not(.rec)')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % (items.length || 1); items.forEach((x, i) => x.classList.toggle('on', i === sel)); items[sel] && items[sel].scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter' && items[sel]) { const h = items[sel].getAttribute('href'); remember(pq.value); close(); location.hash = h; }
    else if (e.key === 'Escape') close();
  });
  document.addEventListener('keydown', e => {
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName))) { e.preventDefault(); pal.hidden ? open() : close(); }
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
    // Дерево меню: группа может содержать страницы и другие группы любой глубины.
    // Путь страницы: p.group вида «Работа / Настройка», либо правила SECTIONS для страниц группы «Документация».
    const SECTIONS = [[['Начало'], /выглядит|возможност|требован|установк/i], [['Работа'], /команд/i], [['Работа', 'Настройка'], /настроить|настройк/i], [['Разработчикам'], /api/i], [['Справка'], /диагностик|ограничен/i]];
    const pathOf = p => { if (p.group === 'Документация') { const s = SECTIONS.find(x => x[1].test(p.nav || p.title)); if (s) return s[0]; } return String(p.group).split(/\s*\/\s*/); };
    const root = { kids: [] };
    pages.forEach(p => { let n = root; pathOf(p).forEach((name, i, all) => { let k = n.kids.find(x => x.name === name); if (!k) { k = { name, kids: [], path: all.slice(0, i + 1).join('/') }; n.kids.push(k); } n = k; }); n.kids.push({ page: p }); });
    const rank = n => { const i = SECTIONS.findIndex(x => x[0][0] === n.name); return n.name === pl.id ? -1 : i < 0 ? 99 : i; };
    root.kids = root.kids.map((n, i) => [n, i]).sort((p, q) => (rank(p[0]) - rank(q[0])) || p[1] - q[1]).map(x => x[0]);
    const count = n => n.page ? 1 : n.kids.reduce((s, k) => s + count(k), 0);
    const has = n => n.page ? n.page.id === cur.id : n.kids.some(has);
    const mk = p => { const a = el('a', p.id === cur.id ? 'on' : '', p.nav || p.title); a.href = '#/' + p.id; return a; };
    const HOME = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10"/></svg>';
    const GI = { 'Начало': '<path d="M5 4v16M5 5h11l-2 4 2 4H5"/>', 'Работа': '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>', 'Разработчикам': '<path d="m9 8-4 4 4 4M15 8l4 4-4 4"/>', 'Справка': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>', 'Настройка': '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>', 'История': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', _: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>' };
    const draw = (n, host, depth) => {
      const kids = [...n.kids.filter(k => k.page), ...n.kids.filter(k => !k.page)];
      for (const k of kids) {
        if (k.page) { host.append(mk(k.page)); continue; }
        if (k.name === 'Все настройки') { const det = el('details', 'grp'); det.open = has(k); det.append(el('summary', null, k.name)); k.kids.forEach(x => x.page && det.append(mk(x.page))); host.append(det); continue; }
        const key = 'ngrp:' + k.path, grp = el('details', 'ngrp' + (depth ? ' sub' : '')), sum = el('summary'), list = el('div', 'nlist');
        const gi = el('i', 'gi'); gi.innerHTML = '<svg viewBox="0 0 24 24" width="' + (depth ? 13 : 17) + '" height="' + (depth ? 13 : 17) + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (GI[k.name] || GI._) + '</svg>';
        sum.append(gi, el('span', 'gt', k.name));
        grp.open = has(k) || localStorage.getItem(key) !== '0';
        grp.addEventListener('toggle', () => localStorage.setItem(key, grp.open ? '1' : '0'));
        grp.append(sum, list); host.append(grp); draw(k, list, depth + 1);
      }
    };
    for (const k of root.kids) {
      if (k.name === pl.id) { k.kids.forEach(x => { if (!x.page) return; const a = mk(x.page); a.classList.add('ov'); a.insertAdjacentHTML('afterbegin', HOME); box.append(a); }); continue; }
      draw({ kids: [k] }, box, 0);
    }
  }
  document.addEventListener('click', e => { const sw = document.querySelector('.plsw'); if (sw && !sw.contains(e.target)) { sw.querySelector('.plmenu').hidden = true; sw.classList.remove('open'); } });
  const TOC_REST = 'Прочее';
  const TOC_GROUPS = [['Действия', /действи|клик|торговл|команд|право/i], ['Внешний вид', /голограмм|стойк|скин|внешн|имя|ник|размер|поз[аы]/i], ['Поведение', /видимост|слежен|флаг|поведен|движен|гравитац/i]];
  let spy;
  function toc(main) {
    const box = document.getElementById('toc'); box.replaceChildren(); box.classList.remove('has');
    const heads = [...main.querySelectorAll('h2, h3')].filter(h => !h.closest('.rows, .notes')).slice(0, 40);
    if (spy) spy.disconnect();
    // Версия в журнале видна справа, даже когда она одна.
    if (heads.length < 2 && !heads.some(h => h.dataset.date)) return;
    box.append(el('b', null, 'На этой странице'));
    box.classList.add('has');
    const links = heads.map((h, i) => { h.dataset.i = i; const a = el('a', h.tagName === 'H3' ? 'sub' : '', h.dataset.title || h.textContent); a.href = '#'; a.onclick = e => { e.preventDefault(); h.scrollIntoView({ behavior: 'smooth' }); }; if (h.dataset.date) { a.classList.add('dated'); a.append(el('small', null, '(' + h.dataset.date + ')')); } box.append(a); return a; });
    // Длинный плоский список делим на группы по смыслу (правила в коде, TOC_GROUPS).
    if (heads.length >= 5 && heads.every(h => h.tagName === heads[0].tagName) && !heads.some(h => h.dataset.date)) {
      const order = [], by = {};
      links.forEach(a => { const g = (TOC_GROUPS.find(r => r[1].test(a.textContent)) || [TOC_REST])[0]; if (!by[g]) { by[g] = []; order.push(g); } by[g].push(a); });
      if (order.length > 1) { links.forEach(a => a.remove()); order.forEach(g => { const t = el('div', 'tg', g); box.append(t); by[g].forEach(a => box.append(a)); }); }
    }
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
    const link = (q, label) => {
      if (!q) return el('span');
      const back = label[0] === '←', a = el('a', back ? 'np-prev' : 'np-next'); a.href = '#/' + q.id;
      const ar = el('span', 'np-ar'); ar.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + (back ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6') + '"/></svg>';
      const tx = el('span', 'np-tx'); tx.append(el('small', null, back ? 'Предыдущая' : 'Следующая'), el('b', null, q.title));
      a.append(...(back ? [ar, tx] : [tx, ar])); return a;
    };
    row.append(link(prev, '← Назад'), link(next, 'Дальше →')); main.append(row);
    nav(); toc(main); document.title = p.title + ' — ' + (meta(p).plugin || window.Brand.name);
    anchors(main, p);
    const target = r.anchor && (document.getElementById('set-' + r.anchor) || document.getElementById(r.anchor) || (/^c-[0-9a-f]+$/.test(r.anchor) && main.querySelector('[id^="' + r.anchor + '"]')));
    if (target) focusOn(target); else scrollTo({ top: 0, behavior: 'instant' });
  }
  const ICONS = {
    GitHub: '<path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/>',
    Telegram: '<path d="M21.9 4.1 18.6 20c-.2 1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.3 13.4l-5-1.6c-1-.3-1.1-1 .2-1.5L20.700 3.200c.9-.3 1.700.2 1.200.900z"/>',
    'Папка Telegram': '<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2.5h7A2.5 2.5 0 0 1 21 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
    Discord: '<path d="M20.3 4.4A19 19 0 0 0 15.600 3l-.6 1.300a17.500 17.500 0 0 0-6 0L8.400 3a19 19 0 0 0-4.700 1.400C.700 8.900-.100 13.300.300 17.600a19 19 0 0 0 5.800 2.900l1.200-2c-.7-.2-1.300-.5-1.900-.9l.5-.4a13.600 13.600 0 0 0 11.600 0l.5.4c-.6.400-1.200.7-1.900.9l1.200 2a19 19 0 0 0 5.800-2.900c.5-5-.8-9.300-3.300-13.200zM8.700 15c-1.100 0-2-1-2-2.200s.9-2.200 2-2.200 2 1 2 2.200-.9 2.200-2 2.200zm6.600 0c-1.100 0-2-1-2-2.200s.9-2.200 2-2.200 2 1 2 2.200-.9 2.200-2 2.200z"/>' };
  const ln = document.getElementById('links');
  (window.SITE_LINKS || []).forEach(l => {
    const a = el('a', l.url ? '' : 'soon'); a.title = l.url ? l.name : l.name + ': ссылка скоро появится'; a.setAttribute('aria-label', a.title);
    if (l.url) { a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; } else a.addEventListener('click', e => e.preventDefault());
    a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">' + (ICONS[l.name] || '') + '</svg>'; ln.append(a);
  });
  document.getElementById('theme').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); };
  const burger = document.getElementById('burger');
  if (localStorage.getItem('navoff') === '1') document.body.classList.add('navoff');
  burger.onclick = e => { e.stopPropagation(); if (innerWidth > 860) { const off = document.body.classList.toggle('navoff'); localStorage.setItem('navoff', off ? '1' : '0'); burger.title = off ? 'Показать меню' : 'Скрыть меню'; } else document.body.classList.toggle('menu'); };
  burger.title = 'Скрыть меню';
  document.getElementById('navfold').onclick = () => burger.click();
  document.addEventListener('keydown', e => { if (e.key === '[' && !/INPUT|TEXTAREA/.test(e.target.tagName) && !e.ctrlKey && !e.metaKey) burger.click(); });
  document.addEventListener('click', e => { if (!e.target.closest('aside.nav') || e.target.closest('a')) document.body.classList.remove('menu'); });
  addEventListener('hashchange', render);
  (window.CONTENT_READY || Promise.resolve()).then(render);
})();
