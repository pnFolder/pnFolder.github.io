// Интерактивные форматы: «потыкать и подвигать». Пишутся простым текстом, как остальные (см. formats.js и #/blocks):
// <block type="имя"> в pages.js, ```pn-имя в README и описаниях версий.
// Чтобы добавить формат: функция (text) => элемент и строка add(имя, функция, название, зачем, пример).
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const button = (cls, text, click) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = click; return b; };
  const lines = text => text.replace(/^\s*\n|\n\s*$/g, '').split('\n');
  const cells = line => line.split('|').map(x => x.trim());
  const EXTRA = window.EXTRA_FORMATS = [];
  const add = (type, make, name, why, sample) => EXTRA.push({ type, make, name, why, sample });

  /* Цвета игры: понимает и &a, &l, &#ff8800, и теги <green>, <gradient:…>. */
  const CODES = ['black', 'dark_blue', 'dark_green', 'dark_aqua', 'dark_red', 'dark_purple', 'gold', 'gray', 'dark_gray', 'blue', 'green', 'aqua', 'red', 'light_purple', 'yellow', 'white'];
  const STYLES = { l: 'bold', o: 'italic', n: 'underlined', m: 'strikethrough', r: 'reset' };
  const colored = (cls, text) => {
    const box = el('div', cls);
    box.append(window.MiniMessage.toDom(String(text).replace(/&(#[0-9a-f]{6}|[0-9a-flomnr])/gi, (_, c) => c[0] === '#' ? '<reset><' + c + '>' : /[0-9a-f]/i.test(c) ? '<reset><' + CODES[parseInt(c, 16)] + '>' : '<' + STYLES[c.toLowerCase()] + '>')));
    return box;
  };
  /* Блоки, разделённые строкой «---». */
  const parts = text => lines(text).join('\n').split(/\n\s*---\s*\n/).map(x => x.split('\n'));
  /* «имя: значение» в начале строк; остальное возвращается как есть. */
  const options = (text, names) => {
    const found = {}, rest = [];
    lines(text).forEach(l => { const m = /^\s*([^:|]+):\s*(.*)$/.exec(l); if (m && names.includes(m[1].trim())) found[m[1].trim()] = m[2]; else rest.push(l); });
    return [found, rest];
  };

  /* ---------- голограмма ---------- */
  add('hologram', text => {
    const pages = parts(text), box = el('div', 'holo'), air = el('div', 'air'), bar = el('div', 'wbar'), label = el('span');
    let at = 0;
    const show = () => {
      air.replaceChildren(...pages[at].map(l => { const item = /^\s*item:\s*(.+)$/.exec(l); return item ? el('div', 'drop', item[1]) : colored('hl-line', l || ' '); }), el('i', 'block'));
      label.textContent = pages.length > 1 ? `Страница ${at + 1} из ${pages.length}` : 'Так голограмма выглядит в игре';
    };
    const turn = step => { at = (at + step + pages.length) % pages.length; show(); };
    bar.append(label);
    if (pages.length > 1) { bar.append(button('', '‹', () => turn(-1)), button('', '›', () => turn(1))); air.onclick = () => turn(1); air.classList.add('click'); }
    bar.append(button('sky', 'День / ночь', () => box.classList.toggle('night')));
    box.append(air, bar); show();
    return box;
  }, 'Голограмма', 'Строки парят над блоком. Несколько страниц разделяются «---», листаются нажатием.', '&6&lТОП КЛАНОВ\n&7обновляется раз в минуту\nitem: 🏆\n&e1. &fWolves &8— &a12 400\n&e2. &fNorth &8— &a9 870\n---\n<gradient:#55ffff:#ff55ff>ТОП БОЙЦОВ</gradient>\n&e1. &fSteve &8— &c312\n&e2. &fAlex &8— &c280');

  /* ---------- таблички ---------- */
  add('sign', text => {
    const box = el('div', 'signs');
    parts(text).forEach(sign => {
      const board = el('div', 'sign');
      [0, 1, 2, 3].forEach(i => board.append(colored('sl', sign[i] || ' ')));
      box.append(board);
    });
    return box;
  }, 'Таблички', 'До четырёх строк на табличке, несколько табличек через «---».', '&1[Warp]\n&0&lМАГАЗИН\n&0Нажмите ПКМ\n&8бесплатно\n---\n&4[Кейсы]\n&0Легендарный\n&0Ключ: 1\n&2открыть');

  /* ---------- права ---------- */
  add('perms', text => {
    const [found, rest] = options(text, ['роли']), roles = (found['роли'] || 'Игрок, Админ').split(',').map(x => x.trim());
    const rows = rest.filter(l => l.includes('|')).map(l => { const [node, about, from] = cells(l); return { node, about, from: Math.max(0, roles.indexOf(from)) }; });
    const box = el('div', 'panel'), tabs = el('div', 'seg'), list = el('div', 'perm-list'), foot = el('div', 'out-code'), code = el('code'), count = el('p', 'hint');
    let role = 0, on = new Set();
    const output = () => {
      code.textContent = [...on].map(i => `/lp group ${roles[role].toLowerCase()} permission set ${rows[i].node} true`).join('\n') || 'Прав нет';
      count.textContent = `У роли «${roles[role]}» прав: ${on.size} из ${rows.length}`;
    };
    const pick = r => {
      role = r; on = new Set(rows.map((x, i) => x.from <= r ? i : -1).filter(i => i >= 0));
      [...tabs.children].forEach((b, i) => b.classList.toggle('on', i === r));
      list.replaceChildren(...rows.map((x, i) => {
        const row = el('label', 'perm'), check = el('input'), info = el('span');
        check.type = 'checkbox'; check.checked = on.has(i);
        check.onchange = () => { check.checked ? on.add(i) : on.delete(i); output(); };
        info.append(el('b', null, x.about || x.node), el('code', null, x.node));
        row.append(info, el('small', null, 'с роли ' + roles[x.from]), check);
        return row;
      }));
      output();
    };
    roles.forEach((name, i) => tabs.append(button('', name, () => pick(i))));
    foot.append(code, window.copyButton(() => code.textContent));
    box.append(tabs, list, count, foot); pick(0);
    return box;
  }, 'Права по ролям', 'Выберите роль: видно, что ей доступно, и готовые команды LuckPerms. Старшая роль получает права младших.', 'роли: Игрок, VIP, Модератор\npnclans.use | Вступать в кланы | Игрок\npnclans.create | Создать клан | VIP\npnclans.color | Цветное название | VIP\npnclans.admin.delete | Удалить чужой клан | Модератор');

  /* ---------- редактор текста с подстановками ---------- */
  add('text', text => {
    const [found, rest] = options(text, ['текст']), vars = rest.map(l => /^\s*([\w-]+)\s*=\s*(.*)$/.exec(l)).filter(Boolean);
    const box = el('div', 'panel'), source = el('textarea'), fields = el('div', 'fields2'), screen = el('div', 'game'), values = {};
    source.value = (found['текст'] || '').replace(/\\n/g, '\n'); source.rows = 2; source.setAttribute('aria-label', 'Текст сообщения'); source.spellcheck = false;
    const update = () => screen.replaceChildren(...source.value.split('\n').map(l => colored('gl', l.replace(/\{([\w-]+)\}/g, (a, k) => k in values ? values[k] : a) || ' ')));
    vars.forEach(([, name, value]) => {
      const label = el('label'), input = el('input'); input.value = values[name] = value;
      input.oninput = () => { values[name] = input.value; update(); };
      label.append(el('code', null, '{' + name + '}'), input); fields.append(label);
    });
    const swatches = el('div', 'swatches');
    CODES.forEach((name, i) => {
      const b = button('', '', () => { source.setRangeText('&' + i.toString(16), source.selectionStart, source.selectionEnd, 'end'); source.focus(); update(); });
      b.style.background = colored('', '&' + i.toString(16) + 'x').querySelector('span').style.color; b.title = '&' + i.toString(16); b.setAttribute('aria-label', 'Цвет ' + name); swatches.append(b);
    });
    const raw = el('div', 'rawrow'); raw.append(source, window.copyButton(() => source.value));
    source.oninput = update;
    box.append(screen, raw, swatches, fields); update();
    return box;
  }, 'Редактор сообщения', 'Пишите текст, нажимайте на цвета, меняйте подстановки и сразу видно результат.', 'текст: &6[Кланы] &f{player} &7вступил в клан &a{clan}&7! Участников: &e{count}\nplayer = Steve\nclan = Wolves\ncount = 12');

  /* ---------- настройки → файл ---------- */
  add('config', text => {
    const box = el('div', 'panel'), form = el('div', 'cfg-form'), code = el('code'), out = el('div', 'out-code'), state = [];
    const write = () => {
      const result = [], opened = [];
      state.forEach(({ key, value }) => {
        const path = key.split('.');
        path.forEach((name, depth) => {
          if (depth === path.length - 1) result.push('  '.repeat(depth) + name + ': ' + value());
          else if (opened[depth] !== name) { result.push('  '.repeat(depth) + name + ':'); opened.length = depth; opened[depth] = name; }
        });
      });
      code.textContent = result.join('\n');
    };
    lines(text).filter(l => l.includes('|')).forEach(l => {
      const [key, about, spec] = cells(l), row = el('label', 'perm'), info = el('span'), range = /^(-?\d+)\.\.(-?\d+)\s*=\s*(-?\d+)$/.exec(spec);
      let input, value;
      info.append(el('b', null, about), el('code', null, key));
      if (/^(true|false)$/.test(spec)) { input = el('input'); input.type = 'checkbox'; input.checked = spec === 'true'; value = () => input.checked; row.append(info, input); }
      else if (range) {
        input = el('input'); input.type = 'range'; [input.min, input.max, input.value] = range.slice(1);
        const shown = el('output', null, input.value); value = () => (shown.textContent = input.value); row.append(info, input, shown);
      } else { input = el('select'); spec.split('/').forEach(o => input.append(el('option', null, o.trim()))); value = () => input.value; row.append(info, input); }
      input.addEventListener('input', write);
      state.push({ key, value }); form.append(row);
    });
    out.append(code, window.copyButton(() => code.textContent)); box.append(form, out); write();
    return box;
  }, 'Настройки с готовым файлом', 'Переключайте и двигайте, ниже получается кусок config.yml. Значения: true/false, «от..до = сейчас» или варианты через «/».', 'clan.max-members | Участников в клане | 5..100 = 20\nclan.friendly-fire | Урон по своим | false\nclan.chat.enabled | Чат клана | true\nstorage.type | Где хранить | sqlite / mysql');

  /* ---------- калькулятор ---------- */
  function evaluate(expression, vars) {
    const tokens = expression.match(/\d+(\.\d+)?|[A-Za-zА-Яа-яЁё_][\wА-Яа-яЁё]*|\S/g) || [];
    let i = 0;
    const FN = { pow: Math.pow, min: Math.min, max: Math.max, floor: Math.floor, ceil: Math.ceil, round: Math.round };
    const sum = () => { let v = product(); while (tokens[i] === '+' || tokens[i] === '-') v = tokens[i++] === '+' ? v + product() : v - product(); return v; };
    const product = () => { let v = atom(); while (tokens[i] === '*' || tokens[i] === '/') v = tokens[i++] === '*' ? v * atom() : v / atom(); return v; };
    const atom = () => {
      const t = tokens[i++];
      if (t === '-') return -atom();
      if (t === '(') { const v = sum(); i++; return v; }
      if (Object.hasOwn(FN, t)) { i++; const args = [sum()]; while (tokens[i] === ',') { i++; args.push(sum()); } i++; return FN[t](...args); }
      return Object.hasOwn(vars, t) ? vars[t] : +t;
    };
    return sum();
  }
  add('calc', text => {
    const box = el('div', 'panel'), results = el('div', 'results'), inputs = {}, formulas = [];
    for (const l of lines(text)) {
      const result = /^\s*=\s*([^|]+)\|(.+?)(?:\|(.*))?$/.exec(l);
      if (result) { formulas.push({ name: result[1].trim(), formula: result[2], unit: (result[3] || '').trim() }); continue; }
      if (!l.includes('|')) continue;
      const [name, label, spec] = cells(l), range = /^(-?\d+)\.\.(-?\d+)\s*=\s*(-?\d+)$/.exec(spec); if (!range) continue;
      const row = el('label', 'slide'), head = el('span', null, label), shown = el('output'), input = el('input');
      input.type = 'range'; [input.min, input.max, input.value] = range.slice(1);
      input.oninput = () => update(); inputs[name] = { input, shown };
      head.append(shown); row.append(head, input); box.append(row);
    }
    const update = () => {
      const vars = {};
      for (const [name, x] of Object.entries(inputs)) { vars[name] = +x.input.value; x.shown.textContent = (+x.input.value).toLocaleString('ru'); }
      results.replaceChildren(...formulas.map(f => {
        const v = evaluate(f.formula, vars), card = el('div');
        card.append(el('span', null, f.name), el('b', null, Number.isFinite(v) ? v.toLocaleString('ru', { maximumFractionDigits: 2 }) + (f.unit ? ' ' + f.unit : '') : '—'));
        return card;
      }));
    };
    box.append(results); update();
    return box;
  }, 'Калькулятор', 'Ползунки и формулы: комиссии, цены, награды. Строка с «=» считает результат.', 'price | Цена лота | 100..10000 = 1500\nfee | Комиссия, % | 0..30 = 5\nlots | Лотов в день | 1..50 = 4\n= Продавец получит | price * (100 - fee) / 100 | монет\n= Комиссия за день | price * fee / 100 * lots | монет');

  /* ---------- тест ---------- */
  add('quiz', text => {
    const box = el('div', 'panel quiz'), score = el('span', 'score'), head = el('div', 'qhead'), questions = [];
    for (const l of lines(text).map(x => x.trim()).filter(Boolean)) {
      if (l.startsWith('? ')) questions.push({ ask: l.slice(2), options: [] });
      else if (/^[+-] /.test(l) && questions.length) questions[questions.length - 1].options.push({ text: l.slice(2), right: l[0] === '+' });
    }
    const body = el('div');
    const start = () => {
      let right = 0, done = 0;
      const tell = () => { score.textContent = done === questions.length ? `Верно ${right} из ${questions.length}` : `${done} из ${questions.length}`; };
      body.replaceChildren(...questions.map(q => {
        const block = el('div', 'q'); block.append(el('b', null, q.ask));
        const choices = q.options.map(o => button('answer', o.text, () => {
          done++; if (o.right) right++;
          choices.forEach((c, i) => { c.disabled = true; if (q.options[i].right) c.classList.add('right'); });
          if (!o.right) choices[q.options.indexOf(o)].classList.add('wrong');
          tell();
        }));
        block.append(...choices); return block;
      }));
      tell();
    };
    head.append(el('b', null, 'Проверьте себя'), score);
    box.append(head, body, button('btn', 'Пройти заново', start)); start();
    return box;
  }, 'Мини-тест', 'Вопрос начинается с «?», верный ответ с «+», неверный с «-».', '? Какая команда создаёт клан?\n- /clan join\n+ /clan create\n- /clan new\n? Кто может распустить клан?\n+ Только лидер\n- Любой участник');

  /* ---------- полосы ---------- */
  add('bars', text => {
    const rows = lines(text).filter(l => l.includes('|')).map(cells), max = Math.max(...rows.map(r => parseFloat(r[1]) || 0), 1), box = el('div', 'panel bars');
    rows.forEach(([name, value, unit]) => { const row = el('div'), track = el('i'), fill = el('b'); fill.style.width = 100 * (parseFloat(value) || 0) / max + '%'; track.append(fill); row.append(el('span', null, name), track, el('em', null, value + (unit ? ' ' + unit : ''))); box.append(row); });
    return box;
  }, 'Сравнение полосами', '«Название | число | единица».', 'SQLite | 50 | игроков\nMySQL | 500 | игроков\nMySQL + кеш | 2000 | игроков');

  /* ---------- крафт ---------- */
  add('craft', text => {
    const [found, rest] = options(text, ['результат']), legend = {}, grid = [];
    rest.forEach(l => { const m = /^\s*(\S)\s*=\s*(.+)$/.exec(l); if (m) { const [icon, name] = cells(m[2]); legend[m[1]] = { icon, name }; } else if (l.trim()) grid.push(l.trim().split(/\s+/)); });
    const box = el('div', 'craft'), table = el('div', 'cgrid'), info = el('p', 'hint', 'Нажмите на предмет');
    const slot = item => { if (!item) return el('span', 'cslot'); const b = button('cslot', item.icon, () => { info.textContent = item.name || item.icon; }); b.onmouseenter = b.onclick; b.setAttribute('aria-label', item.name || item.icon); return b; };
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) table.append(slot(legend[(grid[r] || [])[c]]));
    const [icon, name] = cells(found['результат'] || '❔'), row = el('div', 'crow');
    row.append(table, el('span', 'arrow', '→'), slot({ icon, name }));
    box.append(row, info);
    return box;
  }, 'Рецепт крафта', 'Три строки сетки (точка — пусто), потом что значит буква.', 'G N G\nN S N\nG N G\nG = 🟨 | Золотой слиток\nN = ⭐ | Звезда Незера\nS = 💠 | Осколок ключа\nрезультат: 🗝 | Легендарный ключ');

  /* ---------- боковая таблица (scoreboard) ---------- */
  add('board', text => {
    const [first, ...rest] = lines(text), box = el('div', 'game side'), board = el('div', 'board');
    board.append(colored('bt', first), ...rest.map(l => { const [a, b] = l.split('|'), row = el('div', 'br'); row.append(colored('', a || ' ')); if (b) row.append(colored('', b.trim())); return row; }));
    box.append(board);
    return box;
  }, 'Боковая таблица', 'Первая строка — заголовок, «|» прижимает значение вправо.', '&6&lСЕРВЕР\n&7\n&fБаланс: | &a12 500\n&fКлан: | &bWolves\n&fОнлайн: | &e148\n&7\n&eplay.example.net');

  /* ---------- список игроков (Tab) ---------- */
  add('tab', text => {
    const [top = [], players = [], bottom = []] = parts(text), box = el('div', 'game tablist'), grid = el('div', 'tgrid');
    players.filter(Boolean).forEach(l => {
      const [name, ping] = cells(l), ms = parseInt(ping, 10) || 0, row = el('div', 'tp');
      row.append(colored('', name), el('i', ms < 100 ? 'good' : ms < 250 ? 'mid' : 'bad', ms + ' мс')); grid.append(row);
    });
    box.append(...top.map(l => colored('tc', l || ' ')), grid, ...bottom.map(l => colored('tc', l || ' ')));
    return box;
  }, 'Список игроков (Tab)', 'Шапка, потом «---», игроки «имя | пинг», снова «---» и подвал.', '&6&lМОЙ СЕРВЕР\n&7Выживание\n---\n&c[Админ] &fSteve | 24\n&a[VIP] &fAlex | 61\n&7Herobrine | 140\n&7Notch | 320\n---\n&7Онлайн: &a4');

  /* ---------- надписи на экране ---------- */
  add('screen', text => {
    const [f] = options(text, ['title', 'subtitle', 'actionbar', 'bossbar']), box = el('div', 'game screen');
    const stage = () => {
      box.replaceChildren();
      if (f.bossbar) { const boss = el('div', 'boss'); boss.append(colored('', f.bossbar), el('i')); box.append(boss); }
      const middle = el('div', 'mid');
      if (f.title) middle.append(colored('big', f.title));
      if (f.subtitle) middle.append(colored('', f.subtitle));
      box.append(middle, colored('action', f.actionbar || ' '), button('replay', '▶ Проиграть', stage));
    };
    stage();
    return box;
  }, 'Надписи на экране', 'Title, subtitle, actionbar и bossbar так, как их увидит игрок.', 'bossbar: &cДо конца боя: 12 сек\ntitle: &6&lПОБЕДА\nsubtitle: &7клан &aWolves &7захватил точку\nactionbar: &e+250 монет');

  /* ---------- файлы плагина ---------- */
  add('files', text => {
    const box = el('div', 'panel files'), tree = el('div'), info = el('p', 'hint', 'Нажмите на файл или папку'), rows = [];
    lines(text).filter(l => l.trim()).forEach(l => {
      const depth = Math.floor((l.length - l.trimStart().length) / 2), [name, about] = cells(l.trim()), folder = name.endsWith('/');
      const b = button(folder ? 'dir' : '', name, () => {
        rows.forEach(r => r.b.classList.toggle('on', r.b === b)); info.textContent = about || name;
        if (!folder) return;
        const closed = b.classList.toggle('closed');
        for (let i = rows.findIndex(r => r.b === b) + 1; i < rows.length && rows[i].depth > depth; i++) { rows[i].b.hidden = closed; rows[i].b.classList.remove('closed'); }
      });
      b.style.paddingLeft = 10 + depth * 18 + 'px'; rows.push({ b, depth }); tree.append(b);
    });
    box.append(tree, info);
    return box;
  }, 'Файлы плагина', 'Отступ в два пробела — вложенность, после «|» объяснение. Папки сворачиваются.', 'plugins/pnClans/ | Папка плагина\n  config.yml | Главные настройки\n  messages.yml | Все тексты\n  menus/ | Внутриигровые меню\n    main.yml | Главное меню клана\n  data.db | База, не редактируйте');
})();
