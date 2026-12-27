/* Phone menu for the pages behind the houses (the homepage has its own in street.js) */
(function () {
  var btn = document.querySelector('.menu-btn'), top = document.querySelector('.top');
  function menu(o) { btn.setAttribute('aria-expanded', o); btn.textContent = o ? btn.dataset.close : 'Menu'; top.classList.toggle('open', o); }
  btn.addEventListener('click', function () { menu(btn.getAttribute('aria-expanded') !== 'true'); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('open')) { menu(false); btn.focus(); } });
  /* Back shows this page again exactly as it was left: close the menu, and take over light/dark if it was switched meanwhile */
  addEventListener('pagehide', function () { menu(false); });
  addEventListener('pageshow', function (e) {
    if (!e.persisted || !document.getElementById('btn-theme')) return;
    try { var t = localStorage.getItem('theme'); if (t === 'dark' || t === 'light') document.documentElement.setAttribute('data-theme', t); } catch (x) {}
  });
})();
