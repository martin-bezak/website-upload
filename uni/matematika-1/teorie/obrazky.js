/* Převzato se souhlasem autora z https://huyhoang-vhh.github.io/matematika-1/, zkontrolováno a upraveno. */
/* ---------- obrázky a animace k důkazům ---------- */
const figScale = () => (window.innerWidth || 1000) < 560 ? .62 : 1;
function mkFig(w, h, xr, yr, pad = { l: 34, r: 14, t: 14, b: 26 }) {
  if (w >= 400) w = Math.round(w * figScale());
  const X = x => pad.l + (x - xr[0]) / (xr[1] - xr[0]) * (w - pad.l - pad.r);
  const Y = y => h - pad.b - (y - yr[0]) / (yr[1] - yr[0]) * (h - pad.t - pad.b);
  const n = v => (+v).toFixed(1);
  const o = { X, Y, w, h, s: '', defs: '' };
  o.axes = (xl = '', yl = '', opt = {}) => {
    const y0 = opt.y0 ?? (yr[0] <= 0 && yr[1] >= 0 ? 0 : yr[0]), x0 = opt.x0 ?? (xr[0] <= 0 && xr[1] >= 0 ? 0 : xr[0]);
    o.s += `<line class="ax" x1="${pad.l - 6}" y1="${n(Y(y0))}" x2="${w - 4}" y2="${n(Y(y0))}" marker-end="url(#arr)"/>`;
    o.s += `<line class="ax" x1="${n(X(x0))}" y1="${h - pad.b + 6}" x2="${n(X(x0))}" y2="4" marker-end="url(#arr)"/>`;
    if (xl) o.s += `<text class="axl" x="${w - 6}" y="${n(Y(y0) + 18)}" text-anchor="end">${xl}</text>`;
    if (yl) o.s += `<text class="axl" x="${n(X(x0) + 8)}" y="14">${yl}</text>`;
    return o;
  };
  o.hline = (y, cls, label, anchor = 'end') => { o.s += `<line class="${cls}" x1="${pad.l}" y1="${n(Y(y))}" x2="${w - pad.r}" y2="${n(Y(y))}"/>`; if (label) o.s += `<text class="lab ${cls}-t" x="${anchor === 'end' ? w - pad.r - 2 : pad.l - 4}" y="${n(Y(y) - 5)}" text-anchor="${anchor}">${label}</text>`; return o; };
  o.vline = (x, cls, label) => { o.s += `<line class="${cls}" x1="${n(X(x))}" y1="${pad.t}" x2="${n(X(x))}" y2="${h - pad.b}"/>`; if (label) o.s += `<text class="lab" x="${n(X(x))}" y="${h - pad.b + 18}" text-anchor="middle">${label}</text>`; return o; };
  o.path = (f, x0, x1, cls = 'cv', N = 360) => { let d = '', pen = false; for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N, y = f(x); if (!isFinite(y) || y < yr[0] - (yr[1] - yr[0]) || y > yr[1] + (yr[1] - yr[0])) { pen = false; continue; } d += (pen ? 'L' : 'M') + n(X(x)) + ' ' + n(Y(y)); pen = true; } o.s += `<path class="${cls}" d="${d}"/>`; return o; };
  o.line = (x1, y1, x2, y2, cls = 'dash') => { o.s += `<line class="${cls}" x1="${n(X(x1))}" y1="${n(Y(y1))}" x2="${n(X(x2))}" y2="${n(Y(y2))}"/>`; return o; };
  o.dot = (x, y, cls = 'pt', r = 4) => { o.s += `<circle class="${cls}" cx="${n(X(x))}" cy="${n(Y(y))}" r="${r}"/>`; return o; };
  o.text = (x, y, t, anchor = 'start', cls = 'lab', dy = 0, dx = 0) => { o.s += `<text class="${cls}" x="${n(X(x) + dx)}" y="${n(Y(y) + dy)}" text-anchor="${anchor}">${t}</text>`; return o; };
  o.band = (y0, y1, cls = 'band', x0 = xr[0], x1 = xr[1]) => { o.s += `<rect class="${cls}" x="${n(X(x0))}" y="${n(Y(y1))}" width="${n(Math.max(0, X(x1) - X(x0)))}" height="${n(Math.max(0, Y(y0) - Y(y1)))}"/>`; return o; };
  o.svg = (label = 'Obrázek') => `<svg class="fg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="arrh"/></marker>${o.defs}</defs>${o.s}</svg>`;
  return o;
}
const legend = items => `<div class="flegend">${items.map(([cls, t]) => `<span><i class="sw ${cls}"></i>${t}</span>`).join('')}</div>`;
const howRead = items => `<figcaption><b>Jak číst obrázek:</b><ul>${items.map(t => `<li>${t}</li>`).join('')}</ul></figcaption>`;
const seqPts = (F, f, from, to, cls, r = 3.6) => { for (let i = from; i <= to; i++) F.dot(i, f(i), cls, r); };

const FIGS = {
  demorgan: () => {
    const pat = `<pattern id="h1" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" class="hatch1"/></pattern><pattern id="h2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="8" class="hatch2"/></pattern>`;
    const L = `<svg class="fg" viewBox="0 0 320 250" role="img" aria-label="Levá strana: S bez sjednocení"><defs><mask id="dm1"><rect width="320" height="250" fill="white"/><circle cx="215" cy="100" r="70" fill="black"/><circle cx="200" cy="170" r="62" fill="black"/></mask></defs>
<circle cx="125" cy="130" r="95" class="area" mask="url(#dm1)"/><circle cx="125" cy="130" r="95" class="cv"/><circle cx="215" cy="100" r="70" class="cv2"/><circle cx="200" cy="170" r="62" class="cv2"/>
<text class="lab strong" x="50" y="58">S</text><text class="lab strong cv2-t" x="262" y="42">A₁</text><text class="lab strong cv2-t" x="262" y="240">A₂</text>
<text class="lab strong" x="160" y="18" text-anchor="middle">S ∖ (A₁ ∪ A₂)</text></svg>`;
    const Rr = `<svg class="fg" viewBox="0 0 320 250" role="img" aria-label="Pravá strana: průnik rozdílů"><defs>${pat}<mask id="mB1"><rect width="320" height="250" fill="white"/><circle cx="215" cy="100" r="70" fill="black"/></mask><mask id="mB2"><rect width="320" height="250" fill="white"/><circle cx="200" cy="170" r="62" fill="black"/></mask></defs>
<circle cx="125" cy="130" r="95" fill="url(#h1)" mask="url(#mB1)"/><circle cx="125" cy="130" r="95" fill="url(#h2)" mask="url(#mB2)"/>
<circle cx="125" cy="130" r="95" class="cv"/><circle cx="215" cy="100" r="70" class="cv2 thin"/><circle cx="200" cy="170" r="62" class="cv2 thin"/>
<text class="lab strong" x="50" y="58">S</text><text class="lab strong" x="160" y="18" text-anchor="middle">(S∖A₁) ∩ (S∖A₂)</text></svg>`;
    return `<div class="fpair">${L}<span class="feq" aria-hidden="true">=</span>${Rr}</div>` + legend([['area', 'levá strana'], ['h1', 'S ∖ A₁'], ['h2', 'S ∖ A₂']]) + howRead(['Vlevo je modře S bez celého sjednocení A₁ ∪ A₂.', 'Vpravo je S∖A₁ šrafované jedním směrem a S∖A₂ druhým. Jejich průnik (šrafovaný oběma směry) je přesně modrá oblast vlevo.']);
  },
  sup: () => `<div class="fgi" data-fi="sup"></div><label class="frow"><span>Posuň G′ blíž ke G:</span><input type="range" min="0" max="1000" value="500" data-r="g" aria-label="Poloha G′"></label>` + legend([['band', 'množina M'], ['cv', 'G = sup M'], ['pt2', 'G′ a nalezené x']]) + howRead(['Ať je G′ < G kdekoli, vždy najdeš prvek x ∈ M, který je větší než G′.', 'Dole je zrcadlová množina −M. Její infimum je g = −G. Tak se supremum získá z axiomu infima.']),
  dense: () => {
    const F = mkFig(640, 150, [0, 2], [-1, 1.5], { l: 16, r: 16, t: 10, b: 10 }), a = .83, b = 1.12, n = 6;
    F.line(0, 0, 2, 0, 'ax'); F.band(-.32, .32, 'band', a, b);
    for (let k = 0; k <= 12; k++) { F.line(k / n, -.15, k / n, .15, 'tick'); if (F.w > 500 || k % 2 === 0) F.text(k / n, -.62, k === 0 ? '0' : `${k}/${n}`, 'middle', 'lab small'); }
    const m = Math.floor(n * a) + 1; F.dot(m / n, 0, 'pt3', 6).text(m / n, 1.1, 'r = m/n', 'middle', 'lab strong cv-t');
    F.text(a, .52, 'a', 'middle', 'lab strong').text(b, .52, 'b', 'middle', 'lab strong');
    const s = m / n + (1 - m / n) / Math.SQRT2; F.dot(s, 0, 'pt2', 5);
    return F.svg('Číselná osa') + legend([['band', 'interval (a, b)'], ['pt3', 'racionální r = m/n'], ['pt2', 's = r + (r′ − r)/√2']]) + howRead(['Svislé čárky jsou násobky 1/n. Krok 1/n je kratší než interval, takže do něj aspoň jedna čárka padnout musí.', 'Oranžový bod s leží mezi r a dalším racionálním číslem r′ z intervalu a je iracionální.']);
  },
  unique: () => {
    const F = mkFig(640, 260, [0, 30], [-.2, 4]); const A = 1.2, B = 2.8, e = .8;
    F.band(A - e, A + e, 'band').band(B - e, B + e, 'band2').axes('n', 'aₙ').hline(A, 'cv', 'A').hline(B, 'cv2', 'B');
    seqPts(F, i => A + 1.35 * Math.pow(-.86, i), 1, 29, 'pt');
    return F.svg('Dvě limity') + legend([['band', 'pás kolem A'], ['band2', 'pás kolem B'], ['pt', 'členy aₙ']]) + howRead(['Kdyby byly dvě různé limity A < B, nakreslím kolem nich pásy o poloměru (B − A)/2. Jen se dotýkají, nepřekrývají se.', 'Od jistého indexu jsou všechny členy v modrém pásu. V oranžovém tedy být nemůžou, a B nemůže být limita.', 'Důkaz říká totéž nerovností: |A − B| je menší než každé ε > 0, takže A = B.']);
  },
  bounded: () => {
    const F = mkFig(640, 280, [0, 30], [-3.3, 3.6]); const a = 1.5, n0 = 8, f = i => a + 2.6 * Math.cos(i * 1.3) / Math.sqrt(i);
    F.band(a - 1, a + 1, 'band', n0, 30).axes('n', 'aₙ', { y0: 0 }).hline(a, 'cv', 'A').vline(n0, 'dash', 'n₀');
    const hh = Math.max(...[...Array(n0).keys()].map(i => Math.abs(f(i + 1))), Math.abs(a - 1), Math.abs(a + 1));
    F.hline(hh, 'cv3', 'h').hline(-hh, 'cv3', '−h'); seqPts(F, f, 1, 29, 'pt');
    return F.svg('Omezenost') + legend([['band', 'pás (A − 1, A + 1)'], ['cv3', 'meze h a −h celé posloupnosti']]) + howRead(['Napravo od n₀ jsou všechny členy v pásu (A − 1, A + 1), takže |aₙ| ≤ h₁.', 'Prvních n₀ členů je konečně mnoho, takže jejich absolutní hodnoty mají maximum h₂. Mez pro všechny členy je h = max{h₁, h₂}.']);
  },
  order: () => {
    const F = mkFig(640, 260, [0, 30], [0, 4]); const A = 1.1, B = 2.9, e = .9;
    F.band(A - e, A + e, 'band').band(B - e, B + e, 'band2').axes('n', '').hline(A, 'cv', 'A').hline(B, 'cv2', 'B').vline(11.5, 'dash', 'n₀');
    seqPts(F, i => A + 1.0 * Math.pow(-.8, i), 1, 29, 'pt3'); seqPts(F, i => B - 1.1 * Math.pow(.83, i) * Math.cos(i), 1, 29, 'pt2');
    return F.svg('Uspořádání') + legend([['pt3', 'aₙ → A'], ['pt2', 'bₙ → B']]) + howRead(['Od n₀ je modrá posloupnost v dolním pásu a oranžová v horním.', 'Proto bₙ > B − ε = A + ε > aₙ.']);
  },
  police: () => {
    const F = mkFig(640, 260, [0, 30], [-1, 3]); const A = 1, e = .35;
    F.band(A - e, A + e, 'band').axes('n', '', { y0: -1 }).hline(A, 'cv', 'A');
    seqPts(F, i => A + 1.8 / i, 1, 29, 'pt2'); seqPts(F, i => A - 1.6 / i, 1, 29, 'pt3'); seqPts(F, i => A + 1.3 * Math.sin(i) / i, 1, 29, 'pt', 3);
    return F.svg('Dva policajti') + legend([['pt2', 'bₙ (horní policajt)'], ['pt3', 'aₙ (dolní policajt)'], ['pt', 'cₙ uprostřed']]) + howRead(['Oba policajti se blíží k A a od jistého indexu jsou v pásu (A − ε, A + ε).', 'cₙ leží mezi nimi, takže je v pásu taky.']);
  },
  mono: () => {
    const F = mkFig(640, 260, [0, 30], [0, 3.2]); const S = 2.6, e = .35, f = i => S - 2.2 / i;
    F.band(S - e, S, 'band').axes('n', 'aₙ').hline(S, 'cv', 'S = sup'); seqPts(F, f, 1, 29, 'pt');
    const n0 = Math.ceil(2.2 / e) + 1; F.vline(n0, 'dash', 'n₀');
    return F.svg('Monotónní posloupnost') + legend([['pt', 'neklesající aₙ'], ['band', 'pás (S − ε, S)']]) + howRead(['Od indexu n₀ jsou členy nad S − ε (vstoupily do pásu). Další členy jsou ještě výš (posloupnost neklesá), ale nad S nevyskočí (S je horní závora).']);
  },
  bw: () => `<div class="fgi" data-fi="bw"></div><div class="frow"><button class="pill sm" data-fa="bw-step">Další půlení</button><button class="pill sm ghost" data-fa="bw-reset">Od začátku</button><span class="fstatus" data-fo="bw"></span></div>` + legend([['band', 'aktuální interval ⟨aₖ, bₖ⟩'], ['pt2', 'vybraná podposloupnost'], ['pt', 'ostatní členy']]) + howRead(['Klikej na „Další půlení“. V důkazu vezmu levou polovinu, pokud v ní leží xₙ pro nekonečně mnoho indexů n, jinak pravou. Obrázek má jen konečně mnoho členů, proto bere tu polovinu, kde jich zbývá víc (při shodě levou).', 'Pokaždé se vybere první člen v novém intervalu s větším indexem než ten předchozí (oranžové body jdou zleva doprava).', 'Interval se zužuje k jednomu bodu, takže vybrané členy jsou k sobě čím dál blíž.']),
  composite: () => {
    const L = mkFig(310, 210, [-1, 2], [-.4, 2], { l: 30, r: 10, t: 12, b: 26 }), Rr = mkFig(310, 210, [-.5, 2.5], [-.4, 2.6], { l: 30, r: 10, t: 12, b: 26 });
    L.axes('x', 'g(x)').hline(1, 'cv', 'g ≡ A').vline(.5, 'dash', 'c');
    Rr.axes('y', 'f(y)').path(y => .8 + .4 * Math.sin(2 * y), -.5, 2.5).vline(1, 'dash', 'A').dot(1, .8 + .4 * Math.sin(2), 'hole', 5).dot(1, 2.2, 'pt2', 5).text(1, 2.2, 'f(A)', 'start', 'lab strong', 4, 10).text(1, .8 + .4 * Math.sin(2), 'B', 'start', 'lab strong', 26, 12);
    return `<div class="fpair">${L.svg('Vnitřní funkce')}${Rr.svg('Vnější funkce')}</div>` + howRead(['Vlevo: vnitřní funkce g je konstantně A, takže g(x) = A pořád (podmínka P neplatí).', 'Vpravo: vnější f má v A limitu B (prázdné kolečko), ale hodnotu f(A) jinde (oranžový bod), takže není spojitá (podmínka S neplatí).', 'Pak f(g(x)) = f(A) ≠ B a věta bez (P) i (S) neplatí.']);
  },
  ivt: () => `<div class="fgi" data-fi="ivt"></div><label class="frow"><span>Hodnota C:</span><input type="range" min="0" max="1000" value="450" data-r="c" aria-label="Úroveň C"></label>` + legend([['cv', 'graf f'], ['ch2', 'úroveň C'], ['mset', 'množina M (f < C)'], ['pt2', 'ξ = sup M']]) + howRead(['Posouvej úroveň C. Oranžové úseky na ose jsou body, kde je f pod C.', 'ξ je pravý konec poslední oranžové části. V něm je f(ξ) = C přesně.']),
  extrema: () => {
    const p = [mkFig(210, 170, [0, 1.2], [0, 1.25], { l: 22, r: 8, t: 10, b: 20 }), mkFig(210, 170, [0, 1.2], [0, 1.65], { l: 22, r: 8, t: 10, b: 20 }), mkFig(210, 170, [0, 1.2], [0, 1.25], { l: 22, r: 8, t: 10, b: 20 })];
    p[0].axes().path(x => .2 + 2.4 * x * (1 - x), .1, 1.1).dot(.1, .2 + 2.4 * .09, 'pt', 4).dot(1.1, .2 + 2.4 * 1.1 * -.1, 'pt', 4).dot(.5, .8, 'pt-ok', 5);
    p[1].axes().path(x => .15 / x, .1, 1.1).dot(.1, 1.5, 'hole', 5).dot(1.1, .15 / 1.1, 'pt', 4);
    p[2].axes().path(x => x < .6 ? .2 + x : NaN, .1, .6).path(x => x >= .6 ? x - .4 : NaN, .6, 1.1).dot(.6, .8, 'hole', 5).dot(.6, .2, 'pt', 4).dot(.1, .3, 'pt', 4).dot(1.1, .7, 'pt', 4);
    p.forEach(q => q.text(.1, 0, 'a', 'middle', 'lab strong', 17).text(1.1, 0, 'b', 'middle', 'lab strong', 17));
    const t = ['⟨a, b⟩ a spojitá: maximum je (zelený bod)', '(a, b⟩: hodnoty rostou k prázdnému kolečku, maximum není', 'skok: horní hodnota se nenabývá, maximum není'];
    return `<div class="ftrio">${p.map((q, i) => `<div>${q.svg()}<p class="fsub">${t[i]}</p></div>`).join('')}</div>` + howRead(['Plné kolečko je bod grafu, prázdné kolečko je bod, který na grafu chybí.', 'Jen v prvním případě (spojitost a uzavřený interval) maximum existuje.']);
  },
  derivcont: () => {
    const opt = { l: 14, r: 8, t: 10, b: 12 };
    const p = [mkFig(210, 170, [-1, 1], [-1.1, 1.1], opt), mkFig(210, 170, [-1, 1], [-1.2, 1.2], opt), mkFig(210, 170, [-1, 1], [-1.4, 1.4], opt)];
    p[0].axes().path(Math.abs, -1, 1);
    p[1].axes().path(Math.cbrt, -1, 1).line(0, -1.2, 0, 1.2, 'tg-ok');
    p[2].axes().path(x => x < 0 ? -1 : NaN, -1, -.01).path(x => x > 0 ? 1 : NaN, .01, 1).dot(0, 0, 'pt', 4).dot(0, 1, 'hole', 4.5).dot(0, -1, 'hole', 4.5);
    const t = ['|x|: spojitá, ale v 0 derivace NEEXISTUJE (hrot)', '∛x: f′(0) = +∞ a funkce JE spojitá. Zelená přímka ukazuje svislý směr grafu v 0, podle definice to ale tečna není', 'sgn x: f′(0) = +∞, ale funkce NENÍ spojitá (skok)'];
    return `<div class="ftrio">${p.map((q, i) => `<div>${q.svg()}<p class="fsub">${t[i]}</p></div>`).join('')}</div>` + howRead(['Věta 36 mluví jen o VLASTNÍ (konečné) derivaci.', 'Nevlastní derivace spojitost nezaručuje (sgn), ale ani nevylučuje (∛x).']);
  },
  inverse: () => {
    const F = mkFig(420, 320, [-2.2, 2.2], [-2.2, 2.2]), f = x => x ** 3 / 4 + x / 2;
    const inv = y => { let lo = -4, hi = 4; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; f(m) < y ? lo = m : hi = m; } return lo; };
    F.axes('x', 'y').line(-2.2, -2.2, 2.2, 2.2, 'dash').path(f, -2.2, 2.2, 'cv').path(inv, -2.2, 2.2, 'cv2').text(2.1, 2.05, 'y = x', 'end', 'lab small');
    return `<div class="fpair">${F.svg('Inverzní funkce')}</div>` + legend([['cv', 'f'], ['cv2', 'f⁻¹'], ['dash', 'osa y = x']]) + howRead(['Graf f⁻¹ je graf f převrácený podle přímky y = x.', 'Když f roste a nemá skoky, f⁻¹ taky roste a nemá skoky.']);
  },
  rolle: () => `<div class="fgi" data-fi="rolle"></div><div class="frow"><span>Posuň tečnu:</span><input type="range" min="0" max="1000" value="200" data-r="t" aria-label="Bod tečny"><button class="pill sm" data-fa="rolle-play">Přehrát</button></div><p class="fstatus" data-fo="rolle"></p>` + legend([['cv', 'graf f'], ['tg', 'tečna'], ['tg-ok', 'vodorovná tečna (f′ = 0)']]) + howRead(['f(a) = f(b): graf začíná a končí ve stejné výšce.', 'Posouvej tečnu. Na vrcholu kopce zezelená: tam je f′(ξ) = 0.']),
  lagrange: () => `<div class="fgi" data-fi="lagrange"></div><div class="frow"><span>Posuň tečnu:</span><input type="range" min="0" max="1000" value="150" data-r="t" aria-label="Bod tečny"><button class="pill sm" data-fa="lagrange-play">Přehrát</button></div><p class="fstatus" data-fo="lagrange"></p>` + legend([['cv', 'graf f'], ['ch2', 'sečna z a do b'], ['tg-ok', 'tečna rovnoběžná se sečnou']]) + howRead(['Oranžová sečna spojuje začátek a konec grafu. Její směrnice je (f(b) − f(a))/(b − a).', 'Posouvej tečnu. Tam, kde zezelená, je se sečnou rovnoběžná: to je bod ξ z věty.']),
  convex: () => {
    const F = mkFig(560, 300, [0, 4], [0, 3.2]), f = x => .35 * (x - 1.6) ** 2 + .3, x1 = .4, x2 = 1.9, x3 = 3.5;
    F.axes('x', 'y').path(f, 0, 3.8).line(x1, f(x1), x2, f(x2), 'ch1').line(x1, f(x1), x3, f(x3), 'ch2').line(x2, f(x2), x3, f(x3), 'ch3');
    const z = f(x1) + (f(x3) - f(x1)) * (x2 - x1) / (x3 - x1); F.line(x2, f(x2), x2, z, 'dash').dot(x2, z, 'pt2', 5).text(x2, z, 'z', 'start', 'lab strong', -6, 8);
    [x1, x2, x3].forEach((x, i) => { F.dot(x, f(x), 'pt', 4.5).vline(x, 'faint', `x${'₁₂₃'[i]}`); });
    return `<div class="fpair">${F.svg('Konvexní funkce')}</div>` + legend([['ch1', 'sečna x₁x₂ (s₁₂)'], ['ch2', 'sečna x₁x₃ (s₁₃)'], ['ch3', 'sečna x₂x₃ (s₂₃)']]) + howRead(['Zelená sečna je nejméně strmá, fialová nejvíc: s₁₂ ≤ s₁₃ ≤ s₂₃.', 'Bod grafu v x₂ leží pod oranžovou sečnou, v bodě z. Z toho celá nerovnost plyne.']);
  },
  inflex: () => {
    const F = mkFig(480, 300, [-2, 2], [-2, 2]), f = x => -(x ** 3) / 4 + x;
    F.axes('x', 'y').path(f, -2, 2).line(-2, -2, 2, 2, 'ch2').dot(0, 0, 'pt2', 5).text(-1.95, 1.55, 'graf NAD tečnou', 'start', 'lab').text(1.95, -1.75, 'graf POD tečnou', 'end', 'lab');
    return `<div class="fpair">${F.svg('Inflexe')}</div>` + legend([['cv', 'graf f'], ['ch2', 'tečna v inflexním bodě']]) + howRead(['V inflexním bodě graf přechází z jedné strany tečny na druhou.', 'Vlevo je f″ > 0 (miska), vpravo f″ < 0 (kopec).']);
  }
};

/* interaktivní části */
const FI = {
  sup(el, st) {
    const g = st.g ?? .5, G = 3, M0 = .8, Gp = M0 - .3 + (G - M0 + .3 - .05) * g;
    const F = mkFig(640, 190, [-4, 4], [-1.2, 1.5], { l: 14, r: 14, t: 10, b: 10 });
    F.line(-4, .6, 4, .6, 'ax').band(.45, .75, 'band', M0, G).line(G, .32, G, .88, 'cv').text(G, 1.15, 'G = sup M', 'middle', 'lab strong').text(M0, 1.15, 'M', 'start', 'lab strong');
    F.line(Gp, .32, Gp, .88, 'cv2').text(Gp, 1.15, 'G′', 'middle', 'lab strong cv2-t'); const x = Math.max(M0 + .05, (Gp + G) / 2); F.dot(x, .6, 'pt2', 6).line(x, .5, x, .2, 'dash').text(x, .02, 'x ∈ M, x > G′', 'middle', 'lab');
    F.line(-4, -.65, 4, -.65, 'ax').band(-.8, -.5, 'band', -G, -M0).line(-G, -.88, -G, -.42, 'cv').text(-G, -1.1, 'g = inf(−M) = −G', 'middle', 'lab').text((-M0 - G) / 2, -.25, '−M', 'middle', 'lab strong');
    el.innerHTML = F.svg('Supremum');
  },
  bw(el, st) {
    const N = 64, xs = [...Array(N)].map((_, i) => Math.sin((i + 1) * 2.3) * .7 + .25 * Math.cos((i + 1) * 0.71));
    const k = st.k ?? 0; let a = Math.min(...xs), b = Math.max(...xs); const sel = [0]; let last = 0;
    for (let j = 1; j <= k; j++) {
      const m = (a + b) / 2, lo = xs.filter((x, i) => i > last && x >= a && x <= m).length, hi = xs.filter((x, i) => i > last && x >= m && x <= b).length;
      if (lo >= hi) b = m; else a = m;
      const idx = xs.findIndex((x, i) => i > last && x >= a && x <= b); if (idx < 0) break; sel.push(idx); last = idx;
    }
    const F = mkFig(640, 280, [0, N + 1], [-1.05, 1.05]);
    F.band(a, b, 'band').axes('n', 'xₙ', { y0: -1.05 }).hline(a, 'cv', `a${'₁₂₃₄₅₆₇₈'[k]}`).hline(b, 'cv', `b${'₁₂₃₄₅₆₇₈'[k]}`);
    xs.forEach((x, i) => { if (!sel.includes(i)) F.dot(i + 1, x, 'pt faint', 3); });
    sel.forEach((i, j) => { F.dot(i + 1, xs[i], 'pt2', 6).text(i + 1, xs[i], `${j + 1}`, 'middle', 'lab tiny on', 4); });
    el.innerHTML = F.svg('Bolzano–Weierstrass');
    const o = el.closest('figure').querySelector('[data-fo="bw"]'); if (o) o.textContent = k ? `Interval k = ${k + 1}: šířka ${(b - a).toFixed(3)}, vybráno ${sel.length} ${sel.length === 1 ? 'člen' : sel.length < 5 ? 'členy' : 'členů'}` : 'Interval k = 1: ⟨a₁, b₁⟩ obsahuje všechny členy, vybrán je první člen';
  },
  ivt(el, st) {
    const f = x => .6 * x + .55 * Math.sin(2.6 * x) + .2, a = 0, b = 3.2, fa = f(a), fb = f(b), c = fa + .05 + (fb - fa - .1) * (st.c ?? .45);
    const F = mkFig(640, 300, [-.3, 3.5], [-.45, 2.9]); F.axes('x', 'y', { y0: -.3 }).path(f, a, b).hline(c, 'ch2', 'C');
    let xi = a, s0 = null; const N = 1400, segs = [];
    for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N; if (f(x) < c) { if (s0 == null) s0 = x; xi = x; } else if (s0 != null) { segs.push([s0, x]); s0 = null; } }
    if (s0 != null) segs.push([s0, b]);
    segs.forEach(([p, q]) => F.line(p, -.3, q, -.3, 'mset'));
    F.line(xi, -.3, xi, c, 'dash').dot(xi, c, 'pt2', 6).text(xi, -.3, 'ξ', 'middle', 'lab strong', 20).dot(a, fa, 'pt', 4).dot(b, fb, 'pt', 4).text(a, fa, 'f(a)', 'start', 'lab strong', 20, 8).text(b, fb, 'f(b)', 'end', 'lab strong', -10, -4).line(a, -.3, a, fa, 'faint').line(b, -.3, b, fb, 'faint').text(a, -.3, 'a', 'middle', 'lab strong', 20).text(b, -.3, 'b', 'middle', 'lab strong', 20);
    el.innerHTML = F.svg('Mezihodnoty');
  },
  rolle(el, st) {
    const f = x => x * (3 - x) * (1 + .35 * x) / 2.2, fp = x => ((3 - 2 * x) * (1 + .35 * x) + .35 * x * (3 - x)) / 2.2, t = .05 + 2.9 * (st.t ?? .2);
    const F = mkFig(640, 280, [-.3, 3.3], [-.35, 1.9]); F.axes('x', 'y').path(f, 0, 3).dot(0, 0, 'pt', 4.5).dot(3, 0, 'pt', 4.5).text(0, 0, 'a', 'middle', 'lab strong', 20).text(3, 0, 'b', 'middle', 'lab strong', 20);
    const s = fp(t), zero = Math.abs(s) < .06; F.line(t - .8, f(t) - .8 * s, t + .8, f(t) + .8 * s, zero ? 'tg-ok' : 'tg').dot(t, f(t), zero ? 'pt-ok' : 'pt2', 6);
    el.innerHTML = F.svg('Rolleova věta');
    const o = el.closest('figure').querySelector('[data-fo="rolle"]'); if (o) { o.textContent = zero ? `✓ Tečna je vodorovná: f′(ξ) = 0 pro ξ ≈ ${t.toFixed(2)}` : `Směrnice tečny f′(${t.toFixed(2)}) = ${s.toFixed(2)}`; o.classList.toggle('ok', zero); }
  },
  lagrange(el, st) {
    const f = x => .16 * x ** 3 - .7 * x ** 2 + 1.1 * x + .4, fp = x => .48 * x * x - 1.4 * x + 1.1, a = .1, b = 3.6, sl = (f(b) - f(a)) / (b - a), t = a + .02 + (b - a - .04) * (st.t ?? .15);
    const F = mkFig(640, 290, [-.1, 3.8], [-.15, 3.05]); F.axes('x', 'y').path(f, a, b).line(a, f(a), b, f(b), 'ch2').dot(a, f(a), 'pt', 4.5).dot(b, f(b), 'pt', 4.5).text(a, f(a), 'a', 'middle', 'lab strong', 20).text(b, f(b), 'b', 'middle', 'lab strong', -10);
    const s = fp(t), par = Math.abs(s - sl) < .04; F.line(t - .8, f(t) - .8 * s, t + .8, f(t) + .8 * s, par ? 'tg-ok' : 'tg').dot(t, f(t), par ? 'pt-ok' : 'pt3', 6);
    el.innerHTML = F.svg('Lagrangeova věta');
    const o = el.closest('figure').querySelector('[data-fo="lagrange"]'); if (o) { o.textContent = par ? `✓ Rovnoběžná: f′(ξ) = ${sl.toFixed(2)} = směrnice sečny` : `Směrnice tečny ${s.toFixed(2)}, směrnice sečny ${sl.toFixed(2)}`; o.classList.toggle('ok', par); }
  }
};
const FIG_TITLES = { demorgan: 'De Morganovo pravidlo na Vennově diagramu', sup: 'Supremum a jeho zrcadlo', dense: 'Racionální číslo v každém intervalu', unique: 'Proč nejdou dvě limity', bounded: 'Konvergentní posloupnost je omezená', order: 'Limita a nerovnost', police: 'Dva policajti', mono: 'Monotónní posloupnost a supremum', bw: 'Půlení intervalů (Bolzano–Weierstrass)', composite: 'Protipříklad k limitě složené funkce', ivt: 'Bolzanova věta: f nabývá každé hodnoty mezi f(a) a f(b)', extrema: 'Kdy funkce nabývá maxima', derivcont: 'Derivace a spojitost', inverse: 'Graf inverzní funkce', rolle: 'Rolleova věta', lagrange: 'Lagrangeova věta', convex: 'Směrnice sečen u konvexní funkce', inflex: 'Inflexní bod' };
const figState = new WeakMap();
function figHTML(key) { return FIGS[key] ? `<figure class="pfig" data-fig="${key}"><span class="lbl">Obrázek · ${FIG_TITLES[key] || ''}</span>${FIGS[key]()}</figure>` : ''; }
function initFigs(root) {
  root.querySelectorAll('figure.pfig').forEach(fig => {
    const box = fig.querySelector('.fgi'); if (!box) return;
    const key = box.dataset.fi, st = { k: 0 }; figState.set(fig, st);
    fig.querySelectorAll('input[type=range]').forEach(r => { st[r.dataset.r] = r.value / 1000; r.addEventListener('input', () => { st[r.dataset.r] = r.value / 1000; FI[key](box, st); }); });
    FI[key](box, st);
  });
}
const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fa]'); if (!b) return;
  const fig = b.closest('figure'), st = figState.get(fig), box = fig.querySelector('.fgi'), key = box.dataset.fi;
  const act = b.dataset.fa;
  if (act === 'bw-step') { st.k = Math.min((st.k || 0) + 1, 7); FI.bw(box, st); if (st.k === 7) b.disabled = true; }
  else if (act === 'bw-reset') { st.k = 0; FI.bw(box, st); fig.querySelector('[data-fa="bw-step"]').disabled = false; }
  else if (act.endsWith('-play')) {
    if (st.anim) { cancelAnimationFrame(st.anim); st.anim = null; b.textContent = 'Přehrát'; return; }
    const r = fig.querySelector('input[type=range]'); b.textContent = 'Zastavit';
    if (reduceMotion()) { st.t = .5; r.value = 500; FI[key](box, st); b.textContent = 'Přehrát'; return; }
    let t0 = null; const step = ts => { if (!document.body.contains(fig)) return; t0 ??= ts; const p = ((ts - t0) / 7000) % 1; st.t = p < .5 ? p * 2 : 2 - p * 2; r.value = Math.round(st.t * 1000); FI[key](box, st); st.anim = requestAnimationFrame(step); };
    st.anim = requestAnimationFrame(step);
  }
});

