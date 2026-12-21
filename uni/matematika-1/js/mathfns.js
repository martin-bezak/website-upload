// Globální matematické funkce pro zápis grafů v datech (české názvy jako ve skriptech).
// Všechny vracejí NaN mimo definiční obor, aby se graf v těch místech přerušil.
(function (g) {
  g.sin = Math.sin; g.cos = Math.cos;
  g.tg = Math.tan; g.tan = Math.tan;
  g.cotg = x => 1 / Math.tan(x);
  g.arcsin = Math.asin; g.arccos = Math.acos;
  g.arctg = Math.atan; g.arctan = Math.atan;
  g.arccotg = x => Math.PI / 2 - Math.atan(x);
  g.exp = Math.exp;
  g.ln = Math.log; g.log = Math.log;
  g.sqrt = Math.sqrt; g.abs = Math.abs;
  g.cbrt = Math.cbrt;
  // reálná n-tá odmocnina (pro lichá n i ze záporných čísel)
  g.root = (x, n) => (x < 0 && n % 2 === 1) ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n);
  // reálná mocnina x^(p/q) s lichým q, např. rpow(x, 2, 3) = (x^2)^(1/3)
  g.rpow = (x, p, q) => g.root(Math.pow(x, p), q);
  g.pow = Math.pow;
  g.sgn = x => (x > 0 ? 1 : x < 0 ? -1 : 0);
  g.floor = Math.floor;     // celá část [x]
  g.max = Math.max; g.min = Math.min;
  g.PI = Math.PI; g.E = Math.E;
  g.fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  g.binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
})(typeof window !== 'undefined' ? window : globalThis);
