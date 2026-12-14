// Описание версии. Обычный Markdown, который автор пишет руками (пример: #/blocks):
//   первый абзац — строка «о чём версия»; дальше свободный рассказ и фото (несколько строк подряд станут галереей);
//   «## Важно» — что сделать при обновлении;
//   «## Новое», «## Исправлено», «## Изменено», «## Удалено» (или строки «- Новое: …») — изменения;
//   «#a1b2c3d4» в пункте привязывает его к коммиту, строки с отступом под пунктом уходят в его «Подробнее».
// Где писать: .pnlibrary/changelogs/<версия>.md в репозитории плагина или site/notes/<плагин>/<версия>.md.
(function () {
  const KINDS = window.CHANGE_KINDS = { new: 'Новое', fix: 'Исправлено', change: 'Изменено', remove: 'Удалено', warn: 'Важно' };
  const BY_WORD = [[/^(новое|добавлено|added|new)/i, 'new'], [/^(исправлен|fixed|fix)/i, 'fix'], [/^(изменен|изменён|улучшен|changed)/i, 'change'], [/^(удален|удалён|убрано|removed)/i, 'remove'], [/^(важно|внимание|breaking)/i, 'warn']];
  const kindOf = text => (BY_WORD.find(([re]) => re.test(text.trim())) || [])[1];

  const SHA = /#([0-9a-f]{7,8})\b/g;
  const indented = l => /^\s+\S/.test(l);

  /** Делит текст на рассказ, «Важно» и пункты изменений. */
  function parse(md) {
    const lines = md.split('\n'), story = [], warn = [], items = [];
    let section = null, fence = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const heading = !fence && /^#{2,4}\s+(.*)$/.exec(line);
      if (heading) { section = kindOf(heading[1]) || null; if (!section) story.push(line); continue; }
      if (/^\s*```/.test(line)) fence = !fence;
      const bullet = !fence && /^[-*+]\s+(.*)$/.exec(line);
      const prefix = bullet && /^([А-Яа-яЁёA-Za-z]+):\s*/.exec(bullet[1]), own = prefix && kindOf(prefix[1]);
      const kind = bullet && (own || section);
      if (!kind) { (section === 'warn' ? warn : story).push(line); continue; }
      const title = own ? bullet[1].slice(prefix[0].length) : bullet[1], extra = [];
      while (i + 1 < lines.length && (indented(lines[i + 1]) || (!lines[i + 1].trim() && indented(lines[i + 2] || '')))) extra.push(lines[++i]);
      if (kind === 'warn') { warn.push('- ' + title, ...extra); continue; }
      const pad = Math.min(...extra.filter(x => x.trim()).map(x => x.length - x.trimStart().length));
      items.push({ kind, title, extra: extra.map(x => x.slice(pad)).join('\n').trim() });
    }
    return { story: story.join('\n').trim(), warn: warn.join('\n').trim(), items };
  }

  /** Разметка куска: фото подряд — галерея, «#abc1234» — ссылка на коммит. */
  function html(md, repo, page) {
    const box = document.createElement('div');
    box.innerHTML = window.Markdown.render(md, { repo });
    [...box.children].forEach(node => {
      if (node.tagName !== 'P' || !node.querySelector('img') || node.textContent.trim()) return;
      const row = document.createElement('div'); row.className = 'gallery'; row.append(...node.childNodes); node.replaceWith(row);
      row.querySelectorAll('img').forEach(img => { const f = document.createElement('figure'), c = document.createElement('figcaption'); c.textContent = img.alt; img.replaceWith(f); f.append(img); if (img.alt) f.append(c); });
    });
    box.querySelectorAll('p, li').forEach(node => [...node.childNodes].filter(t => t.nodeType === 3 && /#[0-9a-f]{7,8}\b/.test(t.nodeValue)).forEach(t => {
      t.replaceWith(...t.nodeValue.split(/(#[0-9a-f]{7,8}\b)/).map(piece => {
        if (!/^#[0-9a-f]{7,8}$/.test(piece)) return piece;
        const a = document.createElement('a'); a.className = 'commit'; a.href = '#/' + page + ':c-' + piece.slice(1); a.dataset.sha = piece.slice(1); a.textContent = piece.slice(1); return a;
      }));
    }));
    return box.innerHTML;
  }

  /** Возвращает { lead, story, warn, items, counts }: готовую разметку по частям и сколько пунктов каждого вида. */
  window.renderNotes = (md, repo, page) => {
    const parts = parse(md), counts = {};
    let story = parts.story, lead = '';
    const first = story.split(/\n\s*\n/)[0];
    if (first && !/^\s*([#>|<!`]|[-*+]\s|\d+\.\s)/.test(first)) { lead = first; story = story.slice(first.length).trim(); }
    const inline = text => window.Markdown.render(text.replace(/\n/g, ' '), { repo }).replace(/^<p>|<\/p>$/g, '');
    const order = Object.keys(KINDS);
    const items = parts.items.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind)).map(x => {
      counts[x.kind] = (counts[x.kind] || 0) + 1;
      const shas = [...(x.title + ' ' + x.extra).matchAll(SHA)].map(m => m[1]);
      return { kind: x.kind, shas, title: inline(x.title.replace(SHA, '').replace(/\(\s*[,\s]*\)/g, '').trim()), extra: x.extra && html(x.extra, repo, page) };
    });
    return { lead: lead && inline(lead), story: story && html(story, repo, page), warn: parts.warn && html(parts.warn, repo, page), items, counts };
  };
})();
