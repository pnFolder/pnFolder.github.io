// Расширения Markdown: контейнеры `:::имя` и подписи к ним. Одна регистрация одной строкой:
//   C('имя', { usage, desc, example }, x => html)
// x: { rest (строка после имени), body (строки), text, render(md), inline(текст), esc, attrs, items(строки), sections }.
// Всё, что здесь зарегистрировано, попадает на страницу #/syntax и в AI-RULES.md (tools/gen-ai-rules.js), отдельно ничего писать не нужно.
(function () {
  const Ext = window.MdExt = { containers: {}, syntax: [] };
  const C = (name, info, fn) => { Ext.containers[name] = fn; Ext.syntax.push(Object.assign({ name, kind: 'container' }, info)); };
  /** Описание уже существующей конструкции (она разбирается в md.js), чтобы справочник был полным. */
  const D = (name, kind, info) => Ext.syntax.push(Object.assign({ name, kind, builtin: true }, info));
  const COLORS = 'ygbrpo';

  /* ---------- раскладка ---------- */
  C('columns', {
    group: 'Раскладка', usage: ':::columns [2|3|4|1:2:1]  с разделителями ::col',
    desc: 'Колонки рядом. Число — столько равных колонок, «1:2» — ширины долями. На телефоне колонки встают друг под другом.',
    example: ':::columns 1:2\nЛевая колонка.\n::col\nПравая колонка, она вдвое шире.\n:::',
  }, x => {
    const parts = [[]]; x.body.forEach(l => { if (/^::col\b/.test(l)) parts.push([]); else parts[parts.length - 1].push(l); });
    const spec = /^[\d.:]+$/.test(x.rest) ? x.rest : String(parts.length);
    const tracks = spec.includes(':') ? spec.split(':').map(n => (+n || 1) + 'fr').join(' ') : `repeat(${Math.min(6, Math.max(1, +spec || parts.length))}, 1fr)`;
    return `<div class="cols" style="--cols:${tracks}">` + parts.map(p => `<div class="col">${x.render(p.join('\n'))}</div>`).join('') + '</div>';
  });
  C('text-columns', {
    group: 'Раскладка', usage: ':::text-columns [2|3]',
    desc: 'Газетные «шпальты»: один длинный текст сам течёт по колонкам сверху вниз. Подходит для списков и коротких абзацев.',
    example: ':::text-columns 2\n- Раз\n- Два\n- Три\n- Четыре\n- Пять\n- Шесть\n:::',
  }, x => `<div class="tcols" style="--n:${Math.min(4, Math.max(2, +x.rest || 2))}">${x.render(x.text)}</div>`);
  C('aside', {
    group: 'Раскладка', usage: ':::aside [left|right] [Заголовок]',
    desc: 'Боковая врезка: текст обтекает её справа или слева. Заголовок «##» после неё сбрасывает обтекание.',
    example: ':::aside right Справка\nКороткое пояснение сбоку.\n:::\nОсновной текст обтекает врезку, пока она не закончится. Чем длиннее абзац, тем лучше видно, как это работает.',
  }, x => { const m = /^(left|right)?\s*(.*)$/.exec(x.rest); return `<aside class="side ${m[1] || 'right'}">${m[2] ? `<b>${x.inline(m[2])}</b>` : ''}${x.render(x.text)}</aside>`; });
  C('align', {
    group: 'Раскладка', usage: ':::align center|right|justify',
    desc: 'Выравнивание текста внутри блока.',
    example: ':::align center\nЭтот текст по центру.\n:::',
  }, x => `<div class="al-${/^(center|right|justify)$/.test(x.rest) ? x.rest : 'center'}">${x.render(x.text)}</div>`);

  /* ---------- оформление ---------- */
  C('box', {
    group: 'Оформление', usage: ':::box [y|g|b|r|p|o] [Заголовок]',
    desc: 'Рамка с заголовком. Буква — цвет: y жёлтый, g зелёный, b синий, r красный, p фиолетовый, o оранжевый. Без буквы — нейтральная.',
    example: ':::box g Готово\nВсё получилось.\n:::',
  }, x => { const m = new RegExp(`^([${COLORS}])\\s+(.*)$|^([${COLORS}])$`).exec(x.rest); const c = m ? (m[1] || m[3]) : '', t = m ? (m[2] || '') : x.rest; return `<div class="pbox ${c}">${t ? `<b>${x.inline(t)}</b>` : ''}${x.render(x.text)}</div>`; });
  C('quote', {
    group: 'Оформление', usage: ':::quote [Автор]', desc: 'Цитата с подписью.',
    example: ':::quote Из отзыва\nВход стал заметно быстрее.\n:::',
  }, x => `<blockquote class="pquote">${x.render(x.text)}${x.rest ? `<cite>${x.inline(x.rest)}</cite>` : ''}</blockquote>`);
  C('font', {
    group: 'Оформление', usage: ':::font sans|serif|mono|display|hand|round|slab [размер]',
    desc: 'Другой шрифт для блока. Размер необязательный: 18px, 1.2rem. Шрифты подгружаются, только когда они нужны на странице. В строке: {font=serif текст}.',
    example: ':::font serif 20px\nТекст шрифтом с засечками.\n:::\n\nВ строке: {font=hand рукописный} и {font=display крупный заголовочный}.',
  }, x => { const [name, size] = x.rest.split(/\s+/); return `<div class="fx f-${/^(sans|serif|mono|display|hand|round|slab)$/.test(name) ? name : 'sans'}"${/^\d+(\.\d+)?(px|rem|em)$/.test(size || '') ? ` style="--fs:${size}"` : ''}>${x.render(x.text)}</div>`; });
  C('badges', {
    group: 'Оформление', usage: ':::badges  строки «- Текст | цвет»',
    desc: 'Ряд меток. Цвет необязательный (y g b r p o).',
    example: ':::badges\n- Paper | g\n- Velocity | b\n- Folia | o\n- Java 17\n:::',
  }, x => '<div class="badges">' + x.items(x.body).map(([t, c]) => `<span class="chip ${COLORS.includes(c || '') ? c : ''}">${x.inline(t)}</span>`).join('') + '</div>');
  C('buttons', {
    group: 'Оформление', usage: ':::buttons  строки «- [Текст](ссылка) | primary»',
    desc: 'Ряд кнопок-ссылок. Второе слово primary делает кнопку главной.',
    example: ':::buttons\n- [Начать](#/install) | primary\n- [Все настройки](#/settings)\n:::',
  }, x => '<div class="btnrow">' + x.items(x.body).map(([l, mod]) => { const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(l); return m ? `<a class="btn${mod === 'primary' ? ' primary' : ''}" href="${x.esc(m[2])}"${/^https?:/.test(m[2]) ? ' target="_blank" rel="noopener"' : ''}>${x.inline(m[1])}</a>` : ''; }).join('') + '</div>');

  /* ---------- сворачиваемое и списки ---------- */
  const fold = x => { const m = /^(.*?)(\s+open)?$/.exec(x.rest); return `<details class="fold"${m[2] ? ' open' : ''}><summary>${x.inline(m[1] || 'Подробнее')}</summary><div>${x.render(x.text)}</div></details>`; };
  C('details', { group: 'Сворачиваемое', usage: ':::details Заголовок [open]', desc: 'Раскрывающийся блок. Слово open в конце — раскрыт сразу.', example: ':::details Зачем это\nТекст, который скрыт, пока не нажмёшь.\n:::' }, fold);
  C('spoiler', { group: 'Сворачиваемое', usage: ':::spoiler Заголовок', desc: 'То же, что details.', example: ':::spoiler Ответ\n42\n:::' }, fold);
  let acc = 0;
  C('accordion', {
    group: 'Сворачиваемое', usage: ':::accordion  разделы «::item Заголовок»',
    desc: 'Набор раскрывающихся блоков: открыт только один (в современных браузерах).',
    example: ':::accordion\n::item Первый\nТекст первого.\n::item Второй\nТекст второго.\n:::',
  }, x => { const id = 'acc' + (++acc); return '<div class="accordion">' + x.sections(x.body, /^::item\s+(.+)$/).map(s => `<details class="fold" name="${id}"><summary>${x.inline(s.name)}</summary><div>${x.render(s.lines.join('\n'))}</div></details>`).join('') + '</div>'; });
  C('timeline', {
    group: 'Списки', usage: ':::timeline  строки «- Дата | Заголовок | Текст»',
    desc: 'Вертикальная шкала событий: дорожная карта, история версий.',
    example: ':::timeline\n- 10.12.2026 | 2.0.0 | Новый вход по этапам\n- 11.12.2026 | 2.0.1 | Запуск на Paper без прокси\n:::',
  }, x => '<ol class="tl">' + x.items(x.body).map(([d, t, s]) => `<li><time>${x.inline(d)}</time><b>${x.inline(t || '')}</b>${s ? `<span>${x.inline(s)}</span>` : ''}</li>`).join('') + '</ol>');
  C('kv', {
    group: 'Списки', usage: ':::kv  строки «- Ключ | Значение»',
    desc: 'Пары «название — значение»: характеристики, параметры, факты.',
    example: ':::kv\n- Платформа | Velocity, BungeeCord\n- Java | 17+\n- Лицензия | MIT\n:::',
  }, x => '<dl class="kvs">' + x.items(x.body).map(([k, v]) => `<div><dt>${x.inline(k)}</dt><dd>${x.inline(v || '')}</dd></div>`).join('') + '</dl>');

  /* ---------- уже существующее (разбирается в md.js и других файлах) ---------- */
  D(':::note|tip|info|warn|danger|good', 'container', { group: 'Врезки', usage: ':::tip [Заголовок]', desc: 'Цветная врезка. Без заголовка берётся стандартный. Есть и GitHub-вариант: «> [!TIP]».', example: ':::warn Осторожно\nЭто легко сломать.\n:::' });
  D('tabs', 'container', { group: 'Вкладки и шаги', usage: ':::tabs  разделы «::tab Название»', desc: 'Вкладки с любым содержимым.', example: ':::tabs\n::tab Paper\nТекст для Paper.\n::tab Velocity\nТекст для Velocity.\n:::' });
  D('steps', 'container', { group: 'Вкладки и шаги', usage: ':::steps  нумерованный список', desc: 'Чек-лист с галочками и полосой прогресса.', example: ':::steps\n1. Положите jar\n2. Запустите сервер\n3. Проверьте /pnauth config\n:::' });
  D('flow', 'container', { group: 'Вкладки и шаги', usage: ':::flow [done]  строки «- Название | пояснение»', desc: 'Путь по шагам; done красит последний шаг зелёным. Кнопка «Показать по шагам» появляется сама.', example: ':::flow done\n- Заход | Игрок подключается\n- Проверка | Пароль или 2FA\n- Игра | Переход на сервер\n:::' });
  D('cards', 'container', { group: 'Вкладки и шаги', usage: ':::cards  строки «- [Название](#/страница) | описание»', desc: 'Карточки-ссылки. Есть и сетка ```pn-cards N``` с колонками.', example: ':::cards\n- [Установка](#/install) | Два файла в plugins\n- [Пароль](#/password) | Вход по паролю\n:::' });
  D('hero|mc|hint', 'container', { group: 'Страницы pnAuth', usage: ':::hero, :::mc Название [| dc], :::hint', desc: 'Главный экран страницы, окно игры (строки ::msg, «> команда игрока», «# заголовок», «! заметка») и тихая заметка. Подробнее в content/pnAuth/start.md и password.md.', example: '' });
  D('::cfg ::msg ::tg ::files {k}', 'leaf', { group: 'Настройки плагина', usage: '::cfg файл путь [hl=a,b] [cap="подпись"]  ·  ::msg файл путь [v=name=Steve]  ·  ::tg файл путь  ·  ::files  ·  {k файл путь}', desc: 'Живые куски настоящих файлов плагина (из defaults.js): текст на сайте совпадает с плагином. {k …} — имя настройки с подсказкой.', example: '' });
  D('```язык title="Файл" {2,4-6} tab="Вкладка"', 'fence', { group: 'Код', usage: '```java title="A.java" {2,4-6} nonum nocopy', desc: 'Код с подсветкой (java kotlin js json bash yaml и др.). Подряд идущие блоки с tab="…" собираются во вкладки. Четыре кавычки в ограждении показывают ``` внутри.', example: '' });
  D('```pn-имя', 'fence', { group: 'Интерактивные блоки', usage: '```pn-quiz … ```', desc: 'Интерактивный блок. Все имена и примеры: страница #/blocks.', example: '' });

  /* ---------- шрифты: подгружаются, только когда встретились на странице ---------- */
  const FONTS = { serif: 'Lora:wght@400..700', hand: 'Caveat:wght@400..700', display: 'Unbounded:wght@400..700', round: 'Nunito:wght@400..800', slab: 'Roboto+Slab:wght@400..700' };
  const loaded = new Set();
  const fonts = root => {
    const need = Object.keys(FONTS).filter(k => !loaded.has(k) && root.querySelector('.f-' + k));
    if (!need.length) return;
    need.forEach(k => loaded.add(k));
    const link = document.createElement('link'); link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' + need.map(k => 'family=' + FONTS[k]).join('&') + '&display=swap';
    document.head.append(link);
  };
  Ext.fonts = Object.keys(FONTS).concat(['sans', 'mono']);
  const base = window.enhanceBlocks;
  window.enhanceBlocks = root => { base(root); fonts(root); };

  /* ---------- справочник #/syntax ---------- */
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const groups = []; Ext.syntax.forEach(s => { if (!groups.includes(s.group)) groups.push(s.group); });
  const entry = s => `<h3 id="x-${esc(s.name.replace(/\W+/g, '-'))}">${esc(s.name)}</h3><p>${esc(s.desc)}</p>`
    + `<div class="code" data-lang="текст"><pre><code>${esc(s.usage)}</code></pre></div>`
    + (s.example ? `<div class="code" data-lang="markdown" data-title="Пример"><pre><code>${esc(s.example)}</code></pre></div><div class="xlive">${window.Markdown.render(s.example, {})}</div>` : '');
  PAGES.push({ id: 'syntax', plugin: null, section: 'home', group: 'Каталог', title: 'Все расширения Markdown', lead: 'Колонки, врезки, шрифты, вкладки, код и всё остальное: какие конструкции есть и как их писать.',
    get html() { return groups.map(g => `<h2>${esc(g)}</h2>` + Ext.syntax.filter(s => s.group === g).map(entry).join('')).join(''); } });
})();
