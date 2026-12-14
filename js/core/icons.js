// Линейные значки плагинов (viewBox 24). Новый плагин без своего значка получает «пазл» по умолчанию.
(function () {
  const ICONS = {
    all: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    pnAuth: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    pnLibrary: '<path d="M5 4v16M10 4v16M14 5l5 14"/>',
    pnClans: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5.500a3 3 0 0 1 0 5.500M17 14.500a6 6 0 0 1 4 5.500"/>',
    pnBans: '<circle cx="12" cy="12" r="8"/><path d="m6.500 6.500 11 11"/>',
    pnCaptcha: '<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    pnCases: '<path d="m4 8 8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
    pnChat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
    pnMarket: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6"/>',
    pnNpcs: '<circle cx="12" cy="7" r="3"/><path d="M6 21v-4a6 6 0 0 1 12 0v4"/>',
    pnRelics: '<path d="M6 4h12l3 5-9 11L3 9zM3 9h18"/>',
    pnRelog: '<path d="m5 5 11 11M19 5 8 16M5 19l4-4M19 19l-4-4"/>',
    pnRtp: '<circle cx="12" cy="12" r="8"/><path d="m15 9-2 4-4 2 2-4z"/>',
    pnSouls: '<path d="M6 20V11a6 6 0 0 1 12 0v9l-3-2-3 2-3-2zM10 11h.01M14 11h.01"/>',
    pnTrades: '<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
  };
  const FALLBACK = '<path d="M9 4h4v3h3v4h3v4h-3v5H5v-5h3v-4H5V7h4z"/>';
  window.pluginIcon = id => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[id || 'all'] || FALLBACK) + '</svg>';
})();
