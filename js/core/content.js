// Страницы из файлов: content/manifest.json перечисляет файлы, каждый файл — Markdown с шапкой и блоками (см. страницу #/guide).
// Файл content/<плагин>/<имя>.md:
//   ---
//   title: Установка          (обязательно)
//   group: Начало             раздел в левой панели
//   lead: Одна строка под заголовком
//   plugin: pnAuth            по умолчанию имя папки
//   id: install               по умолчанию имя файла; совпал с готовой страницей — заменяет её
//   hero: true                страница без обычного заголовка
//   ---
// Страница с тем же id заменяет прежнюю на том же месте, новая встаёт в конец своей группы.
(function () {
  const parse = text => {
    const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text.replace(/^﻿/, ''));
    const meta = {}; if (!m) return { meta, body: text };
    m[1].split(/\r?\n/).forEach(l => { const k = /^([\w-]+):\s*(.*)$/.exec(l); if (k) meta[k[1]] = /^(true|false)$/.test(k[2]) ? k[2] === 'true' : k[2].replace(/^"(.*)"$/, '$1'); });
    return { meta, body: m[2] };
  };
  const known = () => new Set((window.WIDGET_LIST || []).map(x => x[0]));
  /** Проверка текста: неизвестные блоки, пустые вкладки, незакрытые контейнеры. Предупреждения идут в консоль. */
  function lint(file, body) {
    const issues = [], types = known();
    for (const m of body.matchAll(/^\s*```pn-([\w-]+)/gm)) if (types.size && !types.has(m[1])) issues.push(`нет блока «${m[1]}»`);
    const open = (body.match(/^:::\s*[\w-]+/gm) || []).length, close = (body.match(/^:::\s*$/gm) || []).length;
    if (open !== close) issues.push(`контейнеров ::: открыто ${open}, закрыто ${close}`);
    if ((body.match(/^```/gm) || []).length % 2) issues.push('незакрытый блок ```');
    issues.forEach(x => console.warn(`[content] ${file}: ${x}`));
    return issues;
  }
  window.ContentFront = parse;
  window.CONTENT_ISSUES = [];
  window.CONTENT_READY = (async () => {
    let manifest;
    const hooks = () => Promise.all((window.AFTER_CONTENT || []).map(fn => fn()));
    try { const r = await fetch('content/manifest.json', { cache: 'no-cache' }); if (!r.ok) { await hooks(); return; } manifest = await r.json(); } catch (e) { await hooks(); return; }
    window.CONTENT_MANIFEST = manifest;
    const files = manifest.pages || [];
    const texts = await Promise.all(files.map(f => fetch('content/' + f, { cache: 'no-cache' }).then(r => r.ok ? r.text() : null).catch(() => null)));
    texts.forEach((text, i) => {
      const file = files[i];
      if (text == null) { console.warn('[content] не открылся ' + file); return; }
      const { meta, body } = parse(text), parts = file.replace(/\.md$/, '').split('/');
      const plugin = meta.plugin === undefined ? (parts.length > 1 ? parts[0] : null) : (meta.plugin || null);
      const info = (window.SITE_PLUGINS || []).find(x => x.id === plugin);
      const page = { id: meta.id || parts[parts.length - 1], plugin, section: meta.section || (plugin ? 'docs' : 'home'), group: meta.group || (plugin || 'Каталог'),
        title: meta.title || parts[parts.length - 1], lead: meta.lead || '', nav: meta.nav, hero: !!meta.hero, source: 'content/' + file,
        html: window.Markdown.render(body, { repo: (info && info.repo) || '' }) };
      window.CONTENT_ISSUES.push(...lint(file, body).map(x => file + ': ' + x));
      const at = PAGES.findIndex(p => p.id === page.id);
      if (at >= 0) { PAGES[at] = page; return; }
      let last = -1; PAGES.forEach((p, k) => { if ((p.plugin === undefined ? 'pnAuth' : p.plugin) === plugin && p.group === page.group) last = k; });
      if (last >= 0) { PAGES.splice(last + 1, 0, page); return; }
      /* Новая группа встаёт после документации плагина, но перед его журналом и списком настроек. */
      const kind = p => p.section || (p.plugin === undefined ? (p.group === 'Все настройки' ? 'settings' : p.group === 'Обновления' ? 'log' : 'docs') : 'docs');
      const before = PAGES.findIndex(p => (p.plugin === undefined ? 'pnAuth' : p.plugin) === plugin && kind(p) !== page.section);
      if (page.section === 'docs' && before >= 0) PAGES.splice(before, 0, page); else PAGES.push(page);
    });
    await hooks();
  })();
})();
