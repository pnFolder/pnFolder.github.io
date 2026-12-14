// Релизы без пересборки сайта. Три источника, от главного к запасному:
//   1. notes/<плагин>/<версия>.md — описание версии, которое пишет человек (формат: js/core/notes.js, пример на #/blocks).
//      Шапка необязательна: «---\ndate: 2026-12-14\n---». Если такой версии ещё нет в журнале, она добавится по этому файлу.
//   2. GitHub Releases плагина (публичные репозитории): новые версии и их описания подтягиваются сами при открытии страницы плагина.
//      Описание релиза на GitHub пишется в том же формате, что и notes/*.md. Выключить: window.SITE_LIVE_RELEASES = false в js/data/site-config.js.
//   3. Данные из plugins.js (собирает tools/gen-plugins.py из git-тегов и коммитов).
// Блок на странице: :::releases pnAuth limit=3 [full] [live]
(function () {
  const P = () => window.PLUGINS || [], byId = id => P().find(p => p.id === id);
  const cmp = (a, b) => { const x = a.split(/[.\-]/), y = b.split(/[.\-]/); for (let i = 0; i < Math.max(x.length, y.length); i++) { const m = parseInt(x[i], 10), n = parseInt(y[i], 10); if (isNaN(m) || isNaN(n)) { if ((x[i] || '') !== (y[i] || '')) return (x[i] || '') < (y[i] || '') ? -1 : 1; continue; } if (m !== n) return m < n ? -1 : 1; } return 0; };
  const sortRel = p => { const up = p.rel.filter(r => !r.v), done = p.rel.filter(r => r.v).sort((a, b) => (b.date || '').localeCompare(a.date || '') || cmp(b.v, a.v)); p.rel = [...up, ...done]; };
  /** Добавляет или дополняет версию. Описание, которое уже есть, не затирается, если force не задан. */
  function put(p, v, date, notes, force) {
    let r = p.rel.find(x => x.v === v), changed = false;
    if (!r) { if (!date) return false; p.rel.push(r = { v, date, items: [], prev: '' }); changed = true; }
    if (notes && (force || !r.notes) && r.notes !== notes) { r.notes = notes; changed = true; }
    return changed;
  }

  /* ---------- 1. файлы notes/ ---------- */
  async function loadNotes() {
    const list = (window.CONTENT_MANIFEST && window.CONTENT_MANIFEST.notes) || [];
    await Promise.all(list.map(async f => {
      const [plugin, file] = f.split('/'), p = byId(plugin); if (!p || !file) return;
      let text; try { const r = await fetch('notes/' + f, { cache: 'no-cache' }); if (!r.ok) return; text = await r.text(); } catch (e) { return; }
      const { meta, body } = window.ContentFront(text);
      const v = file.replace(/\.md$/, '');
      if (!p.rel.some(x => x.v === v) && !meta.date) { console.warn(`[notes] ${f}: версии нет в журнале, добавьте date: ГГГГ-ММ-ДД в шапку`); return; }
      put(p, v, meta.date, body.trim(), true);
    }));
    P().forEach(sortRel);
  }

  /* ---------- 2. GitHub Releases ---------- */
  const TTL = 30 * 60 * 1000, seen = new Set();
  async function live(p) {
    if (window.SITE_LIVE_RELEASES === false || !p) return false;
    const key = 'ghrel:' + p.id; let cached = null;
    try { cached = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { /* пусто */ }
    let list = cached && Date.now() - cached.t < TTL ? cached.list : null;
    if (!list) {
      try {
        const r = await fetch(`https://api.github.com/repos/pnFolder/${encodeURIComponent(p.id)}/releases?per_page=15`, { headers: { Accept: 'application/vnd.github+json' } });
        list = r.ok ? (await r.json()).filter(x => !x.draft).map(x => ({ v: String(x.tag_name).replace(/^v/i, ''), date: String(x.published_at || x.created_at || '').slice(0, 10), body: x.body || '' })) : [];
      } catch (e) { list = []; }
      try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), list })); } catch (e) { /* хранилище закрыто */ }
    }
    let changed = false;
    list.forEach(x => { if (x.v && put(p, x.v, x.date, x.body.trim(), false)) changed = true; });
    if (changed) sortRel(p);
    return changed;
  }
  /** Страница плагина, которая сейчас открыта (журнал, обзор, документация). */
  const current = () => {
    const id = location.hash.replace(/^#\//, '').split(':')[0];
    if (id === 'changelog') return P().find(p => p.docs);
    const m = /^(?:l|p)-(.+)$/.exec(id) || /^d-(.+)-\d+$/.exec(id);
    return m ? byId(m[1]) : null;
  };
  async function refreshCurrent() { const p = current(); if (!p || seen.has(p.id)) return; seen.add(p.id); if (await live(p)) dispatchEvent(new HashChangeEvent('hashchange')); }

  /* ---------- 3. блок :::releases ---------- */
  window.MdExt.containers.releases = x => {
    const [id, ...rest] = x.rest.split(/\s+/), a = x.attrs(rest.join(' '));
    return `<div class="relbox" data-p="${x.esc(id || '')}" data-limit="${Math.min(30, +a.limit || 3)}"${'full' in a ? ' data-full' : ''}${'live' in a ? ' data-live' : ''}></div>`;
  };
  window.MdExt.syntax.push({ name: 'releases', kind: 'container', group: 'Релизы', usage: ':::releases плагин [limit=3] [full] [live]',
    desc: 'Последние версии плагина из журнала. По умолчанию короткий список со ссылками, full — полные карточки с «Подробнее», live — сначала спросить GitHub Releases (публичные репозитории).',
    example: ':::releases pnAuth limit=2\n:::' });
  const api = () => window.CatalogApi;
  async function fill(box) {
    const p = byId(box.dataset.p); if (!p) { box.textContent = 'Нет плагина ' + box.dataset.p; return; }
    if ('live' in box.dataset) await live(p);
    const list = p.rel.filter(r => r.v).slice(0, +box.dataset.limit), page = p.docs ? 'changelog' : 'l-' + p.id;
    if (!list.length) { box.textContent = 'Версий пока нет.'; return; }
    if ('full' in box.dataset) { box.innerHTML = '<div class="log">' + list.map((r, i) => api().release(p, r, i === 0)).join('') + '</div>'; return; }
    box.innerHTML = list.map(r => {
      let lead = ''; try { lead = (r.notes && window.renderNotes(r.notes, api().repo(p), page).lead) || ''; } catch (e) { /* без описания */ }
      if (!lead && r.items.length) lead = window.Markdown.api.esc(String(r.items[0][0]).replace(/^\w+(\([^)]*\))?!?:\s*/, ''));
      return `<div class="rl"><a class="v" href="#/${page}:v-${window.Markdown.api.esc(r.v)}">${window.Markdown.api.esc(p.id + ' ' + r.v)}</a><span class="t">${lead}</span><time datetime="${r.date}">${api().day(r.date)}</time></div>`;
    }).join('');
  }
  const base = window.enhanceBlocks;
  window.enhanceBlocks = root => { base(root); root.querySelectorAll('.relbox').forEach(fill); };

  (window.AFTER_CONTENT = window.AFTER_CONTENT || []).push(async () => { await loadNotes(); });
  addEventListener('hashchange', refreshCurrent);
  (window.CONTENT_READY || Promise.resolve()).then(refreshCurrent);
})();
