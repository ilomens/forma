/* Кнопка "наверх" — работает независимо от бабочки */
const ftUp = document.getElementById('ftUp');
if (ftUp) {
  ftUp.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* Анимация с бабочкой (если элемент есть) */
(function () {
  var ft = document.getElementById('footer'), big = document.getElementById('ftBf');
  if (!ft || !big) return;
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var BF = '<svg viewBox="0 0 32 32"><g style="fill:hsl(var(--h) 100% COL%)"><path d="M16 15C12 4 3 3 2 9c-1 6 6 8 14 6z"/><path d="M16 17C11 19 5 22 8 27c3 4 8-2 8-10z"/><path d="M16 15c4-11 13-12 14-6 1 6-6 8-14 6z"/><path d="M16 17c5 2 11 5 8 10-3 4-8-2-8-10z"/></g><rect x="15" y="11" width="2" height="12" rx="1" fill="#2a1020"/></svg>';
  function burst(x, y, n) {
    if (rm) return;
    for (var i = 0; i < n; i++) (function (i) {
      var d = document.createElement('div');
      d.className = 'bf';
      d.innerHTML = BF.replace('COL', String(68 + Math.round(Math.random() * 20)));
      var s = .6 + Math.random() * .9, dx = (Math.random() - .5) * 520, dy = 180 + Math.random() * 320, r = (Math.random() - .5) * 60;
      document.body.appendChild(d);
      d.animate([
        { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + s + ') rotate(0deg)', opacity: 0 },
        { transform: 'translate(' + (x + dx * .3 + 40) + 'px,' + (y - dy * .3) + 'px) scale(' + s + ') rotate(' + r + 'deg)', opacity: 1, offset: .2 },
        { transform: 'translate(' + (x + dx * .65 - 50) + 'px,' + (y - dy * .65) + 'px) scale(' + s + ') rotate(' + (-r) + 'deg)', opacity: 1, offset: .6 },
        { transform: 'translate(' + (x + dx) + 'px,' + (y - dy) + 'px) scale(' + (s * .8) + ') rotate(' + r + 'deg)', opacity: 0 }
      ], { duration: 2200 + Math.random() * 1600, delay: i * 90, easing: 'ease-out' }).onfinish = function () { d.remove(); };
    })(i);
  }

  big.addEventListener('click', function () {
    var r = big.getBoundingClientRect();
    burst(r.left + r.width / 2 - 16, r.top + r.height / 2 - 16, 12);
    big.classList.remove('is-pop'); void big.offsetWidth; big.classList.add('is-pop');
  });

  if (matchMedia('(pointer: fine)').matches && !rm) {
    ft.addEventListener('pointermove', function (e) {
      var r = ft.getBoundingClientRect();
      ft.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      ft.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    ft.addEventListener('pointerleave', function () { ft.style.setProperty('--px', 0); ft.style.setProperty('--py', 0); });
  }
})();