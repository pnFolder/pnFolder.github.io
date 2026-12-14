// Содержимое документации. <cfg> — кусок настоящего файла, <k> — имя настройки, <msg> — настоящее сообщение плагина,
// <tg> — настоящее сообщение бота. Всё берётся из defaults.js, поэтому текст на сайте совпадает с плагином буква в букву.
const mc = (title, inner, cls) => `<div class="mc"><div class="bar"><span>${title}</span><i>Minecraft</i></div><div class="scr ${cls || ''}">${inner}</div></div>`;
const M = (f, p, v) => `<msg f="${f}" p="${p}"${v ? ` v="${v}"` : ''}></msg>`;
const Y = t => `<you>${t}</you>`;
const note = t => `<div class="note">${t}</div>`;
const boss = (text, pct) => `<div class="boss">${text}<i><u style="width:${pct}%"></u></i></div>`;
const step = (t, d, skip) => `<div${skip ? ' class="skip"' : ''}><b>${t}</b>${d}</div>`;
const tip = (t, body, kind) => `<div class="callout ${kind || ''}"><b>${t}</b>${body}</div>`;
const card = (id, t, d) => `<a class="card" href="#/${id}"><b>${t}</b><span>${d}</span></a>`;
const SCREEN = 'login/screen.yml', PASS = 'login/password.yml';
/* Интерактивы (widgets.js, lab.js). D берёт значение по умолчанию из настоящего файла, SEC переводит «1m» в секунды. */
const block = (type, text) => `<block type="${type}">${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</block>`;
const D = (file, path) => { const n = YamlTree.load(window.PNAUTH_DEFAULTS[file].text).leaves.find(x => x.path === path); return n ? MiniMessage.unquote(n.head) : '?'; };
const SEC = v => parseInt(v, 10) * ({ s: 1, m: 60, h: 3600, d: 86400 }[v.slice(-1)] || 1);
const SESSION = 'login/session.yml', TOTP = 'login/2fa.yml', RULES = 'protection/passwords.yml';

/* Страницы pnAuth переехали в content/pnAuth/*.md (см. #/guide). PAGES заполняют content.js, catalog.js и docs.js. */
const PAGES = [];
