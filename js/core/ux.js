// Удобство: полоса прогресса чтения, кнопка «наверх», закрытие меню по Esc и свайпу, запрет прокрутки под меню, запоминание места при возврате.
(function () {
  const bar = document.createElement('div'); bar.id = 'progress';
  const up = document.createElement('button'); up.id = 'totop'; up.type = 'button'; up.title = 'Наверх'; up.setAttribute('aria-label', 'Наверх');
  up.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 6-6 6 6"/></svg>';
  up.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  document.body.append(bar, up);

  let tick = false;
  function update() {
    tick = false;
    const max = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    up.classList.toggle('on', y > innerHeight * 1.2);
  }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); addEventListener('hashchange', update); update();

  // Меню на телефоне: Esc закрывает, свайп влево закрывает, свайп вправо от края открывает.
  const body = document.body;
  addEventListener('keydown', e => { if (e.key === 'Escape') body.classList.remove('menu'); });
  let x0 = null, y0 = 0;
  addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
  addEventListener('touchend', e => {
    if (x0 === null || innerWidth > 860) return;
    const t = e.changedTouches[0], dx = t.clientX - x0, dy = Math.abs(t.clientY - y0);
    if (dy < 50 && dx > 70 && x0 < 24) body.classList.add('menu');
    else if (dy < 50 && dx < -70 && body.classList.contains('menu')) body.classList.remove('menu');
    x0 = null;
  }, { passive: true });

  // Подсветка текущей страницы в боковом меню видна сразу: прокручиваем меню к ней.
  function reveal() { const a = document.querySelector('aside.nav a.on, aside.nav a[aria-current]'); if (a) a.scrollIntoView({ block: 'nearest' }); }
  addEventListener('hashchange', () => setTimeout(reveal, 0)); setTimeout(reveal, 0);
})();
