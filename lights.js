/* Houses that are only drawings (banners, neighbours): pointing lights them up in CSS, a click or tap keeps the lights on or switches them off.
   The seven houses of the first screen are links and walk you in (street.js). */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.bd'); if (b) b.classList.toggle('glow');
});
