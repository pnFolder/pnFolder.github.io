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
  const NAMES = { java: 'Java', kotlin: 'Kotlin', kt: 'Kotlin', js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript', json: 'JSON', yml: 'YAML', yaml: 'YAML', bash: 'Bash', sh: 'Bash', shell: 'Shell', console: 'Консоль', properties: 'Properties', toml: 'TOML', xml: 'XML', sql: 'SQL', groovy: 'Groovy', gradle: 'Gradle' };
  const LIMIT = 18;
  /** Блок кода: подсветка, номера строк, выделение строк {2,4-6}, заголовок title="…", сворачивание длинного, копирование, перенос строк. */
  function code(box) {
    const source = box.querySelector('code'), text = source.textContent.replace(/\n$/, ''), lang = box.dataset.lang || '';
    const lines = text.split('\n').length, pre = box.querySelector('pre');
    const hl = window.highlightCode && window.highlightCode(lang, text);
    if (hl) { source.replaceChildren(hl); box.classList.add('hl'); }
    else if (/^(ya?ml|properties|toml)$/i.test(lang)) {
      source.replaceChildren(...text.split('\n').flatMap(line => {
        const m = /^(\s*(?:- )?)([^#:\s][^:]*)(:)(.*)$/.exec(line);
        if (/^\s*#/.test(line)) return [el('span', 'com', line), '\n'];
        return m ? [m[1], el('span', 'key', m[2]), m[3], el('span', 'val', m[4]), '\n'] : [line, '\n'];
      }));
    }
    if (box.hasAttribute('data-nocap')) return;
    // шапка: язык, имя файла, перенос, копирование
    const head = el('div', 'cap'), left = el('span', 'lang', NAMES[lang.toLowerCase()] || lang);
    head.append(left);
    if (box.dataset.title) head.append(el('span', 'file', box.dataset.title));
    const tools = el('span', 'ctools');
    if (!box.hasAttribute('data-nocopy')) tools.append(window.copyButton(() => text));
    head.append(tools); box.prepend(head);
    // номера строк и выделение
    if (lines >= 4 && !box.hasAttribute('data-nonum') && lang !== 'текст') {
      const g = el('span', 'gut', Array.from({ length: lines }, (_, i) => i + 1).join('\n')); g.setAttribute('aria-hidden', 'true'); pre.prepend(g); box.classList.add('num');
    }
    if (box.dataset.hl) {
      const set = new Set(); box.dataset.hl.split(',').forEach(r => { const [x, y] = r.split('-').map(n => +n.trim()); for (let n = x; n <= (y || x); n++) set.add(n); });
      set.forEach(n => { const band = el('i', 'band'); band.style.setProperty('--n', n - 1); pre.append(band); });
    }
    // длинное сворачиваем
    if (lines > LIMIT) {
      box.classList.add('long', 'folded');
      const more = el('button', 'showmore', 'Показать ещё ' + (lines - LIMIT) + ' строк'); more.type = 'button';
      more.onclick = () => { const f = box.classList.toggle('folded'); more.textContent = f ? 'Показать ещё ' + (lines - LIMIT) + ' строк' : 'Свернуть'; };
      box.append(more);
    }
  }
  /** Подряд идущие блоки с tab="…" складываются во вкладки (Java / Kotlin). Выбранный язык запоминается и переключает все такие наборы. */
  function codeTabs(root) {
    const blocks = [...root.querySelectorAll('.code[data-tab]')];
    for (const first of blocks) {
      if (first.closest('.codetabs') || first.previousElementSibling?.matches('.code[data-tab]')) continue;
      const run = [first]; for (let n = first.nextElementSibling; n && n.matches('.code[data-tab]'); n = n.nextElementSibling) run.push(n);
      if (run.length < 2) continue;
      const box = el('div', 'codetabs'), bar = el('div', 'ctbar', null); first.before(box); box.append(bar);
      const pick = name => { run.forEach(r => { r.hidden = r.dataset.tab !== name; }); [...bar.children].forEach(b => b.classList.toggle('on', b.textContent === name)); };
      run.forEach(r => { const b = el('button', null, r.dataset.tab); b.type = 'button'; b.onclick = () => { localStorage.setItem('codetab', r.dataset.tab); document.querySelectorAll('.codetabs').forEach(t => t.pick && t.pick(r.dataset.tab)); }; bar.append(b); box.append(r); });
      box.pick = name => { if (run.some(r => r.dataset.tab === name)) pick(name); };
      pick(localStorage.getItem('codetab') && run.some(r => r.dataset.tab === localStorage.getItem('codetab')) ? localStorage.getItem('codetab') : run[0].dataset.tab);
    }
  }
  function commands(table) {
    const rows = [...table.querySelectorAll('tr')].slice(1);
    const cmds = rows.map(r => r.cells[0] && r.cells[0].querySelector('code')).filter(c => c && c.textContent.startsWith('/'));
    if (!cmds.length) return;
    table.classList.add('cmds');
    cmds.forEach(c => { c.title = 'Скопировать команду'; c.onclick = () => { navigator.clipboard.writeText(c.textContent); c.classList.add('copied'); setTimeout(() => c.classList.remove('copied'), 1000); }; });
  }
  function checklist(list) {
    const items = [...list.children], head = el('div', 'progress'), label = el('span'), track = el('i'), fill = el('b');
    track.append(fill); head.append(label, track); list.before(head);
    const update = () => { const n = items.filter(x => x.classList.contains('done')).length; label.textContent = n === items.length ? `Всё готово · ${n} из ${items.length}` : `Готово ${n} из ${items.length}`; list.classList.toggle('alldone', n === items.length); head.classList.toggle('full', n === items.length); fill.style.width = 100 * n / items.length + '%'; };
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

  /** Подряд идущие скриншоты с подписями (3 и больше) собираются в галерею: большой кадр, подпись, стрелки и полоса миниатюр. */
  function galleries(root) {
    const kids = [...root.children], isImg = n => n && n.tagName === 'P' && n.children.length === 1 && n.firstElementChild.matches('img.shot') && !n.textContent.trim();
    const isCap = n => n && n.tagName === 'P' && n.children.length === 1 && n.firstElementChild.tagName === 'I' && n.firstElementChild.textContent === n.textContent;
    for (let k = 0; k < kids.length; k++) {
      const run = []; let j = k;
      while (isImg(kids[j])) { const cap = isCap(kids[j + 1]) ? kids[j + 1] : null; run.push({ img: kids[j].firstElementChild, cap, nodes: cap ? [kids[j], cap] : [kids[j]] }); j += cap ? 2 : 1; }
      if (run.length < 3) continue;
      const box = el('div', 'shotgal'), stage = el('figure', 'gstage'), view = el('img', 'shot'), fc = el('figcaption'), count = el('span', 'gcount');
      const prev = el('button', 'gnav gn-prev'), next = el('button', 'gnav gn-next'), strip = el('div', 'gdots');
      const chev = d => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
      prev.innerHTML = chev('m15 6-6 6 6 6'); next.innerHTML = chev('m9 6 6 6-6 6');
      prev.type = next.type = 'button'; prev.setAttribute('aria-label', 'Назад'); next.setAttribute('aria-label', 'Дальше');
      let cur = 0;
      const show = n => { cur = (n + run.length) % run.length; const r = run[cur]; view.src = r.img.getAttribute('src'); stage.style.setProperty('--bg', 'url("' + view.getAttribute('src') + '")'); view.alt = r.img.alt; fc.textContent = r.cap ? r.cap.textContent : r.img.alt; count.textContent = (cur + 1) + ' / ' + run.length; [...strip.children].forEach((t, i) => t.classList.toggle('on', i === cur)); };
      run.forEach((r, i) => { const t = el('button', 'gdot'); t.type = 'button'; t.title = r.img.alt || String(i + 1); t.setAttribute('aria-label', t.title); t.onclick = () => show(i); strip.append(t); });
      prev.onclick = () => show(cur - 1); next.onclick = () => show(cur + 1);
      box.tabIndex = 0; box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { show(cur - 1); e.preventDefault(); } else if (e.key === 'ArrowRight') { show(cur + 1); e.preventDefault(); } });
      stage.append(view, prev, next, strip); const meta = el('div', 'gmeta'); meta.append(fc, count); box.append(stage, meta);
      run[0].nodes[0].before(box); run.forEach(r => r.nodes.forEach(n => n.remove())); show(0);
      k = kids.indexOf(run[run.length - 1].nodes.at(-1));
    }
  }
  /** Любая таблица: прокрутка вбок при любом числе колонок, сортировка по клику на заголовок, поиск и счётчик, если строк много. */
  const plural = (n, a, b, c) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c);
  function tables(root) {
    root.querySelectorAll('table:not(.apit)').forEach(table => {
      if (table.closest('.tbl')) return;
      const body = [...table.querySelectorAll('tr')], head = body[0], rows = body.slice(1), wrap = el('div', 'tbl'), scroll = el('div', 'tscroll');
      table.before(wrap); scroll.append(table);
      const isCmd = table.classList.contains('cmds');
      let bar = null, count = null;
      if (rows.length >= 6) {
        bar = el('div', 'tbar'); const input = el('input', 'tfind'); input.type = 'search';
        input.placeholder = isCmd ? 'Найти команду или действие' : 'Найти в таблице'; input.setAttribute('aria-label', input.placeholder);
        count = el('span', 'tcount'); const none = el('p', 'tnone', 'Ничего не найдено'); none.hidden = true;
        const upd = () => { const q = input.value.toLowerCase().trim(); let n = 0; rows.forEach(r => { const ok = !q || r.textContent.toLowerCase().includes(q); r.hidden = !ok; if (ok) n++; }); count.textContent = q ? n + ' из ' + rows.length : plural(rows.length, 'строка', 'строки', 'строк'); none.hidden = n > 0; };
        input.oninput = upd; upd(); bar.append(input, count); wrap.append(bar); wrap.append(scroll, none); 
      } else wrap.append(scroll);
      if (!bar) return sortable(head, rows, table);
      sortable(head, rows, table);
    });
  }
  function sortable(head, rows, table) {
    if (rows.length < 3 || !head) return;
    const num = t => { const v = parseFloat(t.replace(/\s/g, '').replace(',', '.')); return isNaN(v) ? null : v; };
    [...head.cells].forEach((th, c) => {
      th.classList.add('sort'); th.tabIndex = 0; th.title = 'Сортировать';
      const go = () => {
        const dir = th.classList.contains('asc') ? -1 : 1;
        [...head.cells].forEach(x => x.classList.remove('asc', 'desc')); th.classList.add(dir === 1 ? 'asc' : 'desc');
        const tb = rows[0].parentNode;
        [...rows].sort((a, b) => { const x = a.cells[c]?.textContent.trim() || '', y = b.cells[c]?.textContent.trim() || '', nx = num(x), ny = num(y); return dir * (nx !== null && ny !== null ? nx - ny : x.localeCompare(y, 'ru')); }).forEach(r => tb.append(r));
      };
      th.onclick = go; th.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    });
  }
  /** Видео: плашка с кнопкой запуска. Сторонний плеер (YouTube, Rutube, Vimeo) грузится только после клика, поэтому страница открывается быстро и без слежки. */
  function embeds(root) {
    const to = u => {
      let m;
      if ((m = /(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/.exec(u))) return ['YouTube', 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0'];
      if ((m = /rutube\.ru\/(?:video|play\/embed)\/([\w]+)/.exec(u))) return ['Rutube', 'https://rutube.ru/play/embed/' + m[1]];
      if ((m = /vimeo\.com\/(\d+)/.exec(u))) return ['Vimeo', 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1'];
      return null;
    };
    root.querySelectorAll('.embed[data-src]').forEach(box => {
      const r = to(box.dataset.src); if (!r) { box.remove(); return; }
      const play = el('button', 'eplay'); play.type = 'button'; play.setAttribute('aria-label', 'Смотреть видео');
      play.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L9.500 4.600A1 1 0 0 0 8 5.500z"/></svg>';
      const label = el('span', 'elabel', (box.dataset.title || 'Видео') + ' · ' + r[0]);
      box.append(play, label);
      box.onclick = () => { const f = el('iframe'); f.src = r[1]; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.title = box.dataset.title || 'Видео'; f.referrerPolicy = 'strict-origin-when-cross-origin'; box.replaceChildren(f); box.classList.add('live'); box.onclick = null; };
    });
  }
  /** «Жирный заголовок» + список = карточка-группа возможностей. В пунктах вида «Слово: пояснение» слово выделяется. */
  function featureGroups(root) {
    const kids = [...root.children]; let n = 0;
    kids.forEach((p, i) => {
      const ul = kids[i + 1];
      if (p.tagName !== 'P' || p.children.length !== 1 || p.firstElementChild.tagName !== 'B' || p.firstElementChild.textContent !== p.textContent || !ul || ul.tagName !== 'UL') return;
      const card = el('section', 'fgroup'), head = el('header'), tiles = el('div', 'ftiles'), ic = el('span', 'cico');
      card.style.setProperty('--h', [212, 152, 32, 280, 350, 190][n++ % 6]);
      ic.innerHTML = window.pnIcon ? window.pnIcon(p.textContent) : '';
      head.append(ic, el('h3', null, p.textContent), el('small', null, ul.children.length));
      [...ul.children].forEach(li => {
        const tile = el('div', 'tile'), body = el('div', 'tbody'), t = li.firstChild; let term = '';
        if (t && t.nodeType === 3) { const m = /^([^:.]{2,34}):\s/.exec(t.textContent); if (m) { term = m[1]; t.textContent = t.textContent.slice(m[0].length); } }
        while (li.firstChild) body.append(li.firstChild);
        const mini = el('span', 'tico'); mini.innerHTML = window.pnIcon ? window.pnIcon(term || body.textContent) : '';
        tile.append(mini); if (term) tile.append(el('b', 'ttl', term)); tile.append(body);
        if (!term && body.textContent.length > 120) tile.classList.add('wide');
        tiles.append(tile);
      });
      p.before(card); card.append(head, tiles); p.remove(); ul.remove();
    });
  }

  /* ---------- Java-документация (pn-api) ---------- */
  function apiDocs(root) {
    const reg = new Map(); root.querySelectorAll('.jcls[data-name]').forEach(c => reg.set(c.dataset.name, c));
    const flash = t => { document.querySelectorAll('.flash').forEach(x => x.classList.remove('flash')); void t.offsetWidth; t.classList.add('flash'); };
    const go = name => { const t = reg.get(name); if (!t) return; t.scrollIntoView({ block: 'start', behavior: 'smooth' }); flash(t.querySelector('.jhead')); };
    const mark = node => node.querySelectorAll('.t-type, .jt').forEach(s => { const n = s.textContent.replace(/[<\[].*$/, '').trim(); if (reg.has(n)) { s.classList.add('tl'); s.dataset.go = n; s.tabIndex = 0; s.title = 'Перейти к ' + n; } });
    root.querySelectorAll('.jsig').forEach(s => { const f = window.highlightCode && window.highlightCode('java', s.textContent); if (f) s.replaceChildren(f); mark(s); });
    root.querySelectorAll('.jhead').forEach(mark);
    root.querySelectorAll('.jt').forEach(mark);
    const copy = (btn, text) => { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => { btn.classList.add('ok'); setTimeout(() => btn.classList.remove('ok'), 1200); }, () => {}); };
    root.querySelectorAll('.japi').forEach(box => {
      box.addEventListener('click', e => {
        const tl = e.target.closest('.tl[data-go]'); if (tl) { e.preventDefault(); go(tl.dataset.go); return; }
        const cp = e.target.closest('.jcp'); if (cp) { e.preventDefault(); copy(cp, cp.closest('.apim').dataset.sig); return; }
        const im = e.target.closest('.jimp'); if (im) { copy(im, im.dataset.copy); im.classList.add('ok'); setTimeout(() => im.classList.remove('ok'), 1200); return; }
        if (e.target.closest('.jlk')) e.preventDefault();
      });
      box.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.tl[data-go]')) go(e.target.dataset.go); });
    });
    root.querySelectorAll('.jbody').forEach(body => {
      const cards = [...body.querySelectorAll('.apim')], secs = [...body.querySelectorAll('.jsec')];
      if (cards.length > 6) cards.forEach(c => { c.open = false; }); else cards.forEach(c => { c.open = true; });
      if (cards.length < 4) return;
      const nStatic = cards.filter(c => 'static' in c.dataset).length, nDep = cards.filter(c => 'dep' in c.dataset).length;
      const bar = document.createElement('div'); bar.className = 'jtools';
      bar.innerHTML = '<label class="jfind"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="Найти метод или параметр" aria-label="Найти метод"></label>'
        + ((nStatic || nDep) ? '<div class="jseg" role="group"><button type="button" data-f="" class="on">Все</button>' + (nStatic ? '<button type="button" data-f="static">static</button>' : '') + (nDep ? '<button type="button" data-f="dep">устаревшие</button>' : '') + '</div>' : '')
        + '<button type="button" class="jall">Развернуть все</button><span class="jcount"></span>';
      const jump = document.createElement('div'); jump.className = 'jjump';
      jump.innerHTML = '<span>Быстрый переход</span>' + cards.map(c => `<a href="#" data-to="${c.id}">${c.dataset.name}</a>`).join('');
      const empty = document.createElement('div'); empty.className = 'jempty'; empty.hidden = true; empty.textContent = 'Ничего не найдено. Попробуйте часть названия метода или параметра.';
      body.prepend(bar, jump); body.append(empty);
      const input = bar.querySelector('input'), count = bar.querySelector('.jcount'), all = bar.querySelector('.jall'); let seg = '';
      const apply = () => {
        const q = input.value.trim().toLowerCase(); let n = 0;
        cards.forEach(c => { const ok = (!q || (c.dataset.sig + ' ' + c.textContent).toLowerCase().includes(q)) && (!seg || (seg === 'static' ? 'static' in c.dataset : 'dep' in c.dataset)); c.hidden = !ok; if (ok) n++; });
        secs.forEach(s => { s.hidden = ![...s.querySelectorAll('.apim')].some(c => !c.hidden); });
        jump.querySelectorAll('a').forEach(a => { a.hidden = document.getElementById(a.dataset.to)?.hidden; });
        empty.hidden = n > 0; count.textContent = (q || seg) ? n + ' из ' + cards.length : '';
        if (q) cards.forEach(c => { if (!c.hidden) c.open = true; });
      };
      input.addEventListener('input', apply);
      bar.querySelector('.jseg')?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; seg = b.dataset.f; bar.querySelectorAll('.jseg button').forEach(x => x.classList.toggle('on', x === b)); apply(); });
      all.addEventListener('click', () => { const open = cards.some(c => !c.open && !c.hidden); cards.forEach(c => { if (!c.hidden) c.open = open; }); all.textContent = open ? 'Свернуть все' : 'Развернуть все'; });
      jump.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const c = document.getElementById(a.dataset.to); c.open = true; c.scrollIntoView({ block: 'center', behavior: 'smooth' }); flash(c); });
    });
  }
  window.enhanceBlocks = root => {
    timers.forEach(clearTimeout); timers = [];
    window.renderFormats(root);
    root.querySelectorAll('tabs').forEach(tabs);
    root.querySelectorAll('.flow').forEach(flow);
    root.querySelectorAll('.mc').forEach(game);
    root.querySelectorAll('.code').forEach(code);
    codeTabs(root);
    root.querySelectorAll('table').forEach(commands);
    tables(root); embeds(root);
    root.querySelectorAll('ol.steps').forEach(checklist);
    galleries(root); featureGroups(root); apiDocs(root);
    root.querySelectorAll('img.shot').forEach(zoom);
    if (window.smartContent) window.smartContent(root);
  };
})();
