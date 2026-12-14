// Наглядные форматы для игроков и админов. Пишутся простым текстом:
//   в pages.js:   <block type="chat"> … </block>
//   в README:     ```pn-chat … ```
// Примеры всех форматов: страница #/blocks (она же показывает запись и результат).
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const lines = text => text.replace(/^\s*\n|\n\s*$/g, '').split('\n').map(x => x.trim());

  /** Переписка в чате игры. «> …» пишет игрок, «# …» пояснение под окном, остальное отвечает сервер. */
  function chat(text) {
    const box = el('div', 'mc'), bar = el('div', 'bar'), screen = el('div', 'scr');
    bar.append(el('span', null, 'Чат'), el('i', null, 'Minecraft')); box.append(bar, screen);
    for (const l of lines(text)) {
      if (l.startsWith('> ')) screen.append(el('div', 'you', l.slice(2)));
      else if (l.startsWith('# ')) screen.append(el('div', 'note', l.slice(2)));
      else if (l) screen.append(el('div', 'line', l));
    }
    return box;
  }

  /** Конструктор команды. Первая строка — команда с <обязательными> и [необязательными] частями, дальше «имя: пример | подсказка». */
  function command(text) {
    const [syntax, ...rest] = lines(text).filter(Boolean), hints = {};
    rest.forEach(l => { const i = l.indexOf(':'); if (i > 0) { const [ex, hint] = l.slice(i + 1).split('|').map(x => x.trim()); hints[l.slice(0, i).trim()] = { ex, hint }; } });
    const box = el('div', 'cmdb'), out = el('code'), copy = window.copyButton(() => out.textContent.trim()), form = el('div', 'fields'), row = el('div', 'out');
    const parts = syntax.match(/<[^>]*>|\[[^\]]*\]|[^\s<[]+/g).map(token => {
      if (!/^[<[]/.test(token)) return { token };
      const optional = token[0] === '[', name = token.slice(1, -1), part = { token, name, optional };
      const label = el('label'), h = hints[name] || {};
      if (optional && name.startsWith('-')) {
        part.input = el('input'); part.input.type = 'checkbox';
        label.className = 'check'; label.append(part.input, el('span', null, h.hint || 'добавить ' + name));
      } else {
        part.input = el('input'); part.input.placeholder = h.ex || name;
        label.append(el('span', null, name + (optional ? ' (необязательно)' : '')), part.input);
        if (h.hint) label.append(el('small', null, h.hint));
      }
      form.append(label); return part;
    });
    const value = p => !p.input ? p.token : p.input.type === 'checkbox' ? (p.input.checked ? p.name : '') : p.input.value.trim() || (p.optional ? '' : p.token);
    const update = () => {
      out.replaceChildren(...parts.flatMap(p => { const v = value(p); return v ? [el('span', p.input ? (v === p.token ? 'todo' : 'set-v') : null, v), ' '] : []; }));
    };
    form.addEventListener('input', update);
    row.append(out, copy); box.append(row, form); update();
    return box;
  }

  /** Меню-сундук. «title: …», «rows: 3», слоты «11: 💎 | Название | строка описания | …». Слоты считаются с 0. */
  function menu(text) {
    let title = 'Меню', rows = 3; const slots = {};
    for (const l of lines(text)) {
      const m = /^([^:]+):\s*(.*)$/.exec(l); if (!m) continue;
      if (m[1] === 'title') title = m[2]; else if (m[1] === 'rows') rows = Math.min(6, Math.max(1, +m[2] || 3));
      else if (/^\d+$/.test(m[1])) slots[+m[1]] = m[2].split('|').map(x => x.trim());
    }
    const box = el('div', 'chest'), grid = el('div', 'grid'), info = el('div', 'info', 'Наведите или нажмите на предмет');
    for (let i = 0; i < rows * 9; i++) {
      const s = slots[i];
      if (!s) { grid.append(el('span', 'slot')); continue; }
      const [icon, name, ...lore] = s, b = el('button', 'slot full', icon); b.type = 'button'; b.setAttribute('aria-label', name || icon);
      const show = () => { info.replaceChildren(el('b', null, name || icon), ...lore.map(x => el('span', null, x))); grid.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); };
      b.onmouseenter = b.onfocus = b.onclick = show; grid.append(b);
    }
    box.append(el('div', 'title', title), grid, info);
    return box;
  }

  /** Подбор ответа. «? вопрос», дальше «- вариант => что делать». Ссылка: «[текст](#/страница)». */
  function choose(text) {
    const box = el('div', 'choose'), options = el('div', 'options'), answer = el('div', 'answer'); answer.hidden = true;
    for (const l of lines(text)) {
      if (l.startsWith('? ')) box.append(el('b', null, l.slice(2)));
      else if (l.startsWith('- ')) {
        const [label, result = ''] = l.slice(2).split('=>').map(x => x.trim()), b = el('button', null, label); b.type = 'button';
        b.onclick = () => {
          [...options.children].forEach(x => x.classList.toggle('on', x === b)); answer.hidden = false;
          answer.replaceChildren(...result.split(/(\[[^\]]+\]\(#[^)]+\))/).map(piece => { const m = /^\[([^\]]+)\]\((#[^)]+)\)$/.exec(piece); if (!m) return piece; const a = el('a', null, m[1]); a.href = m[2]; return a; }));
        };
        options.append(b);
      }
    }
    box.append(options, answer);
    return box;
  }

  /** Можно и нельзя. «+ …» хорошо, «- …» плохо. */
  function compare(text) {
    const box = el('div', 'compare'), good = el('ul'), bad = el('ul');
    for (const l of lines(text)) if (l[0] === '+' || l[0] === '-') (l[0] === '+' ? good : bad).append(el('li', null, l.slice(1).trim()));
    [['Так правильно', good, 'good'], ['Так не надо', bad, 'bad']].forEach(([title, list, cls]) => { if (!list.children.length) return; const col = el('div', cls); col.append(el('b', null, title), list); box.append(col); });
    return box;
  }

  /** Вопросы и ответы. «? вопрос», следующие строки — ответ. */
  function faq(text) {
    const box = el('div', 'faq'); let body;
    for (const l of lines(text)) {
      if (l.startsWith('? ')) { const d = el('details'); body = el('p'); d.append(el('summary', null, l.slice(2)), body); box.append(d); }
      else if (l && body) body.append((body.textContent ? ' ' : '') + l);
    }
    return box;
  }

  /** Путь версии dev → alpha → beta → rc → stable. Внутри можно написать текущую стадию, она подсветится. */
  const STAGES = window.STAGES = {
    dev: ['dev', 'Самая ранняя сборка. Всё может меняться.', 'только для разработки'],
    alpha: ['alpha', 'Ранний тест новых функций.', 'на тестовом сервере'],
    beta: ['beta', 'Функции готовы, идёт поиск ошибок.', 'с резервной копией'],
    rc: ['rc', 'Кандидат в релиз: остались последние проверки.', 'почти готово'],
    stable: ['stable', 'Проверенная версия для всех.', 'ставьте на рабочий сервер'],
  };
  function stages(text) {
    const current = text.trim(), box = el('div', 'stages'), row = el('div', 'row'), info = el('p');
    const show = key => { const [, about, where] = STAGES[key]; info.replaceChildren(el('b', 'stage ' + key, key), ' ' + about + ' Где использовать: ' + where + '.'); [...row.children].forEach(b => b.classList.toggle('on', b.dataset.key === key)); };
    Object.keys(STAGES).forEach(key => { const b = el('button', key, key); b.type = 'button'; b.dataset.key = key; if (key === current) b.append(el('small', null, 'сейчас')); b.onclick = () => show(key); row.append(b); });
    box.append(row, info); show(STAGES[current] ? current : 'stable');
    return box;
  }

  /** Было и стало: «до: картинка», «после: картинка». Ползунок открывает новую версию поверх старой. */
  function slider(text) {
    const src = {}; lines(text).forEach(l => { const m = /^(до|после):\s*(\S+)$/.exec(l); if (m && /^(img\/|https:)/.test(m[2])) src[m[1]] = m[2]; });
    const box = el('div', 'ba'), before = el('img'), after = el('img', 'after'), range = el('input');
    before.src = src['до'] || ''; before.alt = 'Было'; after.src = src['после'] || ''; after.alt = 'Стало';
    range.type = 'range'; range.min = 0; range.max = 100; range.value = 50; range.setAttribute('aria-label', 'Сравнить было и стало');
    const set = () => { const x = +range.value; box.style.setProperty('--x', x + '%'); box.classList.toggle('no-before', x < 14); box.classList.toggle('no-after', x > 86); };
    box.append(before, after, el('i'), el('b', 'knob', '‹ ›'), el('span', 'l', 'Было'), el('span', 'r', 'Стало'), el('em', null, 'Потяните'), range);
    set();
    /* Пока картинку не трогали, ползунок один раз качается сам, когда до него долистали. */
    let touched = false;
    const touch = () => { touched = true; box.classList.add('touched'); };
    range.oninput = () => { touch(); set(); }; range.onpointerdown = touch;
    if (window.IntersectionObserver && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const seen = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        let start;
        const swing = now => { if (touched) return; const t = Math.min(1, (now - (start ??= now)) / 1800); range.value = 50 + 24 * Math.sin(t * Math.PI * 2); set(); if (t < 1) requestAnimationFrame(swing); };
        setTimeout(() => requestAnimationFrame(swing), 350);
      }, { threshold: .6 });
      seen.observe(box);
    }
    return box;
  }

  const FORMATS = { chat, command, menu, choose, compare, faq, stages, slider };
  window.EXTRA_FORMATS.forEach(x => { FORMATS[x.type] = x.make; });
  window.makeBlock = (type, text) => FORMATS[type](text);
  /* Блок с ошибкой не ломает страницу: на его месте появляется пояснение, что не так. */
  window.renderFormats = root => root.querySelectorAll('block[type], [data-block]').forEach(node => {
    const type = node.dataset.block || node.getAttribute('type'), make = FORMATS[type];
    const fail = text => { const e = document.createElement('div'); e.className = 'callout warn'; e.innerHTML = '<b>Блок «' + esc(type) + '»</b>'; e.append(text); return e; };
    if (!make) { node.replaceWith(fail('Такого блока нет. Есть: ' + Object.keys(FORMATS).join(', ') + '.')); return; }
    try { node.replaceWith(make(node.textContent)); } catch (error) { console.error('[блок ' + type + ']', error); node.replaceWith(fail('Не получилось разобрать запись: ' + error.message)); }
  });

  /* ---------- страница с примерами ---------- */
  const SAMPLES = [
    ['slider', 'Фото «было и стало»', 'Потяните за картинку. Здесь для примера два разных окна pnMarket.', 'до: img/pnMarket/notification-catalog.png\nпосле: img/pnMarket/notification-categories.png'],
    ['stages', 'Стадии версий', 'Показать, насколько версия готова. Нажмите на стадию, чтобы прочитать про неё.', 'beta'],
    ['chat', 'Чат игры', 'Показать, что игрок пишет и что отвечает сервер. Кнопка «Проиграть» появляется сама.', '✦ Аккаунт не зарегистрирован\n> /register ******** ********\n✔ Вы авторизованы.\n# Пароль в чате скрыт звёздочками'],
    ['command', 'Конструктор команды', 'Игрок или админ заполняет поля и копирует готовую команду.', '/ban <ник> <время> <причина> [-s]\nник: Steve | кого наказать\nвремя: 7d | например 30m, 12h, 7d\nпричина: читы'],
    ['menu', 'Меню-сундук', 'Объяснить внутриигровое меню без скриншота. Ниже условный пример.', 'title: Пример меню\nrows: 3\n11: 💎 | Алмаз | Нажмите, чтобы продать\n13: 📜 | Задания | Обновляются каждый день\n15: ⚙ | Настройки'],
    ['choose', 'Подбор по вопросу', 'Помочь выбрать, не заставляя читать всё.', '? Что вам нужно?\n- Простой вход => Подойдёт [вход по паролю](#/password).\n- Не вводить пароль каждый раз => Включите [вход по IP](#/session).\n- Максимальная защита => Добавьте [2FA](#/totp).'],
    ['compare', 'Можно и нельзя', 'Типичные ошибки рядом с правильным вариантом.', '+ Длинный пароль, которого нет на других сайтах\n+ Подтверждение входа в мессенджере\n- Пароль, совпадающий с ником\n- Сообщать пароль администрации'],
    ['faq', 'Вопросы и ответы', 'Короткие ответы, которые раскрываются по клику.', '? Забыл пароль, что делать?\nНапишите администрации сервера.'],
  ];
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const NOTE = '# 1.4.0\nЛимиты продажи и окно настроек прямо в игре.\n\nТеперь можно ограничить, сколько игрок продаёт за день. Всё настраивается из меню.\n\n![Каталог](img/pnMarket/notification-catalog.png)\n![Категории](img/pnMarket/notification-categories.png)\n\n## Важно\n- Перед обновлением сделайте копию папки плагина\n\n## Новое\n- Лимиты продажи на игрока #a1b2c3d4\n  Лимит задаётся на предмет и сбрасывается в полночь.\n- Окно настроек прямо в игре\n\n## Исправлено\n- Цена больше не сбрасывается после перезахода #9f8e7d6c\n\n## Удалено\n- Старая команда `/sellold`';
  const SAMPLE = { v: '1.4.0', date: '2026-12-09', prev: '', notes: NOTE.replace(/^# .*\n/, ''), items: [
    ['Лимиты продажи на игрока', '', 'a1b2c3d4', '2026-12-08', 5, 210, 14, true],
    ['Исправление: цена после перезахода', '', '9f8e7d6c', '2026-12-07', 2, 18, 4, true] ] };
  const RULES = [['Первый абзац', 'строка «о чём версия», видна всегда'], ['Остальной текст и фото', 'под «Подробнее» у версии'], ['## Важно', 'что сделать при обновлении'], ['## Новое, ## Исправлено, ## Изменено, ## Удалено', 'пункты изменений и счётчики; можно и строкой «- Новое: …»'], ['#a1b2c3d4 в пункте', 'привязка к коммиту: дата, файлы, ссылка'], ['Строки с отступом под пунктом', 'под «Подробнее» у этого пункта']];
  const noteSample = `<h2 id="h-release">Описание версии</h2><p>Так оформляется обновление в журнале (пример выдуманный). Файл: <code>.pnlibrary/changelogs/&lt;версия&gt;.md</code> в репозитории плагина или <code>site/notes/&lt;плагин&gt;/&lt;версия&gt;.md</code>, потом <code>python gen-plugins.py</code>.</p><div class="code" data-lang="markdown"><pre><code>${esc(NOTE)}</code></pre></div>`
    + `<table><tr><th>Что пишете</th><th>Что получается</th></tr>${RULES.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>`
    + `<div class="log sample">${window.releaseCard({ id: 'pnMarket', docs: false }, SAMPLE, true).replace(/href="#\/l-pnMarket:/g, 'href="#/blocks:')}</div>`;
  const ALL = window.EXTRA_FORMATS.map(x => [x.type, x.name, x.why, x.sample]).concat(SAMPLES);
  /* Реестр блоков [тип, название, зачем, пример]: по нему сверяется content.js и строится справочник (#/guide). */
  window.WIDGET_LIST = ALL;
  const card = ([type, name, why, source]) => `<h2 id="f-${type}">${name}</h2><p>${why}</p><div class="code" data-lang="pn-${type}"><pre><code>${esc(source)}</code></pre></div>`
    + `<button type="button" class="btn try" data-try="${type}">Изменить и посмотреть</button><div class="live"><block type="${type}">${esc(source)}</block></div>`;
  const index = `<div class="findex">${ALL.map(([type, name]) => `<button type="button" data-goto="f-${type}">${name}</button>`).join('')}<button type="button" data-goto="h-release">Описание версии</button></div>`;
  PAGES.push({ id: 'blocks', plugin: null, section: 'home', group: 'Каталог', title: 'Наглядные блоки', lead: 'Всё можно потрогать и вставить на любую страницу: в README и описаниях версий пишется ```pn-имя, в pages.js — тег block.',
    html: index + ALL.map(card).join('') + noteSample });

  document.addEventListener('click', e => {
    const go = e.target.closest('[data-goto]');
    if (go) document.getElementById(go.dataset.goto).scrollIntoView();
    const t = e.target.closest('[data-try]');
    if (!t) return;
    const live = t.nextElementSibling, area = document.createElement('textarea');
    area.className = 'tryarea'; area.spellcheck = false; area.setAttribute('aria-label', 'Запись блока');
    area.value = t.previousElementSibling.querySelector('code').textContent; area.rows = Math.min(14, area.value.split('\n').length + 1);
    area.oninput = () => live.replaceChildren(FORMATS[t.dataset.try](area.value));
    t.previousElementSibling.hidden = true; t.replaceWith(area); area.focus({ preventScroll: true });
  });
})();
