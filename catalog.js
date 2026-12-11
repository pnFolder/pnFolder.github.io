// Главная, страницы плагинов и журнал обновлений. Данные: plugins.js (python gen-plugins.py), ссылки: site-config.js.
(function () {
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const day = d => d.split('-').reverse().join('.');
  const channel = v => (/-(dev|alpha|beta|rc)\b/i.exec(v) || [0, 'stable'])[1].toLowerCase();
  const stage = v => `<span class="stage ${channel(v)}">${channel(v)}</span>`;
  const latest = p => p.rel.find(r => r.v) || p.latest;
  const repo = p => 'https://github.com/pnFolder/' + p.id;
  window.SITE_PLUGINS = window.PLUGINS;

  /* ---------- журнал ---------- */
  const TYPES = window.CHANGE_KINDS;
  const typeOf = s => /^(удал|убра|убран|remove)/i.test(s) ? 'remove' : /^(fix|bugfix)\b|исправ|почин|ошибк|не работал/i.test(s) ? 'fix' : /^feat\b|^(добав|нов[ыоа]|поддержк|теперь|появи)/i.test(s) ? 'new' : 'change';
  const clean = s => { const t = s.replace(/^(feat|fix|bugfix|refactor|chore|release|build|perf|test|ci|style)(\([^)]*\))?!?:\s*/i, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
  const ago = d => { const n = Math.max(0, Math.floor((Date.now() - new Date(d + 'T00:00:00')) / 864e5)); const f = (x, a, b, c) => x + ' ' + (x % 10 === 1 && x % 100 !== 11 ? a : x % 10 >= 2 && x % 10 <= 4 && (x % 100 < 12 || x % 100 > 14) ? b : c); return n === 0 ? 'сегодня' : n === 1 ? 'вчера' : n < 31 ? f(n, 'день', 'дня', 'дней') + ' назад' : f(Math.round(n / 30), 'месяц', 'месяца', 'месяцев') + ' назад'; };
  const link = (id, label) => `<button type="button" class="alink" data-link="${esc(id)}" title="${label}" aria-label="${label}"></button>`;
  const many = (n, a, b, c) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c);
  const meta = (p, [, , sha, date, files, plus, minus, pushed]) => {
    const total = plus + minus, share = total ? Math.round(100 * plus / total) : 0;
    return `<div class="meta"><span class="sha"><code>${sha}</code></span><span>${day(date)}</span>`
      + (files ? `<span>${many(files, 'файл', 'файла', 'файлов')}</span><span class="diff" title="Добавлено и удалено строк"><b>+${plus}</b> <s>−${minus}</s><i style="--p:${share}%"></i></span>` : '')
      + (pushed ? `<a href="${repo(p)}/commit/${sha}" target="_blank" rel="noopener">Коммит на GitHub ↗</a>` : '<span class="local">ещё не отправлен на GitHub</span>')
      + '</div>';
  };
  const text = (p, body) => body ? window.Markdown.render(body, { repo: repo(p) }) : '';
  /* Пункт изменения. Своё «Подробнее» появляется, только если есть что показать. */
  const change = (p, id, kind, title, body, commits) => {
    const more = body || commits.length;
    return `<li${id ? ` id="${id}"` : ''} data-type="${kind}"><span class="kind ${kind}">${TYPES[kind]}</span><div><span class="subject">${title}</span>`
      + (more ? ` <button class="more" type="button" aria-expanded="false">Подробнее</button><div class="detail" hidden>${body ? `<div class="body">${body}</div>` : ''}${commits.map(c => meta(p, c)).join('')}</div>` : '')
      + `</div>${id ? link(id, 'Ссылка на это изменение') : ''}</li>`;
  };
  const fromCommit = (p, c) => change(p, 'c-' + c[2], typeOf(c[0]), esc(clean(c[0])), text(p, c[1]), [c]);
  /* Коммиты под описанием версии: простой список без своего раскрытия. */
  const row = (p, [subject, , sha, date, , , , pushed], claimed) => {
    const id = claimed.has(sha) ? '' : 'c-' + sha;
    return `<li class="row"${id ? ` id="${id}"` : ''}>${pushed ? `<a class="commit" data-out href="${repo(p)}/commit/${sha}" target="_blank" rel="noopener">${sha}</a>` : `<code title="ещё не отправлен на GitHub">${sha}</code>`}<span>${esc(clean(subject))}</span><time datetime="${date}">${day(date)}</time></li>`;
  };
  function release(p, r, newest) {
    const id = r.v ? 'v-' + r.v : 'next';
    const written = r.notes ? window.renderNotes(r.notes, repo(p), p.docs ? 'changelog' : 'l-' + p.id) : null;
    const claimed = new Set();
    let list;
    if (written && written.items.length) {
      list = '<ul class="changes">' + written.items.map(x => {
        const bound = [...new Set(x.shas.map(sha => r.items.find(c => c[2].startsWith(sha))).filter(Boolean))];
        const own = bound[0] && !claimed.has(bound[0][2]) ? bound[0][2] : '';
        if (own) claimed.add(own);
        return change(p, own && 'c-' + own, x.kind, x.title, x.extra || (bound.length === 1 ? text(p, bound[0][1]) : ''), bound);
      }).join('') + '</ul>' + (r.items.length ? `<details class="commits"><summary>Коммиты: ${r.items.length}</summary><ul>${r.items.map(c => row(p, c, claimed)).join('')}</ul></details>` : '');
    } else {
      list = r.items.length ? `<ul>${r.items.map(c => fromCommit(p, c)).join('')}</ul>` : '';
      if (list && written && (written.story || written.warn)) list = `<details class="commits"><summary>Коммиты: ${r.items.length}</summary>${list}</details>`;
    }
    const found = written && written.items.length ? written.counts : r.items.reduce((n, [s]) => { const t = typeOf(s); n[t] = (n[t] || 0) + 1; return n; }, {});
    const chips = Object.keys(TYPES).filter(k => found[k]).map(k => `<span class="kind ${k}">${TYPES[k]} <b>${found[k]}</b></span>`).join('')
      + (written && written.warn ? '<span class="kind warn">Есть важное</span>' : '');
    const body = (written && written.story ? `<div class="notes">${written.story}</div>` : '')
      + (written && written.warn ? `<div class="notes important"><b>Важно при обновлении</b>${written.warn}</div>` : '') + list;
    const badge = !r.v ? '<span class="state soon">Ещё не выпущено</span>' : stage(r.v) + (newest ? '<span class="state last">Последняя</span>' : '');
    const head = `<header><h3 data-title="${esc(r.v || 'Готовится')}" data-date="${r.v ? day(r.date) : 'скоро'}">${r.v ? esc(r.v) : 'Следующая версия'}</h3>${r.v ? `<time class="when" datetime="${r.date}">(${day(r.date)})</time>` : ''}${badge}${link(id, 'Ссылка на эту версию')}`
      + `<time class="ago" datetime="${r.date}">${r.v ? ago(r.date) : 'последнее изменение ' + ago(r.date)}</time>${r.v && r.prev ? `<a class="get" href="${repo(p)}/compare/${esc(r.prev)}...v${esc(r.v)}" target="_blank" rel="noopener">Изменения в коде</a>` : ''}${r.v ? `<a class="get" href="${repo(p)}/releases/tag/v${esc(r.v)}" target="_blank" rel="noopener">Скачать</a>` : ''}</header>`;
    if (!r.v) return `<section id="next" data-stage="next" class="upcoming${r.items.length > 6 ? ' folded' : ''}">${head}<div class="summary">${chips}</div>${body}${r.items.length > 6 ? `<button type="button" class="btn unfold">Показать все изменения: ${r.items.length}</button>` : ''}</section>`;
    const lead = written && written.lead || (r.items.length ? esc(clean(r.items[0][0])) : '');
    return `<section id="${esc(id)}" data-stage="${channel(r.v)}" class="${newest ? 'newest' : ''}">${head}<p class="vlead">${lead}</p>`
      + `<div class="summary">${chips}<button class="vmore${newest ? ' open' : ''}" type="button" aria-expanded="${!!newest}">${newest ? 'Скрыть' : 'Подробнее'}</button></div>`
      + `<div class="vbody"${newest ? '' : ' hidden'}>${body}</div></section>`;
  }
  window.releaseCard = release;
  function changelog(p, limit) {
    if (!p.rel.length) return '<p>Журнал ведётся заново: здесь появится следующая версия.</p>';
    const newest = latest(p);
    const used = [...new Set(p.rel.slice(0, limit).filter(r => r.v).map(r => channel(r.v)))];
    const chips = used.length > 1 ? '<div class="filters">' + ['', ...used].map((v, i) => `<button type="button" class="${i ? '' : 'on'}" data-stage-filter="${v}">${v || 'Все версии'}</button>`).join('') + '</div>' : '';
    let banner = '';
    const r0 = newest && p.rel.find(r => r.v === newest.v);
    if (r0) {
      let w = null; try { w = r0.notes ? window.renderNotes(r0.notes, repo(p), p.docs ? 'changelog' : 'l-' + p.id) : null; } catch (e) { w = null; }
      const lead = (w && w.lead) || (r0.items.length ? esc(clean(r0.items[0][0])) : '');
      const stat = (v, t) => `<div><b>${v}</b><span>${t}</span></div>`;
      banner = `<section class="upban"><div class="upl"><div class="upv"><b>${esc(r0.v)}</b>${stage(r0.v)}<span class="upwhen">${day(r0.date)}</span></div>${lead ? `<p>${lead}</p>` : ''}`
        + `<div class="upa"><a class="upbtn" href="${repo(p)}/releases/tag/v${esc(r0.v)}" target="_blank" rel="noopener">Скачать ${esc(r0.v)}</a>${r0.prev ? `<a class="upbtn ghost" href="${repo(p)}/compare/${esc(r0.prev)}...v${esc(r0.v)}" target="_blank" rel="noopener">Изменения в коде</a>` : ''}</div></div></section>`;
    }
    return banner + '<div class="uph">Все версии</div>' + chips + `<div class="log">` + p.rel.slice(0, limit).map(r => release(p, r, r === newest)).join('') + '</div>';
  }
  const releaseHref = (p, r) => `#/${p.docs ? 'changelog' : 'l-' + p.id}:v-${r.v}`;

  /* ---------- шапка плагина с последней версией ---------- */
  function head(p) {
    const r = latest(p);
    const facts = [['Последняя версия', r ? esc(r.v) : '—'], ['Вышла', r ? day(r.date) : '—'], ['Стадия', r ? stage(r.v) : '—'], ['Платформа', esc(p.platform)]];
    return `<div class="phead"><div class="ph"><span class="badge big">${window.pluginIcon(p.id)}</span><div><span class="kicker">${esc(p.kind)}</span><h1>${esc(p.id)}</h1></div></div>`
      + `<p class="lead">${esc(p.text)}</p>`
      + `<div class="plinks">${r ? `<a class="btn primary" href="${repo(p)}/releases" target="_blank" rel="noopener">Скачать ${esc(r.v)}</a>` : ''}<a class="btn" href="${repo(p)}" target="_blank" rel="noopener">GitHub</a><a class="btn" href="#/l-${esc(p.id)}">Что нового</a></div>`
      + `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
  }

  /* ---------- главная ---------- */
  const card = (p, big) => {
    const r = latest(p);
    return `<a class="pcard${big ? ' big' : ''}" data-platform="${esc(p.platform)}" href="#/${p.docs ? 'start' : 'p-' + p.id}"><div class="ph"><span class="badge">${window.pluginIcon(p.id)}</span><div><b>${esc(p.id)}</b><span class="pk">${esc(p.kind)}</span></div>${r ? `<code class="ver ${channel(r.v)}" title="Стадия: ${channel(r.v)}">${esc(r.v)}</code>` : ''}</div><p>${esc(p.text)}</p><span class="pm">${esc(p.platform)}<span>${r ? day(r.date) : ''}</span></span></a>`;
  };
  const featured = window.PLUGINS.slice(0, 2), rest = window.PLUGINS.slice(2);
  const filters = [['', 'Все'], ['Paper', 'Серверные'], ['Velocity', 'Для прокси']].map(([v, name], i) => `<button type="button" class="${i ? '' : 'on'}" data-filter="${v}">${name}</button>`).join('');
  const feed = () => '<div class="feed">' + window.PLUGINS.filter(p => p.rel.some(r => r.v)).sort((a, b) => latest(b).date.localeCompare(latest(a).date)).slice(0, 6)
    .map(p => { const r = latest(p); return `<a href="${esc(releaseHref(p, r))}"><b>${esc(p.id)}</b><code>${esc(r.v)}</code><span>${esc(r.items.length ? clean(r.items[0][0]) : (r.notes || '').split('\n')[0])}</span><time datetime="${r.date}">${day(r.date)}</time></a>`; }).join('') + '</div>';
  PAGES.push({ id: 'plugins', plugin: null, section: 'home', group: 'Каталог', title: 'Плагины', lead: 'Каталог плагинов pnFolder и свежие выпуски.', hero: true,
    html: `<div class="hero"><h1>Плагины pnFolder<br><span>для серверов Minecraft</span></h1><p class="lead">Вход, кланы, аукцион, кейсы и модерация на одной общей библиотеке. Выберите плагин: что умеет, как поставить и что нового.</p>`
      + `<button type="button" class="herofind" data-find>Найти настройку или команду<kbd>Ctrl K</kbd></button></div>`
      + `<div class="filters">${filters}</div><div class="pgrid two">${featured.map(p => card(p, true)).join('')}</div><div class="pgrid">${rest.map(p => card(p)).join('')}</div>`
      + `<h2>Свежие выпуски</h2>${feed()}<p class="foot"><a href="#/blocks">Наглядные блоки для документации</a></p>` });

  /* ---------- страницы плагинов из README ---------- */
  const SKIP = /^(сборка|build|лицензия|поддержка|документация)$/i;
  function split(md) {
    const parts = [{ title: '', body: [] }];
    let fence = false;
    for (const line of md.split('\n')) {
      if (/^\s*```/.test(line)) fence = !fence;
      const m = !fence && /^##\s+(.*)$/.exec(line);
      if (m) parts.push({ title: m[1].replace(/[`*]/g, '').trim(), body: [] }); else if (fence || !/^#\s/.test(line)) parts[parts.length - 1].body.push(line);
    }
    return parts.map(x => ({ title: x.title, body: x.body.join('\n').trim() }));
  }
  const plain = md => md.replace(/```[\s\S]*?```/g, '').split('\n\n').map(x => x.trim()).find(x => x && !/^[#>|\-*<!\d]/.test(x)) || '';
  const short = x => { const t = x.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '').replace(/\s+/g, ' '); return t.length > 100 ? t.slice(0, 99).replace(/\s\S*$/, '') + '…' : t; };

  window.PLUGINS.filter(p => !p.docs).forEach(p => {
    const [intro, ...all] = split(p.readme || ''), sections = all.filter(s => s.body && !SKIP.test(s.title));
    const md = text => { const box = document.createElement('div'); box.innerHTML = window.Markdown.render(text, { repo: repo(p) }); return box; };
    const page = s => { const box = md(s.body); if (/установ/i.test(s.title)) box.querySelectorAll(':scope > ol').forEach(o => o.classList.add('steps')); return box.innerHTML; };
    const first = sections.find(s => /что это|возможности|что есть|особенности|основное/i.test(s.title));
    const cards = sections.map((s, i) => `<a class="card" href="#/d-${p.id}-${i}"><b>${esc(s.title)}</b><span>${esc(short(plain(s.body) || (/^\s*(?:[-*]|\d+\.)\s+(.+)$/m.exec(s.body) || [])[1] || '') || 'Открыть раздел')}</span></a>`).join('');
    PAGES.push({ id: 'p-' + p.id, plugin: p.id, section: 'docs', group: p.id, nav: 'Обзор', title: p.id, lead: p.text, hero: true,
      html: head(p) + (cards ? `<h2>Разделы</h2><div class="cards">${cards}</div>` : '') + (first ? `<h2>${esc(first.title)}</h2>${page(first)}` : md(intro.body).innerHTML) });
    sections.forEach((s, i) => PAGES.push({ id: `d-${p.id}-${i}`, plugin: p.id, section: 'docs', group: 'Документация', title: s.title, lead: '', html: page(s) }));
    PAGES.push({ id: 'l-' + p.id, plugin: p.id, section: 'log', group: 'История', nav: 'Обновления', title: 'Обновления ' + p.id, lead: 'Что менялось, по версиям.', html: changelog(p, 25) });
  });

  const BUILDERS = {
    pnBans: '/ban <ник> <время> <причина> [-s]\nник: Steve | кого наказать\nвремя: 7d | например 30m, 12h, 7d\nпричина: читы | номер правила или текст\n-s: | добавить -s',
    pnTrades: '/trade <игрок>\nигрок: Steve | с кем обменяться',
  };
  Object.entries(BUILDERS).forEach(([id, source]) => {
    const page = PAGES.find(x => x.plugin === id && x.title === 'Команды');
    if (page) page.html = `<h2>Собрать команду</h2><block type="command">${esc(source)}</block>` + page.html;
  });
  const start = PAGES.find(x => x.id === 'start');
  if (start) start.html += `<h2>Какой вход выбрать</h2><block type="choose">${esc('? Что важнее на вашем сервере?\n- Простота => Хватит [входа по паролю](#/password).\n- Не вводить пароль каждый раз => Включите [вход по IP](#/session).\n- Игроки с лицензией => Настройте [вход по лицензии](#/premium).\n- Защита аккаунтов => Добавьте [2FA из приложения](#/totp).')}</block>`;

  window.PLUGINS.filter(p => p.docs).forEach(p => {
    PAGES.push({ id: 'changelog', plugin: p.id, section: 'log', group: 'Обновления', title: 'Журнал обновлений', lead: 'Что менялось в pnAuth, по версиям.', html: changelog(p, 80) });
    const start = PAGES.find(x => x.id === 'start'), r = latest(p);
    if (start && r) start.html = `<div class="release"><span class="badge">${window.pluginIcon(p.id)}</span><div><b>${esc(p.id)} ${esc(r.v)}</b><span>${stage(r.v)} ${day(r.date)} · ${esc(p.platform)}</span></div><a class="btn" href="#/changelog">Что нового</a><a class="btn primary" href="${repo(p)}/releases" target="_blank" rel="noopener">Скачать</a></div>` + start.html;
  });

  document.addEventListener('click', e => {
    const m = e.target.closest('.more');
    if (m) { const d = m.nextElementSibling, open = d.hidden; d.hidden = !open; m.textContent = open ? 'Скрыть' : 'Подробнее'; m.setAttribute('aria-expanded', open); m.classList.toggle('open', open); }
    const v = e.target.closest('.vmore');
    if (v) { const d = v.closest('section').querySelector('.vbody'), open = d.hidden; d.hidden = !open; v.textContent = open ? 'Скрыть' : 'Подробнее'; v.setAttribute('aria-expanded', open); v.classList.toggle('open', open); }
    const f = e.target.closest('[data-filter]');
    if (f) {
      document.querySelectorAll('[data-filter]').forEach(x => x.classList.toggle('on', x === f));
      document.querySelectorAll('.pcard').forEach(c => { c.hidden = !c.dataset.platform.includes(f.dataset.filter); });
    }
    const t = e.target.closest('[data-stage-filter]');
    if (t) {
      document.querySelectorAll('[data-stage-filter]').forEach(x => x.classList.toggle('on', x === t));
      document.querySelectorAll('.log section').forEach(x => { x.hidden = !!t.dataset.stageFilter && x.dataset.stage !== t.dataset.stageFilter; });
    }
    const u = e.target.closest('.unfold');
    if (u) u.closest('.folded').classList.remove('folded');
    if (e.target.closest('[data-find]')) document.getElementById('open').click();
  });
})();
