(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========== 1. Белая копия обводки внутри цветка ==========
     Копия лежит внутри повёрнутого цветка и контр-повёрнута,
     поэтому нужно только выставить смещение (--dx / --dy) относительно настоящей надписи. */
  const counter = document.querySelector('.flower-fx__counter');
  const outline = document.querySelector('.hero__title--outline');
  const white = document.querySelector('.hero__title--white');

  function alignWhite() {
    if (!counter || !outline || !white) return;
    const c = counter.getBoundingClientRect();
    const o = outline.getBoundingClientRect();
    white.style.setProperty('--dx', `${o.left - c.left}px`);
    white.style.setProperty('--dy', `${o.top - c.top}px`);
    white.style.fontSize = getComputedStyle(outline).fontSize;
  }
  alignWhite();
  addEventListener('resize', alignWhite);
  addEventListener('load', alignWhite);
  const tw = document.querySelector('.title-wrap');
  if (tw) tw.addEventListener('animationend', alignWhite);
  setTimeout(alignWhite, 1400);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(alignWhite);

  /* ========== 2. Меню, которое прячется ==========
     Появляется при движении мыши к верхнему краю и при прокрутке вверх,
     прячется при прокрутке вниз. */
  const nav = document.getElementById('topnav');
  if (nav) {
    let lastY = scrollY, hideTimer;
    const open = () => nav.classList.add('is-open');
    const close = () => { if (!nav.matches(':hover') && !nav.contains(document.activeElement)) nav.classList.remove('is-open'); };

    addEventListener('scroll', () => {
      const y = scrollY;
      if (y < 40) close();
      else if (y < lastY - 4) { open(); clearTimeout(hideTimer); hideTimer = setTimeout(close, 3200); }
      else if (y > lastY + 4) close();
      lastY = y;
    }, { passive: true });

    addEventListener('pointermove', (e) => {
      if (e.clientY < 56) { open(); clearTimeout(hideTimer); }
      else if (e.clientY > 130) { clearTimeout(hideTimer); hideTimer = setTimeout(close, 700); }
    }, { passive: true });

    // на телефонах: показать меню касанием у верхнего края
    addEventListener('touchstart', (e) => {
      if (e.touches[0].clientY < 48) { open(); clearTimeout(hideTimer); hideTimer = setTimeout(close, 3500); }
    }, { passive: true });

    // через секунду после загрузки подсказываем, что меню есть
    setTimeout(() => { open(); hideTimer = setTimeout(close, 2200); }, 1200);

    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setTimeout(() => nav.classList.remove('is-open'), 250)));
  }

  /* ========== 3. Кейсы: сетка / карусель, переворот ========== */
  const deck = document.getElementById('deck');
  const cards = [...deck.querySelectorAll('.case')];
  const controls = document.getElementById('controls');
  const counterEl = document.getElementById('counter');
  const buttons = [...document.querySelectorAll('.switch__btn[data-mode]')];
  const n = cards.length;

  let mode = 'grid';
  let active = 0;

  // уникальные имена для плавного перелёта карточек между видами
  cards.forEach((c, i) => c.style.viewTransitionName = `case-${i}`);

  const wrap = (i) => (i + n) % n;

  function flip(card, on) {
    const next = on ?? !card.classList.contains('is-flipped');
    card.classList.toggle('is-flipped', next);
    card.setAttribute('aria-pressed', next);
  }
  const unflipAll = () => cards.forEach((c) => flip(c, false));

  function layout() {
    cards.forEach((c, i) => {
      let o = i - active;
      if (o > n / 2) o -= n;
      if (o < -n / 2) o += n;
      const a = Math.abs(o);

      c.style.setProperty('--o', o);
      c.style.setProperty('--a', Math.min(a, 2));
      c.toggleAttribute('data-active', a === 0);
      c.toggleAttribute('data-side', a === 1);
      c.toggleAttribute('data-far', a > 1);

      const hidden = mode === 'carousel' && a > 1;
      c.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      c.tabIndex = hidden ? -1 : 0;
      c.setAttribute('aria-label', `Кейс ${i + 1} из ${n}. Нажмите, чтобы перевернуть`);
    });
    counterEl.textContent = `${active + 1} / ${n}`;
  }

  function withTransition(fn) {
    if (document.startViewTransition && !reduce) document.startViewTransition(fn);
    else fn();
  }

  function setMode(next) {
    if (next === mode) return;
    unflipAll();
    withTransition(() => {
      mode = next;
      deck.dataset.mode = next;
      controls.hidden = next !== 'carousel';
      buttons.forEach((b) => {
        const on = b.dataset.mode === next;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on);
      });
      layout();
    });
  }

  function go(i) { unflipAll(); active = wrap(i); layout(); }

  buttons.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  document.getElementById('prev').addEventListener('click', () => go(active - 1));
  document.getElementById('next').addEventListener('click', () => go(active + 1));

  // клик по карточке: переворот; в карусели боковая карточка сначала выходит в центр
  let dragged = false;
  function activate(i) {
    if (mode === 'carousel' && i !== active) return go(i);
    flip(cards[i]);
  }
  cards.forEach((c, i) => {
    c.addEventListener('click', () => { if (!dragged) activate(i); });
    c.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(i); }
    });
  });

  // стрелки на клавиатуре в режиме карусели
  document.addEventListener('keydown', (e) => {
    if (mode !== 'carousel') return;
    if (e.key === 'ArrowLeft') go(active - 1);
    if (e.key === 'ArrowRight') go(active + 1);
  });

  // свайп
  let startX = null;
  deck.addEventListener('pointerdown', (e) => { dragged = false; if (mode === 'carousel') startX = e.clientX; });
  addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) {
      dragged = true;
      go(active + (dx < 0 ? 1 : -1));
      setTimeout(() => (dragged = false), 0);
    }
  });

  // подсветка за курсором (видна только при наведении)
  cards.forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${(e.clientX - r.left) / (r.width / c.offsetWidth)}px`);
    c.style.setProperty('--my', `${(e.clientY - r.top) / (r.height / c.offsetHeight)}px`);
  }));

  /* ========== 4. Плавное появление блоков при прокрутке ========== */
  const reveal = [document.querySelector('.cases__head'), deck];
  reveal.forEach((el) => el.classList.add('reveal'));
  const targets = [...reveal, ...document.querySelectorAll('[data-reveal]')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: .12 });
  targets.forEach((el) => io.observe(el));

  layout();
})();
