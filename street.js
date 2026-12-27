/* Click a house and you walk in through its front door (about one second); every other menu link opens
   a door shape over the page. Flat, plain CSS transforms. With reduced motion or no JavaScript links simply jump. */
(function () {
  'use strict';
  var root = document.documentElement, body = document.body, hero = document.getElementById('top'), city = document.querySelector('.city'), veil = document.querySelector('.veil');
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var secs = [].slice.call(document.querySelectorAll('main > section'));
  var links = [].slice.call(document.querySelectorAll('#menu a[data-k]'));
  root.style.scrollBehavior = 'auto';

  /* where we are: menu mark */
  function at(list, y) { return list.filter(function (e) { var r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; }).pop(); }
  function bottom() { return innerHeight + scrollY >= root.scrollHeight - 2; }
  function current() { return bottom() ? secs[secs.length - 1] : at(secs, innerHeight * .45); }
  var wait = false;
  /* the left side never changes: every section holds the same words in the same place, so its colour simply slides over them.
     The right word is the section's name: it thins out as the next section's edge comes near and returns behind it, tied to the scroll */
  var rights = [].slice.call(document.querySelectorAll('main .side-r')), tall = 0, high = 0, seen = 1;
  function size() { tall = 0; rights.forEach(function (w) { var r = w.getBoundingClientRect(); if (r.height) { high = r.top; tall = Math.max(tall, r.height); } }); }
  function edge() {
    if (!tall) return; var o = 1, under = document.querySelector('.top').getBoundingClientRect().bottom;
    secs.forEach(function (s, i) { if (!i) return; var y = s.getBoundingClientRect().top, d = y < high ? (high - y) / Math.max(1, high - under) : y > high + tall ? (y - high - tall) / 120 : 0; o = Math.min(o, Math.max(0, d)); });      // full again once the section has reached the bar, where every click lands
    o = Math.round(o * o * (3 - 2 * o) * 100) / 100; if (o !== seen) { seen = o; rights.forEach(function (w) { w.style.opacity = o; }); }
  }
  function mark() { wait = false; edge(); over(); var s = current(); links.forEach(function (a) { if (s && a.dataset.k === s.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
  addEventListener('scroll', function () { if (!wait) { wait = true; requestAnimationFrame(mark); } }, { passive: true });
  size(); mark(); addEventListener('resize', function () { size(); mark(); }); if (document.fonts) document.fonts.ready.then(function () { size(); mark(); });

  /* phone menu */
  var btn = document.querySelector('.menu-btn'), top = document.querySelector('.top');
  function menu(o) { btn.setAttribute('aria-expanded', o); btn.textContent = o ? btn.dataset.close : 'Menu'; top.classList.toggle('open', o); }
  btn.addEventListener('click', function () { menu(btn.getAttribute('aria-expanded') !== 'true'); });

  /* the 40-hour bar empties down to 5 hours once, when it is reached */
  var ratio = document.querySelector('.ratio');
  if (ratio && 'IntersectionObserver' in window && !still.matches) {
    ratio.classList.add('full');
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); setTimeout(function () { ratio.classList.remove('full'); }, 250); } }, { threshold: .6 }).observe(ratio);
  }

  /* the lights: every house has a fully lit copy lying over it (and one in the wet street) that fades in and out as a whole */
  var order = [].slice.call(city.querySelectorAll('.house')), glows = [].slice.call(city.querySelectorAll('[data-lit]'));
  function glow(k) { glows.forEach(function (g) { g.classList.toggle('up', g.dataset.lit === k); }); pointed = k; over(); }
  /* its word in the menu is underlined as well, as long as the street is on the screen (a house can keep the keyboard focus after you scroll on) */
  var pointed = '';
  function over() { var seen = hero.getBoundingClientRect().bottom > document.querySelector('.top').getBoundingClientRect().bottom; links.forEach(function (a) { a.classList.toggle('over', seen && !!pointed && a.dataset.k === pointed); }); }

  /* the figure on the roofs. He runs to the edge, jumps, falls with the same gravity everywhere, lands and runs on (drawing units and seconds).
     With reduced motion (or no JavaScript) he simply stands on the Uni roof. */
  var men = [].map.call(city.querySelectorAll('.runner'), function (g) { return { g: g, hip: g.querySelector('.hip'), top: g.querySelector('.top-half'), legs: g.querySelectorAll('.leg'), arms: g.querySelectorAll('.arm') }; });     // the white one and the ink one, always in the same place
  var R = order.map(function (a) { var n = a.dataset.roof.split(' ').map(Number); return { l: n[0], r: n[1], yl: n[2], yr: n[3], s: n[4], me: n[5] }; });
  var GRAV = 2700, PUSH = 3400, SIZE = 1.25, STAND = [-6, 4, 6, 4, -6, 12, 8, 12, 0];
  var on = 2, goal = 2, gx = R[2].me, gy = R[2].yl, v = 0, air = null, face = 1, stride = 0, squash = 0, now = STAND.slice(), alive = false, calm = 0;
  function index(k) { for (var i = 0; i < order.length; i++) if (order[i].dataset.k === k) return i; return -1; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function floor(i, x) { var p = R[i]; return p.yl === p.yr ? p.yl : mix(p.yl, p.yr, clamp((x - p.s + 6) / 12, 0, 1)); }
  function limb(x, y, a, b, len) { a *= Math.PI / 180; b *= Math.PI / 180; var kx = x + Math.sin(a) * len, ky = y + Math.cos(a) * len; return [kx, ky, kx + Math.sin(b) * len, ky + Math.cos(b) * len]; }
  function line(el, x, y, p) { el.setAttribute('d', 'M' + x + ' ' + y + 'L' + p.map(function (n) { return n.toFixed(2); }).join(' ')); }
  function draw() {                        // now = thigh, knee, thigh, knee, arm, elbow, arm, elbow, lean (degrees)
    var bend = squash * 75, a = limb(0, 0, now[0] + bend, now[0] + bend - now[1] - bend * 2, 6), b = limb(0, 0, now[2] + bend, now[2] + bend - now[3] - bend * 2, 6);
    var c = limb(0, -8, now[4], now[4] + now[5], 4.4), d = limb(0, -8, now[6], now[6] + now[7], 4.4), low = Math.max(a[1], a[3], b[1], b[3]);
    men.forEach(function (m) {
      line(m.legs[0], 0, 0, a); line(m.legs[1], 0, 0, b); line(m.arms[0], 0, -8, c); line(m.arms[1], 0, -8, d);
      m.hip.setAttribute('transform', 'translate(0 ' + (-low).toFixed(2) + ')'); m.top.setAttribute('transform', 'rotate(' + (now[8] + squash * 45).toFixed(1) + ')');
      m.g.setAttribute('transform', 'translate(' + gx.toFixed(2) + ' ' + gy.toFixed(2) + ') scale(' + face * SIZE + ' ' + SIZE + ')');
    });
  }
  function pose(dt) {
    var want, k = clamp(Math.abs(v) / 200, 0, 1), s = Math.sin(stride), c = Math.cos(stride);
    if (air) { var f = clamp(air.vy / 950 + .5, 0, 1); want = [[62, 25], [80, 30], [-32, -8], [30, 22], [-55, -95], [35, 15], [75, 105], [45, 15], [12, 2]].map(function (p) { return mix(p[0], p[1], f); }); }   // going up: knee high; coming down: legs reach for the roof, arms out
    else want = [10 + 44 * s, 18 + 62 * Math.max(0, c), 10 - 44 * s, 18 + 62 * Math.max(0, -c), -42 * s, 75, 42 * s, 75, 13].map(function (n, i) { return mix(STAND[i], n, k); });
    var e = 1 - Math.exp(-dt * (air ? 16 : 26)); now = now.map(function (n, i) { return n + (want[i] - n) * e; });
    squash *= Math.exp(-dt * 11);
  }
  function leapTo(dir) {                   // from which point to jump to the next roof: earlier when it is higher
    var a = R[on], b = R[on + dir], edge = dir > 0 ? a.r : a.l, rise = floor(on, edge) - floor(on + dir, dir > 0 ? b.l : b.r);
    return edge - dir * clamp(rise * .5, 2, 62);
  }
  function launch(dir) {
    var b = R[on + dir], near = dir > 0 ? b.l : b.r, y1 = floor(on + dir, near), peak = Math.min(gy, y1) - 15, up = Math.sqrt(2 * GRAV * (gy - peak)), T = up / GRAV + Math.sqrt(2 * (y1 - peak) / GRAV);
    var x1 = gx + dir * Math.abs(v) * T, first = near + dir * 6, last = mix(b.l, b.r, dir > 0 ? .6 : .4); x1 = dir > 0 ? clamp(x1, first, last) : clamp(x1, last, first); y1 = floor(on + dir, x1);
    T = up / GRAV + Math.sqrt(2 * (y1 - peak) / GRAV); air = { x0: gx, y0: gy, x1: x1, y1: y1, vy0: -up, vy: -up, t: 0, T: T, to: on + dir }; v = (x1 - gx) / T; face = dir;
  }
  function tick(dt) {
    if (air) {
      air.t += dt;
      if (air.t < air.T) { gx = mix(air.x0, air.x1, air.t / air.T); air.vy = air.vy0 + GRAV * air.t; gy = air.y0 + air.vy0 * air.t + GRAV * air.t * air.t / 2; }
      else { squash = clamp((air.vy0 + GRAV * air.T) / 1500, .2, .62); on = air.to; gx = air.x1; gy = air.y1; v *= 1 - squash * .4; air = null; }
    } else {
      var there = goal === on, dir = there ? 0 : goal > on ? 1 : -1, to = there ? R[on].me : leapTo(dir), gap = to - gx, max = 360 + 130 * Math.min(4, Math.abs(goal - on));
      var want = there ? (gap < 0 ? -1 : 1) * Math.min(max, Math.sqrt(1.5 * PUSH * Math.abs(gap))) : dir * max, dv = PUSH * dt;
      v += clamp(want - v, -dv, dv);
      if (there && Math.abs(gap) <= Math.max(1.2, Math.abs(v) * dt)) { gx = to; v = 0; } else gx += v * dt;
      if (Math.abs(v) > 12) face = v > 0 ? 1 : -1;
      stride += Math.min(Math.abs(v), 420) * dt / 10; gy = floor(on, gx);
      if (!there && (gx - to) * dir >= 0 && v * dir >= 0) launch(dir);
    }
    pose(dt);
  }
  function wake() {
    if (alive) return; alive = true; calm = 0; var last = null;
    requestAnimationFrame(function f(n) {
      if (walk) { alive = false; return; }
      var dt = last === null ? 1 / 60 : Math.min(.05, (n - last) / 1000); last = n;
      for (var i = Math.ceil(dt / .009), h = dt / i; i > 0; i--) tick(h);          // small steps, so a slow frame changes nothing
      draw(); calm = !air && goal === on && !v ? calm + dt : 0;
      if (calm < .7) requestAnimationFrame(f); else alive = false;
    });
  }
  function rest(i) { on = goal = i; air = null; v = squash = 0; gx = R[i].me; gy = floor(i, gx); now = STAND.slice(); draw(); }
  function go(i) { if (i < 0 || still.matches || walk) return; goal = i; wake(); }
  function drop(from, i, t) {              // from wherever he is, down to the door you walk in through
    var d = order[i].dataset.door.split(' ').map(Number), e = Math.min(1, t / .42), x = d[0] + d[2] / 2;
    if (Math.abs(x - from[0]) > 1) face = x > from[0] ? 1 : -1; air = e < 1 ? { vy: mix(-100, 500, e) } : null; v = 0; pose(1 / 60);
    gx = mix(from[0], x, e); gy = mix(from[1], d[1] + d[3], e * e) - 60 * e * (1 - e); draw();
  }
  function point(k) { if (walk) return; glow(k); go(index(k)); }
  city.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var a = e.target.closest('.house'); if (a && (index(a.dataset.k) !== goal || !lit_(a.dataset.k))) point(a.dataset.k); });
  function lit_(k) { return glows.some(function (g) { return g.dataset.lit === k && g.classList.contains('up'); }); }
  order.forEach(function (a) {
    a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') point(a.dataset.k); });
    a.addEventListener('pointerleave', function () { if (walk) return; var f = city.querySelector('.house:focus-visible'); glow(f ? f.dataset.k : ''); });
    a.addEventListener('focus', function () { if (a.matches(':focus-visible')) point(a.dataset.k); });
    a.addEventListener('blur', function () { if (!walk) glow(''); });
  });
  /* where he crosses the cream letters he is ink: the same letters, measured on the page, cut a dark copy of him */
  var cut = document.getElementById('letters'), base = [], NS = 'http://www.w3.org/2000/svg';
  function letters() {
    var spans = [].slice.call(hero.querySelectorAll('h1 span')), f = getComputedStyle(hero.querySelector('h1')); cut.textContent = '';
    base = spans.map(function (s) {
      var p = document.createElement('i'), t = document.createElementNS(NS, 'text'); p.style.cssText = 'display:inline-block;width:0;height:0'; s.insertBefore(p, s.firstChild);
      var b = p.getBoundingClientRect(), o = { t: t, x: b.left + scrollX, y: b.bottom + scrollY, size: parseFloat(f.fontSize) }; s.removeChild(p);
      t.textContent = s.textContent.toUpperCase(); t.style.fontFamily = f.fontFamily; t.style.fontWeight = f.fontWeight; cut.appendChild(t); return o;
    }); fit();
  }
  function fit() { if (walk || !base.length) return; var m = men[0].g.ownerSVGElement.getScreenCTM(); base.forEach(function (o) { o.t.setAttribute('x', (o.x - scrollX - m.e) / m.a); o.t.setAttribute('y', (o.y - scrollY - m.f) / m.d); o.t.style.fontSize = o.size / m.a + 'px'; }); }
  city.addEventListener('scroll', fit, { passive: true }); addEventListener('resize', letters); if (document.fonts) document.fonts.ready.then(letters); letters();

  /* on a walk the letters are gone, but he falls past lit windows: there he is ink too */
  var panes = [];
  function windows(k) {
    unpane(); [].forEach.call(city.querySelectorAll('.houses .g.on, .glow-house[data-lit="' + k + '"] .g'), function (w) { var c = w.cloneNode(false); c.removeAttribute('class'); cut.appendChild(c); panes.push(c); });
  }
  function unpane() { panes.forEach(function (c) { c.remove(); }); panes = []; }

  /* walking */
  var walk = null, ground = 0;              // ground: where the doorstep ends up, never below the first screen's own edge
  function mix(a, b, t) { return a + (b - a) * t; }
  function smooth(a, b, v) { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }
  var sky = getComputedStyle(root).getPropertyValue('--ox');      // the doors are oxblood
  function tone(k) {                       // the colour that waits behind the door: what section k opens with
    var s = document.getElementById(k); return s ? getComputedStyle(s.querySelector('.sec-head,.sec-body')).backgroundColor : sky;
  }
  function paint(to, t) { veil.style.background = 'color-mix(in srgb, ' + to + ' ' + Math.round(100 * smooth(.3, .95, t)) + '%, ' + sky + ')'; }   // an oxblood door that turns into it
  function door(k) {                       // the door's place on screen, before anything moves
    var a = city.querySelector('a[data-k="' + k + '"]'), d = a.dataset.door.split(' ').map(Number), m = a.ownerSVGElement.getScreenCTM();
    return { x: m.a * d[0] + m.e, y: m.d * d[1] + m.f, w: d[2] * m.a, h: d[3] * m.d };
  }
  function doorSeen(k) { if (!city.querySelector('a[data-k="' + k + '"]')) return false; var d = door(k); return d.y + d.h <= innerHeight; }
  function shape(r) {                      // the veil cut to a door: a round-topped arch, also when it is bigger than the screen
    var R = r.w / 2, W = innerWidth, H = innerHeight;
    veil.style.clipPath = 'inset(' + r.y + 'px ' + (W - r.x - r.w) + 'px ' + (H - r.y - r.h) + 'px ' + r.x + 'px round ' + R + 'px ' + R + 'px 0 0)';
  }
  function step(k, box, d, t) {            // t = 0 on the pavement, 1 inside
    var e = smooth(0, 1, t), s = Math.pow(5, e), W = innerWidth, H = innerHeight, open = smooth(.45, 1, t);
    var cx = mix(d.x + d.w / 2, W / 2, e), base = mix(d.y + d.h, ground, e);          // the doorstep drifts to the middle
    var tx = cx - s * (d.x + d.w / 2 - box.x) - box.x, over = Math.max(0, tx + box.x); tx -= over; cx -= over;      // neither end of the street ever comes into view
    var under = Math.max(0, W - (tx + box.x + s * box.width)); tx += under; cx += under;
    city.style.transform = 'translate(' + tx + 'px,' + (base - s * (d.y + d.h - box.y) - box.y) + 'px) scale(' + s + ')';
    var w = d.w * s, h = d.h * s, r = { x: cx - w / 2, y: base - h, w: w, h: h };
    shape({ x: mix(r.x, 0, open), y: mix(r.y, -W / 2, open), w: mix(r.w, W, open), h: mix(r.h, H + W / 2, open) });
  }
  function play(ms, draw, done) {
    var t0 = null; walk = { end: function () { walk = null; done(); } }; var me = walk;
    veil.style.transition = 'none'; veil.style.opacity = 1; draw(0); veil.style.visibility = 'visible';
    requestAnimationFrame(function f(n) { if (walk !== me) return; if (t0 === null) t0 = n; var t = Math.min(1, (n - t0) / ms); draw(t); if (t < 1) requestAnimationFrame(f); else me.end(); });
  }
  var walkTo = '';
  function home(k) { glow(''); var i = index(k); if (i >= 0) rest(i); }     // back on the roof of the house you were in
  function clear() { unpane(); home(walkTo || order[on].dataset.k); walkTo = ''; city.style.transform = ''; fit(); body.classList.remove('walking'); veil.style.visibility = 'hidden'; veil.style.clipPath = ''; }
  function goTop() { var h = hero.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); scrollTo(0, 0); mark(); }
  function lift() { veil.style.clipPath = 'none'; veil.style.transition = 'opacity .25s, visibility 0s .25s'; veil.style.opacity = 0; veil.style.visibility = 'hidden'; }
  function land(k, a) {
    history.pushState(null, '', '#' + k); unpane(); home(k); walkTo = ''; city.style.transform = ''; fit(); body.classList.remove('walking');
    var s = document.getElementById(k), h = s.querySelector('h2'); s.scrollIntoView({ block: 'start' }); h.tabIndex = -1; h.focus({ preventScroll: true }); mark(); lift();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-k],a[href^="#"]:not(.skip)');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    menu(false); if (still.matches) return;
    var k = a.dataset.k || a.getAttribute('href').slice(1), here = current(), end = hero.getBoundingClientRect().bottom,
      home = end > innerHeight * .5 && (a.closest('.city') || doorSeen(k));      // walk only when that door is on the screen
    if (k === 'top') {                       // the name and "Back to top": straight to the top, no walk
      e.preventDefault(); if (walk) { walk = null; clear(); } if (scrollY >= 4) history.pushState(null, '', '#top'); goTop(); return;
    }
    if (walk) { e.preventDefault(); return; }
    if (!document.getElementById(k)) return;
    e.preventDefault(); var into = tone(k);
    if (here && here.id === k) { document.getElementById(k).scrollIntoView({ block: 'start' }); return; }
    if (home) {
      if (!a.closest('.city')) { strolled = true; show(k); }
      var box = city.getBoundingClientRect(), d = door(k); ground = Math.min(innerHeight * .86, end - 40); body.classList.add('walking');
      var at0 = index(k), from = [gx, gy]; walkTo = k; glow(k); windows(k);
      play(950, function (t) { drop(from, at0, t); step(k, box, d, t); paint(into, t); }, function () { paint(into, 1); land(k, a); });
    } else play(480, function (t) {               // from one section to another: just a door opening
      var o = smooth(0, 1, t), W = innerWidth, H = innerHeight, w = mix(Math.min(90, W * .25), W, o), h = mix(0, H + W / 2, o); shape({ x: (W - w) / 2, y: H - h, w: w, h: h }); paint(into, t);
    }, function () { paint(into, 1); land(k, a); });
  });
  function show(k) { if (city.scrollWidth > city.clientWidth + 2) { var d = door(k); city.scrollLeft += d.x + d.w / 2 - innerWidth / 2; shown = city.scrollLeft; light(); } }     // phones: bring the house into view
  /* phones: seven small windows under the street; the lit ones are the houses on the screen */
  var lit = [].slice.call(document.querySelectorAll('.lit i')), houses = [].slice.call(city.querySelectorAll('.house .hit'));
  function light() { houses.forEach(function (h, i) { var r = h.getBoundingClientRect(), m = r.left + r.width / 2; lit[i].classList.toggle('on', m > 0 && m < innerWidth); }); }
  var stroll;                              // phones: the figure keeps up with the street, to the house in the middle of the screen
  function follow() { if (walk || city.scrollWidth <= city.clientWidth + 2) return;
    var best = 0, far = 1e9, keyed = order.filter(function (a) { return a.matches(':focus-visible'); })[0], end = city.scrollWidth - city.clientWidth;
    if (keyed) { go(order.indexOf(keyed)); return; }
    if (city.scrollLeft <= 2 || city.scrollLeft >= end - 2) { go(city.scrollLeft <= 2 ? 0 : order.length - 1); return; }      // the end houses never reach the middle
    houses.forEach(function (h, i) { var r = h.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - innerWidth / 2); if (d < far) { far = d; best = i; } }); go(best); }
  city.addEventListener('scroll', function () { if (!walk) { light(); clearTimeout(stroll); stroll = setTimeout(follow, 90); } }, { passive: true }); addEventListener('resize', function () { if (!walk) light(); });
  var strolled = false, shown = city.scrollLeft; city.addEventListener('scroll', function () { if (Math.abs(city.scrollLeft - shown) > 2 && city.scrollWidth > city.clientWidth + 2) strolled = true; }, { passive: true });   // moved sideways by hand
  if (city.scrollWidth > city.clientWidth + 2 && !city.scrollLeft) show('uni');      // phones start at IES, with a neighbour cut off on each side
  light();
  function skip() { if (walk) walk.end(); }
  addEventListener('keydown', function (e) { if (walk && /^(Arrow|Page|Home|End| )/.test(e.key)) e.preventDefault(); if (e.key !== 'Escape') return; if (walk) { e.preventDefault(); skip(); } else if (top.classList.contains('open')) { menu(false); btn.focus(); } });
  ['wheel', 'touchmove'].forEach(function (n) { addEventListener(n, function (e) { if (walk && e.cancelable) e.preventDefault(); }, { passive: false }); });
  city.addEventListener('focusin', function (e) { var a = e.target.closest('a[data-k]'); if (a && a.matches(':focus-visible') && !walk) show(a.dataset.k); });   // keyboard: bring the house into view
  var wide = innerWidth;                    // a phone's address bar changes only the height: keep walking
  addEventListener('resize', function () { if (innerWidth !== wide) { wide = innerWidth; skip(); if (!strolled) show('uni'); } }); addEventListener('popstate', function () { walk = null; clear(); });
  addEventListener('pagehide', function () { menu(false); });
  addEventListener('pageshow', function (e) { if (e.persisted) { walk = null; clear(); } });
})();
