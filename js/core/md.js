// Маленький разбор Markdown для README плагинов. Весь текст экранируется, из HTML понимаются только details/summary.
(function () {
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function inline(text, ctx) {
    const codes = [];
    let s = text.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0001' + (codes.length - 1) + '\u0001'; });
    s = esc(s)
      .replace(/\?\[([^\]]+)\]\(([^)]+)\)/g, (_, w, tip) => `<span class="tt" tabindex="0" data-tip="${tip}">${w}</span>`)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => {
        if (/\.(mp4|webm|mov)(\?\S*)?$/i.test(src) && /^(img\/|video\/|https:)/.test(src)) return `<video class="vid" controls preload="metadata" playsinline src="${src}" title="${alt}"></video>`;
        if (VIDEO_HOST.test(src)) return `<span class="embed" data-src="${src}" data-title="${alt}"></span>`;
        return /^(img\/|https:)/.test(src) ? `<img class="shot" loading="lazy" src="${src}" alt="${alt}">` : '';
      })
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
        if (url[0] === '#') return label;
        const href = /^https?:/.test(url) ? url : ctx.repo + '/blob/HEAD/' + url.replace(/^\.?\//, '');
        return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
      })
      .replace(/(^|[\s(])(https:\/\/[^\s<)]+[^\s<).,])/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>')
      .replace(/\{brand(?:\.(tagline|description))?\}/g, (_, k) => (window.Brand ? (k ? window.Brand[k] : window.Brand.name) : '{brand}'))
      .replace(/\{font=([a-z]+) ([^}]+)\}/g, '<span class="fx f-$1">$2</span>')
      .replace(/\{k ([^\s}]+) ([^\s}]+)\}/g, '<k f="$1" p="$2"></k>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/~~([^~]+)~~/g, '<del>$1</del>')
      .replace(/==(?:([ygbrpo]):)?([^=]+)==/g, (_, c, t) => `<mark${c ? ' class="' + c + '"' : ''}>${t}</mark>`)
      .replace(/\{\{(?:([ygbrpo]):)?([^}]+)\}\}/g, (_, c, t) => `<span class="chip${c ? ' ' + c : ''}">${t}</span>`)
      .replace(/(^|[\s(])__([^_]+)__(?=[\s).,;:!?]|$)/g, '$1<u>$2</u>')
      .replace(/\[\[([^\]]+)\]\]/g, (_, k) => k.split('+').map(x => '<kbd>' + x.trim() + '</kbd>').join('+'))
      .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
    return s.replace(/\u0001(\d+)\u0001/g, (_, i) => '<code>' + esc(codes[+i]) + '</code>');
  }
  const ALERT = { NOTE: ['note', 'Заметка'], TIP: ['tip', 'Совет'], IMPORTANT: ['imp', 'Важно'], WARNING: ['warn', 'Внимание'], CAUTION: ['danger', 'Осторожно'] };
  // Блок ```pn-api: Java-документация в стиле Javadoc.
  //   class Npc            (ещё: interface, enum, record, annotation, event)
  //   package ru.pn.api    extends A   implements B, C   since 1.0   deprecated причина   (до первого «## …»)
  //   Описание класса обычными строками.
  //   ### Методы           (необязательный раздел)
  //   ## static Npc get(String id)
  //   Описание метода. Дальше теги: @param имя текст, @return, @throws Тип когда, @since, @deprecated, @see, @note, @thread main|any, @perm node
  //   @example заголовок   (следующие строки с отступом 4 пробела: код)
  const KINDS = { class: 'класс', interface: 'интерфейс', enum: 'перечисление', record: 'record', annotation: 'аннотация', event: 'событие' };
  function api(body) {
    const classes = []; let cls = null, sec = null, cur = null, ex = false;
    const ensureCls = () => cls || (cls = { kind: '', name: '', meta: {}, desc: [], items: [] }, classes.push(cls), cls);
    for (const raw of body) {
      const l = raw.trim();
      if (cur && ex && (/^( {4}|\t)/.test(raw) || !l)) { cur.ex[cur.ex.length - 1].code.push(raw.replace(/^( {4}|\t)/, '')); continue; }
      let m;
      if ((m = /^(class|interface|enum|record|annotation|event)\s+([A-Za-z_$][\w$]*)(<[^>]*>)?\s*$/.exec(l))) { cls = { kind: m[1], name: m[2], generic: m[3] || '', meta: {}, desc: [], items: [] }; classes.push(cls); sec = null; cur = null; ex = false; continue; }
      if (l.startsWith('### ')) { ensureCls(); sec = l.slice(4); cur = null; ex = false; continue; }
      if (l.startsWith('## ')) { ensureCls(); cur = { sig: l.slice(3), sec, desc: [], tags: [], ex: [] }; cls.items.push(cur); ex = false; continue; }
      if (!cur) {
        if (!cls) continue;
        if ((m = /^(package|extends|implements|since|deprecated|module|cancellable|async|fires)\b\s*:?\s*(.*)$/.exec(l))) { cls.meta[m[1]] = m[2]; continue; }
        if (l) cls.desc.push(l); continue;
      }
      const t = /^@(\w+)\s*(.*)$/.exec(l);
      if (t) { ex = false; if (t[1] === 'example') { cur.ex.push({ title: t[2], code: [] }); ex = true; } else cur.tags.push([t[1], t[2]]); }
      else if (l) cur.desc.push(l);
    }
    const ctx = { repo: '' }, kv = (n, x) => x.tags.filter(t => t[0] === n);
    const rows = list => list.map(t => { const q = /^(\S+)\s*(.*)$/.exec(t[1]) || [, t[1], '']; return `<tr><td><code>${esc(q[1])}</code></td><td>${inline(q[2], ctx)}</td></tr>`; }).join('');
    const mods = sig => (/^((?:(?:public|protected|private|static|final|abstract|default|synchronized|native)\s+)+)/.exec(sig) || [, ''])[1].trim().split(/\s+/).filter(Boolean);
    const brief = d => { const t = d.join(' '); const i = t.search(/[.!?](\s|$)/); return i > 0 && i < 140 ? t.slice(0, i + 1) : t.length > 140 ? t.slice(0, 137) + '…' : t; };
    const group = c => {
      const out = [], titles = [];
      for (const x of c.items) {
        let g = x.sec;
        if (!g && c.kind === 'event') g = /^(?:[\w<>\[\], ?]+\s+)?(get|is|has)[A-Z]\w*\s*\(/.test(x.sig) ? 'Данные события' : 'Методы';
        if (!g) g = !/\(/.test(x.sig) ? (c.kind === 'enum' ? 'Значения' : 'Поля') : new RegExp('^' + c.name + '\\s*\\(').test(x.sig.replace(/^((public|protected|private)\s+)/, '')) ? 'Конструкторы' : 'Методы';
        let s = out.find(q => q.title === g); if (!s) { s = { title: g, items: [] }; out.push(s); } s.items.push(x);
      }
      const order = ['Значения', 'Данные события', 'Поля', 'Конструкторы', 'Методы'];
      return out.sort((p, q) => (order.indexOf(p.title) + 1 || 9) - (order.indexOf(q.title) + 1 || 9));
    };
    const evs = classes.filter(c => c.kind === 'event');
    const over = evs.length > 1 ? '<div class="jevents"><div class="jsh">События<small>' + evs.length + '</small></div><div class="jevt">' + evs.map(c => `<div class="jev"><code class="jt">${esc(c.name)}</code><span>${c.meta.fires ? inline(c.meta.fires, ctx) : ''}</span><span class="jbadges">${c.meta.cancellable !== undefined ? '<span class="jb ca">можно отменить</span>' : ''}${c.meta.async !== undefined ? '<span class="jb th">асинхронное</span>' : ''}</span></div>`).join('') + '</div></div>' : '';
    return '<div class="japi">' + over + classes.map(c => {
      const used = {}, nm = c.name || 'api';
      const cards = x => {
        const name = (/([A-Za-z_$][\w$]*)\s*(\(|$)/.exec(x.sig) || [, 'm'])[1], n = used[name] = (used[name] || 0) + 1;
        const id = `m-${nm}-${name}${n > 1 ? '-' + n : ''}`, md = mods(x.sig), isStatic = md.includes('static');
        const ret = kv('return', x)[0], since = kv('since', x)[0], dep = kv('deprecated', x)[0], thr = kv('thread', x)[0], perm = kv('perm', x)[0];
        const note = kv('note', x), see = kv('see', x), prm = kv('param', x), ths = kv('throws', x).concat(kv('throw', x));
        const badges = (isStatic ? '<span class="jb st">static</span>' : '') + (md.includes('abstract') ? '<span class="jb">abstract</span>' : '') + (md.includes('default') ? '<span class="jb">default</span>' : '')
          + (thr ? `<span class="jb th" title="Из какого потока можно вызывать">${/main|основн/i.test(thr[1]) ? 'основной поток' : 'любой поток'}</span>` : '')
          + (since ? `<span class="jb">с ${esc(since[1])}</span>` : '') + (dep ? '<span class="jb dp">устарел</span>' : '');
        const b = brief(x.desc);
        if (!/\(/.test(x.sig) && !x.tags.length && !x.ex.length) return `<div class="apim jconst" id="${esc(id)}" data-cls="${esc(nm)}" data-name="${esc(name)}" data-sig="${esc(x.sig)}"><code class="jsig">${esc(x.sig)}</code><span>${inline(x.desc.join(' '), ctx)}</span><span class="jbtns"><button type="button" class="jcp" title="Скопировать" aria-label="Скопировать"></button><button type="button" class="jlk" data-link="${esc(id)}" title="Ссылка" aria-label="Ссылка"></button></span></div>`;
        return `<details class="apim${dep ? ' dep' : ''}" id="${esc(id)}" data-cls="${esc(nm)}" data-name="${esc(name)}" data-sig="${esc(x.sig)}"${isStatic ? ' data-static' : ''}${dep ? ' data-dep' : ''}>`
          + `<summary><span class="jsum1"><code class="jsig">${esc(x.sig)}</code>${b ? `<span class="jbrief">${inline(b, ctx)}</span>` : ''}</span><span class="jbadges">${badges}</span>`
          + `<span class="jbtns"><button type="button" class="jcp" title="Скопировать сигнатуру" aria-label="Скопировать сигнатуру"></button><button type="button" class="jlk" data-link="${esc(id)}" title="Ссылка на метод" aria-label="Ссылка на метод"></button></span><i class="jchev"></i></summary>`
          + `<div class="apib">` + (x.desc.length ? `<p>${inline(x.desc.join(' '), ctx)}</p>` : '')
          + (dep ? `<div class="jnote warn"><b>Устарел.</b> ${inline(dep[1] || '', ctx)}</div>` : '') + note.map(t => `<div class="jnote"><b>Заметка.</b> ${inline(t[1], ctx)}</div>`).join('')
          + (perm ? `<div class="jperm">Право: <code>${esc(perm[1])}</code></div>` : '')
          + (prm.length ? `<h5>Параметры</h5><table class="apit">${rows(prm)}</table>` : '') + (ret ? `<h5>Возвращает</h5><p>${inline(ret[1], ctx)}</p>` : '')
          + (ths.length ? `<h5>Исключения</h5><table class="apit">${rows(ths)}</table>` : '')
          + x.ex.map(e => `<h5>${e.title ? esc(e.title) : 'Пример'}</h5><div class="code" data-lang="java" data-nonum><pre><code>${esc(e.code.join('\n').replace(/\s+$/, ''))}</code></pre></div>`).join('')
          + (see.length ? `<h5>См. также</h5><p>${see.map(t => `<code class="jt">${esc(t[1])}</code>`).join(' ')}</p>` : '') + '</div></details>';
      };
      const ev = c.kind === 'event', canc = ev && c.meta.cancellable !== undefined, short = c.name.replace(/Event$/, '');
      const listen = ev ? `<div class="jsec"><div class="jsh">Как слушать</div><div class="code" data-lang="java" data-nonum><pre><code>${esc((c.meta.package ? 'import ' + c.meta.package + '.' + c.name + ';\n\n' : '') + '@EventHandler\npublic void on' + short + '(' + c.name + ' event) {\n    // данные события: event.get…()\n' + (canc ? '    event.setCancelled(true); // запретить действие\n' : '') + '}')}</code></pre></div></div>` : '';
      const sections = listen + group(c).map(g => `<div class="jsec"><div class="jsh">${esc(g.title)}<small>${g.items.length}</small></div>${g.items.map(cards).join('')}</div>`).join('');
      if (!c.name) return `<div class="jbody">${sections}</div>`;
      const m = c.meta, rel = (w, v) => v ? `<span class="jw">${w}</span> ` + v.split(',').map(x => `<code class="jt">${esc(x.trim())}</code>`).join(' ') : '';
      return `<section class="jcls" id="c-${esc(c.name)}" data-name="${esc(c.name)}" data-pkg="${esc(m.package || '')}"><header class="jhead"><div class="jtop"><span class="jkind k-${c.kind}">${KINDS[c.kind]}</span><h3 id="c-${esc(c.name)}-h">${esc(c.name)}${c.generic ? `<small>${esc(c.generic)}</small>` : ''}</h3>`
        + (canc ? '<span class="jb ca">можно отменить</span>' : '') + (ev && m.async !== undefined ? '<span class="jb th">асинхронное</span>' : '') + (m.since ? `<span class="jb">с ${esc(m.since)}</span>` : '') + (m.deprecated !== undefined ? '<span class="jb dp">устарел</span>' : '') + '</div>'
        + (m.package ? `<div class="jpkg"><code>${esc(m.package)}</code><button type="button" class="jimp" data-copy="import ${esc(m.package)}.${esc(c.name)};">import</button></div>` : '')
        + (m.fires ? `<div class="jfires"><b>Когда срабатывает</b>${inline(m.fires, ctx)}</div>` : '') + ((m.extends || m.implements) ? `<div class="jrel">${rel('extends', m.extends)} ${rel('implements', m.implements)}</div>` : '')
        + (c.desc.length ? `<p class="jdesc">${inline(c.desc.join(' '), ctx)}</p>` : '') + `</header><div class="jbody">${sections}</div></section>`;
    }).join('') + '</div>';
  }
  const VIDEO_HOST = /^https:\/\/(www\.)?(youtube\.com|youtu\.be|rutube\.ru|vimeo\.com)\//;
  // Блоки ```pn-cards N и ```pn-stats N: сетка из N колонок (1–10). Строка карточки: «Заголовок | Описание | ссылка», строка цифры: «Значение | Подпись».
  function grid(kind, body, info, ctx) {
    const cols = Math.min(10, Math.max(1, +(/\d+/.exec(info) || [kind === 'stats' ? 4 : 3])[0]));
    const rows = body.map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(c => c.trim()));
    if (kind === 'stats') return `<div class="stats" style="--cols:${cols}">` + rows.map(r => `<div><b>${inline(r[0] || '', ctx)}</b><span>${inline(r[1] || '', ctx)}</span></div>`).join('') + '</div>';
    return `<div class="cardx" style="--cols:${cols}">` + rows.map(r => {
      const link = r[2] && /^(https?:|#|\/)/.test(r[2]) ? r[2] : '', inner = `<b>${inline(r[0] || '', ctx)}</b><span>${inline(r[1] || '', ctx)}</span>`;
      return link ? `<a href="${esc(link)}"${/^https?:/.test(link) ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>` : `<div>${inner}</div>`;
    }).join('') + '</div>';
  }
  /** «a=1 b="два слова" флаг» -> { a: '1', b: 'два слова', флаг: '' }. */
  function attrs(text) {
    const found = {}, re = /([\w\-а-яё]+)(?:=(?:"([^"]*)"|(\S+)))?/gi;
    let m; while ((m = re.exec(text || ''))) found[m[1]] = m[2] ?? m[3] ?? '';
    return found;
  }
  const attr = obj => Object.entries(obj).map(([k, v]) => ` ${esc(k)}="${esc(v)}"`).join('');
  const CALLOUTS = { note: ['', 'Заметка'], tip: ['', 'Совет'], info: ['', 'Важно знать'], warn: ['warn', 'Осторожно'], good: ['good', 'Готово'], danger: ['warn', 'Опасно'] };
  const LEAF = { cfg: ['f', 'p'], msg: ['f', 'p'], tg: ['f', 'p'] };
  const LIST = /^(\s*)([-*+]|\d+\.)\s+(.*)$/;
  const cells = line => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));

  /** Куски `::tab Имя` внутри контейнера tabs. */
  const sections = (lines, marker) => {
    const parts = []; let cur = null;
    for (const l of lines) { const m = marker.exec(l); if (m) { cur = { name: m[1].trim(), lines: [] }; parts.push(cur); } else if (cur) cur.lines.push(l); }
    return parts;
  };
  /** Строки «Название | пояснение» из списка. */
  const items = lines => lines.map(l => l.replace(/^\s*(?:[-*+]|\d+\.)\s+/, '').trim()).filter(Boolean).map(l => l.split(/\s+\|\s+|\s+—\s+/));
  function container(name, rest, body, ctx) {
    const text = body.join('\n');
    /* Расширения из extensions.js и releases.js: window.MdExt.containers[имя](x). */
    const ext = window.MdExt && window.MdExt.containers[name];
    if (ext) return ext({ name, rest, body, text, ctx, render: t => render(t, ctx), inline: t => inline(t, ctx), esc, attrs, items, sections });
    if (CALLOUTS[name]) { const [cls, title] = CALLOUTS[name]; return `<div class="callout ${cls}"><b>${inline(rest || title, ctx)}</b>${render(text, ctx)}</div>`; }
    if (name === 'hint') return `<div class="note">${inline(text.replace(/\n/g, ' '), ctx)}</div>`;
    if (name === 'hero') {
      const head = body.find(l => /^#\s/.test(l)) || '', lead = [], buttons = [];
      body.forEach(l => { if (/^\s*-\s/.test(l)) buttons.push(l.replace(/^\s*-\s+/, '')); else if (l.trim() && l !== head) lead.push(l.trim()); });
      return `<section class="intro"><h1>${inline(head.replace(/^#\s+/, ''), ctx).split(' / ').join('<br>')}</h1><p>${inline(lead.join(' '), ctx)}</p><div class="btns">`
        + buttons.map(b => { const [link, mod] = b.split(/\s+\|\s+/), m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(link); return m ? `<a${mod ? ` class="${esc(mod)}"` : ''} href="${esc(m[2])}">${inline(m[1], ctx)}</a>` : ''; }).join('') + '</div></section>';
    }
    if (name === 'mc') {
      const [title, cls = ''] = rest.split(/\s+\|\s+/);
      const inner = body.filter(l => l.trim()).map(l => /^#\s/.test(l) ? `<div class="head">${inline(l.slice(2), ctx)}</div>` : /^!\s/.test(l) ? `<div class="note">${inline(l.slice(2), ctx)}</div>` : /^>\s?/.test(l) ? `<you>${inline(l.replace(/^>\s?/, ''), ctx)}</you>` : /^::/.test(l) ? render(l, ctx) : `<div class="line">${inline(l.trim(), ctx)}</div>`).join('');
      return `<div class="mc"><div class="bar"><span>${esc(title)}</span><i>Minecraft</i></div><div class="scr ${esc(cls)}">${inner}</div></div>`;
    }
    if (name === 'tabs') return '<tabs>' + sections(body, /^::tab\s+(.+)$/).map(t => `<tab name="${esc(t.name)}">${render(t.lines.join('\n'), ctx)}</tab>`).join('') + '</tabs>';
    if (name === 'steps') return render(text, ctx).replace(/^<ol>/, '<ol class="steps">');
    if (name === 'flow') { const rows = items(body); return '<div class="flow">' + rows.map(([t, d], k) => `<div${'done' in attrs(rest) && k === rows.length - 1 ? ' class="skip"' : ''}><b>${inline(t, ctx)}</b>${inline(d || '', ctx)}</div>`).join('') + '</div>'; }
    if (name === 'cards') return '<div class="cards">' + items(body).map(([t, d, to]) => { const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(t); return `<a class="card" href="${esc(m ? m[2] : to || '#/plugins')}"><b>${inline(m ? m[1] : t, ctx)}</b><span>${inline(d || '', ctx)}</span></a>`; }).join('') + '</div>';
    return render(text, ctx);
  }

  function render(md, ctx) {
    const lines = md.replace(/\r\n?/g, '\n').split('\n'), out = [];
    let i = 0;
    const starts = l => /^(\s*```|#{1,6}\s|>|\s*\||<\/?(details|summary))/.test(l) || LIST.test(l);
    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (!line.trim() || /^\s*(---+|\*\*\*+)\s*$/.test(line)) { i++; continue; }
      /* Ограждение из четырёх и более кавычек показывает ``` внутри как обычный текст (так в руководстве #/guide). */
      if ((m = /^(\s*)(`{4,})([^\s`]*)\s*(.*)$/.exec(line))) {
        const body = [], pad = m[1].length, close = new RegExp('^\\s*`{' + m[2].length + ',}\\s*$');
        for (i++; i < lines.length && !close.test(lines[i]); i++) body.push(lines[i].slice(Math.min(pad, lines[i].length - lines[i].trimStart().length)));
        i++; out.push(`<div class="code" data-lang="${esc(m[3] || 'текст')}"><pre><code>${esc(body.join('\n'))}</code></pre></div>`); continue;
      }
      if ((m = /^(\s*)```(\S*)(.*)$/.exec(line))) {
        const body = [], pad = m[1].length, info = m[3] || '';
        for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) body.push(lines[i].slice(Math.min(pad, lines[i].length - lines[i].trimStart().length)));
        i++;
        if (m[2] === 'pn-api') { out.push(api(body)); continue; }
        if (m[2] === 'pn-cards' || m[2] === 'pn-stats') { out.push(grid(m[2].slice(3), body, info, ctx)); continue; }
        if (m[2].startsWith('pn-')) { out.push(`<div data-block="${esc(m[2].slice(3))}">${esc(body.join('\n'))}</div>`); continue; }
        const attr = k => { const x = new RegExp(k + '="([^"]*)"').exec(info); return x ? ` data-${k}="${esc(x[1])}"` : ''; };
        const hl = /\{([\d,\s-]+)\}/.exec(info), flags = (/\bnonum\b/.test(info) ? ' data-nonum' : '') + (/\bnocopy\b/.test(info) ? ' data-nocopy' : '');
        out.push(`<div class="code" data-lang="${esc(m[2] || 'текст')}"${attr('title')}${attr('tab')}${hl ? ` data-hl="${esc(hl[1])}"` : ''}${flags}><pre><code>${esc(body.join('\n'))}</code></pre></div>`);
        continue;
      }
      if (/^::nick-test\s*$/.test(line)) { out.push('<nick-test></nick-test>'); i++; continue; }
      if (/^::files\s*$/.test(line)) { out.push('<defaults-files></defaults-files>'); i++; continue; }
      if ((m = /^::(cfg|msg|tg)\s+(\S+)\s+(\S+)(.*)$/.exec(line))) {
        const [f, p] = LEAF[m[1]], extra = attrs(m[4]);
        out.push(`<${m[1]} ${f}="${esc(m[2])}" ${p}="${esc(m[3])}"${attr(extra)}></${m[1]}>`); i++; continue;
      }
      if ((m = /^:::\s*([\w-]+)\s*(.*)$/.exec(line))) {
        const body = []; let depth = 1;
        for (i++; i < lines.length; i++) {
          if (/^:::\s*[\w-]+/.test(lines[i])) depth++;
          else if (/^:::\s*$/.test(lines[i]) && --depth === 0) break;
          body.push(lines[i]);
        }
        i++;
        out.push(container(m[1], m[2].trim(), body, ctx));
        continue;
      }
      if ((m = /^(#{1,6})\s+(.*)$/.exec(line))) { const n = Math.min(Math.max(m[1].length, 2), 4); out.push(`<h${n}>${inline(m[2], ctx)}</h${n}>`); i++; continue; }
      if (/^<\/?details/.test(line)) { out.push(line.startsWith('</') ? '</details>' : '<details class="msgs md">'); i++; continue; }
      if ((m = /^<summary>(.*?)<\/summary>/.exec(line))) { out.push(`<summary>${esc(m[1].replace(/<[^>]+>/g, ''))}</summary>`); i++; continue; }
      if (line.trim().startsWith('|') && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1] || '')) {
        const head = cells(line), rows = [], i0 = i;
        for (i += 2; i < lines.length && lines[i].trim().startsWith('|'); i++) rows.push(cells(lines[i]));
        const al = cells(lines[i0 + 1]).map(c => /^:-+:$/.test(c) ? ' class="c"' : /-:$/.test(c) ? ' class="r"' : '');
        out.push('<table><tr>' + head.map((c, k) => `<th${al[k] || ''}>${inline(c, ctx)}</th>`).join('') + '</tr>' + rows.map(r => '<tr>' + r.map((c, k) => `<td${al[k] || ''}>${inline(c, ctx)}</td>`).join('') + '</tr>').join('') + '</table>');
        continue;
      }
      if (line.startsWith('>')) {
        const body = [];
        for (; i < lines.length && lines[i].startsWith('>'); i++) body.push(lines[i].replace(/^>\s?/, ''));
        const al = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i.exec(body[0] || '');
        if (al) { const k = ALERT[al[1].toUpperCase()]; body[0] = al[2]; out.push(`<div class="callout ${k[0]}"><b>${k[1]}</b>${render(body.join('\n'), ctx)}</div>`); continue; }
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
          const tk = /^\[( |x|X)\]\s+/.exec(first); if (tk) first = first.slice(tk[0].length);
          return '<li' + (tk ? ' class="task' + (tk[1] === ' ' ? '' : ' done') + '"' : '') + '>' + inline([first, ...rest.slice(0, k).map(r => r.trim())].join(' '), ctx) + (k < rest.length ? render(rest.slice(k).join('\n'), ctx) : '') + '</li>';
        }).join('') + `</${tag}>`);
        continue;
      }
      if (VIDEO_HOST.test(line.trim()) && !/\s/.test(line.trim())) { out.push(`<p><span class="embed" data-src="${esc(line.trim())}" data-title=""></span></p>`); i++; continue; }
      const body = [line.trim()];
      for (i++; i < lines.length && lines[i].trim() && !starts(lines[i]); i++) body.push(lines[i].trim());
      out.push(`<p>${inline(body.join(' '), ctx)}</p>`);
    }
    return out.join('');
  }
  window.Markdown = { render, api: { inline, esc, attrs, items, sections } };
})();
