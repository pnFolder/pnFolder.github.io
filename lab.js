// Вторая порция интерактивов: свои рисунки и схемы, конструктор, тренажёры. Подключается после widgets.js,
// запись такая же: <block type="имя"> или ```pn-имя. Примеры всех — на #/blocks.
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const button = (cls, text, click) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = click; return b; };
  const NS = 'http://www.w3.org/2000/svg';
  const svg = (tag, attrs, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; };
  const lines = text => text.replace(/^\s*\n|\n\s*$/g, '').split('\n').map(x => x.trim());
  const cells = line => line.split('|').map(x => x.trim());
  const add = (type, make, name, why, sample) => window.EXTRA_FORMATS.push({ type, make, name, why, sample });
  const color = text => { const box = el('div', 'gl'); box.append(window.MiniMessage.toDom(String(text).replace(/&([0-9a-f])/gi, (_, c) => '<' + ['black', 'dark_blue', 'dark_green', 'dark_aqua', 'dark_red', 'dark_purple', 'gold', 'gray', 'dark_gray', 'blue', 'green', 'aqua', 'red', 'light_purple', 'yellow', 'white'][parseInt(c, 16)] + '>'), { player: 'Steve' })); return box; };
  /* «@login/screen.yml messages.prompt.authenticated» — настоящий текст плагина из defaults.js. */
  const trees = {};
  const message = ref => {
    const [file, path] = ref.split(/\s+/), found = (window.PNAUTH_DEFAULTS || {})[file];
    const node = found && (trees[file] || (trees[file] = window.YamlTree.load(found.text))).leaves.find(n => n.path === path);
    return node ? window.MiniMessage.lines(node).filter(l => l && l !== '[message]').map(color) : [color('&cнет сообщения ' + ref)];
  };
  /* Проигрывание по шагам: кнопка зажигает элементы по очереди. */
  const player = steps => {
    let timer = [];
    return button('btn', '▶ По шагам', () => {
      timer.forEach(clearTimeout);
      steps.forEach(s => s.classList.remove('lit', 'now'));
      timer = steps.map((s, i) => setTimeout(() => { steps.forEach(x => x.classList.remove('now')); s.classList.add('lit', 'now'); }, i * 900));
      timer.push(setTimeout(() => steps.forEach(s => s.classList.remove('lit', 'now')), steps.length * 900 + 1500));
    });
  };
  const marker = box => {
    const id = 'ar' + Math.random().toString(36).slice(2, 8), defs = svg('defs'), m = svg('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
    m.append(svg('path', { d: 'M0 0L10 5L0 10z', class: 'tip' })); defs.append(m); box.append(defs);
    return 'url(#' + id + ')';
  };

  /* ---------- схема: узлы расставляются сами ---------- */
  add('scheme', text => {
    const nodes = new Map(), edges = [];
    const node = name => nodes.get(name) || nodes.set(name, { name, about: '', rank: 0 }).get(name);
    for (const l of lines(text).filter(Boolean)) {
      const edge = /^(.+?)\s*->\s*([^:]+?)(?:\s*:\s*(.*))?$/.exec(l);
      if (edge) edges.push({ from: node(edge[1]), to: node(edge[2]), label: edge[3] || '' });
      else { const m = /^([^:]+):\s*(.*)$/.exec(l); if (m) node(m[1].trim()).about = m[2]; }
    }
    /* Ряд узла — на один ниже самого низкого из тех, кто в него ведёт; стрелки назад ряд не меняют. */
    const order = [...nodes.values()];
    for (let pass = 0; pass < order.length; pass++) edges.forEach(e => { if (order.indexOf(e.to) > order.indexOf(e.from) && e.to.rank <= e.from.rank) e.to.rank = e.from.rank + 1; });
    const rows = []; order.forEach(n => (rows[n.rank] || (rows[n.rank] = [])).push(n));
    const W = 480, H = rows.length * 92, box = el('div', 'panel draw'), art = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img' }), info = el('p', 'hint', 'Нажмите на блок'), arrow = marker(art), steps = [];
    rows.forEach((row, r) => row.forEach((n, i) => { n.w = Math.min(190, W / row.length - 12); n.x = W * (i + .5) / row.length; n.y = r * 92 + 24; }));
    edges.forEach(e => {
      const g = svg('g', { class: 'edge' }), down = e.to.y > e.from.y, side = e.to.y === e.from.y;
      const x1 = e.from.x, y1 = e.from.y + (side ? 0 : down ? 20 : -20), x2 = e.to.x, y2 = e.to.y + (side ? 0 : down ? -22 : 22);
      const far = e.to.rank - e.from.rank > 1;
      const d = far ? `M${e.from.x - e.from.w / 2} ${e.from.y}C4 ${e.from.y} 4 ${e.to.y} ${e.to.x - e.to.w / 2 - 3} ${e.to.y}` : down ? `M${x1} ${y1}C${x1} ${y1 + 26} ${x2} ${y2 - 26} ${x2} ${y2}` : side ? `M${x1 + Math.sign(x2 - x1) * e.from.w / 2} ${y1}H${x2 - Math.sign(x2 - x1) * (e.to.w / 2 + 3)}`
        : `M${e.from.x + e.from.w / 2} ${e.from.y}C${W - 4} ${e.from.y} ${W - 4} ${e.to.y} ${e.to.x + e.to.w / 2 + 3} ${e.to.y}`;
      g.append(svg('path', { d, 'marker-end': arrow }));
      if (e.label) g.append(svg('text', { x: far ? 8 : down || side ? (x1 + x2) / 2 : W - 12, y: (e.from.y + e.to.y) / 2 + 4, 'text-anchor': far ? 'start' : down || side ? 'middle' : 'end', class: 'label' }, e.label));
      e.g = g; steps.push(g); art.append(g);
    });
    order.forEach(n => {
      const g = svg('g', { class: 'node', tabindex: 0 });
      g.append(svg('rect', { x: n.x - n.w / 2, y: n.y - 20, width: n.w, height: 40, rx: 9 }), svg('text', { x: n.x, y: n.y + 5, 'text-anchor': 'middle' }, n.name));
      const pick = () => { art.querySelectorAll('.lit').forEach(x => x.classList.remove('lit')); g.classList.add('lit'); edges.forEach(e => { if (e.from === n || e.to === n) e.g.classList.add('lit'); }); info.textContent = n.about || n.name; };
      g.onclick = pick; g.onfocus = pick; art.append(g);
    });
    box.append(art, info, player(steps));
    return box;
  }, 'Схема', 'Пишете «откуда -> куда : подпись», блоки расставляются сами. «Блок: пояснение» показывается по нажатию.', 'Заход -> Проверка\nПроверка -> Пароль : новый адрес\nПроверка -> Игра : сессия жива\nПароль -> Игра : верно\nПароль -> Кик : время вышло\nПроверка: Плагин смотрит, есть ли действующая сессия.\nИгра: Игрока переносит на обычный сервер.');

  /* ---------- свой рисунок ---------- */
  add('draw', text => {
    let width = 480, height = 200;
    const box = el('div', 'panel draw'), art = svg('svg', { role: 'img' }), info = el('p', 'hint'), arrow = marker(art), steps = [];
    for (const l of lines(text).filter(Boolean)) {
      const size = /^size\s+(\d+)\s+(\d+)$/.exec(l); if (size) { [width, height] = [+size[1], +size[2]]; continue; }
      const [head, label = '', tone = '', about = ''] = cells(l), [shape, ...raw] = head.split(/\s+/), n = raw.map(Number);
      const g = svg('g', { class: 'shape ' + (['blue', 'green', 'red', 'amber', 'violet'].includes(tone) ? tone : '') });
      let at;
      if (shape === 'box') { g.append(svg('rect', { x: n[0], y: n[1], width: n[2], height: n[3], rx: 9 })); at = [n[0] + n[2] / 2, n[1] + n[3] / 2 + 5]; }
      else if (shape === 'circle') { g.append(svg('circle', { cx: n[0], cy: n[1], r: n[2] })); at = [n[0], n[1] + 5]; }
      else if (shape === 'line' || shape === 'arrow') { g.append(svg('path', { d: `M${n[0]} ${n[1]}L${n[2]} ${n[3]}`, class: 'stroke', ...(shape === 'arrow' ? { 'marker-end': arrow } : {}) })); at = [(n[0] + n[2]) / 2, (n[1] + n[3]) / 2 - 7]; }
      else if (shape === 'text') at = [n[0], n[1]];
      else continue;
      if (label) g.append(svg('text', { x: at[0], y: at[1], 'text-anchor': 'middle' }, label));
      if (about) { g.classList.add('tap'); g.setAttribute('tabindex', 0); g.onclick = g.onfocus = () => { art.querySelectorAll('.lit').forEach(x => x.classList.remove('lit')); g.classList.add('lit'); info.textContent = about; }; }
      steps.push(g); art.append(g);
    }
    art.setAttribute('viewBox', `0 0 ${width} ${height}`);
    info.textContent = art.querySelector('.tap') ? 'Нажмите на часть рисунка' : '';
    box.append(art, info, player(steps));
    return box;
  }, 'Свой рисунок', 'Любая картинка из фигур: box x y ширина высота, circle x y радиус, arrow x1 y1 x2 y2, text x y. Дальше «| подпись | цвет | пояснение».', 'size 480 190\nbox 10 20 130 46 | Прокси 1 | blue | Первый прокси принимает игроков.\nbox 10 120 130 46 | Прокси 2 | blue | Второй прокси той же сети.\ncircle 260 94 46 | База | amber | Общая SQL-база: аккаунты и занятые ники.\narrow 140 43 216 82\narrow 140 143 216 106\narrow 306 94 360 94\nbox 362 70 108 48 | Игра | green | Одна сессия на аккаунт.');

  /* ---------- конструктор: свои переключатели и свой результат ---------- */
  add('build', text => {
    const [controls, template = []] = lines(text).join('\n').split(/\n---\n/).map(x => x.split('\n'));
    const box = el('div', 'panel'), screen = el('div', 'game'), values = {};
    const update = () => screen.replaceChildren(...template.flatMap(l => {
      const m = /^если\s+([^:]+):\s?(.*)$/i.exec(l);
      if (m) {
        const holds = part => { const [name, equal] = part.replace(/^!/, '').split('=').map(x => x.trim()); return (equal != null ? String(values[name]) === equal : !!values[name]) !== part.startsWith('!'); };
        if (!m[1].split(/\s+и\s+/).every(x => holds(x.trim()))) return [];
        l = m[2];
      }
      if (l.startsWith('@')) return message(l.slice(1));
      return [color(l.replace(/\{([\wа-яё]+)\}/gi, (a, k) => k in values ? values[k] : a) || ' ')];
    }));
    for (const l of controls) {
      const m = /^(выбор|флаг|число)\s+([^|]+)\|(.*)$/i.exec(l); if (!m) continue;
      const name = m[2].trim(), [label, spec = ''] = cells(m[3]), row = el('label', 'perm'), info = el('span'); info.append(el('b', null, label));
      let input, read;
      if (m[1] === 'флаг') { input = el('input'); input.type = 'checkbox'; input.checked = spec === 'true'; read = () => input.checked; row.append(info, input); }
      else if (m[1] === 'число') { const r = /(\d+)\.\.(\d+)\s*=\s*(\d+)/.exec(spec) || [0, 0, 100, 50], out = el('output'); input = el('input'); input.type = 'range'; [input.min, input.max, input.value] = r.slice(1); read = () => (out.textContent = input.value); row.append(info, input, out); }
      else { input = el('select'); spec.split(',').forEach(o => input.append(el('option', null, o.trim()))); read = () => input.value; row.append(info, input); }
      input.addEventListener('input', () => { values[name] = read(); update(); });
      values[name] = read(); box.append(row);
    }
    box.append(screen); update();
    return box;
  }, 'Конструктор', 'Свой интерактив без кода: сверху «выбор», «флаг», «число», после «---» что показать. «если имя:», «если a и !b:» и «{имя}» меняют результат.', 'выбор way | Как входит игрок | пароль, лицензия\nфлаг totp | Включена 2FA | false\nчисло min | Минимум символов в пароле | 4..32 = 8\n---\n&7Игрок &fSteve &7заходит на сервер\nесли way=пароль: &eНапишите пароль, минимум {min} символов\nесли way=лицензия: &aЛицензия подтверждена, пароль не нужен\nесли totp: &6Введите код из приложения\nесли !totp: &aДобро пожаловать!');

  /* ---------- пошаговый симулятор ---------- */
  add('sim', text => {
    const states = new Map(); let state;
    for (const l of lines(text)) {
      if (l.startsWith('= ')) { state = { lines: [], actions: [] }; states.set(l.slice(2), state); }
      else if (!state) continue;
      else if (l.startsWith('> ')) { const [label, to] = l.slice(2).split('=>').map(x => x.trim()); state.actions.push({ label, to }); }
      else if (l) state.lines.push(l);
    }
    const box = el('div', 'panel sim'), head = el('div', 'simhead'), where = el('b'), screen = el('div', 'game'), actions = el('div', 'seg'), first = states.keys().next().value;
    const go = (name, said) => {
      const s = states.get(name); if (!s) return;
      where.textContent = name;
      screen.replaceChildren(...(said ? [el('div', 'said', '> ' + said)] : []), ...s.lines.flatMap(l => l.startsWith('@') ? message(l.slice(1)) : [color(l)]));
      actions.replaceChildren(...s.actions.map(a => button('', a.label, () => go(a.to, a.label))));
    };
    head.append(where, button('btn', 'Сначала', () => go(first)));
    box.append(head, screen, actions); go(first);
    return box;
  }, 'Пошаговый тренажёр', '«= экран», строки экрана, «> кнопка => куда». Строка «@файл путь» показывает настоящий текст pnAuth.', '= Первый заход\n@login/screen.yml messages.prompt.unregistered\n> /register => Готово\n> Ничего не делать => Кик\n= Готово\n@login/screen.yml messages.prompt.authenticated\n= Кик\n&cВремя на вход вышло');

  /* ---------- шкала времени ---------- */
  add('timeline', text => {
    const all = lines(text), pick = key => { const m = all.map(l => new RegExp('^' + key + ':\\s*(.*)$').exec(l)).find(Boolean); return m && m[1]; };
    const max = +pick('до') || 100, unit = pick('единица') || '', label = pick('вопрос') || 'Прошло';
    const zones = all.map(l => /^(\d+)\.\.(\d*)\s*\|(.*)$/.exec(l)).filter(Boolean).map(m => { const [title, tone, about] = cells(m[3]); return { from: +m[1], to: m[2] ? +m[2] : max, title, tone: tone || 'blue', about }; });
    const box = el('div', 'panel timeline'), row = el('label', 'slide'), head = el('span', null, label), out = el('output'), input = el('input'), track = el('div', 'zones'), card = el('div', 'zone');
    input.type = 'range'; input.max = max; input.value = Math.round(max / 4);
    zones.forEach(z => { const i = el('i', z.tone); i.style.flex = Math.max(1, z.to - z.from); track.append(i); });
    const update = () => {
      const v = +input.value, z = zones.find(x => v >= x.from && v < x.to) || zones[zones.length - 1];
      out.textContent = v + ' ' + unit; if (!z) return;
      card.className = 'zone ' + z.tone; card.replaceChildren(el('b', null, z.title), el('span', null, z.about || ''));
    };
    input.oninput = update; head.append(out); row.append(head, input); box.append(row, track, card); update();
    return box;
  }, 'Шкала времени', 'Двигайте время и смотрите, что будет: «с..по | что происходит | цвет | пояснение».', 'вопрос: Прошло после выхода\nдо: 120\nединица: мин\n0..60 | Вход без пароля | green | Тот же IP и тот же клиент.\n60.. | Нужен пароль | red | Сессия истекла.');

  /* ---------- проверка пароля ---------- */
  add('password', text => {
    const rule = Object.fromEntries(lines(text).map(l => l.split(':').map(x => x.trim())));
    const box = el('div', 'panel'), input = el('input', 'wide'), meter = el('div', 'meter'), fill = el('b'), list = el('ul', 'checks'), verdict = el('p', 'verdict');
    const nick = rule['ник'] || 'Steve', min = +rule.min || 8, max = +rule.max || 64;
    input.value = 'steve123'; input.setAttribute('aria-label', 'Пробный пароль'); input.autocomplete = 'off'; input.spellcheck = false;
    const checks = [
      [`От ${min} до ${max} символов`, p => p.length >= min && p.length <= max],
      [`Не содержит ник ${nick}`, p => !p.toLowerCase().includes(nick.toLowerCase())],
      ['Не из самых частых', p => !/^(12345678\d*|password\d*|qwerty\w*|11111111|iloveyou|пароль\d*)$/i.test(p)],
    ];
    const update = () => {
      const p = input.value, passed = checks.map(([, test]) => !!p && test(p));
      list.replaceChildren(...checks.map(([name], i) => el('li', passed[i] ? 'ok' : 'no', name)));
      const ok = passed.every(Boolean), variety = [/[a-zа-я]/, /[A-ZА-Я]/, /\d/, /[^\wа-яё]/i].filter(r => r.test(p)).length;
      fill.style.width = Math.min(100, p.length * 4 + variety * 12) * (ok ? 1 : .5) + '%'; meter.className = 'meter ' + (!ok ? 'red' : variety > 2 ? 'green' : 'amber');
      verdict.textContent = ok ? 'Такой пароль подойдёт' : 'Такой пароль не пройдёт';
    };
    input.oninput = update; meter.append(fill);
    box.append(input, meter, list, verdict, el('p', 'hint', 'Пробуйте выдуманные пароли. Это упрощённая проверка в браузере: список частых паролей и базу утечек смотрит только сам плагин.')); update();
    return box;
  }, 'Проверка пароля', 'Игрок пробует пароль и видит, какое правило не прошло.', 'min: 8\nmax: 64\nник: Steve');

  /* ---------- подбор и блокировка ---------- */
  add('attempts', text => {
    const rule = Object.fromEntries(lines(text).map(l => l.split(':').map(x => x.trim()))), max = +rule['попыток'] || 5, lock = +rule['блокировка'] || 60, what = rule['что'] || 'пароль';
    const box = el('div', 'panel attempts'), dots = el('div', 'dots'), status = el('p', 'verdict');
    let used = 0, left = 0, timer;
    const draw = () => {
      dots.replaceChildren(...Array.from({ length: max }, (_, i) => el('i', i < used ? 'used' : '')));
      status.textContent = left ? `Ввод закрыт, осталось ${left} с` : `Осталось попыток: ${max - used} из ${max}`;
      wrong.disabled = !!left; box.classList.toggle('locked', !!left);
    };
    const reset = () => { clearInterval(timer); used = left = 0; draw(); };
    const wrong = button('btn', 'Ввести неверный ' + what, () => {
      if (++used >= max) { left = lock; timer = setInterval(() => { if (!box.isConnected) clearInterval(timer); else if (--left <= 0) reset(); else draw(); }, 1000); }
      draw();
    });
    const row = el('div', 'seg'); row.append(wrong, button('btn', 'Сбросить', reset));
    box.append(dots, status, row); draw();
    return box;
  }, 'Подбор и блокировка', 'Нажимайте «неверный пароль» и смотрите, когда ввод закроется.', 'что: пароль\nпопыток: 5\nблокировка: 60');

  /* ---------- код из приложения ---------- */
  add('totp', text => {
    const name = lines(text)[0] || 'Minecraft Server', box = el('div', 'phone'), code = el('b'), bar = el('i'), fill = el('u'), left = el('small');
    bar.append(fill); box.append(el('span', null, name), code, bar, left);
    const tick = () => {
      const now = Math.floor(Date.now() / 1000), period = Math.floor(now / 30), rest = 30 - now % 30;
      const digits = String((period * 7919 + 482913) % 1000000).padStart(6, '0');
      code.textContent = digits.slice(0, 3) + ' ' + digits.slice(3); fill.style.width = rest / .3 + '%'; left.textContent = `Пример. Новый код через ${rest} с`;
    };
    const timer = setInterval(() => { if (box.isConnected) tick(); else if (box.dataset.seen) clearInterval(timer); if (box.isConnected) box.dataset.seen = 1; }, 1000);
    tick();
    return box;
  }, 'Код из приложения', 'Как выглядит аутентификатор: код меняется каждые 30 секунд. Цифры выдуманные.', 'Minecraft Server');

  /* ---------- карточки с оборотом ---------- */
  add('cards', text => {
    const box = el('div', 'flips');
    lines(text).filter(l => l.includes('|')).forEach(l => {
      const [front, back] = cells(l), card = button('flip', '', () => { const on = card.classList.toggle('on'); card.textContent = on ? back : front; card.setAttribute('aria-pressed', on); });
      card.textContent = front; box.append(card);
    });
    return box;
  }, 'Карточки', 'Нажмите, и карточка перевернётся: «спереди | сзади».', 'Забыл пароль? | Напишите администрации сервера.\nПотерял телефон? | Войдите запасным кодом.\nЧужой вход? | Нажмите «Не я» в боте и смените пароль.');

  /* ---------- сравнение вариантов ---------- */
  add('matrix', text => {
    const [head, ...rows] = lines(text).filter(Boolean).map(cells), box = el('div', 'panel matrix'), table = el('div', 'mgrid'), tabs = el('div', 'seg');
    const pick = column => {
      [...tabs.children].forEach((b, i) => b.classList.toggle('on', i === column));
      table.replaceChildren(...rows.map(r => { const row = el('div'), v = r[column + 1] || '', mark = v === '+' ? 'yes' : v === '-' ? 'no' : ''; row.append(el('span', null, r[0]), el('b', mark, mark === 'yes' ? '✓ да' : mark === 'no' ? '✕ нет' : v)); return row; }));
    };
    head.slice(1).forEach((name, i) => tabs.append(button('', name, () => pick(i))));
    box.append(tabs, table); pick(0);
    return box;
  }, 'Сравнение вариантов', 'Первая строка — названия, дальше «признак | значение | значение». «+» и «-» станут да и нет.', 'Признак | SQLite | MySQL\nНужен отдельный сервер | - | +\nНесколько прокси | - | +\nГде лежат данные | файл в папке плагина | сервер базы');
})();
