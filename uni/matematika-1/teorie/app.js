/* Teorie k ústní zkoušce: router, důkazy, kartičky, náhodná ústní, bonusy. Data jsou v ostatních souborech složky. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $('#main');
  const KEY = 'm1-teorie-v1';
  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } };
  const EMPTY = () => ({ alt: {}, known: {}, hist: [], exam: null, bonus: {}, cards: { mode: 'seq', pos: {} } });
  const S = Object.assign(EMPTY(), load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ---------- data ---------- */
  const DEFS = DEF_GROUPS.flatMap(([g, list]) => list.map(d => Object.assign(d, { g })));
  const byId = Object.fromEntries(PROOFS.map(p => [p.id, p]));
  const keyById = Object.fromEntries(KEYS.map(k => [k.id, k])), defById = Object.fromEntries(DEFS.map(k => [k.id, k]));
  const bonusById = Object.fromEntries(BONUSY.map(b => [b.id, b]));
  const AI_B = BONUSY.filter(b => !b.official);
  const KIND = {}; Object.entries(REQ).forEach(([k, l]) => l.forEach(([id]) => { KIND[id] = k; }));
  const KIND_NAME = { L: 'lehčí důkaz', T: 'těžší důkaz', B: 'jen znění', X: 'mimo seznam' };
  const kind = id => KIND[id] || 'X';
  /* věty bez důkazu mají společný záznam s kartičkou znění */
  const pkey = id => (kind(id) === 'B' ? 'v:' : 'p:') + id;
  const uniq = a => [...new Set(a)];
  const ids = k => uniq(REQ[k].map(x => x[0]));
  const DECKS = {
    pojmy: { t: 'Klíčové pojmy', sub: 'Neznalost klíčového pojmu znamená neúspěch u zkoušky.', c: KEYS.map(k => 'k:' + k.id) },
    definice: { t: 'Definice', sub: 'Ostatní definice ze seznamu.', c: DEFS.map(k => 'd:' + k.id) },
    zneni: { t: 'Věty jen se zněním', sub: 'Věty bez důkazu: stačí přesné znění.', c: ids('B').map(i => 'v:' + i) },
    vety: { t: 'Znění vět s důkazem', sub: 'Samotné formulace, důkazy jsou zvlášť.', c: [...ids('L'), ...ids('T')].map(i => 'v:' + i) }
  };
  const pick = (a, n = 1) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };

  /* ---------- vykreslení textu ---------- */
  const isMath = /(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/;
  /* mimo matematiku: a_{nₖ} → dolní index, osamocené < → &lt; */
  const txt = s => String(s ?? '').split(isMath).map((x, i) => i % 2 ? x.replace(/</g, '&lt;') :
    x.replace(/<(?!\/?(?:b|i|p|br|em|sub|sup|ul|ol|li|strong)\b[^<]*>)/g, '&lt;').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>')).join('');
  const RELS = ['=', '\\le', '\\ge', '\\lt', '\\gt', '<', '>', '\\to'];
  function splitTex(tex, onDepth0) {
    let depth = 0, cur = ''; const out = [];
    for (let i = 0; i < tex.length; i++) {
      const ch = tex[i], esc = tex[i - 1] === '\\';
      if ((ch === '{' && !esc) || /^\\(left|begin)(?![a-zA-Z])/.test(tex.slice(i, i + 7))) depth++;
      else if ((ch === '}' && !esc) || /^\\(right|end)(?![a-zA-Z])/.test(tex.slice(i, i + 7))) depth--;
      if (depth === 0 && !esc) { const r = onDepth0(tex, i, cur); if (r) { out.push(r.keep); cur = r.start; i += r.skip; if (r.skip >= 0 && !r.again) continue; } }
      cur += ch;
    }
    out.push(cur); return out.map(x => x.replace(/^(\\quad|\\ |\s)+/, '').replace(/(\\quad|\\ |\s)+$/, '')).filter(Boolean);
  }
  const at = (tex, i, o) => tex.startsWith(o, i) && (o.length === 1 || !/[a-zA-Z]/.test(tex[i + o.length] || ''));
  /* Zalomení vzorce, úroveň 0–5: nic, \qquad, implikace, „:\quad“, relace v dlouhé a pak i v krátké části */
  const OPS = ['\\Longrightarrow', '\\Rightarrow', '\\iff', '\\longrightarrow'], MAX_LVL = 5;
  const seen = s => s.replace(/\\[a-zA-Z]+|[{}\s]/g, 'x').length;
  function brk(tex, lvl) {
    if (!lvl) return tex;
    let parts = splitTex(tex, (t, i, cur) => {
      if (at(t, i, '\\qquad')) return { keep: cur, start: '', skip: 5 };
      if (lvl > 2 && t.startsWith(':\\quad', i)) return { keep: cur + ':', start: '', skip: 5 };
      const op = lvl > 1 && cur.trim() && OPS.find(o => at(t, i, o));
      return op ? { keep: cur, start: op, skip: op.length - 1 } : null;
    });
    if (lvl > 3) parts = parts.flatMap(p => p.length < 40 ? [p] : splitTex(p, (t, i, cur) =>
      seen(cur) > (lvl > 4 ? 16 : 30) && RELS.some(o => at(t, i, o)) ? { keep: cur, start: '', skip: 0, again: true } : null));
    return parts.length > 1 ? '\\begin{gathered}' + parts.join('\\\\[3pt]') + '\\end{gathered}' : tex;
  }
  const disp = m => `<div class="disp">\\[${m.replace(/</g, '\\lt ')}\\]</div>`;
  const MACROS = { '\\tg': '\\operatorname{tg}', '\\cotg': '\\operatorname{cotg}', '\\arctg': '\\operatorname{arctg}', '\\arccotg': '\\operatorname{arccotg}', '\\sgn': '\\operatorname{sgn}', '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}' };
  /* Vzorec, který se nevejde do sloupce, se zalomí co nejméně; když nestačí ani to, trochu se zmenší. Rozhoduje změřená šířka, ne počet znaků. */
  const blocks = new WeakMap();
  function fit(block) {
    const b = blocks.get(block); if (!b || !block.clientWidth) return;
    b.w = block.clientWidth;
    b.hosts.forEach(h => {
      const over = () => { const d = h.el.querySelector('.katex-display'); return d ? d.scrollWidth / d.clientWidth : 1; };
      const draw = l => { if (h.lvl === l) return; h.lvl = l; katex.render(brk(h.tex, l), h.el, { displayMode: true, throwOnError: false, macros: { ...MACROS } }); };
      h.el.style.fontSize = '';
      for (let l = 0; l <= MAX_LVL; l++) { draw(l); if (over() <= 1.002) return; }
      h.el.style.fontSize = Math.max(.72, .99 / over()) + 'em';
    });
  }
  const fitter = window.ResizeObserver && new ResizeObserver(es => es.forEach(e => { const b = blocks.get(e.target); if (!e.target.isConnected) fitter.unobserve(e.target); else if (b && b.w !== e.target.clientWidth) fit(e.target); }));
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => $$('main .fit').forEach(b => { const x = blocks.get(b); if (x) x.w = 0; fit(b); }));
  function math(root) {
    if (!window.renderMathInElement) return;
    renderMathInElement(root, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, macros: { ...MACROS } });
    if (!fitter) return;
    root.querySelectorAll('.katex-display').forEach(d => {
      const el = d.parentElement, block = el.parentElement, src = d.querySelector('annotation');
      if (!src) return;
      if (!blocks.has(block)) { blocks.set(block, { w: 0, hosts: [] }); block.classList.add('fit'); }
      blocks.get(block).hosts.push({ el, tex: src.textContent, lvl: 0 });
    });
    root.querySelectorAll('.fit').forEach(b => { fit(b); fitter.observe(b); });
  }
  const mount = (el, html) => { el.innerHTML = html; math(el); initFigs(el); };
  const figs = x => (x.figs || []).map(figHTML).join('');
  const link = id => byId[id] ? `<a href="#/dukaz/${id}">${byId[id].no}${/^(Věta|Příklad)$/.test(byId[id].no) ? ': ' + byId[id].name : ''}</a>${strTag('p:' + id)}` : '';
  const list = a => { a = [].concat(a || []); return a.length > 1 ? `<ul>${a.map(x => `<li>${txt(x)}</li>`).join('')}</ul>` : `<p>${txt(a[0])}</p>`; };
  const box = (t, html, c = '') => html ? `<div class="box ${c}"><h4>${t}</h4>${html}</div>` : '';
  const qa = (a, t = 'Doplňující otázky') => a && a.length ? `<h2 class="sub">${t}</h2>${a.map(([q, o]) => `<details class="qa"><summary>${txt(q)}</summary><div>${txt(o)}</div></details>`).join('')}` : '';
  const back = (h, t) => `<div class="row backrow"><a class="btn" href="${h}">← ${t}</a></div>`;

  /* ---------- strana v učebnici (data ve strany.js); 'v:' i 'p:' je stejná věta ---------- */
  const strOf = c => STRANY[c.replace(/^v:/, 'p:')];
  const pdf = s => s.replace(/\d+/g, n => +n + STR_PDF);
  const pg = s => `<b>s. ${s}</b> <span class="pdf">(PDF ${pdf(s)})</span>`;
  const srcHTML = c => {
    const x = strOf(c); if (!x) return '';
    const [no, z, d, note] = x, thm = !/^[kd]:/.test(c), out = [];
    if (no) out.push(no);
    if (z) out.push(!thm ? pg(z) : d === z ? `znění i důkaz ${pg(z)}` : `znění ${pg(z)}`);
    if (thm && z && d !== z) out.push(d ? `důkaz ${pg(d)}` : 'bez důkazu');
    if (note) out.push(note);
    return `<p class="src"><span class="src-l">Učebnice</span> ${out.join(' · ')}</p>`;
  };
  /* krátce do seznamů a odkazů; důkaz jen když je jinde než znění */
  const strShort = c => { const x = strOf(c); return x && x[1] ? `s. ${x[1]}${x[2] && x[2] !== x[1] ? `, důkaz s. ${x[2]}` : ''}` : ''; };
  const strTag = c => { const t = strShort(c); return t ? ` <span class="pg">${t}</span>` : ''; };

  /* ---------- obsah důkazu (sdílí stránka důkazu i zkouška) ---------- */
  const stmtHTML = p => `<div class="stmt">${/^\s*</.test(p.stmt) ? txt(p.stmt) : `<p>${txt(p.stmt)}</p>`}</div>`;
  /* věta se dvěma důkazy (pole alt v dukazy.js): vybraný důkaz a přepínač, volba se pamatuje */
  const chosen = p => p.alt && S.alt && S.alt[p.id] ? Object.assign({}, p, p.alt) : p;
  const altSeg = p => p.alt ? `<div class="altsel"><b>Který důkaz:</b><div class="seg" role="group" aria-label="Který důkaz">${p.alt.tab.map((t, i) => { const on = !!(S.alt && S.alt[p.id]) === !!i; return `<button type="button" data-alt="${i}" class="${on ? 'on' : ''}" aria-pressed="${on}">${t}</button>`; }).join('')}</div></div>` : '';
  const altNote = p => p.alt && chosen(p) !== p ? `<p class="notice">${txt(p.alt.note)}</p>` : '';
  /* root obsahuje přepínač i obsah, který po přepnutí překreslí redraw */
  const bindAlt = (root, p, redraw) => $$('[data-alt]', root).forEach(b => { b.onclick = () => {
    const v = +b.dataset.alt; if (b.classList.contains('on')) return;
    S.alt = Object.assign({}, S.alt); if (v) S.alt[p.id] = 1; else delete S.alt[p.id]; save();
    $$('[data-alt]', root).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); redraw();
  }; });
  function stepsHTML(p) {
    let g = null;
    return p.steps.map(s => {
      const h = s.g && s.g !== g ? `<h3 class="grp">${txt(s.g)}</h3>` : ''; g = s.g || g;
      return `<div class="st">${h}<div class="step"><h5>${txt(s.h)}</h5>${s.p ? `<p>${txt(s.p)}</p>` : ''}${s.m ? disp(s.m) : ''}${s.why ? `<p class="why">${txt(s.why)}</p>` : ''}${s.use && s.use.length ? `<p class="why">Používá: ${s.use.map(link).join(', ')}</p>` : ''}</div></div>`;
    }).join('') + (p.end ? `<p class="qed">${txt(p.end)}</p>` : '');
  }
  const termHTML = k => `<div class="stmt">${txt(k.def)}</div>${box('Vlastními slovy', `<p>${txt(k.say)}</p>`)}${box('Příklad', `<p>${txt(k.ex)}</p>`)}${box('Co příklad není', `<p>${txt(k.non)}</p>`)}${k.neg ? box('Negace', `<p>${txt(k.neg)}</p>`) : ''}${box('Pozor', list(k.pit), 'note')}`;

  /* ---------- umím / neumím ---------- */
  const knownBtn = c => `<button type="button" data-known="${c}" class="${S.known[c] ? 'primary' : ''}" aria-pressed="${!!S.known[c]}">${S.known[c] ? '✓ Umím' : 'Označit jako umím'}</button>`;
  const cnt = a => a.filter(c => S.known[c]).length;
  const st = c => S.known[c] ? '<span class="st known">✓ umím</span>' : '<span class="st"></span>';
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-known]'); if (!b) return;
    const c = b.dataset.known; if (S.known[c]) delete S.known[c]; else S.known[c] = 1; save();
    b.outerHTML = knownBtn(c); const n = $(`[data-known="${c}"]`); if (n) n.focus();
  });

  /* ---------- úvod ---------- */
  function home() {
    const L = ids('L').map(i => 'p:' + i), T = ids('T').map(i => 'p:' + i), all = [...L, ...T];
    const row = (h, fig, t, sub, c) => `<a class="lrow" href="${h}"><span class="fig">${fig}</span><span><h3>${t}</h3><span class="sub">${sub}</span>${c ? `<span class="meter" style="display:block"><i style="width:${100 * cnt(c) / c.length}%"></i></span><span class="sub">umím ${cnt(c)} z ${c.length}</span>` : ''}</span></a>`;
    mount(main, `<section class="head m1-head"><div class="wrap"><p class="kicker">Matematika 1 · FSV UK · ústní část</p><h1>Teorie</h1>
      <p class="lead">Důkazy krok za krokem, definice na kartičkách a náhodná ústní zkouška podle oficiálního vzoru.</p>
      <div class="facts"><span><b>${all.length}</b> vět s důkazem</span><span><b>${KEYS.length + DEFS.length}</b> pojmů a definic</span><span><b>${uniq(PROOFS.flatMap(p => [...p.figs, ...(p.alt ? p.alt.figs : [])])).length}</b> obrázků k důkazům</span><span><b>${AI_B.length}</b> bonusů od AI</span></div></div></section>
      <h2 class="sec-title" style="margin-top:0">Důkazy</h2><div class="ledger">
      ${row('#/dukazy/L', L.length, 'Lehčí důkazy', 'Věty s lehčím důkazem, otázka 3 u zkoušky.', L)}${row('#/dukazy/T', T.length, 'Těžší důkazy', 'Věty s obtížnějším důkazem, otázka 4 u zkoušky.', T)}${row('#/mapa', PROOFS.length, 'Mapa důkazů', 'Co z čeho plyne a co z toho je u ústní.')}</div>
      <h2 class="sec-title">Kartičky</h2><div class="ledger">${Object.entries(DECKS).map(([k, d]) => row('#/karticky/' + k, d.c.length, d.t, d.sub, d.c)).join('')}</div>
      <section class="testpanel"><div><h2>Náhodná ústní</h2><p>Klíčový pojem, dvě definice a znění věty, jeden lehčí a jeden těžší důkaz. Piš na papír, pak odkryj řešení a oboduj se.</p><a class="btn primary" href="#/ustni">${S.exam && !S.exam.saved ? 'Pokračovat ve zkoušce' : 'Vylosovat zadání'}</a></div><div class="pts">50<small>bodů, na úspěch víc než 25. Příprava 40 minut.</small></div></section>
      <h2 class="sec-title">Bonusy</h2><div class="ledger">${row('#/bonusy', AI_B.length, 'Které implikace platí?', 'Úlohy vymyslela AI podle jednoho oficiálního vzoru. U zkoušky mohou vypadat úplně jinak.')}</div>
      <h2 class="sec-title">Další</h2><div class="more"><a class="btn" href="#/dukazy">Všechny věty</a><a class="btn" href="#/pojmy">Všechny pojmy a definice</a><a class="btn" href="index.html">Početní příklady</a><a class="btn" href="https://www2.karlin.mff.cuni.cz/~barta/FSV/mat1/mat1_pozadavky.html">Oficiální požadavky</a></div>`);
  }

  /* ---------- seznam důkazů ---------- */
  const F = { k: 'all', ch: 'all', un: false, shown: [] };
  const inF = p => (F.k === 'all' || kind(p.id) === F.k) && (F.ch === 'all' || p.ch === F.ch) && !(F.un && S.known[pkey(p.id)]);
  function proofs(k) {
    F.k = k && KIND_NAME[k] ? k : 'all'; 
    const draw = () => {
      const show = F.shown = PROOFS.filter(inF);
      let ch = null;
      mount($('#out'), show.length ? show.map(p => { const h = p.ch !== ch ? `${ch ? '</ul>' : ''}<h2 class="sub">${PROOF_CH[p.ch]}</h2><ul class="items">` : ''; ch = p.ch;
        return h + `<li><a href="#/dukaz/${p.id}"><span class="no">${p.no}</span><span><b>${p.name}</b><br><span class="no">${KIND_NAME[kind(p.id)]}</span>${strTag('p:' + p.id)}</span>${st(pkey(p.id))}</a></li>`; }).join('') + '</ul>' : '<p class="empty">Nic neodpovídá filtru.</p>');
      $$('.seg button').forEach(b => { const on = b.dataset.k === F.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    };
    mount(main, back('#/', 'Teorie') + `<h1 class="page-title">Věty a důkazy</h1><div class="filters"><div class="seg" role="group" aria-label="Typ věty">${[['all', 'Vše'], ['L', 'Lehčí'], ['T', 'Těžší'], ['B', 'Jen znění'], ['X', 'Mimo seznam']].map(([a, b]) => `<button type="button" data-k="${a}">${b}</button>`).join('')}</div>
      <label>Kapitola <select id="f-ch"><option value="all">všechny</option>${Object.entries(PROOF_CH).map(([a, b]) => `<option value="${a}"${F.ch === a ? ' selected' : ''}>${b}</option>`).join('')}</select></label>
      <label><input type="checkbox" id="f-un"${F.un ? ' checked' : ''}> jen to, co ještě neumím</label></div><div id="out" class="col"></div>`);
    $$('.seg button').forEach(b => b.onclick = () => { F.k = b.dataset.k; history.replaceState(null, '', '#/dukazy' + (F.k === 'all' ? '' : '/' + F.k)); draw(); });
    $('#f-ch').onchange = e => { F.ch = e.target.value; draw(); }; $('#f-un').onchange = e => { F.un = e.target.checked; draw(); };
    draw();
  }

  /* ---------- mapa důkazů (data a kreslení v mapa.js) ---------- */
  /* on = přišel jsem z mapy, takže důkaz nabídne cestu zpět; sel a pos = kde jsem v ní skončil */
  const MKEY = 'm1-mapa', M0 = { on: false, sel: null, pos: null }, M = Object.assign({}, M0);
  try { Object.assign(M, JSON.parse(sessionStorage.getItem(MKEY))); } catch (e) {}
  const saveM = () => { try { sessionStorage.setItem(MKEY, JSON.stringify(M)); } catch (e) {} };
  const toMap = () => M.on ? '<a class="btn" href="#/mapa">← Mapa důkazů</a>' : '';
  function mapa() {
    const n = k => PROOFS.filter(p => kind(p.id) === k).length;
    mount(main, `<div class="mbar"><a class="btn" href="#/">← Teorie</a><h1>Mapa důkazů</h1><ul class="mkey" aria-label="Co je u ústní">${[['L', 'otázka 3'], ['T', 'otázka 4'], ['B', 'bez důkazu'], ['X', 'nezkouší se']].map(([k, t]) => `<li class="k-${k}"><b class="mk">${KIND_NAME[k]}</b><span>${n(k)}<i>× · ${t}</i></span></li>`).join('')}</ul></div>
      <div class="mcols"><div class="mtools" id="mtools"><button type="button" data-z="out" aria-label="Oddálit">−</button><button type="button" data-z="in" aria-label="Přiblížit">+</button><button type="button" data-z="all">Celá mapa</button></div><div id="mapa" class="mview"></div><aside id="minfo" aria-label="Souvislosti vybrané věty"></aside><p class="mhint">Ťukni na větu a uvidíš, na čem stojí a co stojí na ní.</p><p class="mlive" aria-live="polite"></p></div>`);
    /* poloha se ukládá průběžně, ať návrat z důkazu trefí stejné místo */
    const el = $('#mapa'); let tm = 0, pos = M.pos;
    const keep = () => { clearTimeout(tm); M.pos = pos; saveM(); };
    const later = () => { clearTimeout(tm); tm = setTimeout(() => { if (el.isConnected) keep(); }, 150); };
    const ui = mapaInit(el, $('#minfo'), $('#mtools'), PROOF_CH, {
      sel: M.sel, pos: M.pos, onSel: id => { M.sel = id; saveM(); }, onPos: p => { pos = p; later(); }, onOpen: () => { pos = ui.where(); keep(); },
      node: id => {
        if (id === 'ax') return { no: 'Axiom', name: 'Existence infima', ch: 'uvod', href: '#/pojem/k:sup', open: 'Otevřít pojem infimum', nop: true, kind: 'A', kindName: 'axiom' };
        const p = byId[id], nop = !p.steps.length;
        return { no: p.no, name: p.name, ch: p.ch, href: '#/dukaz/' + id, open: nop ? 'Otevřít znění' : 'Otevřít důkaz', nop, kind: kind(id), kindName: KIND_NAME[kind(id)] };
      }
    });
    keys = e => { if (e.key === 'Escape') ui.esc(); };
  }

  /* ---------- jeden důkaz ---------- */
  function proof(id) {
    const p = byId[id]; if (!p) return notFound();
    /* Další a Předchozí jdou podle naposledy otevřeného seznamu; věta mimo něj (nebo bez seznamu) podle svého typu */
    const k = kind(id);
    const fam = F.shown.includes(p) ? F.shown : PROOFS.filter(q => kind(q.id) === k), i = fam.indexOf(p), hasP = p.steps.length > 0;
    const step = (j, t) => fam[j] ? `<a class="btn" href="#/dukaz/${fam[j].id}">${t}</a>` : '';
    mount(main, `<div class="row backrow">${toMap()}<a class="btn" href="#/dukazy${F.k === 'all' ? '' : '/' + F.k}">← Věty</a><span class="spacer"></span><span class="muted small">${i + 1} z ${fam.length}</span>${step(i - 1, '← Předchozí')}${step(i + 1, 'Další →')}</div><article class="col"><div class="meta"><span class="chip">${KIND_NAME[k]}</span><span>${p.no}</span><span>${PROOF_CH[p.ch]}</span></div><h1 class="page-title">${p.name}</h1>${srcHTML('p:' + id)}
      ${k === 'X' ? '<p class="notice">Tato věta není v oficiálním seznamu požadavků. Je tu proto, že se o ni opírají jiné důkazy, nebo jako doplněk.</p>' : ''}
      ${k === 'B' && hasP ? '<p class="notice">U zkoušky stačí znění. Důkaz je tu navíc pro pochopení.</p>' : ''}
      ${box('Znění', stmtHTML(p), 'answer')}${box('Jednoduše', `<p>${txt(p.plain)}</p>`)}${altSeg(p)}<div id="pbody"></div>
      <div class="actions">${knownBtn(pkey(id))}${step(i + 1, 'Další →')}</div>
      <nav class="pn" aria-label="Další věty">${i > 0 ? `<a href="#/dukaz/${fam[i - 1].id}">← ${fam[i - 1].no}: ${fam[i - 1].name}</a>` : '<span></span>'}${i < fam.length - 1 ? `<a href="#/dukaz/${fam[i + 1].id}">${fam[i + 1].no}: ${fam[i + 1].name} →</a>` : ''}</nav></article>`);
    const body = () => proofBody($('#pbody'), chosen(p), altNote(p));
    bindAlt(main, p, body); body();
  }
  /* obrázek, myšlenka, kroky a rady; při přepnutí důkazu se překreslí jen tohle */
  function proofBody(el, p, note) {
    const hasP = p.steps.length > 0;
    mount(el, `${note}${figs(p)}
      ${box(hasP ? 'Myšlenka důkazu' : 'Co umět', `<p>${txt(p.idea)}</p>`)}
      ${p.need && p.need.length ? `<div class="need"><b>Potřebuješ znát:</b>${p.need.map(n => n.ref ? `<span><a href="#/dukaz/${n.ref}">${txt(n.t)}</a>${strTag('p:' + n.ref)}</span>` : `<span>${txt(n.t)}</span>`).join('')}</div>` : ''}
      ${hasP ? `<h2 class="sub">Důkaz</h2>${p.method ? `<p class="muted small">Metoda: ${p.method.map(txt).join(', ')}</p>` : ''}${p.goal ? `<p><b>Cíl:</b></p>${disp(p.goal)}` : ''}
        <div class="actions" style="margin-top:0"><button type="button" id="mode">Krok po kroku</button></div><div class="steps">${stepsHTML(p)}</div>
        <div class="actions" id="stepper" hidden><button type="button" class="primary" id="next">Další krok</button><span class="muted small" id="pos" aria-live="polite"></span></div>` : ''}
      ${p.say ? box('Jak to říct u zkoušky', `<p>${txt(p.say)}</p>`) : ''}${p.pit ? box('Pozor', list(p.pit), 'note') : ''}${qa(p.ask)}`);
    if (!hasP) return;
    const parts = $$('.steps > *'), N = p.steps.length; let on = false, n = 0;
    const upd = () => { parts.forEach((x, j) => { x.hidden = on && j >= (n === N ? N + 1 : n); }); $('#stepper').hidden = !on || n === N; $('#pos').textContent = n === N ? '' : `krok ${n} z ${N}, zkus říct další dřív, než ho odkryješ`; $('#mode').textContent = on ? 'Ukázat celý důkaz' : 'Krok po kroku'; };
    $('#mode').onclick = () => { on = !on; n = on ? 1 : N; upd(); };
    $('#next').onclick = () => { n++; upd(); if (n === N) $('#mode').focus(); };
  }

  /* ---------- pojmy ---------- */
  function terms() {
    const li = (c, k) => `<li><a href="#/pojem/${c}${k.id}"><span class="no">${c === 'k:' ? 'klíčový pojem' : 'definice'}</span><span><b>${k.t}</b><br><span class="no">${txt(k.short)}</span>${strTag(c + k.id)}</span>${st(c + k.id)}</a></li>`;
    mount(main, back('#/', 'Teorie') + `<h1 class="page-title">Pojmy a definice</h1><div class="col"><h2 class="sub">Klíčové pojmy</h2><ul class="items">${KEYS.map(k => li('k:', k)).join('')}</ul>${DEF_GROUPS.map(([g, l]) => `<h2 class="sub">${g}</h2><ul class="items">${l.map(k => li('d:', k)).join('')}</ul>`).join('')}</div>`);
  }
  const TERMS = [...KEYS.map(k => ['k:' + k.id, k.t]), ...DEFS.map(k => ['d:' + k.id, k.t])]; /* pořadí jako v seznamu */
  function term(c) {
    const isK = c[0] === 'k', k = (isK ? keyById : defById)[c.slice(2)]; if (!k) return notFound();
    const i = TERMS.findIndex(x => x[0] === c), step = (j, t) => TERMS[j] ? `<a class="btn" href="#/pojem/${TERMS[j][0]}">${t}</a>` : '';
    mount(main, `<div class="row backrow">${toMap()}<a class="btn" href="#/pojmy">← Pojmy a definice</a><span class="spacer"></span><span class="muted small">${i + 1} z ${TERMS.length}</span>${step(i - 1, '← Předchozí')}${step(i + 1, 'Další →')}</div><article class="col"><div class="meta"><span class="chip">${isK ? 'klíčový pojem' : 'definice'}</span>${k.g ? `<span>${k.g}</span>` : ''}</div><h1 class="page-title">${k.t}</h1>${srcHTML(c)}${termHTML(k)}${figs(k)}${qa(k.ask)}
      ${k.rel && k.rel.length ? `<div class="need"><b>Souvisí:</b>${k.rel.map(i => `<span>${link(i)}</span>`).join('')}</div>` : ''}<div class="actions">${knownBtn(c)}${step(i + 1, 'Další →')}</div>
      <nav class="pn" aria-label="Další pojmy">${i > 0 ? `<a href="#/pojem/${TERMS[i - 1][0]}">← ${TERMS[i - 1][1]}</a>` : '<span></span>'}${TERMS[i + 1] ? `<a href="#/pojem/${TERMS[i + 1][0]}">${TERMS[i + 1][1]} →</a>` : ''}</nav></article>`);
  }

  /* ---------- kartičky ---------- */
  let keys = null;
  function cards(d) {
    const D = DECKS[d]; if (!D) return notFound();
    /* seq = v pořadí balíčku, nic se nevrací; rnd = náhodně jen neznámé, neznámá jde na konec kola */
    if (!S.cards || !S.cards.pos) S.cards = { mode: 'seq', pos: {} };
    const N = D.c.length;
    let q = [], open = false, total = 0, i = 0, mode = 'seq';
    const seq = () => mode !== 'rnd';
    const face = c => { const id = c.slice(2); if (c[0] === 'v') { const p = byId[id]; return { t: p.name, s: p.no, q: 'Řekni přesné znění včetně předpokladů.', b: stmtHTML(p) + box('Jednoduše', `<p>${txt(p.plain)}</p>`), l: `#/dukaz/${id}`, ln: p.steps.length ? 'Důkaz' : 'Detail' }; }
      const k = (c[0] === 'k' ? keyById : defById)[id]; return { t: k.t, s: c[0] === 'k' ? 'klíčový pojem' : 'definice', q: 'Řekni přesnou definici a jeden příklad.', b: `<div class="stmt">${txt(k.def)}</div>` + box('Vlastními slovy', `<p>${txt(k.say)}</p>`) + box('Příklad', `<p>${txt(k.ex)}</p>`) + box('Co příklad není', `<p>${txt(k.non)}</p>`), l: `#/pojem/${c}`, ln: 'Detail' }; };
    const start = (a, foc) => { q = pick(a ? D.c : D.c.filter(c => !S.known[c]), 999); total = q.length; open = false; draw(foc); };
    const go = n => { i = Math.max(0, Math.min(N, n)); S.cards.pos[d] = i; save(); open = false; draw(true); };
    const begin = (m, foc) => { mode = S.cards.mode = m; save(); if (seq()) { i = Math.min(N, Math.max(0, S.cards.pos[d] | 0)); if (i === N) i = 0; open = false; draw(foc); } else start(false, foc); };
    const cur = () => seq() ? D.c[i] : q[0];
    const draw = foc => {
      const c = cur(), info = !c ? '' : seq() ? ` · kartička ${i + 1} z ${N}` : ` · v tomto kole zbývá ${q.length}`;
      const head = back('#/', 'Teorie') + `<h1 class="page-title">${D.t}</h1><div class="filters"><div class="seg" role="group" aria-label="Režim">${[['seq', 'Postupně'], ['rnd', 'Náhodně, co neumím']].map(([m, t]) => `<button type="button" data-m="${m}" class="${mode === m ? 'on' : ''}" aria-pressed="${mode === m}">${t}</button>`).join('')}</div></div><p class="muted small">umím ${cnt(D.c)} z ${N}${info}</p>`;
      const modes = () => $$('[data-m]').forEach(b => { b.onclick = () => { if (b.dataset.m !== mode) begin(b.dataset.m, true); }; });
      if (!c) {
        const un = N - cnt(D.c);
        const [h, t] = seq() ? ['Konec balíčku', un ? `Prošel jsi celý balíček, ještě neumíš ${un} z ${N}.` : 'Prošel jsi celý balíček a všechno umíš.'] : total ? ['Hotovo', `Prošel jsi všech ${total} kartiček.`] : ['Všechno umíš', 'V balíčku nezbývá žádná neznámá kartička.'];
        mount(main, head + `<div class="flash"><div class="front"><h2>${h}</h2><p>${t}</p></div></div><div class="actions">${seq() && un ? '<button type="button" class="primary" id="un">Procvičit, co neumím</button>' : ''}<button type="button" class="${seq() && un ? '' : 'primary'}" id="again">${seq() ? 'Znovu od začátku' : 'Zopakovat celý balíček'}</button>${seq() ? '<button type="button" id="prev">← Předchozí</button>' : ''}<a class="btn" href="#/">Zpět</a></div>`);
        modes(); $('#again').onclick = () => seq() ? go(0) : start(true, true); if (seq()) $('#prev').onclick = () => go(N - 1); if ($('#un')) $('#un').onclick = () => begin('rnd', true);
        if (foc) $('.actions button').focus({ preventScroll: true }); return;
      }
      const f = face(c);
      mount(main, head + `<div class="flash" tabindex="-1">${open ? `<h2 class="back-h">${f.t}</h2><div class="back">${srcHTML(c)}${f.b}</div>` : `<div class="front"><span class="muted small">${f.s}${strShort(c) ? ' · ' + strShort(c) : ''}${S.known[c] ? ' · ✓ umím' : ''}</span><h2>${f.t}</h2><span class="muted">${f.q}</span></div>`}</div>
        <div class="actions">${open ? '<button type="button" id="no">Neumím</button><button type="button" class="primary" id="yes">Umím</button>' : '<button type="button" class="primary" id="flip">Otočit</button>'}${seq() ? `<button type="button" id="prev"${i ? '' : ' disabled'}>← Předchozí</button>` : ''}<button type="button" id="skip-card">Další →</button><a class="btn" href="${f.l}">${f.ln}</a></div>
        <p class="muted small">Klávesy: mezerník otočí, 1 = neumím, 2 = umím, ${seq() ? 'šipky = předchozí a další. Místo v balíčku se pamatuje.' : 'šipka doprava = další. Co neumíš nebo přeskočíš, přijde znovu až po ostatních kartičkách.'}</p>`);
      modes(); $('#skip-card').onclick = next; if (seq()) $('#prev').onclick = () => go(i - 1);
      if (open) { $('#no').onclick = () => ans(false); $('#yes').onclick = () => ans(true); } else $('#flip').onclick = flip;
      if (foc) (open ? $('.flash') : $('#flip')).focus({ preventScroll: true });
    };
    const flip = () => { open = true; draw(true); };
    /* Další nemění, co je označené jako umím */
    const next = () => { if (seq()) return go(i + 1); q.push(q.shift()); open = false; draw(true); };
    const ans = ok => { const c = cur(); if (ok) S.known[c] = 1; else delete S.known[c]; if (!seq() && ok) { q.shift(); save(); open = false; draw(true); } else next(); if (!ok) save(); };
    keys = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowLeft' && seq() && i) return go(i - 1);
      if (!cur()) return;
      if (e.key === ' ' && !open && !e.target.closest('button, a, input, select')) { e.preventDefault(); flip(); }
      else if (open && (e.key === '1' || e.key === '2')) ans(e.key === '2');
      else if (e.key === 'ArrowRight') next();
    };
    begin(S.cards.mode === 'rnd' ? 'rnd' : 'seq');
  }

  /* ---------- náhodná ústní ---------- */
  const MIN = 40;
  function newExam() {
    const q3 = pick(REQ.L)[0], q4 = pick(REQ.T)[0], not = [q3[0], q4[0]];
    S.exam = { k: pick(KEYS)[0].id, d: pick(DEFS, 2).map(x => x.id), s: pick(uniq([...ids('L'), ...ids('T'), ...ids('B')]).filter(i => !not.includes(i)))[0], l: q3, t: q4, b: pick(AI_B)[0].id, t0: Date.now(), done: false, sc: { k: null, q2: 0, q3: 0, q4: 0, b: 0 } }; save();
  }
  let tick = null;
  function exam() {
    const X = S.exam;
    if (!X || !keyById[X.k] || !byId[X.s] || !X.d.every(i => defById[i]) || !byId[X.l[0]] || !byId[X.t[0]] || !bonusById[X.b]) {
      S.exam = null;
      mount(main, back('#/', 'Teorie') + `<article class="card"><h2>Náhodná ústní</h2><p>Zadání má stejnou stavbu jako oficiální vzor. Na přípravu je ${MIN} minut bez pomůcek.</p>
        <ul><li><b>1.</b> Definice klíčového pojmu. Body nemá, ale bez ní zkouška končí.</li><li><b>2.</b> Dvě definice a znění jedné věty, 14 bodů.</li><li><b>3.</b> Znění a lehčí důkaz, 13 bodů.</li><li><b>4.</b> Znění a těžší důkaz, 23 bodů.</li><li><b>Bonus.</b> Implikace, 10 bodů, počítá se až nad 25 bodů. Zadání bonusu je od AI.</li></ul>
        <p class="muted small">Bodování je orientační, řiď se tím, co řekne přednášející.</p><div class="actions"><button type="button" class="primary" id="go">Vylosovat zadání</button></div></article>${hist()}`);
      $('#go').onclick = () => { newExam(); exam(); window.scrollTo(0, 0); }; return;
    }
    const head = (n, t, pts) => `<h2 class="q-h">${n}</h2><div class="meta"><span>${pts}</span></div><p class="stmt">${t}</p>`;
    const sol = h => X.done ? h : '';
    const range = (k, max) => sol(`<div class="score"><label for="r-${k}">Moje body</label><input type="range" id="r-${k}" data-sc="${k}" min="0" max="${max}" value="${X.sc[k]}"><output>${X.sc[k]}</output><span class="muted">z ${max}</span></div>`);
    const prfBody = p => `${altNote(p)}<div class="steps">${stepsHTML(chosen(p))}</div>`;
    const prf = ([id]) => sol(`${srcHTML('p:' + id)}${box('Znění', stmtHTML(byId[id]), 'answer')}<h3 class="grp">Důkaz</h3><div data-prf="${id}">${altSeg(byId[id])}<div class="prf">${prfBody(byId[id])}</div></div><p><a href="#/dukaz/${id}">Celá stránka věty s obrázkem</a></p>`);
    const K = keyById[X.k], v = byId[X.s];
    mount(main, back('#/', 'Teorie') + `<div class="testbar row"><span class="timer" id="timer" role="timer"></span><span class="muted small">příprava ${MIN} minut</span><span class="spacer"></span>${X.done ? '' : '<button type="button" class="primary" id="fin">Odkrýt řešení</button>'}<button type="button" id="new">Nové zadání</button></div>
      <section class="card">${head('Otázka 1', `Definuj pojem: <b>${K.t}</b>.`, 'klíčový pojem, bez bodů, ale povinný')}${sol(`${srcHTML('k:' + X.k)}<div class="box answer">${termHTML(K)}</div>${qa(K.ask, 'Možné doplňující otázky')}<div class="score"><span>Uměl(a) jsem to?</span><button type="button" data-k1="1" class="${X.sc.k === true ? 'primary' : ''}" aria-pressed="${X.sc.k === true}">Ano</button><button type="button" data-k1="0" class="${X.sc.k === false ? 'primary' : ''}" aria-pressed="${X.sc.k === false}">Ne</button></div>`)}</section>
      <section class="card">${head('Otázka 2', `Definuj pojmy: <b>${X.d.map(i => defById[i].t).join('</b> a <b>')}</b>. Vyslov větu: <b>${v.name}</b>.`, '14 bodů: 3 za každé znění, 5 za doplňující otázky')}${sol(X.d.map(i => `<h3 class="grp">${defById[i].t}</h3>${srcHTML('d:' + i)}${termHTML(defById[i])}`).join('') + `<h3 class="grp">${v.no}: ${v.name}</h3>${srcHTML('v:' + X.s)}${stmtHTML(v)}`)}${range('q2', 14)}</section>
      <section class="card">${head('Otázka 3', `Vyslov a dokaž: <b>${X.l[1]}</b>.`, '13 bodů: 3 znění, 10 důkaz')}${prf(X.l)}${range('q3', 13)}</section>
      <section class="card">${head('Otázka 4', `Vyslov a dokaž: <b>${X.t[1]}</b>.`, '23 bodů: 3 znění, 20 důkaz')}${prf(X.t)}${range('q4', 23)}</section>
      <section class="card">${head('Bonus', 'Rozhodni, které implikace mezi tvrzeními platí. Závěry zdůvodni.', '10 bodů, nepovinný')}${AI_NOTE}${bonusTask(bonusById[X.b])}${sol(bonusSol(bonusById[X.b]))}${range('b', 10)}</section>
      ${sol('<section class="card" id="res"></section>')}`);
    $$('[data-prf]').forEach(w => { const p = byId[w.dataset.prf]; bindAlt(w, p, () => mount($('.prf', w), prfBody(p))); });
    const tm = () => { const el = $('#timer'); if (!el) return; const r = Math.max(0, MIN * 60 - Math.floor((Date.now() - X.t0) / 1000)); el.textContent = X.done ? 'Řešení' : r ? `${String(Math.floor(r / 60)).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}` : 'Čas vypršel'; el.classList.toggle('low', !X.done && r < 300); };
    tm(); if (!X.done) tick = setInterval(tm, 1000);
    if (!X.done) $('#fin').onclick = () => { X.done = true; save(); clearInterval(tick); exam(); window.scrollTo(0, 0); };
    let sure = false; $('#new').onclick = e => { if (!sure && !X.saved) { sure = true; e.target.textContent = 'Opravdu zahodit?'; return; } S.exam = null; save(); clearInterval(tick); exam(); window.scrollTo(0, 0); };
    if (!X.done) return;
    const res = () => {
      const b = X.sc.q2 + X.sc.q3 + X.sc.q4, tot = b + (b > 25 ? X.sc.b : 0), ok = X.sc.k === true && b > 25;
      $('#res').innerHTML = `<h2>${X.sc.k === null ? 'Výsledek' : ok ? 'Prošlo' : 'Neprošlo'}</h2><p class="stmt"><b>${tot}</b> bodů${b > 25 && X.sc.b ? ` (${b} + ${X.sc.b} bonus)` : ' z 50'}. ${X.sc.k === null ? 'Nejdřív označ, jestli jsi uměl(a) klíčový pojem.' : X.sc.k ? (ok ? 'Klíčový pojem umíš a máš víc než 25 bodů.' : 'Klíčový pojem umíš, ale chybí body. Potřebuješ víc než 25.') : 'Bez klíčového pojmu zkouška končí, body nerozhodují.'}</p>${b <= 25 && X.sc.b ? '<p class="muted small">Bonus se počítá až nad 25 bodů.</p>' : ''}<div class="actions"><button type="button" class="primary" id="sv" ${X.saved || X.sc.k === null ? 'disabled' : ''}>${X.saved ? 'Uloženo' : 'Uložit výsledek'}</button></div>`;
      $('#sv').onclick = () => { S.hist.unshift({ at: Date.now(), tot, ok }); S.hist = S.hist.slice(0, 30); X.saved = true; save(); exam(); $('#res').scrollIntoView(); };
    };
    $$('[data-sc]').forEach(r => { r.disabled = !!X.saved; r.oninput = () => { X.sc[r.dataset.sc] = +r.value; r.nextElementSibling.textContent = r.value; save(); res(); }; });
    $$('[data-k1]').forEach(b => { b.disabled = !!X.saved; b.onclick = () => { X.sc.k = b.dataset.k1 === '1'; save(); $$('[data-k1]').forEach(c => { const on = c === b; c.classList.toggle('primary', on); c.setAttribute('aria-pressed', on); }); res(); }; });
    res();
  }
  const hist = () => S.hist.length ? `<h2 class="sub">Předchozí pokusy</h2><table class="list hist"><thead><tr><th>Datum</th><th>Body</th><th>Výsledek</th></tr></thead><tbody>${S.hist.map(h => `<tr style="cursor:default"><td>${new Date(h.at).toLocaleDateString('cs-CZ')}</td><td>${+h.tot}</td><td>${h.ok ? 'prošlo' : 'neprošlo'}</td></tr>`).join('')}</tbody></table>` : '';

  /* ---------- bonusy ---------- */
  const AI_NOTE = '<div class="ai"><b>Vygenerovala AI</b>Tuto úlohu ani její řešení nevytvořil přednášející. Vznikla podle jediného zveřejněného vzoru, takže skutečný bonus může být z jiného tématu, jinak těžký i jinak zadaný. Řešení si ověř.</div>';
  const PAIRS = []; for (let i = 1; i < 5; i++) for (let j = 1; j < 5; j++) if (i !== j) PAIRS.push('' + i + j);
  const bonusTask = b => `<div class="stmt"><p>${txt(b.set)}</p><ol class="tv">${b.tv.map((t, i) => `<li><b>(${i + 1})</b><span>${txt(t)}</span></li>`).join('')}</ol></div>`;
  const bonusSol = (b, g) => `<h3 class="grp">Řešení</h3>${PAIRS.map(k => { const [ok, w] = b.imp[k]; return `<div class="imp-r"><h5>(${k[0]}) ${ok ? '⇒' : '⇏'} (${k[1]}) <span class="${ok ? 'v' : 'w'}">${ok ? 'platí' : 'neplatí'}</span>${g ? (g[k] === undefined ? '' : g[k] === ok ? ' · trefa ✓' : ' · tvůj odhad byl opačný ✗') : ''}</h5><div>${txt(w)}</div></div>`; }).join('')}${box('Pointa', `<p>${txt(b.tip)}</p>`)}`;
  function bonuses() {
    const li = b => `<li><a href="#/bonus/${b.id}"><span class="no">${b.official ? 'oficiální vzor' : 'AI ' + b.id.slice(1)}${b.hard ? ' · těžší' : ''}</span><span><b>${b.t}</b><br><span class="no">${b.ch}</span></span><span class="st${S.bonus[b.id] !== undefined ? ' known' : ''}">${S.bonus[b.id] !== undefined ? S.bonus[b.id] + ' / 12' : ''}</span></a></li>`;
    mount(main, back('#/', 'Teorie') + `<h1 class="page-title">Které implikace platí?</h1>${AI_NOTE}<div class="col"><p>U každé úlohy rozhodni o všech dvanácti implikacích. Platnou dokaž, neplatnou vyvrať protipříkladem.</p><h2 class="sub">Zadání od přednášejícího</h2><ul class="items">${BONUSY.filter(b => b.official).map(li).join('')}</ul><h2 class="sub">Úlohy od AI</h2><ul class="items">${AI_B.map(li).join('')}</ul></div>`);
  }
  function bonus(id) {
    const b = bonusById[id]; if (!b) return notFound(); const g = {}, i = BONUSY.indexOf(b), nx = BONUSY[i + 1];
    mount(main, back('#/bonusy', 'Bonusy') + `<article class="col"><div class="meta"><span class="chip">${b.official ? 'oficiální vzor' : 'od AI'}</span><span>${b.ch}</span></div><h1 class="page-title">${b.t}</h1>
      ${b.official ? `<div class="ai"><b>Zadání oficiální, řešení od AI</b>${txt(b.warn)}</div>` : AI_NOTE}${bonusTask(b)}
      <h2 class="sub">Tvůj odhad</h2><div class="imps">${PAIRS.map(k => `<div class="im"><span>(${k[0]}) ⇒ (${k[1]})</span><span class="seg" role="group" aria-label="(${k[0]}) implikuje (${k[1]})"><button type="button" data-i="${k}" data-v="1" aria-pressed="false">platí</button><button type="button" data-i="${k}" data-v="0" aria-pressed="false">neplatí</button></span></div>`).join('')}</div>
      <div class="actions"><button type="button" class="primary" id="chk">Zkontrolovat a ukázat řešení</button><span class="muted small" id="left" aria-live="polite"></span></div><div id="sol"></div>
      ${nx ? `<nav class="pn"><span></span><a href="#/bonus/${nx.id}">${nx.t} →</a></nav>` : ''}</article>`);
    $$('[data-i]').forEach(x => x.onclick = () => { g[x.dataset.i] = +x.dataset.v; $$(`[data-i="${x.dataset.i}"]`).forEach(y => { y.classList.toggle('on', y === x); y.setAttribute('aria-pressed', y === x); }); $('#left').textContent = `rozhodnuto ${Object.keys(g).length} z 12`; });
    $('#chk').onclick = () => {
      const n = PAIRS.filter(k => g[k] === b.imp[k][0]).length, full = Object.keys(g).length === 12;
      if (full) { S.bonus[id] = Math.max(n, S.bonus[id] ?? 0); save(); }
      $$('[data-i]').forEach(x => { x.disabled = true; }); $('#chk').hidden = true; $('#left').textContent = Object.keys(g).length ? `Správně ${n} z ${Object.keys(g).length} rozhodnutých.` : 'Řešení bez odhadu.';
      mount($('#sol'), bonusSol(b, g));
    };
  }

  /* ---------- router ---------- */
  const notFound = () => mount(main, back('#/', 'Teorie') + '<p class="empty">Tahle stránka neexistuje.</p>');
  const ROUTES = { '': home, dukazy: proofs, dukaz: proof, mapa, pojmy: terms, pojem: term, karticky: cards, ustni: () => { if (S.exam && S.exam.saved) { S.exam = null; save(); } exam(); }, bonusy: bonuses, bonus };
  let first = true;
  function route() {
    clearInterval(tick); keys = null;
    const raw = location.hash.replace(/^#\/?/, ''); if (raw === 'main') return;
    let [r, a] = raw.split('/'); try { a = decodeURIComponent(a || ''); } catch (e) { a = ''; }
    /* do mapy se vrací na stejné místo jen z důkazu nebo pojmu, jinak začíná od začátku */
    if (r === 'mapa' ? !M.on : r !== 'dukaz' && r !== 'pojem') Object.assign(M, M0, { on: r === 'mapa' }); saveM();
    document.body.classList.toggle('is-map', r === 'mapa'); /* mapa vyplní celé okno, stránka se neposouvá */
    (Object.prototype.hasOwnProperty.call(ROUTES, r) ? ROUTES[r] : notFound)(a);
    const h = $('h1', main) || $('h2', main); document.title = (h && r ? h.textContent + ' · ' : '') + 'Matematika 1 · teorie k ústní';
    if (!first) { window.scrollTo(0, 0); (r === 'mapa' && $('.mn.sel') || main).focus({ preventScroll: true }); } first = false;
  }
  window.addEventListener('hashchange', route);
  /* jiný panel uložil pokrok: převzít, ať ho tenhle nepřepíše */
  window.addEventListener('storage', e => { if (e.key !== KEY && e.key !== null) return; Object.assign(S, EMPTY(), load()); if (location.hash.startsWith('#/ustni')) { clearInterval(tick); exam(); } });
  document.addEventListener('keydown', e => { if (keys) keys(e); });
  $('#skip').onclick = e => { e.preventDefault(); main.focus(); };
  ZALOHA.bind(KEY);
  $('#btn-theme').onclick = () => {
    const c = document.documentElement, cur = c.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), n = cur === 'dark' ? 'light' : 'dark';
    c.setAttribute('data-theme', n); try { localStorage.setItem('theme', n); } catch (e) {}
  };
  route();
})();
