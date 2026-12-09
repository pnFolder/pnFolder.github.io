// Интерактивные блоки. Всё включается само по разметке страницы:
//   .flow                     путь по шагам, кнопка «Показать по шагам»
//   .mc                       окно игры, кнопка «Проиграть»
//   .code                     код с кнопкой копирования
//   таблица с /командами      поиск по строкам, клик по команде копирует
//   ol.steps                  чек-лист с полосой прогресса
//   <tabs><tab name="…">      вкладки
//   img.shot                  увеличение по клику
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  /** Кнопка-иконка «Копировать»: после копирования на секунду показывает галочку. */
  window.copyButton = text => {
    const b = el('button', 'copy'); b.type = 'button'; b.title = 'Копировать'; b.setAttribute('aria-label', 'Копировать');
    b.onclick = () => navigator.clipboard.writeText(text()).then(() => { b.classList.add('ok'); b.title = 'Скопировано'; setTimeout(() => { b.classList.remove('ok'); b.title = 'Копировать'; }, 1300); });
    return b;
  };
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function flow(box) {
    const steps = [...box.children].filter(x => !x.classList.contains('arr'));
    if (steps.length < 2) return;
    const bar = el('div', 'tools'), play = el('button', 'btn', '▶ Показать по шагам');
    const mark = n => steps.forEach((s, i) => { s.classList.toggle('now', i === n); s.classList.toggle('done', n >= 0 && i < n); });
    steps.forEach((s, i) => s.addEventListener('click', () => mark(i)));
    play.onclick = () => { steps.forEach((_, i) => later(() => mark(i), i * 1100)); };
    bar.append(play); box.before(bar);
  }
  function game(box) {
    const lines = [...box.querySelectorAll('.scr > .line, .scr > .you')];
    if (lines.length < 2) return;
    const bar = box.querySelector('.bar'); if (!bar) return;
    const play = el('button', 'play', '▶ Проиграть');
    play.onclick = () => { lines.forEach(l => l.classList.add('wait')); lines.forEach((l, i) => later(() => l.classList.remove('wait'), 250 + i * 750)); };
    bar.append(play);
  }
  function code(box) {
    const head = el('div', 'cap'), source = box.querySelector('code'), text = source.textContent;
    head.append(el('span', null, box.dataset.lang), window.copyButton(() => text)); box.prepend(head);
    if (!/^(ya?ml|properties|toml)$/i.test(box.dataset.lang)) return;
    source.replaceChildren(...text.split('\n').flatMap(line => {
      const m = /^(\s*(?:- )?)([^#:\s][^:]*)(:)(.*)$/.exec(line);
      if (/^\s*#/.test(line)) return [el('span', 'com', line), '\n'];
      return m ? [m[1], el('span', 'key', m[2]), m[3], el('span', 'val', m[4]), '\n'] : [line, '\n'];
    }));
  }
  function commands(table) {
    const rows = [...table.querySelectorAll('tr')].slice(1);
    const cmds = rows.map(r => r.cells[0] && r.cells[0].querySelector('code')).filter(c => c && c.textContent.startsWith('/'));
    if (!cmds.length) return;
    table.classList.add('cmds');
    cmds.forEach(c => { c.title = 'Скопировать команду'; c.onclick = () => { navigator.clipboard.writeText(c.textContent); c.classList.add('copied'); setTimeout(() => c.classList.remove('copied'), 1000); }; });
    if (rows.length < 6) return;
    const input = el('input', 'tfind'); input.type = 'search'; input.placeholder = 'Найти команду или действие'; input.setAttribute('aria-label', input.placeholder);
    input.oninput = () => { const q = input.value.toLowerCase(); rows.forEach(r => r.hidden = !r.textContent.toLowerCase().includes(q)); };
    table.before(input);
  }
  function checklist(list) {
    const items = [...list.children], head = el('div', 'progress'), label = el('span'), track = el('i'), fill = el('b');
    track.append(fill); head.append(label, track); list.before(head);
    const update = () => { const n = items.filter(x => x.classList.contains('done')).length; label.textContent = `Готово ${n} из ${items.length}`; fill.style.width = 100 * n / items.length + '%'; };
    items.forEach(item => {
      const mark = el('button', 'mark'); mark.type = 'button'; mark.setAttribute('aria-label', 'Отметить шаг выполненным');
      mark.onclick = () => { item.classList.toggle('done'); update(); };
      item.prepend(mark);
    });
    update();
  }
  function tabs(node) {
    const box = el('div', 'tabs'), head = el('div', 'filters'), panes = [...node.querySelectorAll(':scope > tab')];
    box.append(head);
    panes.forEach((p, i) => {
      const button = el('button', i ? '' : 'on', p.getAttribute('name')), pane = el('div');
      button.type = 'button'; pane.hidden = i > 0; pane.append(...p.childNodes);
      button.onclick = () => { [...head.children].forEach(b => b.classList.toggle('on', b === button)); [...box.children].slice(1).forEach(x => x.hidden = x !== pane); };
      head.append(button); box.append(pane);
    });
    node.replaceWith(box);
  }
  function zoom(img) {
    img.onclick = () => { const veil = el('div', 'zoom'), big = img.cloneNode(); big.onclick = null; veil.append(big); veil.onclick = () => veil.remove(); document.body.append(veil); };
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.zoom').forEach(z => z.remove()); });
  addEventListener('hashchange', () => document.querySelectorAll('.zoom').forEach(z => z.remove()));

  window.enhanceBlocks = root => {
    timers.forEach(clearTimeout); timers = [];
    window.renderFormats(root);
    root.querySelectorAll('tabs').forEach(tabs);
    root.querySelectorAll('.flow').forEach(flow);
    root.querySelectorAll('.mc').forEach(game);
    root.querySelectorAll('.code').forEach(code);
    root.querySelectorAll('table').forEach(commands);
    root.querySelectorAll('ol.steps').forEach(checklist);
    root.querySelectorAll('img.shot').forEach(zoom);
  };
})();
