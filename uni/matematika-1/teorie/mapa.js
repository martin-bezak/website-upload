/* Mapa důkazů: co se v kterém důkazu používá. Vypsané z kroků důkazů v dukazy.js; při změně důkazu uprav i tady.
   use   = krok důkazu větu přímo použije
   tacit = krok potřebuje fakt z této věty, ale nejmenuje ji
   like  = podobná myšlenka, NENÍ to závislost
   s     = kratší název, aby se vešel do rámečku. Pořadí: každá věta stojí až za vším, co používá. */
const MAPA = [
  { id: 'ax', s: 'Existence infima' },
  { id: 't1' },
  { id: 'cauchy' },
  { id: 'sqrt2' },
  { id: 'binom' },
  { id: 't2' },
  { id: 't3', use: { ax: 'Supremum M se dostane jako −inf(−M).' } },
  { id: 'l4', use: { ax: 'Levý krajní bod je inf M.', t3: 'Pravý krajní bod je sup M.' } },
  { id: 'v5', use: { t3: 'Bere se supremum množiny celých čísel ≤ r.', ax: 'Neprázdnost té množiny: jinak by ℤ mělo infimum, a to vede ke sporu.' } },
  { id: 'v6', use: { v5: 'n = max{1, [x] + 1}.' } },
  { id: 'v7', use: { ax: 'Odmocnina je infimum množiny všech z ≥ 0 se zⁿ ≥ x.', l4: 'Ta množina je interval.', t2: 'Bod (vi): z y₁ < y₂ plyne y₁ⁿ < y₂ⁿ. Dá i jednoznačnost.' } },
  { id: 'v8', use: { v6: 'Volba n > 1/(b − a).', v5: 'Čitatel [na] + 1.', sqrt2: 'Bod s = r + (r′ − r)/√2 nemůže být racionální.' }, tacit: { v7: 'Že reálné číslo √2 vůbec existuje.', t2: 'Bod (vi): √2 > 1, takže s leží pod r′.' } },
  { id: 'v10', s: 'Omezenost konvergentní posl.' },
  { id: 'v9', use: { v10: 'Vlastní limita a zároveň ±∞ nejde. Větu 10 smíš použít, její důkaz jednoznačnost nepotřebuje.' } },
  { id: 'v11' },
  { id: 'v12', use: { v10: 'U součinu se |bₙ| odhadne konstantou.' } },
  { id: 'v13' },
  { id: 'v14' },
  { id: 'v15', like: ['v15p'] },
  { id: 'v12p', use: { v12: 'Konečné případy a závěr u podílu.' } },
  { id: 'v16' },
  { id: 'v15p' },
  { id: 'nn', use: { binom: 'Z rozvoje (1 + uₙ)ⁿ se nechá jen člen k = 2.', v15: 'uₙ je sevřená mezi 0 a √(2/(n − 1)).' }, tacit: { v7: 'Že n-tá odmocnina existuje.', t2: 'Bod (vi): odmocnina zachovává nerovnost.', v6: 'Existuje n větší než 1 + 2/ε².' } },
  { id: 'l17', use: { v15: 'G − 1/n < xₙ ≤ G dá xₙ → G.', v15p: 'Pro G = +∞: xₙ > n dá xₙ → +∞.' }, tacit: { v6: '1/n → 0.' } },
  { id: 'v18', use: { t3: 'Omezená neklesající posloupnost má supremum a to je její limita.' } },
  { id: 'v19', use: { v18: 'Krajní body půlených intervalů mají limity α, β.', v12: 'β − α = lim(bₖ − aₖ) = 0.', v15: 'Vybraná posloupnost je sevřená mezi aₖ a bₖ.' }, tacit: { v6: 'Délky intervalů (B − A)/2ᵏ⁻¹ jdou k nule.' } },
  { id: 'v20', like: ['v9'] },
  { id: 'v21', like: ['v10'] },
  { id: 'v22', use: { v21: 'U součinu je g na okolí omezená.' }, like: ['v12', 'v12p'] },
  { id: 'd22', s: 'Spojitost a aritmetika', use: { v22: 'Limita součtu, součinu a podílu je rovna hodnotě v bodě c.' } },
  { id: 'v23', like: ['v16'] },
  { id: 'v24', s: 'Uspořádání a policajti (funkce)', like: ['v14', 'v15', 'v15p'] },
  { id: 'v25' },
  { id: 'v26', s: 'Jednostr. limita složené funkce', like: ['v25'] },
  { id: 'd25', s: 'Spojitost složené funkce', use: { v25: 'Plyne z ní s podmínkou (S). V krajních bodech intervalu jde o jednostrannou verzi.' } },
  { id: 'v27' },
  { id: 'v28', tacit: { ax: 'Že existuje infimum hodnot.', t3: 'Že existuje supremum hodnot.' }, like: ['v18'] },
  { id: 'v29', s: 'Bolzano: mezihodnoty', use: { t3: 'ξ je supremum bodů, kde je f < C.' } },
  { id: 'v30', s: 'Obraz intervalu', use: { l4: 'Stačí ověřit, že f(J) nemá díry.', v29: 'Každá hodnota mezi dvěma hodnotami se nabývá.' } },
  { id: 'heine-sp', use: { v15: 'c − 1/n < xₙ < c + 1/n dá xₙ → c.' }, tacit: { v6: '1/n → 0.' }, like: ['v27'] },
  { id: 'v31', use: { l17: 'Existují hodnoty yₙ → sup f.', v19: 'Z bodů xₙ se vybere konvergentní xₙₖ → x*.', v14: 'x* zůstane v ⟨a, b⟩.', v27: 'Ze spojitosti f(xₙₖ) → f(x*).', v11: 'Vybraná yₙₖ má stejnou limitu jako yₙ.', v9: 'Limita je jediná, takže f(x*) = sup f.' }, tacit: { t3: 'Že omezená množina hodnot má supremum.' } },
  { id: 'd32', use: { v31: 'Hodnoty leží mezi minimem a maximem.' } },
  { id: 'v33', use: { v30: 'f(J) je interval.' } },
  { id: 'v34', s: 'Logaritmus', note: 'Existence a jednoznačnost logaritmu se tu nedokazuje. Důkaz odvozuje jeho další vlastnosti z (L1)–(L4).', use: { v28: 'Limity v 0+ a +∞ existují.', v22: 'Spojitost v bodě 1 z (L4).', v25: 'Spojitost v obecném c přes log(x/c).', v30: 'Obor hodnot je interval, tedy celé ℝ.' }, tacit: { v6: 'n · log 2 není shora omezené.' } },
  { id: 'exp', s: 'Exponenciála', use: { v34: 'exp je inverze k log. Vlastnosti se převádějí na logaritmus.', v33: 'Inverze je spojitá a rostoucí.', v28: 'Limity v ±∞.', v25: 'Do (L4) se dosadí exp x, podmínka (P).', v22: 'Převrácení limity (exp x − 1)/x.' } },
  { id: 'v35', s: 'Sinus a číslo π' },
  { id: 'v36', use: { v22: 'Limita součinu: f′(x₀) · 0 = 0.' } },
  { id: 'v37', use: { v36: 'g je v x₀ spojitá (součin a podíl).', v22: 'Limitní přechod ve všech čtyřech bodech.', v24: 'U podílu je g blízko x₀ nenulová.' } },
  { id: 'v38', use: { v36: 'g je v x₀ spojitá, takže g(x) → y₀.', v25: 'F(g(x)) → f′(y₀), podmínka (S).', v22: 'Limita součinu.' } },
  { id: 'v39', use: { v33: 'f⁻¹ je spojitá, takže f⁻¹(y) → x₀.', v25: 'Limita h(f⁻¹(y)), podmínka (P).', v22: 'Limita převráceného podílu.' } },
  { id: 'v40', s: 'Nutná podmínka extrému', use: { v24: 'Je-li f′(x₀) > 0, je i rozdílový podíl blízko x₀ kladný.' } },
  { id: 'v41', use: { v31: 'f nabývá na ⟨a, b⟩ maxima a minima.', v40: 'Ve vnitřním bodě extrému je f′ = 0.' } },
  { id: 'v42', s: 'Lagrangeova věta', use: { v41: 'Použije se na F = f minus sečna.', v37: 'Výpočet F′, i pro nevlastní f′.' }, tacit: { d22: 'F je spojitá jako rozdíl spojitých funkcí.' } },
  { id: 'v43', s: 'Znaménko f′ a monotonie', use: { v42: '(f(x₂) − f(x₁))/(x₂ − x₁) = f′(ξ).' } },
  { id: 'v44', s: 'Jednostranná derivace', use: { v42: 'Na ⟨a, x⟩: rozdílový podíl je f′(ξ).', v36: 'f je napravo od a spojitá, takže Lagrange smí být použit.' } },
  { id: 'v45' },
  { id: 'l46', s: 'Konvexita přes směrnice' },
  { id: 'v47', s: 'f″ ≥ 0 ⇒ konvexní', use: { v36: 'f i f′ jsou spojité.', v43: 'f″ ≥ 0, takže f′ neklesá.', v42: 'Směrnice sečen jsou f′(ξ) a f′(η).', l46: 'Nerovnost směrnic znamená konvexitu.' } },
  { id: 'v48', use: { v24: 'Podíl pro f″(x₀) > 0 je blízko x₀ kladný.', v42: 'Graf leží z obou stran nad tečnou.', v36: 'f je na okolí x₀ spojitá.' } },
  { id: 'v49', s: 'Postačující podm. inflexe', use: { v43: 'f′ vlevo roste a vpravo klesá.', v42: 'Porovnání grafu s tečnou na obou stranách.' }, tacit: { v36: 'f je spojitá, aby šel použít Lagrange.' } },
  { id: 't50', use: { v22: 'Limity f(x)/x a f(x) − kx.' } }
];

/* Kreslení mapy. view = okno s mapou, info = panel; o = { node(id), sel, pos, onSel(id), onPos(pos) } z app.js,
   node(id) vrací { no, name, ch, href, open, nop, kind, kindName }, pos = { k: zvětšení, x, y: posun mapy }. */
function mapaInit(view, info, tools, chapters, o) {
  const NS = 'http://www.w3.org/2000/svg', W = 148, H = 84, GX = 16, GY = 44, HEAD = 76, PAD = 20, WIDTH = 1300, MAX = 2;
  const by = {}, N = MAPA.map(m => by[m.id] = Object.assign({}, m, o.node(m.id)));
  const E = N.flatMap(n => [['use', false], ['tacit', true]].flatMap(([k, tacit]) => Object.entries(n[k] || {}).map(([from, why]) => ({ from, to: n.id, why, tacit }))));
  const into = id => E.filter(e => e.to === id), out = id => E.filter(e => e.from === id);
  const reach = (id, step) => { const seen = new Set(), todo = [id]; while (todo.length) step(todo.pop()).forEach(x => { if (!seen.has(x)) { seen.add(x); todo.push(x); } }); return seen; };
  const ups = id => reach(id, x => into(x).map(e => e.from)), downs = id => reach(id, x => out(x).map(e => e.to));
  /* řádek v kapitole = délka nejdelšího řetězce v téže kapitole, takže šipky vedou vždy dolů */
  const depth = {}, dep = id => depth[id] ??= Math.max(-1, ...into(id).filter(e => by[e.from].ch === by[id].ch).map(e => dep(e.from))) + 1;
  N.forEach(n => dep(n.id));
  const lone = n => !into(n.id).length && !out(n.id).length;
  /* zkratka do rámečku, když je mapa oddálená */
  const SHORT = { ax: 'inf', cauchy: 'Cauchy', sqrt2: '√2', binom: 'binom', nn: 'ⁿ√n', 'heine-sp': 'Heine', exp: 'exp', d22: 'D 22', d25: 'D 25' };
  const short = n => SHORT[n.id] || n.no.replace(/^Věta /, '').replace(/^(.)\S* /, '$1 ');
  let sel = by[o.sel] ? o.sel : null, height = 0, more = null; const box = {}, ends = [];
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  view.innerHTML = '<div class="mstage"></div>';
  const root = view.firstChild;

  function draw() {
    const per = Math.floor((WIDTH + GX) / (W + GX)), pos = {}, heads = [];
    let y = 0;
    const rows = (items, gap) => {
      const n = Math.ceil(items.length / Math.ceil(items.length / per));
      for (let i = 0; i < items.length; i += n) {
        const r = items.slice(i, i + n), step = Math.min(WIDTH / r.length, W + 56), x0 = (WIDTH - step * r.length) / 2;
        r.forEach((m, j) => { box[m.id] = pos[m.id] = { x: x0 + step * j + (step - W) / 2, y }; }); y += H + gap;
      }
    };
    const head = t => { heads.push([t, y]); y += HEAD; };
    /* pořadí v řádku podle průměrné polohy předchůdců, aby se šipky méně křížily */
    const key = n => { const p = into(n.id).map(e => pos[e.from]).filter(Boolean); return p.length ? p.reduce((s, q) => s + q.x, 0) / p.length : WIDTH / 2; };
    for (const ch in chapters) {
      const all = N.filter(n => n.ch === ch && !lone(n)); head(chapters[ch]);
      for (let d = 0; all.some(n => depth[n.id] === d); d++) rows(all.filter(n => depth[n.id] === d).sort((a, b) => key(a) - key(b)), GY);
    }
    head('Stojí samostatně'); rows(N.filter(lone), GX);
    height = y; root.style.width = WIDTH + 'px'; root.style.height = y + 'px';
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', WIDTH); svg.setAttribute('height', y); svg.setAttribute('aria-hidden', 'true');
    E.forEach(e => {
      const a = pos[e.from], b = pos[e.to], x1 = a.x + W / 2, y1 = a.y + H, x2 = b.x + W / 2, y2 = b.y, m = Math.min(60, (y2 - y1) / 2);
      e.el = document.createElementNS(NS, 'path');
      e.el.setAttribute('d', `M${x1} ${y1}C${x1} ${y1 + m} ${x2} ${y2 - m} ${x2} ${y2 - 5}M${x2 - 4} ${y2 - 7}L${x2} ${y2 - 1}L${x2 + 4} ${y2 - 7}`); svg.append(e.el);
    });
    root.append(svg);
    heads.forEach(([, top], i) => { if (i) ends.push(top); }); ends.push(y);
    heads.forEach(([t, top]) => { const h = document.createElement('h2'); h.className = 'mch'; h.append(document.createElement('span')); h.firstChild.textContent = t; h.style.top = top + 'px'; root.append(h); });
    N.forEach(n => {
      const a = n.el = document.createElement('a'); a.href = n.href; a.dataset.id = n.id; a.draggable = false; a.title = `${n.no}: ${n.name}`;
      a.style.cssText = `left:${pos[n.id].x}px;top:${pos[n.id].y}px;width:${W}px;height:${H}px`;
      a.innerHTML = `<span class="no">${n.no}</span><b>${n.s || n.name}</b><span class="mk">${n.kindName}</span><span class="far" aria-hidden="true">${short(n)}</span>`; root.append(a);
    });
  }

  function paint() {
    const U = sel ? ups(sel) : new Set(), D = sel ? downs(sel) : new Set();
    root.classList.toggle('picked', !!sel);
    N.forEach(n => { n.el.className = `mn k-${n.kind}` + (n.id === sel ? ' sel' : U.has(n.id) ? ' up' : D.has(n.id) ? ' down' : ''); });
    E.forEach(e => {
      const u = (e.to === sel || U.has(e.to)) && U.has(e.from), d = (e.from === sel || D.has(e.from)) && D.has(e.to);
      e.el.setAttribute('class', 'e' + (e.tacit ? ' t' : '') + (u ? ' up' : d ? ' down' : '') + (e.to === sel || e.from === sel ? ' near' : ''));
    });
  }

  const link = id => `<a href="${by[id].href}" data-go="${id}">${by[id].no}: ${by[id].name}</a> <span class="mk k-${by[id].kind}">${by[id].kindName}</span>`;
  const list = (es, end) => `<ul>${es.map(e => `<li>${link(e[end])}<p class="why">${e.why}${e.tacit ? ' (V důkazu to není výslovně uvedené.)' : ''}</p></li>`).join('')}</ul>`;
  const plain = a => `<ul>${a.map(x => `<li>${link(x)}</li>`).join('')}</ul>`;
  const live = info.parentNode.querySelector('.mlive');
  function panel() {
    info.classList.toggle('open', !!sel);
    if (!sel) { info.innerHTML = '<h2>Vyber větu</h2><p>Klikni na větu v mapě: <b class="m-up">modře</b> uvidíš, na čem stojí, <b class="m-down">oranžově</b>, co stojí na ní. Druhým kliknutím otevřeš důkaz.</p><ul class="mlines"><li><svg width="36" height="8" aria-hidden="true"><path d="M0 4H36"/></svg>důkaz větu přímo použije</li><li><svg width="36" height="8" aria-hidden="true"><path class="t" d="M0 4H36"/></svg>použije ji, ale výslovně ji neuvádí</li></ul><p class="why">Mapu posouvej tažením nebo kolečkem. Přibližuj dvěma prsty, nebo kolečkem s Ctrl či ⌘.</p><p class="why">Z klávesnice: Enter větu vybere, druhý Enter otevře důkaz. Šipka vpravo přejde do tohoto panelu, Esc zpět.</p>'; live.textContent = ''; return; }
    const n = by[sel], i = into(sel), u = out(sel), U = ups(sel), like = [...(n.like || []), ...N.filter(m => (m.like || []).includes(sel)).map(m => m.id)];
    info.innerHTML = `<div class="row"><span class="mk k-${n.kind}">${n.kindName}</span><span class="spacer"></span><button type="button" data-close>Zavřít</button></div><h2>${n.no}: ${n.name}</h2>
      <a class="btn primary" href="${n.href}">${n.open}</a>${n.note ? `<p>${n.note}</p>` : ''}
      ${i.length ? `<h3 class="up">${n.nop ? 'Z čeho plyne' : 'V důkazu se použije'}</h3>${list(i, 'from')}` : n.id === 'ax' ? '<p>Každá neprázdná zdola omezená množina reálných čísel má infimum. Je to axiom, nedokazuje se.</p>' : n.nop ? '<p>Tady se uvádí bez důkazu.</p>' : '<p>Důkaz nepotřebuje žádnou jinou větu z mapy, stačí definice, axiomy a běžné úpravy.</p>'}
      ${u.length ? `<h3 class="down">Použije se v důkazu</h3>${list(u, 'to')}` : '<p>Žádný další důkaz v mapě ji nepoužívá.</p>'}
      ${like.length ? `<h3>Podobný důkaz, ale ne závislost</h3>${plain(like)}` : ''}
      ${U.size > i.length ? `<h3>Celý řetězec pod ní (${U.size})</h3><p>Každý důkaz používá jen to, co je v seznamu výš.</p>${plain(N.filter(m => U.has(m.id)).map(m => m.id))}` : ''}`;
    live.textContent = `${n.no}: ${n.name}. V důkazu se použije: ${i.length}, sama se použije: ${u.length}. Šipka vpravo otevře panel.`; info.scrollTop = 0;
  }
  const pick = id => { if (id === sel) return; sel = id; o.onSel(id); paint(); panel(); };

  /* ---------- kamera ----------
     Mapa se posouvá a zvětšuje jen přes transform (kreslí grafická karta); za pohybu se nic nepřeměřuje ani nepřekresluje. */
  const cam = { k: 1, x: 0, y: 0 };
  let vw = 0, vh = 0, raf = 0, step = null, last = 0, goal = 0, idle = 0, far = null;
  const fixed = () => getComputedStyle(info).position === 'absolute';
  /* na telefonu je dole přes mapu panel, viditelná výška je menší */
  const measure = () => {
    vw = view.clientWidth; vh = view.clientHeight; if (!sel || !fixed()) return;
    if (info.offsetWidth < vw * .7) vw -= info.offsetWidth; else vh -= info.offsetHeight; /* naležato je panel vpravo */
  };
  const fitK = () => Math.min((view.clientWidth - 2 * PAD) / WIDTH, (view.clientHeight - 2 * PAD) / height);
  const clampK = k => Math.max(Math.min(fitK(), MAX), Math.min(MAX, k));
  const axis = (p, size, room) => size + 2 * PAD <= room ? (room - size) / 2 : Math.min(PAD, Math.max(room - size - PAD, p));
  const strict = c => ({ k: c.k, x: axis(c.x, WIDTH * c.k, vw), y: axis(c.y, height * c.k, vh) });
  /* bod pod kurzorem má při přibližování zůstat na místě, i když tím mapa přesáhne okraj; střed okna ale vždy zakrývá */
  const loose = c => ({ k: c.k, x: Math.min(vw / 2, Math.max(vw / 2 - WIDTH * c.k, c.x)), y: Math.min(vh / 2, Math.max(vh / 2 - height * c.k, c.y)) });
  /* posun přesah nezvětší a oddalování ho plynule stáhne na nulu, takže mapa nikdy neposkočí */
  function clamp(c) {
    if (c.k > cam.k + 1e-6) return loose(c);
    const s = strict(c), was = strict(cam), min = fitK(), q = c.k < cam.k - 1e-6 ? Math.max(0, (c.k - min) / (cam.k - min)) : 1;
    const lim = (p, s, over) => s + (over > 0 ? Math.max(0, Math.min(over * q, p - s)) : Math.min(0, Math.max(over * q, p - s)));
    return { k: c.k, x: lim(c.x, s.x, cam.x - was.x), y: lim(c.y, s.y, cam.y - was.y) };
  }
  /* za pohybu drží karta hotový obrázek (will-change), v klidu se překreslí ostře; při velkém přiblížení jednou i cestou */
  let sharp = 1;
  function put(moving) {
    if (moving && (cam.k > sharp * 2 || cam.k < sharp / 2.5)) moving = false;
    if (!moving) sharp = cam.k;
    root.style.willChange = moving ? 'transform' : 'auto';
    root.style.transform = moving ? `translate3d(${cam.x}px,${cam.y}px,0) scale(${cam.k})` : `translate(${Math.round(cam.x)}px,${Math.round(cam.y)}px) scale(${cam.k})`;
  }
  function set(c) { apply(clamp(c)); }
  function apply(c) {
    Object.assign(cam, c); put(true);
    /* dole mapa pokračuje: okraj se rozplyne */
    const m = cam.y + height * cam.k > view.clientHeight + 1; if (m !== more) { more = m; view.classList.toggle('more', m); }
    /* oddálená mapa ukazuje jen čísla; dvě hranice, aby na pomezí neblikala */
    const f = cam.k < (far ? .56 : .5); if (f !== far) { far = f; root.classList.toggle('isfar', f); }
    clearTimeout(idle); idle = setTimeout(rest, 160);
  }
  function rest() {
    if (!view.isConnected) return; if (step) { idle = setTimeout(rest, 160); return; }
    put(false); o.onPos(where());
    tools.querySelector('[data-z="out"]').disabled = cam.k <= clampK(0) + .001; tools.querySelector('[data-z="in"]').disabled = cam.k >= MAX - .001;
  }
  const where = () => ({ k: cam.k, x: cam.x, y: cam.y });
  function stop() { cancelAnimationFrame(raf); step = null; goal = 0; }
  /* fn(dt) se volá každý snímek, dokud nevrátí false */
  function run(fn) {
    /* běžící animace drží čas dál: kolečko chodí těsně před snímkem a nulové dt by pohyb zastavilo */
    const live = !!step; stop(); step = fn; if (!live) last = performance.now();
    const tick = t => { if (!view.isConnected) return stop(); const dt = Math.min(50, Math.max(0, t - last)); last = t; if (step(dt) === false) { stop(); return; } raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }
  /* plynulý přesun na jiné místo a zvětšení */
  function fly(to, ms = 380) {
    const a = where(), zoom = Math.abs(Math.log(to.k / a.k)) > .001; let t = 0;
    if (!zoom && Math.hypot(to.x - a.x, to.y - a.y) < 1) { stop(); return apply(to); }
    if (calm()) { stop(); return apply(to); }
    run(dt => {
      t = Math.min(1, t + dt / ms); const q = 1 - Math.pow(1 - t, 4), k = zoom ? a.k * Math.pow(to.k / a.k, q) : a.k, s = zoom ? (k - a.k) / (to.k - a.k) : q;
      apply({ k, x: a.x + (to.x - a.x) * s, y: a.y + (to.y - a.y) * s }); return t < 1;
    });
  }
  const zoomed = (k, sx, sy) => ({ k, x: sx - (sx - cam.x) / cam.k * k, y: sy - (sy - cam.y) / cam.k * k });
  /* zvětšení kolečkem: cíl se mění hned, mapa ho plynule dohání a bod pod kurzorem drží na místě */
  function zoomBy(f, sx, sy) {
    const g = clampK((goal || cam.k) * f); if (calm()) { stop(); return set(zoomed(g, sx, sy)); }
    run(dt => { const d = Math.log(goal / cam.k), done = Math.abs(d) < .002; set(zoomed(done ? goal : cam.k * Math.exp(d * (1 - Math.exp(-dt / 45))), sx, sy)); return !done; });
    goal = g;
  }
  const area = id => { const b = box[id]; return { l: cam.x + b.x * cam.k, t: cam.y + b.y * cam.k, r: cam.x + (b.x + W) * cam.k, b: cam.y + (b.y + H) * cam.k }; };
  const inView = a => a.l >= 0 && a.t >= 0 && a.r <= vw && a.b <= vh;
  /* věta mimo obraz: dojet na ni */
  function show(id) { measure(); if (inView(area(id))) return; const b = box[id], k = cam.k; fly(strict({ k, x: vw / 2 - (b.x + W / 2) * k, y: vh / 2 - (b.y + H / 2) * k })); }
  tools.addEventListener('click', e => {
    const b = e.target.closest('[data-z]'); if (!b) return; measure();
    if (b.dataset.z === 'all') return fly(strict({ k: clampK(0), x: 0, y: 0 }), 500);
    const a = sel && area(sel), at = a && inView(a) ? [(a.l + a.r) / 2, (a.t + a.b) / 2] : [vw / 2, vh / 2];
    const z = clampK((goal || cam.k) * (b.dataset.z === 'in' ? 1.5 : 1 / 1.5)); fly(clamp(zoomed(z, ...at))); goal = z;
  });

  /* ---------- kolečko a trackpad: posun vždy hýbe mapou, dva prsty od sebe (nebo Ctrl/⌘) přibližují ---------- */
  const local = e => { const r = view.getBoundingClientRect(); return [e.clientX - r.left - view.clientLeft, e.clientY - r.top - view.clientTop]; };
  let wx = 0, wy = 0, smooth = -1e9;
  view.addEventListener('wheel', e => {
    e.preventDefault(); if (touches.size) return;
    const u = e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? vh : 1; let dx = e.deltaX * u, dy = e.deltaY * u;
    if (e.ctrlKey || e.metaKey) return zoomBy(Math.exp(-Math.max(-30, Math.min(30, dy)) * .012), ...local(e));
    if (e.shiftKey && !dx) { dx = dy; dy = 0; }
    /* kolečko myši skáče po velkých krocích, proto se dojíždí; trackpad je plynulý sám */
    const notch = e.deltaMode !== 0 || (e.timeStamp - smooth > 250 && !e.deltaX && Math.abs(e.deltaY) >= 50 && Math.abs(e.wheelDeltaY || 0) % 120 === 0);
    if (!step || step.kind !== 'wheel') wx = wy = 0;
    wx += dx; wy += dy;
    if (!notch || calm()) { smooth = e.timeStamp; stop(); const x = cam.x - wx, y = cam.y - wy; wx = wy = 0; return set({ k: cam.k, x, y }); }
    const fn = dt => { const q = 1 - Math.exp(-dt / 60), ax = wx * q, ay = wy * q; wx -= ax; wy -= ay; set({ k: cam.k, x: cam.x - ax, y: cam.y - ay }); return Math.hypot(wx, wy) > .5; };
    fn.kind = 'wheel'; run(fn);
  }, { passive: false });
  /* Safari na Macu posílá roztažení prstů jako vlastní gesto */
  let gk = 1;
  view.addEventListener('gesturestart', e => { e.preventDefault(); if (!touches.size) { stop(); gk = cam.k; } });
  view.addEventListener('gesturechange', e => { e.preventDefault(); if (!touches.size) set(zoomed(clampK(gk * e.scale), ...local(e))); });

  /* ---------- tažení myší a prsty, s dojezdem ---------- */
  const touches = new Map();
  let dragged = false, moved = 0, vx = 0, vy = 0, tm = 0, grab = null;
  const hold = () => {
    const p = [...touches.values()], n = p.length; if (!n) return null;
    const c = { n, x: p.reduce((s, q) => s + q.x, 0) / n, y: p.reduce((s, q) => s + q.y, 0) / n };
    c.d = n > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0; return c;
  };
  const move = e => {
    const p = touches.get(e.pointerId); if (!p) return;
    if (e.pointerType === 'mouse' && !e.buttons) return up(e); /* puštění tlačítka se ztratilo, třeba v nabídce systému */
    [p.x, p.y] = local(e); const c = hold(), dx = c.x - grab.x, dy = c.y - grab.y;
    moved += Math.hypot(dx, dy) + Math.abs(c.d - grab.d);
    if (!dragged) { if (moved < 6) { grab = c; return; } dragged = true; view.classList.add('drag'); }
    const k = c.d && grab.d ? clampK(cam.k * c.d / grab.d) : cam.k, z = zoomed(k, grab.x, grab.y);
    set({ k, x: z.x + dx, y: z.y + dy });
    const dt = Math.max(1, e.timeStamp - tm); tm = e.timeStamp; const q = Math.min(1, dt / 40); vx += (dx / dt - vx) * q; vy += (dy / dt - vy) * q; if (c.n > 1) vx = vy = 0;
    grab = c;
  };
  const up = e => {
    if (e.type === 'blur') touches.clear(); else if (!touches.delete(e.pointerId)) return;
    grab = hold(); if (touches.size) { vx = vy = 0; return; }
    ['pointermove', 'pointerup', 'pointercancel', 'blur'].forEach((n, i) => window.removeEventListener(n, i ? up : move));
    view.classList.remove('drag'); setTimeout(() => { if (!touches.size) dragged = false; });
    const v = Math.hypot(vx, vy); if (v > 3) { vx *= 3 / v; vy *= 3 / v; }
    if (dragged && !calm() && e.timeStamp - tm < 60 && Math.hypot(vx, vy) > .15) run(dt => { const q = Math.exp(-dt / 280), x = cam.x, y = cam.y; set({ k: cam.k, x: x + vx * dt, y: y + vy * dt }); vx *= q; vy *= q; return Math.hypot(vx, vy) > .02 && (cam.x !== x || cam.y !== y); });
  };
  view.addEventListener('dragstart', e => e.preventDefault());
  view.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && (e.button || e.ctrlKey)) return;
    stop(); measure();
    if (!touches.size) { dragged = false; moved = 0; ['pointermove', 'pointerup', 'pointercancel', 'blur'].forEach((n, i) => window.addEventListener(n, i ? up : move)); }
    const [x, y] = local(e); touches.set(e.pointerId, { x, y }); grab = hold(); vx = vy = 0; tm = e.timeStamp;
  });

  /* ---------- výběr: první kliknutí ukáže souvislosti, druhé otevře důkaz ---------- */
  const plainClick = e => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
  const choose = id => { pick(id); measure(); if (id) show(id); else fly(strict(cam)); };
  view.addEventListener('click', e => {
    if (dragged) { dragged = false; e.preventDefault(); return; }
    const a = e.target.closest('.mn'); if (!a) return choose(null);
    if (!plainClick(e)) return;
    if (a.dataset.id !== sel) { e.preventDefault(); choose(a.dataset.id); } else o.onOpen();
  });
  const toNode = id => by[id].el.focus({ preventScroll: true });
  /* Tab na větu mimo obraz: dojet na ni; prohlížeč sám posouvat nesmí */
  let quiet = true; setTimeout(() => { quiet = false; }); /* návrat z důkazu vrací fokus, mapa má zůstat, kde byla */
  view.addEventListener('focusin', e => { const a = e.target.closest('.mn'); if (a && !quiet && !touches.size && a.matches(':focus-visible')) show(a.dataset.id); });
  view.addEventListener('scroll', () => { view.scrollLeft = view.scrollTop = 0; });
  view.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && sel && e.target.closest('.mn')) { e.preventDefault(); info.querySelector('.btn').focus({ preventScroll: true }); } });
  info.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) { const s = sel; choose(null); toNode(s); return; }
    const a = e.target.closest('a'); if (!a || !plainClick(e)) return;
    if (!a.dataset.go) return o.onOpen();
    e.preventDefault(); choose(a.dataset.go); info.querySelector('.btn').focus({ preventScroll: true });
  });

  /* na začátku je vidět celá první kapitola (nebo víc, když se vejdou čitelně) a okno končí na hranici kapitoly */
  function startK() {
    const fit = ends.map(y => { const w = Math.max(...Object.values(box).filter(b => b.y < y).map(b => 2 * Math.max(WIDTH / 2 - b.x, b.x + W - WIDTH / 2))); return [Math.min(1, (vw - 2 * PAD) / w), (vh - PAD) / y]; });
    const whole = fit.filter(([w, h]) => h >= .6 && h <= w).pop(); return whole ? whole[1] : Math.max(.56, Math.min(...fit[0]));
  }
  draw(); paint(); panel(); measure();
  const p = o.pos;
  if (p && p.k > 0 && isFinite(p.x) && isFinite(p.y)) apply(loose({ k: clampK(p.k), x: p.x, y: p.y }));
  else { const k = clampK(startK()); apply(strict({ k, x: (vw - WIDTH * k) / 2, y: PAD })); }
  put(false);
  const ro = new ResizeObserver(() => { if (!view.isConnected) return ro.disconnect(); measure(); if (!step) apply(loose({ k: clampK(cam.k), x: cam.x, y: cam.y })); }); ro.observe(view);
  return { where, esc: () => { if (sel && info.contains(document.activeElement)) toNode(sel); else choose(null); } };
}
