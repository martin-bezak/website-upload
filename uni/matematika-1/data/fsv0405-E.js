addSource({ id: 'fsv0405-E', name: 'ZS 2004/05 (IES FSV), verze E', lecturer: 'neuvedeno', year: '2004/05', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0405/mi_e.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 1,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\sqrt[n]{n^n+2^n+n^2}\cdot\log\left(1+\frac7n\right).$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$7$`,
  hint: String.raw`Odmocnina se chová jako $n$. Zbytek je známá limita $\frac{\log(1+y)}y\to1$.`,
  tags: ['n-tá odmocnina', 'dva strážníci', 'Heineho věta'],
  steps: [
    { t: 'Odmocnina', b: String.raw`Pro $n\ge2$ je $2^n\le n^n$ a $n^2\le n^n$, proto
$$n^n\le n^n+2^n+n^2\le3n^n\quad\Rightarrow\quad1\le\frac{\sqrt[n]{n^n+2^n+n^2}}n\le\sqrt[n]3\to1.$$
Podle dvou strážníků má prostřední výraz limitu $1$.` },
    { t: 'Logaritmus', b: String.raw`Podle <b>Heineho věty</b> a $\lim_{y\to0}\frac{\log(1+y)}y=1$ ($y_n=\frac7n\to0$, $y_n\neq0$):
$$n\log\left(1+\frac7n\right)=7\cdot\frac{\log\left(1+\frac7n\right)}{\frac7n}\to7.$$` },
    { t: 'Závěr', b: String.raw`$$\frac{\sqrt[n]{n^n+2^n+n^2}}n\cdot n\log\left(1+\frac7n\right)\to1\cdot7=\mathbf7.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $7$',
    x: [0, 101], y: [0, 9],
    seq: { a: n => n * pow(1 + pow(2 / n, n) + pow(n, 2 - n), 1 / n) * Math.log1p(7 / n), from: 1, to: 100, label: '$a_n$' },
    hlines: [{ y: 7, label: 'L = 7' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\cos x+\sin^2x\right)^{\frac1{x^2}}.$$`,
  answer: String.raw`$\sqrt e$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna je $\cos x-\cos^2x=\cos x(1-\cos x)$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`Označme $z(x)=\cos x+\sin^2x\to1$. Na $P(0,\frac\pi2)$ je $z(x)>0$ a výraz je $\exp\left(\dfrac{\ln z(x)}{x^2}\right)$. Dále
$$z(x)-1=\cos x-(1-\sin^2x)=\cos x-\cos^2x=\cos x\,(1-\cos x),$$
což je na $P(0,\frac\pi2)$ nenulové.` },
    { t: 'Limita exponentu', b: String.raw`$$\frac{\ln z(x)}{x^2}=\frac{\ln z(x)}{z(x)-1}\cdot\cos x\cdot\frac{1-\cos x}{x^2}\to1\cdot1\cdot\frac12=\frac12.$$
První zlomek podle <b>VOLSF</b> s vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, předpoklad $z(x)\neq1$ jsme ověřili.` },
    { t: 'Závěr', b: String.raw`Ze spojitosti exponenciály je limita $e^{1/2}=\mathbf{\sqrt e}$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.5, 1.5], y: [0.8, 2],
    fns: [{ f: x => abs(x) < 1e-3 ? NaN : pow(cos(x) + sin(x) ** 2, 1 / (x * x)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: sqrt(Math.E), label: 'L = √e' }],
    points: [{ x: 0, y: sqrt(Math.E), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\sqrt[3]{2-\sqrt x}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$D_f=[0,\infty)$, $f$ je na $D_f$ spojitá. $f'(x)=-\dfrac1{6\sqrt x\,\sqrt[3]{(2-\sqrt x)^2}}$ pro $x\in(0,4)\cup(4,\infty)$; $f'_+(0)=-\infty$, $f'(4)=-\infty$.`,
  hint: String.raw`Problémové body jsou ty, kde je nula pod některou odmocninou: $x=0$ a $x=4$.`,
  tags: ['třetí odmocnina', 'nevlastní derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Definiční obor a spojitost', b: String.raw`$D_f=[0,\infty)$ (třetí odmocnina je definovaná všude). $f$ je <b>spojitá</b> na $D_f$, v $0$ zprava.` },
    { t: 'Obecná derivace', b: String.raw`Pro $x>0$, $x\neq4$:
$$f'(x)=\frac1{3\sqrt[3]{(2-\sqrt x)^2}}\cdot\left(-\frac1{2\sqrt x}\right)=-\frac1{6\sqrt x\,\sqrt[3]{(2-\sqrt x)^2}}.$$` },
    { t: 'Body 0 a 4', b: String.raw`$f$ je v obou bodech spojitá (v $0$ zprava), použijeme větu o limitě derivace. Jmenovatel jde v obou případech k $0^+$, proto
$$f'_+(0)=-\infty,\qquad f'(4)=-\infty.$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{2-\\sqrt x}$',
    x: [-1, 12], y: [-1.6, 1.8],
    fns: [{ f: x => x >= 0 ? cbrt(2 - sqrt(x)) : NaN, label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: cbrt(2) }, { x: 4, y: 0, label: 'svislá tečna' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\exp\left(\frac3{4\log x}\right).$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$D_f=H_f=(0,1)\cup(1,\infty)$. Klesající na $(0,1)$ a na $(1,\infty)$, bez extrémů. Konvexní na $(0,e^{-3/2}]$, $[e^{-1/2},1)$ a $(1,\infty)$, konkávní na $[e^{-3/2},e^{-1/2}]$, inflexe $e^{-3/2}$ a $e^{-1/2}$. Asymptoty $x=1$ (zprava) a $y=1$ v $+\infty$.`,
  hint: String.raw`Označte $L=\log x$. Znaménko $f''$ určuje $4L^2+8L+3=(2L+1)(2L+3)$.`,
  tags: ['průběh', 'exponenciála', 'logaritmus', 'svislá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$x>0$ a $\log x\neq0$, tedy $D_f=(0,1)\cup(1,\infty)$. $f$ je na $D_f$ spojitá a kladná, není sudá, lichá ani periodická.` },
    { t: '2. Limity', b: String.raw`<ul>
<li>$x\to0+$: $\log x\to-\infty$, exponent k $0$, $f\to1$.</li>
<li>$x\to1-$: $\log x\to0^-$, exponent k $-\infty$, $f\to0$.</li>
<li>$x\to1+$: exponent k $+\infty$, $f\to+\infty$.</li>
<li>$x\to+\infty$: exponent k $0$, $f\to1$.</li>
</ul>` },
    { t: '3. První derivace, monotonie', b: String.raw`S $L=\log x$:
$$f'(x)=-\frac3{4xL^2}\,e^{\frac3{4L}}<0.$$
$f$ je <b>klesající</b> na $(0,1)$ a na $(1,\infty)$ (ne na celém $D_f$). Extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=e^{\frac3{4L}}\left[\frac9{16x^2L^4}+\frac34\cdot\frac{L^2+2L}{x^2L^4}\right]=\frac{3\,e^{\frac3{4L}}}{16x^2L^4}\left(4L^2+8L+3\right)=\frac{3\,e^{\frac3{4L}}}{16x^2L^4}(2L+1)(2L+3).$$
<table class="sign"><tr><th>interval</th><th>$(0,e^{-3/2})$</th><th>$(e^{-3/2},e^{-1/2})$</th><th>$(e^{-1/2},1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konvexní</td></tr></table>
<b>Inflexní body:</b> $e^{-3/2}\approx0{,}223$ s hodnotou $e^{-1/2}$ a $e^{-1/2}\approx0{,}607$ s hodnotou $e^{-3/2}$.` },
    { t: '5. Asymptoty', b: String.raw`Svislá $x=1$ (jen zprava), vodorovná $y=1$ v $+\infty$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(0,1)$ klesá od $1$ k $0$, na $(1,\infty)$ od $+\infty$ k $1$, krajní hodnoty se nenabývají: $H_f=(0,1)\cup(1,\infty)$. Pro graf: $f'(x)\to-\infty$ pro $x\to0+$ a $f'(x)\to0$ pro $x\to1-$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=e^{\\frac3{4\\log x}}$',
    x: [-0.3, 6], y: [-0.5, 5],
    fns: [{ f: x => x > 0 && x !== 1 ? exp(3 / (4 * ln(x))) : NaN, label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 1 }, { k: 0, q: 1 }],
    points: [{ x: exp(-1.5), y: exp(-0.5) }, { x: exp(-0.5), y: exp(-1.5), label: 'inflexe' }, { x: 1, y: 0, open: true }, { x: 0, y: 1, open: true }],
  }],
},
]);
