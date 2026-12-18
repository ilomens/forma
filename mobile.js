/* mobile.js — телефон и планшет:
   1) прокрутка к открытой папке навыков
   2) бургер-меню (экран с пунктами и северным сиянием)
   3) нижняя панель разделов с бабочкой (вырез в форме бабочки)
   Текущий раздел определяется один раз и подсвечивается в обоих меню. */

/* ---------- 1. папки навыков ---------- */
(function () {
  var box = document.getElementById('folders');
  if (!box) return;
  box.addEventListener('click', function () {
    if (box.clientWidth >= 1200) return;           // на компьютере папки горизонтальные
    setTimeout(function () {
      var f = box.querySelector('.fold.open');
      if (!f) return;
      var y = f.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }, 60);
  }, true);
})();

/* ---------- 2 + 3. меню ---------- */
(function () {
  var root = document.documentElement;
  var burger = document.getElementById('burger');
  var nav = document.getElementById('topnav');
  var bar = document.getElementById('navbar');
  var mq = matchMedia('(max-width: 760px)');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var links = nav ? [].filter.call(nav.children, function (c) { return c.tagName === 'A'; }) : [];
  var items = bar ? [].slice.call(bar.querySelectorAll('.navbar__i')) : [];
  var bg = document.getElementById('nbBg'), fly = document.getElementById('nbFly');

  /* ---- северное сияние за пунктами меню (как в финальном блоке) ---- */
  var aur = (function () {
    var deco = document.querySelector('.tn__deco');
    if (!deco) return null;
    var cv = document.getElementById('aur3');
    if (!cv) {
      cv = document.createElement('canvas');
      cv.id = 'aur3'; cv.className = 'aur'; cv.setAttribute('aria-hidden', 'true');
      deco.insertBefore(cv, deco.firstChild);
    }
    var c = cv.getContext('2d'), W = 2, H = 2, raf = 0, BANDS = 3, Y = .3;
    function rs() {
      var r = cv.getBoundingClientRect();
      W = cv.width = Math.max(2, Math.ceil(r.width / 8));
      H = cv.height = Math.max(2, Math.ceil(r.height / 8));
    }
    function draw(t) {
      var dark = root.getAttribute('data-theme') !== 'light',
          hue = parseFloat(getComputedStyle(root).getPropertyValue('--h')) || 340;
      c.clearRect(0, 0, W, H);
      c.globalCompositeOperation = dark ? 'lighter' : 'source-over';
      for (var b = 0; b < BANDS; b++) {
        var hb = hue + (b % 3 - 1) * 12, base = H * (Y + b * .1), amp = H * .08;
        for (var x = 0; x < W; x++) {
          var u = x / W,
              y = base + Math.sin(u * 5 + t * .0004 * (1 + b * .3) + b * 2) * amp + Math.sin(u * 11 - t * .0006 + b) * amp * .4,
              hg = H * (.2 + .08 * Math.sin(u * 7 + t * .0005 + b * 1.7)),
              a = (dark ? .5 : .42) * (.6 + .4 * Math.sin(u * 9 + t * .0007 + b)),
              g = c.createLinearGradient(0, y - hg, 0, y + hg * .25);
          g.addColorStop(0, 'hsla(' + hb + ',100%,72%,0)');
          g.addColorStop(.75, 'hsla(' + hb + ',100%,' + (dark ? 74 : 78) + '%,' + a + ')');
          g.addColorStop(1, 'hsla(' + hb + ',100%,88%,0)');
          c.fillStyle = g; c.fillRect(x, y - hg, 1, hg * 1.25);
        }
      }
    }
    function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
    return {
      start: function () { rs(); if (reduce) { draw(0); return; } if (!raf) raf = requestAnimationFrame(loop); },
      stop: function () { cancelAnimationFrame(raf); raf = 0; }
    };
  })();

  /* раздел страницы → какой пункт меню подсвечивать */
  var SECS = [['top', 'top'], ['about', 'about'], ['cases', 'cases'], ['process', 'process'],
              ['skills', 'skills'], ['contact', 'contact'], ['contact', 'write'], ['contact', 'create'], ['contact', 'feedback']];
  var active = '', lockUntil = 0;

  function setActive(id) {
    if (id === active) return;
    active = id;
    items.forEach(function (it) {
      var on = it.getAttribute('data-sec') === id;
      it.classList.toggle('is-on', on);
      if (on) it.setAttribute('aria-current', 'true'); else it.removeAttribute('aria-current');
    });
    links.forEach(function (l) { l.classList.toggle('is-current', l.getAttribute('href') === '#' + id); });
    moveFly();
  }

  function detect() {
    if (Date.now() < lockUntil) return;
    var y = window.pageYOffset + window.innerHeight * 0.35, found = 'top';
    SECS.forEach(function (s) {
      var el = document.getElementById(s[1]);
      if (el && el.getBoundingClientRect().top + window.pageYOffset <= y) found = s[0];
    });
    setActive(found);
  }

  var tick = false;
  addEventListener('scroll', function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; detect(); });
  }, { passive: true });

  /* ---- бургер ---- */
  function setOpen(open) {
    if (!burger || !nav) return;
    nav.classList.toggle('menu-open', open);
    root.classList.toggle('menu-lock', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    if (aur) {
      if (open) aur.start();
      else setTimeout(function () { if (!nav.classList.contains('menu-open')) aur.stop(); }, 900);
    }
  }
  if (burger && nav) {
    burger.addEventListener('click', function () { setOpen(!nav.classList.contains('menu-open')); });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      setOpen(false);
      var h = a.getAttribute('href') || '';
      if (h.charAt(0) === '#' && h.length > 1) { lockUntil = Date.now() + 900; setActive(h.slice(1)); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    var onChange = function () { if (!mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else mq.addListener(onChange);
  }

  /* ---- нижняя панель ---- */
  if (!bar || !bg || !fly) return;
  var H = 58, R = 18, K = 2, CY = 8;               // высота, скругление, размер выреза, высота центра бабочки
  var BF = 'M16 15C12 4 3 3 2 9c-1 6 6 8 14 6zM16 17C11 19 5 22 8 27c3 4 8-2 8-10zM16 15c4-11 13-12 14-6 1 6-6 8-14 6zM16 17c5 2 11 5 8 10-3 4-8-2-8-10z';
  var W = 0, cur = 0, target = 0, rot = 0, raf = 0, hole = null, rim = null;

  /* плашка с вырезом ровно по форме бабочки: маска + обводка по краю выреза */
  function build() {
    bg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    bg.innerHTML =
      '<defs>' +
        '<mask id="nbMask" maskUnits="userSpaceOnUse" x="-80" y="-80" width="' + (W + 160) + '" height="' + (H + 160) + '">' +
          '<rect x="-80" y="-80" width="' + (W + 160) + '" height="' + (H + 160) + '" fill="#fff"/>' +
          '<g id="nbHole" fill="#000"><path d="' + BF + '"/></g>' +
        '</mask>' +
        '<clipPath id="nbClip"><rect width="' + W + '" height="' + H + '" rx="' + R + '"/></clipPath>' +
      '</defs>' +
      '<rect class="nb-fill" width="' + W + '" height="' + H + '" rx="' + R + '" mask="url(#nbMask)"/>' +
      '<g clip-path="url(#nbClip)"><g id="nbRim" class="nb-rim"><path d="' + BF + '"/></g></g>';
    hole = bg.querySelector('#nbHole');
    rim = bg.querySelector('#nbRim');
  }
  function draw() {
    if (!hole) return;
    var t = 'translate(' + cur + ' ' + CY + ') scale(' + K + ') translate(-16 -16)';
    hole.setAttribute('transform', t);
    rim.setAttribute('transform', t);
    fly.style.transform = 'translateX(' + cur + 'px) rotate(' + rot + 'deg)';
  }
  function step() {
    var diff = target - cur;
    cur += diff * 0.2;
    rot = Math.max(-22, Math.min(22, diff * 0.35));   // бабочка наклоняется по ходу полёта
    if (Math.abs(diff) > 0.4) { draw(); raf = requestAnimationFrame(step); }
    else { cur = target; rot = 0; draw(); raf = 0; }
  }
  function centerOf(el) {
    var r = el.getBoundingClientRect(), b = bar.getBoundingClientRect();
    return r.left - b.left + r.width / 2;
  }
  function moveFly() {
    if (!W) return;
    var on = bar.querySelector('.navbar__i.is-on');
    if (!on) return;
    target = centerOf(on);
    if (reduce) { cur = target; rot = 0; draw(); return; }
    if (!raf) raf = requestAnimationFrame(step);
  }
  function layout() {
    W = bar.clientWidth;
    if (!W) return;                                 // на большом экране панель скрыта
    build();
    var on = bar.querySelector('.navbar__i.is-on');
    if (on) cur = target = centerOf(on);
    rot = 0; draw();
  }

  bar.addEventListener('click', function (e) {
    var a = e.target.closest('.navbar__i');
    if (!a) return;
    lockUntil = Date.now() + 900;
    setActive(a.getAttribute('data-sec'));
  });

  addEventListener('resize', function () { layout(); detect(); });
  addEventListener('load', function () { layout(); detect(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); });
  layout(); detect();
})();
