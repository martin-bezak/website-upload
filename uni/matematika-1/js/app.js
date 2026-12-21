(function () {
  'use strict';

  const CATS = {
    posl: { name: 'Limita posloupnosti', short: 'Posloupnosti', test: 10 },
    fce: { name: 'Limita funkce', short: 'Limity funkcí', test: 15 },
    der: { name: 'Spojitost a derivace', short: 'Derivace', test: 10 },
    prub: { name: 'Průběh funkce', short: 'Průběh', test: 15 },
  };
  const CAT_ORDER = ['posl', 'fce', 'der', 'prub'];
  const LS_KEY = 'm1-ucebnice-v1';
  const $ = (s, el = document) => el.querySelector(s);
  const main = $('main');

  // ---------- stav (localStorage) ----------
  function loadState() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { s = {}; }
    s.status = s.status || {};
    s.tests = s.tests || [];
    s.filter = Object.assign({ mode: 'new', lecturer: '', sbirky: true }, s.filter || {});
    return s;
  }
  let state = loadState();
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* soukromé okno apod. */ }
    updateHeader();
  }

  const byId = {};
  PROBLEMS.forEach(p => { byId[p.id] = p; });

  // ---------- KaTeX ----------
  window.renderMath = function (el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false,
        macros: { '\\tg': '\\operatorname{tg}', '\\cotg': '\\operatorname{cotg}', '\\arctg': '\\operatorname{arctg}',
          '\\arccotg': '\\operatorname{arccotg}', '\\sgn': '\\operatorname{sgn}', '\\R': '\\mathbb R', '\\N': '\\mathbb N' },
      });
    }
  };

  // ---------- filtry ----------
  function isSbirka(p) { return p.src.lecturer === 'sbírka'; }
  function statusOf(p) { return (state.status[p.id] || {}).s || ''; }
  function pool(cat, ignoreMode) {
    const f = state.filter;
    return PROBLEMS.filter(p =>
      (!cat || p.cat === cat) &&
      (!f.lecturer || p.src.lecturer === f.lecturer) &&
      (f.sbirky || !isSbirka(p)) &&
      (ignoreMode || f.mode === 'all' ||
        (f.mode === 'new' && !statusOf(p)) ||
        (f.mode === 'repeat' && statusOf(p) !== 'ok')));
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function filtersHTML() {
    const f = state.filter;
    const lects = [...new Set(SOURCES.map(s => s.lecturer))].filter(l => l !== 'sbírka').sort((a, b) => a.localeCompare(b, 'cs'));
    const seg = (v, l) => `<button data-mode="${v}" class="${f.mode === v ? 'on' : ''}">${l}</button>`;
    return `<div class="filters">
      <div class="seg">${seg('new', 'Jen neřešené')}${seg('repeat', 'Neřešené + k zopakování')}${seg('all', 'Všechny')}</div>
      <label>Vyučující <select id="f-lect"><option value="">všichni</option>${lects.map(l => `<option ${l === f.lecturer ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
      <label><input type="checkbox" id="f-sb" ${f.sbirky ? 'checked' : ''}> i příklady ze sbírek</label>
    </div>`;
  }
  function bindFilters(rerender) {
    main.querySelectorAll('.filters [data-mode]').forEach(b => b.onclick = () => { state.filter.mode = b.dataset.mode; save(); rerender(); });
    const l = $('#f-lect'); if (l) l.onchange = () => { state.filter.lecturer = l.value; save(); rerender(); };
    const s = $('#f-sb'); if (s) s.onchange = () => { state.filter.sbirky = s.checked; save(); rerender(); };
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  // ---------- hlavička ----------
  function updateHeader() {
    const done = PROBLEMS.filter(p => statusOf(p)).length;
    const el = $('#hdr-progress');
    if (el) el.textContent = `zvládnuto ${PROBLEMS.filter(p => statusOf(p) === 'ok').length} / ${PROBLEMS.length}`;
  }

  // ---------- domovská stránka ----------
  function viewHome() {
    const total = PROBLEMS.length, okAll = PROBLEMS.filter(p => statusOf(p) === 'ok').length;
    let html = `<section class="head m1-head"><div class="wrap">
        <p class="kicker">FSV UK · zkouška z Matematiky 1</p>
        <h1>Matematika&nbsp;1</h1>
        <p class="lead">Zkouškové příklady s podrobným řešením krok za krokem a grafem. Procvičuj podle typu, nebo si napiš celou písemku na čas.</p>
        <div class="facts"><span><b>${total}</b>příkladů</span><span><b>${SOURCES.length}</b>písemek a sbírek</span><span><b>${okAll}</b>zvládnuto</span></div>
      </div></section>`;
    if (state.current && state.current.start) html += `<div class="notice"><b>${state.current.done ? 'Máš odevzdanou, ale neuloženou písemku.' : 'Máš rozpracovanou písemku.'}</b> <a href="#/test">Pokračovat</a></div>`;
    html += filtersHTML();
    html += `<h2 class="sec-title">Procvičování podle typu</h2><div class="ledger">`;
    for (const c of CAT_ORDER) {
      const all = pool(c, true), avail = pool(c), done = all.filter(p => statusOf(p) === 'ok').length;
      html += `<a class="lrow" href="#/cat/${c}">
        <span class="fig">${avail.length}</span>
        <div><h3>${CATS[c].name}</h3>
        <span class="sub">${avail.length} k dispozici podle filtru · celkem ${all.length} · zvládnuto ${done}</span>
        <span class="meter" style="display:block"><i style="width:${all.length ? done / all.length * 100 : 0}%"></i></span></div>
      </a>`;
    }
    html += `</div>
      <section class="testpanel">
        <div><h2>Náhodná písemka</h2>
          <p>Čtyři úlohy jako u zkoušky: limita posloupnosti 10 b, limita funkce 15 b, spojitost a derivace 10 b, průběh funkce 15 b. Na čas, potom řešení a vlastní bodování.</p>
          <a class="btn primary" href="#/test/new">Začít písemku</a></div>
        <div class="pts">50<small>bodů, na úspěch víc než 25</small></div>
      </section>`;
    html += `<h2 class="sec-title">Další</h2><div class="more">
      <a class="btn" href="#/tahak">Tahák: známé limity a postupy</a>
      <a class="btn" href="#/list/all">Seznam všech příkladů</a>
      <a class="btn" href="#/history">Historie písemek (${state.tests.length})</a>
      <a class="btn" href="#/sources">Zdroje</a>
    </div>`;
    main.innerHTML = html;
    main.querySelectorAll('[data-go]').forEach(el => el.onclick = () => { location.hash = el.dataset.go; });
    bindFilters(viewHome);
  }

  // ---------- vykreslení příkladu ----------
  function metaHTML(p, inTest) {
    const st = statusOf(p);
    const stChip = st === 'ok' ? '<span class="chip ok">zvládnuto</span>' : st === 'bad' ? '<span class="chip bad">k zopakování</span>' : '';
    const lvl = p.level ? `<span class="chip gray">obtížnost ${'●'.repeat(p.level)}${'○'.repeat(3 - p.level)}</span>` : '';
    const src = inTest ? '' : `<span>${esc(p.src.name)}, úloha ${p.n}</span>`;
    const pts = inTest ? `<span class="chip">${CATS[p.cat].test} bodů</span>` : (p.points ? `<span class="chip gray">${p.points} b</span>` : '');
    return `<div class="meta"><span class="chip">${CATS[p.cat].name}</span>${pts}${lvl}${inTest ? '' : stChip}${src}</div>`;
  }

  // Vrátí element s příkladem; opts.inTest skrývá řešení, opts.locked = řešení nelze odkrýt.
  function problemEl(p, opts = {}) {
    const el = document.createElement('div');
    el.className = 'problem';
    el.innerHTML = `${metaHTML(p, opts.inTest)}${opts.title ? `<h3>${opts.title}</h3>` : ''}
      <div class="task">${p.task}</div>
      <div class="actions"></div>
      <div class="reveal"></div>
      <div class="graphs"></div>`;
    const act = $('.actions', el), rev = $('.reveal', el), gr = $('.graphs', el);
    let shown = 0, hintShown = false, ansShown = false, graphsShown = false, graphsDrawn = false;

    function renderReveal() {
      let h = '';
      if (hintShown && p.hint) h += `<div class="box hint"><h4>Nápověda</h4>${p.hint}</div>`;
      if (ansShown) h += `<div class="box answer"><h4>Výsledek</h4>${p.answer}</div>`;
      if (shown > 0) {
        h += `<div class="steps">` + p.steps.slice(0, shown).map(s => `<div class="step"><h5>${s.t.replace(/^\s*\d+[.)]\s*/, '')}</h5>${s.b}</div>`).join('') + `</div>`;
        if (shown >= p.steps.length) {
          if (p.scoring) h += `<div class="scoring"><b>Bodování:</b> ${p.scoring}</div>`;
          if (p.note) h += `<div class="box note"><h4>Poznámka</h4>${p.note}</div>`;
          if (p.tags && p.tags.length) h += `<div class="tags">${p.tags.map(t => `<span class="chip gray">${esc(t)}</span>`).join('')}</div>`;
        }
      }
      rev.innerHTML = h;
      renderMath(rev);
      if (graphsShown && !graphsDrawn) { graphsDrawn = true; renderGraphs(gr, p.graphs); }
      renderActions();
    }

    function renderActions() {
      act.innerHTML = '';
      if (opts.locked) return;
      const b = (label, fn, cls = '') => { const x = document.createElement('button'); x.innerHTML = label; x.className = cls; x.onclick = fn; act.appendChild(x); return x; };
      if (p.hint && !hintShown) b('Nápověda', () => { hintShown = true; renderReveal(); });
      if (!ansShown) b('Výsledek', () => { ansShown = true; renderReveal(); });
      if (shown < p.steps.length) {
        b(shown === 0 ? 'Řešení krok za krokem' : `Další krok (${shown + 1}/${p.steps.length})`, () => { shown++; if (shown === p.steps.length) graphsShown = true; renderReveal(); });
        b('Celé řešení', () => { shown = p.steps.length; ansShown = true; graphsShown = true; renderReveal(); }, 'primary');
      }
      if (!graphsShown && p.graphs && p.graphs.length) b('Graf', () => { graphsShown = true; renderReveal(); });
      if (!opts.inTest) {
        const sp = document.createElement('span'); sp.className = 'spacer'; act.appendChild(sp);
        const st = statusOf(p);
        b('✓ Zvládnuto', () => setStatus(p, st === 'ok' ? '' : 'ok'), 'ok' + (st === 'ok' ? ' primary' : ''));
        b('✗ K zopakování', () => setStatus(p, st === 'bad' ? '' : 'bad'), 'bad');
      }
    }
    function setStatus(p, s) {
      if (s) state.status[p.id] = { s, t: Date.now() }; else delete state.status[p.id];
      save();
      $('.meta', el).outerHTML = metaHTML(p, opts.inTest);
      renderMath($('.meta', el) || el);
      renderActions();
      if (opts.onStatus) opts.onStatus(s);
    }
    el.revealAll = () => { shown = p.steps.length; ansShown = true; graphsShown = true; opts.locked = false; opts.inTest = true; renderReveal(); };
    renderMath(el);
    renderActions();
    return el;
  }

  // ---------- procvičování kategorie ----------
  function viewCat(cat) {
    const list = pool(cat);
    if (!list.length) {
      main.innerHTML = filtersHTML() + `<div class="empty">V kategorii <b>${CATS[cat].name}</b> nejsou podle filtru žádné příklady.<br><br>
        <button id="all">Zobrazit i vyřešené</button> <a class="btn" href="#/">Zpět</a></div>`;
      bindFilters(() => viewCat(cat));
      $('#all').onclick = () => { state.filter.mode = 'all'; save(); viewCat(cat); };
      return;
    }
    location.replace(`#/p/${encodeURIComponent(pick(list).id)}/${cat}`);
  }

  function viewProblem(id, fromCat) {
    const p = byId[id];
    if (!p) { main.innerHTML = `<div class="empty">Příklad nenalezen. <a href="#/">Domů</a></div>`; return; }
    const cat = fromCat || p.cat;
    const rest = pool(cat).filter(q => q.id !== id);
    main.innerHTML = `<div class="row backrow">
        <a class="btn" href="#/">← Přehled</a>
        <a class="btn" href="#/list/${cat}">Seznam: ${CATS[cat].short}</a>
        <span class="spacer"></span>
        <span class="muted small">${rest.length} dalších dle filtru</span>
        <button class="primary" id="next" ${rest.length ? '' : 'disabled'}>Další náhodný →</button>
      </div>`;
    main.appendChild(problemEl(p, { onStatus: s => { if (s) $('#next').focus(); } }));
    $('#next').onclick = () => { location.hash = `#/p/${encodeURIComponent(pick(rest).id)}/${cat}`; };
    window.scrollTo(0, 0);
  }

  // ---------- seznam ----------
  function viewList(cat) {
    const c = cat === 'all' ? null : cat;
    const list = pool(c).slice().sort((a, b) => CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat) || a.src.name.localeCompare(b.src.name, 'cs') || a.n - b.n);
    const tabs = ['all', ...CAT_ORDER].map(k => `<a class="btn${k === cat ? ' on' : ''}" href="#/list/${k}">${k === 'all' ? 'Vše' : CATS[k].short}</a>`).join('');
    let html = `<div class="row backrow tabs"><a class="btn" href="#/">← Přehled</a>${tabs}</div>` + filtersHTML();
    if (!list.length) html += `<div class="empty">Nic neodpovídá filtru.</div>`;
    else {
      html += `<table class="list"><thead><tr><th>Typ</th><th>Zadání</th><th>Zdroj</th><th>Stav</th></tr></thead><tbody>`;
      html += list.map(p => {
        const st = statusOf(p);
        return `<tr data-id="${esc(p.id)}"><td>${CATS[p.cat].short}</td><td class="preview">${p.task.replace(/^[^$]*?(?=\$)/, '')}</td>
          <td class="small">${esc(p.src.name)}<br><span class="muted">úloha ${p.n}</span></td>
          <td>${st === 'ok' ? '<span class="chip ok">✓</span>' : st === 'bad' ? '<span class="chip bad">✗</span>' : ''}</td></tr>`;
      }).join('');
      html += `</tbody></table><p class="muted small">${list.length} příkladů</p>`;
    }
    main.innerHTML = html;
    bindFilters(() => viewList(cat));
    main.querySelectorAll('tr[data-id]').forEach(tr => tr.onclick = () => { location.hash = `#/p/${encodeURIComponent(tr.dataset.id)}/${byId[tr.dataset.id].cat}`; });
    renderMath(main);
  }

  // ---------- písemka ----------
  function newTest() {
    const ids = [], fallback = [];
    for (const c of CAT_ORDER) {
      let list = pool(c);
      if (!list.length) { list = pool(c, true); if (list.length) fallback.push(CATS[c].name); }
      if (!list.length) continue;
      ids.push(pick(list).id);
    }
    state.current = { ids, start: null, minutes: state.lastMinutes || 120, done: false, fallback };
    save();
  }

  function viewTestNew() {
    const unfinished = state.current && state.current.start;
    main.innerHTML = `<div class="row backrow"><a class="btn" href="#/">← Přehled</a></div>${filtersHTML()}
      <div class="card">
        <h2>Náhodná písemka</h2>
        <p>Z každé kategorie se náhodně vybere jedna úloha podle filtru výše (např. „Jen neřešené“). Bodování jako u zkoušky:
        limita posloupnosti 10 b, limita funkce 15 b, spojitost a derivace 10 b, průběh funkce 15 b — celkem 50, na úspěch je potřeba více než 25.</p>
        <div class="row"><label>Čas: <input type="number" id="mins" min="0" step="5" value="${state.lastMinutes || 120}"> min</label>
          <span class="muted small">(0 = bez časového limitu)</span></div>
        <div class="row" style="margin-top:var(--s24)">
          <button class="primary" id="go">Vygenerovat a začít</button>
          ${unfinished ? '<a class="btn" href="#/test">Pokračovat v rozpracované</a>' : ''}
        </div>
      </div>`;
    bindFilters(viewTestNew);
    $('#go').onclick = () => {
      if (unfinished && !confirm('Rozpracovaná/neuložená písemka bude zahozena. Pokračovat?')) return;
      state.lastMinutes = Math.max(0, +$('#mins').value || 0);
      newTest();
      state.current.minutes = state.lastMinutes;
      state.current.start = Date.now();
      save();
      location.hash = '#/test';
    };
  }

  let timerHandle = null;
  function viewTest() {
    const t = state.current;
    if (!t || !t.start) { location.replace('#/test/new'); return; }
    if (t.ids.some(id => !byId[id])) {
      if (t.scores) t.scores = t.scores.filter((_, i) => byId[t.ids[i]]);
      t.ids = t.ids.filter(id => byId[id]); save();
    }
    const probs = t.ids.map(id => byId[id]).filter(Boolean);
    const total = probs.reduce((s, p) => s + CATS[p.cat].test, 0);
    main.innerHTML = `<div class="row testbar">
        <a class="btn" href="#/">← Přehled</a><span class="spacer"></span>
        <span class="timer" id="timer"></span>
        ${t.done ? '' : '<button class="primary" id="submit">Odevzdat a ukázat řešení</button>'}
      </div>
      ${t.fallback && t.fallback.length ? `<div class="notice">V kategorii ${t.fallback.join(', ')} už nebyly žádné neřešené příklady, vybral jsem z již řešených.</div>` : ''}
      <div id="probs"></div><div id="summary"></div>`;
    const wrap = $('#probs');
    const els = probs.map((p, i) => {
      const e = problemEl(p, { inTest: true, locked: !t.done, title: `Úloha ${i + 1}` });
      wrap.appendChild(e);
      return e;
    });
    if (t.done) showResults(); else startTimer();

    function startTimer() {
      clearInterval(timerHandle);
      const tick = () => {
        const el = $('#timer'); if (!el) { clearInterval(timerHandle); return; }
        const elapsed = (Date.now() - t.start) / 1000;
        if (t.minutes > 0) {
          const left = t.minutes * 60 - elapsed;
          el.textContent = left > 0 ? fmtTime(left) : 'čas vypršel';
          el.className = 'timer' + (left < 600 ? ' low' : '');
        } else el.textContent = fmtTime(elapsed);
      };
      tick(); timerHandle = setInterval(tick, 1000);
      $('#submit').onclick = () => {
        if (!confirm('Odevzdat písemku a zobrazit řešení?')) return;
        t.done = true; t.end = Date.now(); t.scores = t.ids.map(() => null); save();
        clearInterval(timerHandle);
        viewTest();
      };
    }

    function showResults() {
      $('#timer').textContent = 'čas: ' + fmtTime(((t.end || Date.now()) - t.start) / 1000);
      els.forEach((e, i) => {
        e.revealAll();
        const p = probs[i], max = CATS[p.cat].test;
        const sc = document.createElement('div');
        sc.className = 'score';
        sc.innerHTML = `<span>Moje body:</span><input type="number" min="0" max="${max}" step="0.5" value="${t.scores[i] ?? ''}"> / ${max}
          <span class="muted small">— ohodnoť se podle řešení a bodování</span><span class="spacer"></span>
          <a class="small" href="#/p/${encodeURIComponent(p.id)}/${p.cat}">otevřít samostatně</a>`;
        e.appendChild(sc);
        $('input', sc).oninput = ev => { const v = ev.target.value; t.scores[i] = v === '' ? null : Math.min(max, Math.max(0, +v)); save(); sum(); };
        $('input', sc).onchange = ev => { if (t.scores[i] !== null) ev.target.value = t.scores[i]; };
      });
      $('#summary').innerHTML = `<div class="card"><div class="row"><b id="sum"></b><span class="spacer"></span>
        <button class="primary" id="savebtn">Uložit výsledek do historie</button><a class="btn" href="#/test/new">Nová písemka</a></div>
        <p class="muted small">Po uložení se úlohy s ≥ 60 % bodů označí jako zvládnuté, ostatní jako k zopakování.</p></div>`;
      sum();
      $('#savebtn').onclick = () => {
        if (t.scores.some(s => s === null) && !confirm('Některé úlohy nemají body (počítají se jako 0). Uložit?')) return;
        const scores = t.scores.map(s => s || 0);
        probs.forEach((p, i) => { state.status[p.id] = { s: scores[i] >= 0.6 * CATS[p.cat].test ? 'ok' : 'bad', t: Date.now() }; });
        state.tests.unshift({ date: t.start, end: t.end, ids: t.ids, scores, max: probs.map(p => CATS[p.cat].test) });
        state.current = null; save();
        location.hash = '#/history';
      };
    }
    function sum() {
      const s = t.scores.reduce((a, b) => a + (b || 0), 0);
      $('#sum').textContent = `Celkem ${s} / ${total} bodů — ${s > total / 2 ? 'prošel bys ✓' : 'zatím pod hranicí'}`;
    }
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(s).padStart(2, '0');
  }

  // ---------- historie a zdroje ----------
  function viewHistory() {
    let html = `<div class="row backrow"><a class="btn" href="#/">← Přehled</a></div><h2 class="sec-title">Historie písemek</h2>`;
    if (!state.tests.length) html += `<div class="empty">Zatím žádná uložená písemka.</div>`;
    else html += `<table class="list"><thead><tr><th>Datum</th><th>Body</th><th>Úlohy</th></tr></thead><tbody>` +
      state.tests.map(t => {
        const s = t.scores.reduce((a, b) => a + b, 0), m = t.max.reduce((a, b) => a + b, 0);
        return `<tr><td>${new Date(t.date).toLocaleString('cs-CZ')}</td>
          <td><b style="color:${s > m / 2 ? 'var(--text)' : 'var(--accent)'}">${s} / ${m}</b></td>
          <td class="small">${t.ids.map((id, i) => byId[id] ? `<a href="#/p/${encodeURIComponent(id)}/${byId[id].cat}">${CATS[byId[id].cat].short}</a> (${t.scores[i]}/${t.max[i]})` : id).join(' · ')}</td></tr>`;
      }).join('') + `</tbody></table>`;
    main.innerHTML = html;
  }

  function viewSources() {
    const rows = SOURCES.slice().sort((a, b) => a.name.localeCompare(b.name, 'cs')).map(s => {
      const ps = PROBLEMS.filter(p => p.src === s);
      const cnt = CAT_ORDER.map(c => ps.filter(p => p.cat === c).length);
      return `<tr><td>${esc(s.name)}</td><td>${esc(s.year || '')}</td><td>${cnt.join(' / ')}</td><td class="small muted">${esc(s.file || '')}</td></tr>`;
    }).join('');
    main.innerHTML = `<div class="row backrow"><a class="btn" href="#/">← Přehled</a></div><h2 class="sec-title">Zdroje (${SOURCES.length})</h2>
      <table class="list"><thead><tr><th>Zdroj</th><th>Rok</th><th>posl / fce / der / prům</th><th>Soubor</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  // ---------- záloha pokroku ----------
  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'm1-pokrok-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
  }
  function importProgress() {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = () => {
      const r = new FileReader();
      r.onload = () => {
        try {
          const s = JSON.parse(r.result);
          if (!s.status) throw new Error('neplatný soubor');
          if (!Array.isArray(s.tests)) delete s.tests;
          const merged = Object.assign(loadState(), s);
          merged.filter = Object.assign({ mode: 'new', lecturer: '', sbirky: true }, merged.filter || {});
          try { localStorage.setItem(LS_KEY, JSON.stringify(merged)); } catch (e) { /* ignore */ }
          state = merged; save();
          route();
          alert('Pokrok načten.');
        } catch (e) { alert('Soubor se nepodařilo načíst: ' + e.message); }
      };
      r.readAsText(inp.files[0]);
    };
    inp.click();
  }

  // ---------- směrování ----------
  function route() {
    if (location.hash && !location.hash.startsWith('#/')) return;   // např. #main ze skip odkazu
    clearInterval(timerHandle);
    const dec = x => { try { return decodeURIComponent(x); } catch (e) { return x; } };
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(dec);
    const [a, b, c] = parts;
    if (a === 'cat' && CATS[b]) viewCat(b);
    else if (a === 'p') viewProblem(b, CATS[c] ? c : null);
    else if (a === 'list') viewList(CATS[b] ? b : 'all');
    else if (a === 'test' && b === 'new') viewTestNew();
    else if (a === 'test') viewTest();
    else if (a === 'history') viewHistory();
    else if (a === 'sources') viewSources();
    else if (a === 'tahak') { main.innerHTML = `<div class="row backrow"><a class="btn" href="#/">← Přehled</a></div>` + '<h2 class="sec-title">Tahák</h2>' + (window.TAHAK || ''); renderMath(main); }
    else viewHome();
    updateHeader();
  }

  window.addEventListener('hashchange', route);
  $('#skip').onclick = e => { e.preventDefault(); main.focus(); };
  window.addEventListener('storage', e => { if (e.key === LS_KEY) { state = loadState(); updateHeader(); } });
  $('#btn-export').onclick = exportProgress;
  $('#btn-import').onclick = importProgress;
  // Režim světlý/tmavý: stejná volba jako na celém webu (localStorage 'theme')
  $('#btn-theme').onclick = () => {
    const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
    redrawAllPlots();
  };
  if (!window.renderMathInElement) {
    const w = document.createElement('div');
    w.className = 'notice';
    w.textContent = 'Nepodařilo se načíst KaTeX (je potřeba internet) — vzorce se zobrazí jako zdrojový LaTeX.';
    main.before(w);
  }
  route();
})();
