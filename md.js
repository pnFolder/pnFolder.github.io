// Маленький разбор Markdown для README плагинов. Весь текст экранируется, из HTML понимаются только details/summary.
(function () {
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function inline(text, ctx) {
    const codes = [];
    let s = text.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0001' + (codes.length - 1) + '\u0001'; });
    s = esc(s)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => /^(img\/|https:)/.test(src) ? `<img class="shot" loading="lazy" src="${src}" alt="${alt}">` : '')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
        if (url[0] === '#') return label;
        const href = /^https?:/.test(url) ? url : ctx.repo + '/blob/HEAD/' + url.replace(/^\.?\//, '');
        return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
      })
      .replace(/(^|[\s(])(https:\/\/[^\s<)]+[^\s<).,])/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
    return s.replace(/\u0001(\d+)\u0001/g, (_, i) => '<code>' + esc(codes[+i]) + '</code>');
  }
  const LIST = /^(\s*)([-*+]|\d+\.)\s+(.*)$/;
  const cells = line => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));

  function render(md, ctx) {
    const lines = md.split('\n'), out = [];
    let i = 0;
    const starts = l => /^(\s*```|#{1,6}\s|>|\s*\||<\/?(details|summary))/.test(l) || LIST.test(l);
    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (!line.trim() || /^\s*(---+|\*\*\*+)\s*$/.test(line)) { i++; continue; }
      if ((m = /^(\s*)```(\S*)/.exec(line))) {
        const body = [], pad = m[1].length;
        for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) body.push(lines[i].slice(Math.min(pad, lines[i].length - lines[i].trimStart().length)));
        i++;
        if (m[2].startsWith('pn-')) { out.push(`<div data-block="${esc(m[2].slice(3))}">${esc(body.join('\n'))}</div>`); continue; }
        out.push(`<div class="code" data-lang="${esc(m[2] || 'текст')}"><pre><code>${esc(body.join('\n'))}</code></pre></div>`);
        continue;
      }
      if ((m = /^(#{1,6})\s+(.*)$/.exec(line))) { const n = Math.min(Math.max(m[1].length, 2), 4); out.push(`<h${n}>${inline(m[2], ctx)}</h${n}>`); i++; continue; }
      if (/^<\/?details/.test(line)) { out.push(line.startsWith('</') ? '</details>' : '<details class="msgs md">'); i++; continue; }
      if ((m = /^<summary>(.*?)<\/summary>/.exec(line))) { out.push(`<summary>${esc(m[1].replace(/<[^>]+>/g, ''))}</summary>`); i++; continue; }
      if (line.trim().startsWith('|') && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1] || '')) {
        const head = cells(line), rows = [];
        for (i += 2; i < lines.length && lines[i].trim().startsWith('|'); i++) rows.push(cells(lines[i]));
        out.push('<table><tr>' + head.map(c => `<th>${inline(c, ctx)}</th>`).join('') + '</tr>' + rows.map(r => '<tr>' + r.map(c => `<td>${inline(c, ctx)}</td>`).join('') + '</tr>').join('') + '</table>');
        continue;
      }
      if (line.startsWith('>')) {
        const body = [];
        for (; i < lines.length && lines[i].startsWith('>'); i++) body.push(lines[i].replace(/^>\s?/, '').replace(/^\[!\w+\]/, ''));
        out.push(`<div class="callout">${render(body.join('\n'), ctx)}</div>`);
        continue;
      }
      if (LIST.test(line)) {
        const base = LIST.exec(line)[1].length, tag = /\d/.test(LIST.exec(line)[2]) ? 'ol' : 'ul', items = [];
        while (i < lines.length) {
          const x = LIST.exec(lines[i]);
          if (x && x[1].length === base) { items.push([x[3]]); i++; continue; }
          const indent = lines[i].length - lines[i].trimStart().length;
          if (lines[i].trim() && indent > base) { items[items.length - 1].push(lines[i].slice(base + 2)); i++; continue; }
          if (!lines[i].trim() && ((LIST.exec(lines[i + 1] || '') || [])[1] ?? '').length === base && LIST.test(lines[i + 1] || '')) { i++; continue; }
          break;
        }
        out.push(`<${tag}>` + items.map(([first, ...rest]) => {
          let k = 0; while (k < rest.length && !starts(rest[k].trim())) k++;
          return '<li>' + inline([first, ...rest.slice(0, k).map(r => r.trim())].join(' '), ctx) + (k < rest.length ? render(rest.slice(k).join('\n'), ctx) : '') + '</li>';
        }).join('') + `</${tag}>`);
        continue;
      }
      const body = [line.trim()];
      for (i++; i < lines.length && lines[i].trim() && !starts(lines[i]); i++) body.push(lines[i].trim());
      out.push(`<p>${inline(body.join(' '), ctx)}</p>`);
    }
    return out.join('');
  }
  window.Markdown = { render };
})();
