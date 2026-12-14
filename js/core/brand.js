// Бренд сайта: название, слоган, логотип и ссылки берутся из js/data/brand.js (его обновляет бот командой brand.apply).
// В тексте страниц: {brand} (название), {brand.tagline}, {brand.description}. В js/data/site-config.js можно переопределить ссылки руками.
(function () {
  const raw = window.SITE_BRAND || {};
  const clean = v => (typeof v === 'string' ? v.trim() : '');
  const brand = window.Brand = {
    name: clean(raw.name) || 'pnFolder', tagline: clean(raw.tagline), description: clean(raw.description),
    logo: /^https:\/\//.test(clean(raw.logo)) ? clean(raw.logo) : '', banner: /^https:\/\//.test(clean(raw.banner)) ? clean(raw.banner) : '',
    links: Object.assign({ github: '', telegram: '', discord: '', folder: '', site: '' }, raw.links || {}),
    /** Подставляет {brand}, {brand.tagline}, {brand.description} в готовый текст. */
    text: s => String(s).replace(/\{brand(?:\.(tagline|description))?\}/g, (_, k) => (k ? brand[k] : brand.name)),
  };
  /* Ссылки в шапке: то, что вписано в site-config.js руками, главнее; пустое заполняется из бренда. */
  const fromBrand = { GitHub: brand.links.github, Telegram: brand.links.telegram, Discord: brand.links.discord };
  const links = (window.SITE_LINKS || []).map(l => ({ name: l.name, url: l.url || fromBrand[l.name] || '' }));
  if (brand.links.folder && !links.some(l => l.name === 'Папка Telegram')) links.push({ name: 'Папка Telegram', url: brand.links.folder });
  window.SITE_LINKS = links;
  /* Заголовок вкладки, значок, шапка. */
  document.title = brand.name + ' — документация';
  const meta = document.querySelector('meta[name="description"]');
  if (meta && (brand.description || brand.tagline)) meta.content = brand.description || brand.tagline;
  if (brand.logo) { const icon = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement('link')), { rel: 'icon' }); icon.href = brand.logo; }
  document.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('a.logo'); if (!logo) return;
    logo.replaceChildren();
    if (brand.logo) { const img = document.createElement('img'); img.className = 'logoimg'; img.alt = ''; img.src = brand.logo; img.width = img.height = 24; logo.append(img); }
    else { const badge = document.createElement('i'); badge.textContent = brand.name.slice(0, 2).toLowerCase(); logo.append(badge); }
    logo.append(brand.name);
  });
})();
