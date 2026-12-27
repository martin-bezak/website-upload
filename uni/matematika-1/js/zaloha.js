/* Společná záloha pokroku: příklady (index.html) i teorie (teorie.html) v jednom souboru.
   Formát je původní záloha příkladů { status, tests, … } a navíc klíč teorie: { known, hist, bonus }.
   Rozpracovaná ústní zkouška se nezálohuje. Co v souboru chybí, zůstane beze změny. */
window.ZALOHA = (function () {
  'use strict';
  const PRIKLADY = 'm1-ucebnice-v1', TEORIE = 'm1-teorie-v1';
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const read = k => { try { const s = JSON.parse(localStorage.getItem(k)); return isObj(s) ? s : null; } catch (e) { return null; } };
  /* pustí dál jen známé tvary, soubor může být ručně upravený */
  function cleanTheory(t) {
    const known = {}, bonus = {};
    if (isObj(t.known)) Object.keys(t.known).forEach(k => { if (/^[kdpv]:[\w-]+$/.test(k) && t.known[k]) known[k] = 1; });
    if (isObj(t.bonus)) Object.keys(t.bonus).forEach(k => { const n = t.bonus[k]; if (/^\w+$/.test(k) && Number.isInteger(n) && n >= 0 && n <= 12) bonus[k] = n; });
    const hist = (Array.isArray(t.hist) ? t.hist : []).filter(h => isObj(h) && Number.isFinite(h.at) && Number.isFinite(h.tot)).slice(0, 30).map(h => ({ at: h.at, tot: h.tot, ok: !!h.ok }));
    return { known, hist, bonus };
  }
  function build() {
    const out = Object.assign({}, read(PRIKLADY)), t = read(TEORIE);
    delete out.teorie;
    if (t) out.teorie = cleanTheory(t);
    return out;
  }
  function apply(text) {
    const s = JSON.parse(text);
    if (!isObj(s) || (!isObj(s.status) && !isObj(s.teorie))) throw new Error('neplatný soubor');
    const t = s.teorie; delete s.teorie;
    const writes = [];
    if (isObj(s.status)) {
      if (!Array.isArray(s.tests)) delete s.tests;
      writes.push([PRIKLADY, Object.assign({}, read(PRIKLADY), s)]);
    }
    if (isObj(t)) {
      const c = cleanTheory(t); Object.keys(c).forEach(k => { if (!(k in t)) delete c[k]; });
      writes.push([TEORIE, Object.assign({}, read(TEORIE), c)]);
    }
    writes.forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v)));
  }
  function save() {
    const data = build();
    if (!isObj(data.status) && !isObj(data.teorie)) { alert('Není co zálohovat: v tomto prohlížeči není uložený žádný pokrok.'); return; }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'm1-pokrok-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  function load() {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = () => {
      const r = new FileReader();
      r.onload = () => {
        try { apply(r.result); } catch (e) { alert('Soubor se nepodařilo načíst: ' + e.message); return; }
        alert('Pokrok načten.'); location.reload();
      };
      if (inp.files[0]) r.readAsText(inp.files[0]);
    };
    inp.click();
  }
  function reset() {
    if (!confirm('Opravdu začít znovu? Smaže se všechen pokrok v tomto prohlížeči: příklady i písemky, důkazy, kartičky, ústní i bonusy. Vrátit to jde jen ze zálohy.')) return;
    try { [PRIKLADY, TEORIE].forEach(k => localStorage.removeItem(k)); } catch (e) { alert('Pokrok se nepodařilo smazat: ' + e.message); return; }
    location.reload();
  }
  /* key = klíč pokroku, který stránka drží v paměti */
  const bind = key => { document.getElementById('btn-export').onclick = save; document.getElementById('btn-import').onclick = load; document.getElementById('btn-reset').onclick = reset;
    /* návrat tlačítkem Zpět oživí stránku se starým stavem v paměti, ten by přepsal novější uložený pokrok.
       Znovu načíst jen když se pokrok nebo režim mezitím změnil, jinak je návrat okamžitý. */
    const snap = () => { try { return JSON.stringify([key, 'theme'].map(k => localStorage.getItem(k))); } catch (e) { return ''; } };
    /* režim přepnutý v jiném panelu ještě před odchodem */
    const oldTheme = () => { try { const t = localStorage.getItem('theme'); return (t === 'dark' || t === 'light') && t !== document.documentElement.getAttribute('data-theme'); } catch (e) { return false; } };
    let left = null;
    window.addEventListener('pagehide', () => { left = snap(); });
    window.addEventListener('pageshow', e => { if (e.persisted && (snap() !== left || oldTheme())) location.reload(); });
  };
  return { build, apply, bind };
})();
