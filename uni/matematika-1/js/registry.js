// Registr příkladů. Každý datový soubor volá addSource(zdroj, [příklady]).
window.SOURCES = [];
window.PROBLEMS = [];
window.addSource = function (src, problems) {
  window.SOURCES.push(src);
  problems.forEach(p => {
    p.id = p.id || `${src.id}-${p.n}`;
    if ((window.HIDDEN_DUPLICATES || []).includes(p.id)) return;
    p.src = src;
    window.PROBLEMS.push(p);
  });
};
