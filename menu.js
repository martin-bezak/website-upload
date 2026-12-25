/* Phone menu for the pages behind the houses (the homepage has its own in street.js) */
(function () {
  var btn = document.querySelector('.menu-btn'), top = document.querySelector('.top');
  function menu(o) { btn.setAttribute('aria-expanded', o); btn.textContent = o ? btn.dataset.close : 'Menu'; top.classList.toggle('open', o); }
  btn.addEventListener('click', function () { menu(btn.getAttribute('aria-expanded') !== 'true'); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('open')) { menu(false); btn.focus(); } });
})();
