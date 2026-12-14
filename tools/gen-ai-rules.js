#!/usr/bin/env node
// Пишет AI-RULES.md в корень репозитория: правила + справочник расширений и блоков. Запуск из корня:  node tools/gen-ai-rules.js
// Скрипты сайта запускаются без браузера, с заглушкой вместо DOM: нужны только их реестры (MdExt.syntax, WIDGET_LIST).
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const stub = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : stub), apply: () => stub, construct: () => stub, set: () => true });
const ctx = { console, PAGES: [], Promise, Set, Map, Object, Array, String, Number, JSON, Math, Date, RegExp, Error, parseInt, parseFloat, isNaN, encodeURIComponent, setTimeout, clearTimeout };
ctx.window = ctx; ctx.globalThis = ctx;
for (const k of ['document', 'navigator', 'localStorage', 'sessionStorage', 'location', 'history', 'IntersectionObserver', 'MutationObserver', 'matchMedia', 'fetch', 'Image', 'URL', 'Blob', 'HashChangeEvent', 'Event', 'CustomEvent', 'requestAnimationFrame', 'getComputedStyle', 'scrollTo']) ctx[k] = stub;
ctx.addEventListener = () => {}; ctx.dispatchEvent = () => {};
ctx.releaseCard = () => ''; ctx.CatalogApi = {}; ctx.pluginIcon = () => ''; ctx.renderNotes = () => ({});
vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
for (const f of ['js/data/defaults.js', 'js/core/md.js']) load(f);
ctx.enhanceBlocks = () => {}; ctx.EXTRA_FORMATS = [];
for (const f of ['js/widgets/widgets.js', 'js/widgets/lab.js', 'js/core/formats.js', 'js/core/extensions.js', 'js/core/releases.js', 'js/core/airules.js']) {
  try { load(f); } catch (e) { console.error('не загрузился ' + f + ': ' + e.message); process.exit(1); }
}
const text = ctx.AiRules.build();
fs.writeFileSync(path.join(root, 'AI-RULES.md'), text);
console.log('AI-RULES.md: ' + text.length + ' знаков, расширений: ' + ctx.MdExt.syntax.length + ', блоков: ' + (ctx.WIDGET_LIST || []).length);
