/* Další interaktivní obrázky (posuvníky). Doplňují a nahrazují část FIGS/FI z obrazky.js. */
(function () {
  const rng = (r, label, v) => `<label class="frow"><span>${label}</span><input type="range" min="0" max="1000" value="${v}" data-r="${r}" aria-label="${label}"></label>`;
  const add = (key, title, ctrls, leg, how, draw) => {
    FIG_TITLES[key] = title;
    FIGS[key] = () => `<div class="fgi" data-fi="${key}"></div>${ctrls.map(c => rng(...c)).join('')}<p class="fstatus" data-fo="${key}"></p>` + legend(leg) + howRead(how);
    FI[key] = (el, st) => { const msg = draw(el, st), o = el.closest('figure').querySelector(`[data-fo="${key}"]`); if (o) o.innerHTML = msg || ''; };
  };
  const f2 = x => (Math.abs(x) < 5e-3 ? 0 : x).toFixed(2).replace('.', ',').replace('-', '−');
  /* první index, od kterého platí ok(n) pro všechna n až do velkého N */
  const firstFrom = (ok, N = 4000) => { let n = N; while (n > 1 && ok(n - 1)) n--; return n; };

  add('eps', 'Definice limity: ke každému ε najdu n₀', [['e', 'Šířka pásu ε:', 520]], [['band', 'pás (A − ε, A + ε)'], ['pt3', 'členy v pásu od n₀ dál'], ['pt', 'členy před n₀'], ['dash', 'n₀']],
    ['Zmenšuj ε. Pás se zúží a n₀ se posune doprava, ale vždy existuje.', 'Od n₀ dál leží v pásu všechny členy. Před n₀ jich je jen konečně mnoho.'], (el, st) => {
      const A = 1.5, a = n => A + 2.2 * Math.cos(n * 2.1) / n, e = .09 + 1.2 * st.e, n0 = firstFrom(n => Math.abs(a(n) - A) < e);
      const F = mkFig(640, 260, [0, 31], [0, 3]); F.band(A - e, A + e, 'band').axes('n', 'aₙ').hline(A, 'cv', 'A').vline(n0, 'dash', 'n₀');
      for (let i = 1; i <= 30; i++) F.dot(i, a(i), i >= n0 ? 'pt3' : 'pt', 3.8); el.innerHTML = F.svg('Limita posloupnosti');
      return `ε = ${f2(e)} → stačí n₀ = ${n0}`;
    });

  add('inf', 'Nevlastní limita: ke každému K najdu n₀', [['e', 'Hranice K:', 350]], [['cv', 'hranice K'], ['pt3', 'členy nad K od n₀ dál'], ['pt', 'členy před n₀']],
    ['Zvedej K. Posloupnost ho vždy od nějakého n₀ natrvalo přeskočí.', 'Nestačí jednou vyskočit: některé dřívější členy už nad K být mohly, ale posloupnost se pod K ještě vrátila. Člen těsně před nejmenším n₀ je vždy ≤ K.'], (el, st) => {
      const a = n => n * .32 + 1.1 * Math.sin(n * 1.9), K = .4 + 7 * st.e, n0 = firstFrom(n => a(n) > K, 400);
      const F = mkFig(640, 270, [0, 31], [-1, 11]); F.band(K, 11, 'band', n0, 31).axes('n', 'aₙ').hline(K, 'cv', 'K', 'start').vline(n0, 'dash', '');
      F.text(n0, -1, 'n₀', 'middle', 'lab strong', 18); for (let i = 1; i <= 30; i++) F.dot(i, a(i), i >= n0 ? 'pt3' : 'pt', 3.8); el.innerHTML = F.svg('Nevlastní limita');
      return `K = ${f2(K)} → stačí n₀ = ${n0}`;
    });

  add('police', 'Dva policajti', [['e', 'Šířka pásu ε:', 330]], [['pt2', 'bₙ (horní policajt)'], ['pt3', 'aₙ (dolní policajt)'], ['pt', 'cₙ uprostřed'], ['band', 'pás (A − ε, A + ε)']],
    ['n₁: odtud je dolní policajt nad A − ε. n₂: odtud je horní pod A + ε.', 'Od většího z nich jsou v pásu oba, a tedy i cₙ mezi nimi.'], (el, st) => {
      const A = 1, e = .08 + .9 * st.e, a = n => A - 1.6 / n, b = n => A + 1.9 / n, c = n => A + 1.5 * Math.sin(n) / n;
      const n1 = firstFrom(n => a(n) > A - e), n2 = firstFrom(n => b(n) < A + e), n3 = Math.max(n1, n2);
      const F = mkFig(640, 270, [0, 31], [-1, 3]); F.band(A - e, A + e, 'band').axes('n', '', { y0: -1 }).hline(A, 'cv', 'A').vline(n3, 'dash', '').text(n3, -1, 'n₃', 'middle', 'lab strong', 18);
      seqPts(F, b, 1, 30, 'pt2'); seqPts(F, a, 1, 30, 'pt3'); seqPts(F, c, 1, 30, 'pt', 3); el.innerHTML = F.svg('Dva policajti');
      return `ε = ${f2(e)}: n₁ = ${n1}, n₂ = ${n2}, tedy n₃ = max = ${n3}`;
    });

  add('mono', 'Monotónní posloupnost a supremum', [['e', 'Šířka ε:', 350]], [['pt3', 'členy od n₀ dál'], ['pt', 'členy před n₀'], ['band', 'pás (G − ε, G⟩']],
    ['G − ε není horní závora, takže ho nějaký člen přeskočí. To je n₀.', 'Další členy nejsou níž (monotonie), ale nad G nevyskočí (horní závora).'], (el, st) => {
      const G = 2.6, a = n => G - 2.2 / Math.pow(Math.ceil(n / 2), .9), e = .2 + 1.6 * st.e, n0 = firstFrom(n => a(n) > G - e);
      const F = mkFig(640, 260, [0, 31], [0, 3.2]); F.band(G - e, G, 'band').axes('n', 'aₙ').hline(G, 'cv', 'G = sup').vline(n0, 'dash', 'n₀');
      for (let i = 1; i <= 30; i++) F.dot(i, a(i), i >= n0 ? 'pt3' : 'pt', 3.8); el.innerHTML = F.svg('Monotónní posloupnost');
      return `ε = ${f2(e)}: první člen nad G − ε je a<sub>${n0}</sub> = ${f2(a(n0))}`;
    });

  add('epsdelta', 'Definice limity funkce: k ε najdu δ', [['e', 'Šířka okolí A (ε):', 550], ['d', 'Tvoje δ:', 620]], [['band', 'pás B(A, ε)'], ['band2', 'pás nad P(c, δ)'], ['cv', 'graf f'], ['tg-ok', 'hodnoty v B(A, ε)']],
    ['Nastav ε a pak zmenšuj δ, dokud graf nad P(c, δ) neleží celý ve vodorovném pásu.', 'Hodnota f(c) (plný bod mimo graf) nehraje roli. Limita se na bod c nedívá.'], (el, st) => {
      const c = 1.5, f = x => .45 * (x - .4) ** 2 + .35 * Math.sin(2 * x) + .3, A = f(c), e = .1 + .8 * st.e, d = .03 + 1.1 * st.d;
      let bad = false; for (let i = 1; i <= 500; i++) { const h = d * i / 500 * .9999; if (Math.abs(f(c + h) - A) >= e || Math.abs(f(c - h) - A) >= e) { bad = true; break; } }
      const F = mkFig(640, 310, [0, 3], [-.2, 3.1]); F.band(A - e, A + e, 'band').band(-.2, 3.1, 'band2', c - d, c + d).axes('x', 'y').path(f, 0, 3).path(f, c - d, c + d, bad ? 'tg' : 'tg-ok');
      F.hline(A, 'dash', 'A').vline(c, 'faint', 'c').dot(c, A, 'hole', 5).dot(c, 2.5, 'pt', 4.5).text(c, 2.5, 'f(c)', 'start', 'lab strong', 4, 9); el.innerHTML = F.svg('Epsilon delta');
      return bad ? `ε = ${f2(e)}, δ = ${f2(d)}: část grafu z pásu vyčnívá. Zmenši δ.` : `<b>✓ ε = ${f2(e)}, δ = ${f2(d)} vyhovuje:</b> pro x ∈ P(c, δ) je f(x) ∈ B(A, ε).`;
    });

  add('cont', 'Spojitost v bodě: k ε najdu δ', [['e', 'Šířka okolí f(c) (ε):', 550], ['d', 'Tvoje δ:', 620]], [['band', 'pás B(f(c), ε)'], ['band2', 'pás nad B(c, δ)'], ['cv', 'graf f'], ['tg-ok', 'hodnoty v B(f(c), ε)']],
    ['Nastav ε a pak zmenšuj δ, dokud graf nad B(c, δ) neleží celý ve vodorovném pásu.', 'Střed pásu je f(c) a bod c se počítá. Kdyby plný bod ležel mimo graf, funkce by v c spojitá nebyla, i když limita existuje.'], (el, st) => {
      const c = 1.5, f = x => .45 * (x - .4) ** 2 + .35 * Math.sin(2 * x) + .3, A = f(c), e = .1 + .8 * st.e, d = .03 + 1.1 * st.d;
      let bad = false; for (let i = 1; i <= 500; i++) { const h = d * i / 500 * .9999; if (Math.abs(f(c + h) - A) >= e || Math.abs(f(c - h) - A) >= e) { bad = true; break; } }
      const F = mkFig(640, 310, [0, 3], [-.2, 3.1]); F.band(A - e, A + e, 'band').band(-.2, 3.1, 'band2', c - d, c + d).axes('x', 'y').path(f, 0, 3).path(f, c - d, c + d, bad ? 'tg' : 'tg-ok');
      F.hline(A, 'dash', 'f(c)').vline(c, 'faint', 'c').dot(c, A, 'pt', 5); el.innerHTML = F.svg('Spojitost v bodě');
      return bad ? `ε = ${f2(e)}, δ = ${f2(d)}: část grafu z pásu vyčnívá. Zmenši δ.` : `<b>✓ ε = ${f2(e)}, δ = ${f2(d)} vyhovuje:</b> pro x ∈ B(c, δ) je f(x) ∈ B(f(c), ε).`;
    });

  add('chain', 'Řetízek okolí: ε → r → δ', [['e', 'Zvol ε:', 600]], [['cv', 'grafy g a f'], ['band', 'zvolené okolí hodnot'], ['band2', 'nalezené okolí argumentů']],
    ['Graf f: k ε (vodorovný pás kolem B) najdu r (svislý pás kolem A).', 'Graf g: totéž r je „epsilon“ pro g (vodorovný pás kolem A) a k němu najdu δ.', 'Když x padne do P(c, δ), padne g(x) do B(A, r), a pak f(g(x)) do B(B, ε).'], (el, st) => {
      const c = 1, g = x => .5 * x * x + .5 * x + .2, A = g(c), f = y => 1.5 * Math.sin(1.1 * y - .3) + .3 * y, B = f(A), e = .1 + .55 * st.e;
      const rad = (h, x0, y0, lim) => { let r = 1; const ok = q => { for (let i = 1; i <= 200; i++) { const t = q * i / 200; if (Math.abs(h(x0 + t) - y0) >= lim || Math.abs(h(x0 - t) - y0) >= lim) return false; } return true; }; while (r > .005 && !ok(r)) r *= .96; return r; };
      const r = rad(f, A, B, e), d = rad(g, c, A, r), o = { l: 28, r: 10, t: 12, b: 26 };
      const L = mkFig(320, 240, [0, 2], [0, 2.4], o), Q = mkFig(320, 240, [0, 2.4], [0, 2.6], o);
      L.band(A - r, A + r, 'band').band(0, 2.4, 'band2', c - d, c + d).axes('x', 'g(x)').path(g, 0, 1.75).vline(c, 'faint', 'c').hline(A, 'dash', 'A').dot(c, A, 'pt3', 4.5);
      Q.band(B - e, B + e, 'band').band(0, 2.6, 'band2', A - r, A + r).axes('y', 'f(y)').path(f, 0, 2.4).vline(A, 'faint', 'A').hline(B, 'dash', 'B').dot(A, B, 'pt3', 4.5);
      el.innerHTML = `<div class="fpair">${L.svg('Vnitřní funkce')}${Q.svg('Vnější funkce')}</div>`; return `ε = ${f2(e)} → r ≈ ${f2(r)} → δ ≈ ${f2(d)}`;
    });

  add('secant', 'Derivace jako limita směrnic sečen', [['h', 'Vzdálenost h:', 850]], [['cv', 'graf f'], ['ch2', 'sečna'], ['tg-ok', 'tečna v bodě a']],
    ['Zmenšuj |h|: posuvník uprostřed znamená h = 0, vlevo je h záporné.', 'Sečna se přibližuje k tečně a její směrnice k f′(a).'], (el, st) => {
      const a = 1.1, f = x => .22 * x ** 3 - .5 * x * x + .8 * x + .5, fp = x => .66 * x * x - x + .8; let h = (st.h - .5) * 3.2; if (Math.abs(h) < .02) h = .02;
      const s = (f(a + h) - f(a)) / h, F = mkFig(640, 290, [-.7, 3], [-.2, 4]), ln = (k, cls) => F.line(-.6, f(a) + k * (-.6 - a), 2.9, f(a) + k * (2.9 - a), cls);
      F.axes('x', 'y').path(f, -.6, 2.9); ln(fp(a), 'tg-ok'); ln(s, 'ch2'); F.vline(a, 'faint', 'a').line(a + h, 0, a + h, f(a + h), 'faint').dot(a, f(a), 'pt', 5).dot(a + h, f(a + h), 'pt2', 5); el.innerHTML = F.svg('Sečna a tečna');
      return `h = ${f2(h)}: směrnice sečny ${f2(s)}, směrnice tečny f′(a) = ${f2(fp(a))}`;
    });

  add('localext', 'Proč je na vrcholu derivace nulová', [['h', 'Vzdálenost h od x₀:', 800]], [['cv', 'graf f'], ['ch2', 'sečna z vrcholu'], ['tg-ok', 'tečna v x₀']],
    ['Vpravo (h > 0) sečna z vrcholu klesá: směrnice ≤ 0. Vlevo (h < 0) stoupá: směrnice ≥ 0.', 'Limita musí být zároveň ≤ 0 i ≥ 0, tedy 0.'], (el, st) => {
      const a = 1.4, f = x => 2.4 - .8 * (x - a) ** 2 - .18 * (x - a) ** 3; let h = (st.h - .5) * 2.4; if (Math.abs(h) < .02) h = .02;
      const s = (f(a + h) - f(a)) / h, F = mkFig(640, 260, [-.2, 3], [-.1, 3.1]);
      F.axes('x', 'y').path(f, 0, 2.9).line(.2, f(a), 2.6, f(a), 'tg-ok').line(a - 1, f(a) - s, a + 1, f(a) + s, 'ch2').vline(a, 'faint', 'x₀').dot(a, f(a), 'pt', 5).dot(a + h, f(a + h), 'pt2', 5); el.innerHTML = F.svg('Lokální maximum');
      return `h = ${f2(h)} ${h > 0 ? '> 0' : '< 0'}: rozdílový podíl = ${f2(s)} ${s <= 0 ? '≤ 0' : '≥ 0'}`;
    });

  add('root', 'n-tá odmocnina jako infimum (n = 2, x = 2)', [['y', 'Zkus y:', 560]], [['mset', 'S = {z ≥ 0; z² ≥ 2}'], ['cv', 'graf zⁿ'], ['ch2', 'úroveň x = 2'], ['pt2', 'zkoušené y']],
    ['Je-li yⁿ > x, patří do S i menší číslo y − h, takže y není dolní závora S.', 'Je-li yⁿ < x, nepatří do S ani y + h, ale S obsahuje všechna čísla větší než své infimum. y tedy infimum není.', 'Zbývá jediné místo: yⁿ = x.'], (el, st) => {
      const y = .9 + 1.02 * st.y, v = y * y, r = Math.SQRT2, hit = Math.abs(v - 2) < .012, F = mkFig(640, 280, [-.1, 2.1], [-.35, 4.2]);
      F.axes('z', 'zⁿ').path(z => z * z, 0, 2.05).hline(2, 'ch2', 'x', 'start').line(r, 0, 2.1, 0, 'mset').line(y, 0, y, v, 'dash').dot(y, v, hit ? 'pt-ok' : 'pt2', 6).text(y, 0, 'y', 'middle', 'lab strong', 18);
      if (!hit) { const h = v < 2 ? Math.min(.12, (r - y) / 2) : -Math.min(.12, (y - r) / 2); F.dot(y + h, 0, 'pt3', 4.5).text(y + h, 0, v < 2 ? 'y+h' : 'y−h', v < 2 ? 'start' : 'end', 'lab strong', -9); }
      el.innerHTML = F.svg('Odmocnina');
      return hit ? '<b>✓ y² = 2:</b> y je infimum S, tedy √2 ≈ 1,414' : v < 2 ? `y² = ${f2(v)} < 2: ani y + h ještě nepatří do S, y není infimum S.` : `y² = ${f2(v)} > 2: i y − h patří do S, y není dolní závora S.`;
    });

  add('rootb', 'n-tá odmocnina z Bolzanovy věty (n = 2)', [['x', 'Zvol x:', 520]], [['cv', 'graf f(z) = zⁿ'], ['ch2', 'úroveň x'], ['pt', 'krajní body intervalu'], ['pt-ok', 'bod, kde f(y) = x']],
    ['Vlevo v bodě 0 je graf pod oranžovou úrovní, vpravo v bodě x + 1 je nad ní.', 'Graf je spojitý, takže ji nemůže přeskočit. Místo, kde ji protne, je hledané y.'], (el, st) => {
      const x = .3 + 1.3 * st.x, b = x + 1, y = Math.sqrt(x), F = mkFig(640, 280, [-.15, 2.9], [-.6, 7.2]);
      F.axes('z', 'zⁿ').path(z => z * z, 0, b).hline(x, 'ch2', 'x', 'end').line(y, 0, y, x, 'dash').line(b, 0, b, b * b, 'dash').dot(0, 0, 'pt', 5).dot(b, b * b, 'pt', 5).dot(y, x, 'pt-ok', 6).text(y, 0, 'y', 'middle', 'lab strong', 18).text(b, 0, 'x + 1', 'middle', 'lab strong', 18);
      el.innerHTML = F.svg('Odmocnina z Bolzanovy věty');
      return `f(0) = 0 < x = ${f2(x)} < f(x + 1) = ${f2(b * b)}: y ≈ ${f2(y)}`;
    });

  add('dense', 'Racionální číslo v každém intervalu', [['a', 'Začátek a:', 420], ['w', 'Délka b − a:', 400]], [['band', 'interval (a, b)'], ['pt3', 'racionální r = m/n'], ['pt', 'další racionální r′'], ['pt2', 'iracionální s = r + (r′ − r)/√2']],
    ['Čárky jsou násobky 1/n. Krok 1/n je kratší než interval, takže násobky 1/n nemůžou interval přeskočit: aspoň jeden padne dovnitř.', 'Zkracuj interval: n se zvětší a čárky zhoustnou.', 'r′ je další racionální číslo mezi r a b, najde se stejným postupem. s leží mezi r a r′.'], (el, st) => {
      const a = .1503 + 1.2 * st.a, b = a + .0607 + .5 * st.w, n = Math.floor(1 / (b - a)) + 1, m = Math.floor(n * a + 1e-9) + 1, r = m / n, n2 = Math.floor(1 / (b - r) + 1e-9) + 1, m2 = Math.floor(n2 * r + 1e-9) + 1, r2 = m2 / n2, s = r + (r2 - r) / Math.SQRT2;
      const F = mkFig(640, 150, [0, 2], [-1, 1.5], { l: 16, r: 16, t: 10, b: 10 }); F.line(0, 0, 2, 0, 'ax').band(-.32, .32, 'band', a, b);
      for (let k = 0; k <= 2 * n; k++) F.line(k / n, -.15, k / n, .15, 'tick');
      F.text(0, -.7, '0', 'middle', 'lab').text(1, -.7, '1', 'middle', 'lab').text(2, -.7, '2', 'middle', 'lab').dot(r, 0, 'pt3', 6).dot(r2, 0, 'pt', 4.5).dot(s, 0, 'pt2', 5).text(a, .5, 'a', 'middle', 'lab strong').text(b, .5, 'b', 'middle', 'lab strong').text(r, 1.1, 'r', 'middle', 'lab strong'); el.innerHTML = F.svg('Číselná osa');
      return `1/(b − a) = ${f2(1 / (b - a))} → n = ${n}, m = [na] + 1 = ${m}, r = ${m}/${n}, r′ = ${m2}/${n2}, s ≈ ${f2(s)}`;
    });

  add('convex', 'Směrnice sečen u konvexní funkce', [['m', 'Poloha x:', 480]], [['ch1', 'sečna od x₁ do x'], ['ch2', 'sečna od x₁ do x₂'], ['ch3', 'sečna od x do x₂']],
    ['Posouvej x. Sečna od x₁ do x má vždy nejvýš takovou směrnici jako sečna od x do x₂. Směrnice sečny od x₁ do x₂ je mezi nimi.', 'Bod grafu nad x leží pod sečnou od x₁ do x₂, tedy pod bodem z.'], (el, st) => {
      const f = x => .35 * (x - 1.6) ** 2 + .3, x1 = .3, x3 = 3.6, x2 = x1 + .25 + (x3 - x1 - .5) * st.m, sl = (p, q) => (f(q) - f(p)) / (q - p), z = f(x1) + sl(x1, x3) * (x2 - x1);
      const F = mkFig(640, 300, [0, 4], [0, 2.6]); F.axes('x', 'y').path(f, 0, 3.9).line(x1, f(x1), x3, f(x3), 'ch2').line(x1, f(x1), x2, f(x2), 'ch1').line(x2, f(x2), x3, f(x3), 'ch3').line(x2, f(x2), x2, z, 'dash').dot(x2, z, 'pt2', 5).text(x2, z, 'z', 'start', 'lab strong', -6, 8);
      [x1, x2, x3].forEach((x, i) => F.dot(x, f(x), 'pt', 4.5).vline(x, 'faint', ['x₁', 'x', 'x₂'][i])); el.innerHTML = F.svg('Konvexní funkce');
      return `směrnice od x₁ do x: ${f2(sl(x1, x2))} ≤ od x₁ do x₂: ${f2(sl(x1, x3))} ≤ od x do x₂: ${f2(sl(x2, x3))}`;
    });

  add('inflex', 'Tečna a poloha grafu', [['t', 'Bod dotyku x₀:', 230]], [['cv', 'graf f'], ['tg', 'tečna sestrojená v bodě x₀'], ['tg-ok', 'tečna v inflexním bodě']],
    ['Posouvej x₀. Je-li f″(x₀) > 0, je graf blízko x₀ z obou stran nad tečnou sestrojenou v x₀. Je-li f″(x₀) < 0, je z obou stran pod ní.', 'Jen v inflexním bodě graf přechází z jedné strany tečny na druhou.'], (el, st) => {
      const f = x => -(x ** 3) / 4 + x, fp = x => -.75 * x * x + 1; let a = -1.6 + 3.2 * st.t; if (Math.abs(a) < .05) a = 0; const k = fp(a), ok = a === 0, F = mkFig(560, 300, [-2.2, 2.2], [-2, 2]);
      F.axes('x', 'y').path(f, -2.2, 2.2).line(a - 1.2, f(a) - 1.2 * k, a + 1.2, f(a) + 1.2 * k, ok ? 'tg-ok' : 'tg').dot(a, f(a), ok ? 'pt-ok' : 'pt2', 6); el.innerHTML = F.svg('Inflexe');
      return ok ? '<b>✓ x₀ = 0:</b> f″(0) = 0 a graf přechází z polohy nad tečnou do polohy pod tečnou. Inflexní bod.' : `x₀ = ${f2(a)}, f″(x₀) = ${f2(-1.5 * a)}: graf je u bodu x₀ z obou stran ${a < 0 ? 'nad' : 'pod'} tečnou.`;
    });

  add('inverse', 'Spojitost inverzní funkce zprava', [['e', 'Zvol ε:', 500]], [['cv', 'graf f'], ['band2', 'pravé okolí ⟨x₀, x₀ + ε)'], ['band', 'nalezené B⁺(y₀, δ)']],
    ['Napravo od x₀ zvolím bod x₁ blíž než ε a položím δ = f(x₁) − y₀.', 'Celý vodorovný pás ⟨y₀, y₀ + δ) se zobrazí zpátky do ⟨x₀, x₁), tedy blíž k x₀ než ε. Zleva se to udělá stejně.'], (el, st) => {
      const f = x => .18 * x ** 3 + .35 * x + .2, x0 = 1.3, y0 = f(x0), e = .15 + .8 * st.e, t = x0 + .92 * e, d = f(t) - y0;
      const F = mkFig(560, 320, [-.2, 2.6], [-.2, 3.2]); F.band(-.2, 3.2, 'band2', x0, x0 + e).band(y0, y0 + d, 'band').axes('x', 'y').path(f, 0, 2.55); [[x0, 'x₀'], [t, 'x₁']].forEach(([x, l]) => F.line(x, 0, x, f(x), 'dash').line(0, f(x), x, f(x), 'dash').dot(x, f(x), 'pt', 4.5).text(x, 0, l, 'middle', 'lab strong', 18));
      F.text(0, y0, 'y₀', 'end', 'lab strong', 4, -6); el.innerHTML = F.svg('Inverzní funkce'); return `ε = ${f2(e)} → δ = f(x₁) − y₀ = ${f2(d)}`;
    });

  add('asym', 'Asymptota: rozdíl r(x) jde k nule', [['x', 'Poloha x:', 250]], [['cv', 'graf f'], ['ch2', 'asymptota y = kx + q'], ['tg-ok', 'rozdíl r(x)']],
    ['Posouvej x doprava. Svislá vzdálenost grafu od přímky jde k nule (cestou může kolísat).', 'Zároveň f(x)/x jde ke k a f(x) − kx ke q.'], (el, st) => {
      const k = .5, q = 1, r = x => 1.6 * Math.cos(1.4 * x) / x, f = x => k * x + q + r(x), x = 1.2 + 17.5 * st.x, F = mkFig(640, 290, [0, 20], [0, 11.5]);
      F.axes('x', 'y').line(0, q, 20, k * 20 + q, 'ch2').path(f, .75, 20).line(x, k * x + q, x, f(x), 'tg-ok').vline(x, 'faint', 'x').dot(x, f(x), 'pt', 4.5); el.innerHTML = F.svg('Asymptota');
      return `f(x)/x = ${f2(f(x) / x)} → k = 0,50 · f(x) − kx = ${f2(f(x) - k * x)} → q = 1,00 · r(x) = ${f2(r(x))} → 0`;
    });

  add('monofn', 'Monotónní funkce a limita v krajním bodě', [['e', 'Šířka ε:', 420]], [['cv', 'graf f'], ['band', 'pás (G − ε, G⟩'], ['tg-ok', 'hodnoty napravo od x′']],
    ['Obrázek ukazuje pravý konec b. G = sup hodnot. V nějakém bodě x′ je f(x′) > G − ε.', 'Napravo od x′ jsou hodnoty díky monotonii aspoň tak blízko ke G. Skoky nevadí.'], (el, st) => {
      const S = 2.5, b = 3, f = x => x < 1.3 ? .3 + .5 * x : x < 2 ? 1.45 : S - .75 * (b - x) ** 1.2, e = .12 + 1.6 * st.e; let x0 = 2.999; while (x0 > .01 && f(x0 - .002) > S - e) x0 -= .002;
      const F = mkFig(640, 270, [-.1, 3.3], [0, 2.9]); F.band(S - e, S, 'band').axes('x', 'y').path(x => x < 1.3 ? f(x) : NaN, .02, 1.3).path(x => x >= 1.3 && x < 2 ? f(x) : NaN, 1.3, 2).path(x => x >= 2 ? f(x) : NaN, 2, 3).path(x => x > x0 ? f(x) : NaN, x0, 3, 'tg-ok', 900).hline(S, 'dash', 'G').vline(x0, 'dash', 'x′').vline(b, 'faint', 'b').dot(b, S, 'hole', 5); el.innerHTML = F.svg('Monotónní funkce');
      return `ε = ${f2(e)}: stačí x′ ≈ ${f2(x0)}, tedy δ = b − x′ ≈ ${f2(b - x0)}`;
    });

  add('sign', 'Znaménko derivace a monotonie', [['t', 'Bod x:', 200]], [['cv', 'graf f'], ['tg-ok', 'tečna, f′ > 0 (roste)'], ['tg', 'tečna, f′ ≤ 0']],
    ['Kde je směrnice tečny kladná, funkce roste, kde je záporná, klesá.', 'Důkaz ale neporovnává tečny, nýbrž dva body x₁ < x₂ pomocí Lagrangeovy věty.'], (el, st) => {
      const f = x => .5 * x ** 3 - 1.5 * x + .3, fp = x => 1.5 * x * x - 1.5, t = -1.9 + 3.8 * st.t, k = fp(t), w = .7 / Math.sqrt(1 + k * k / 3), F = mkFig(640, 280, [-2.2, 2.2], [-1.9, 2.3]);
      F.axes('x', 'y').path(f, -2.1, 2.1).line(t - w, f(t) - w * k, t + w, f(t) + w * k, k > .02 ? 'tg-ok' : 'tg').dot(t, f(t), k > .02 ? 'pt-ok' : 'pt2', 6); el.innerHTML = F.svg('Monotonie');
      return `x = ${f2(t)}: f′(x) = ${f2(k)} ${k > .02 ? '> 0, funkce tu roste' : k < -.02 ? '< 0, funkce tu klesá' : '≈ 0'}`;
    });

  const FOR_PROOF = { v7: ['root'], v11: ['eps'], v20: ['epsdelta'], v21: ['epsdelta'], v25: ['chain', 'composite'], v28: ['monofn'], v40: ['localext'], v43: ['sign'], v44: ['secant'], v47: ['convex'], v48: ['inflex'], t50: ['asym'], v24: ['epsdelta'], v12p: ['inf'] };
  PROOFS.forEach(p => { p.figs = FOR_PROOF[p.id] || (p.fig ? [p.fig] : []); });
  const FOR_TERM = { sup: 'sup', lim: 'eps', nlim: 'inf', limf: 'epsdelta', spoj: 'cont', extr: 'extrema', der: 'secant', derj: 'derivcont', tecna: 'secant', konv: 'convex', 'konvergentni-posl': 'eps', asymptota: 'asym', 'inflexni-bod': 'inflex', 'ryze-konvexni': 'convex', 'lokalni-maximum': 'localext', 'monotonni-posl': 'mono', 'monotonni-funkce': 'monofn' };
  KEYS.concat(DEF_GROUPS.flatMap(g => g[1])).forEach(k => { if (FOR_TERM[k.id]) k.figs = [FOR_TERM[k.id]]; });
})();
