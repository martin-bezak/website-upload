addSource({ id: 'ies1011-A', name: 'ZS 2010/11 (IES FSV), verze A', lecturer: 'FSV 2010/11', year: '2010/11', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1011/mi-a.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\left[\sqrt{n^2+1}\right]+\left[\sqrt[3]{n^3+1}\right]+\left[\sqrt[4]{n^4+1}\right]}{\log\left(1^n+2^n+\dots+n^n\right)}\cdot\log n,$$
kde $[\dots]$ znamená celou část a $\log$ přirozený logaritmus.`,
  answer: String.raw`$3$`,
  hint: String.raw`Všechny tři celé části jsou přesně rovny $n$. Součet ve jmenovateli odhadněte zdola největším sčítancem a shora $n$-násobkem největšího sčítance.`,
  tags: ['celá část', 'dva strážníci', 'logaritmus'],
  steps: [
    { t: 'Celé části', b: String.raw`Pro $k\in\{2,3,4\}$ a $n\in\mathbb N$ platí $n^k\lt n^k+1<(n+1)^k$, tedy
$$n<\sqrt[k]{n^k+1}\lt n+1\quad\Rightarrow\quad\left[\sqrt[k]{n^k+1}\right]=n.$$
Čitatel zlomku je přesně $3n$.` },
    { t: 'Odhad součtu', b: String.raw`Největší z $n$ sčítanců je $n^n$, proto
$$n^n\le1^n+2^n+\dots+n^n\le n\cdot n^n=n^{n+1}.$$
Logaritmus je rostoucí, takže
$$n\log n\le\log(1^n+\dots+n^n)\le(n+1)\log n.$$` },
    { t: 'Dva strážníci', b: String.raw`Pro $n\ge2$ je $\log n>0$. Převrácením a vynásobením $3n\log n$ dostaneme
$$\frac{3n}{n+1}\le\frac{3n\log n}{\log(1^n+\dots+n^n)}\le3.$$` },
    { t: 'Závěr', b: String.raw`Protože $\frac{3n}{n+1}=\frac3{1+\frac1n}\to3$, je podle věty o dvou strážnících limita $\mathbf3$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $3$',
    x: [0, 61], y: [0, 3.6],
    seq: { a: n => { let s = 0; for (let k = 1; k <= n; k++) s += pow(k / n, n); return 3 * n * ln(n) / (n * ln(n) + ln(s)); }, from: 2, to: 60, label: '$a_n$' },
    hlines: [{ y: 3, label: 'L = 3' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to\frac\pi3}(2\cos x)^{\frac{\sqrt3}{\pi-3x}}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`Typ $1^\infty$. V exponentu se po rozkladu objeví diferenční podíl funkce $2\cos x$ v bodě $\frac\pi3$.`,
  tags: ['typ 1^∞', 'VOLSF', 'derivace jako limita'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`$2\cos\frac\pi3=1$, blízko $\frac\pi3$ je základ kladný a
$$(2\cos x)^{\frac{\sqrt3}{\pi-3x}}=\exp\left(\frac{\sqrt3\,\ln(2\cos x)}{\pi-3x}\right).$$` },
    { t: 'Rozklad exponentu', b: String.raw`Protože $\pi-3x=-3\left(x-\frac\pi3\right)$, je exponent
$$\frac{\ln(2\cos x)}{2\cos x-1}\cdot\frac{2\cos x-1}{x-\frac\pi3}\cdot\left(-\frac{\sqrt3}3\right).$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\ln(2\cos x)}{2\cos x-1}\to1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $y=2\cos x\to1$. Kosinus je na $(0,\frac\pi2)$ prostý, takže na $P(\frac\pi3,\frac\pi6)$ je $2\cos x\neq1$.</li>
<li>$\dfrac{2\cos x-1}{x-\frac\pi3}\to(2\cos x)'\Big|_{x=\frac\pi3}=-2\sin\frac\pi3=-\sqrt3$ (definice derivace).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent má limitu $1\cdot(-\sqrt3)\cdot\left(-\frac{\sqrt3}3\right)=1$. Exponenciála je spojitá, výsledek je $e^1=\mathbf e$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $\\pi/3$',
    x: [0.2, 1.55], y: [0, 5],
    fns: [{ f: x => abs(x - PI / 3) < 1e-4 ? NaN : pow(2 * cos(x), sqrt(3) / (PI - 3 * x)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.E, label: 'L = e' }],
    points: [{ x: PI / 3, y: Math.E, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 3,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\sqrt[3]{2^{|x^2-1|}-2}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. Pro $x\notin\{0,\pm1,\pm\sqrt2\}$ je $f'(x)=\dfrac{2^{|x^2-1|}\log2\cdot\operatorname{sgn}(x^2-1)\cdot2x}{3\sqrt[3]{(2^{|x^2-1|}-2)^2}}$; $f'(-\sqrt2)=-\infty$, $f'(\sqrt2)=+\infty$, $f'_\mp(0)=\pm\infty$, $f'_\mp(1)=\mp\frac23\log2$, $f'_\mp(-1)=\mp\frac23\log2$.`,
  hint: String.raw`Zvlášť vyšetřete body, kde je nulová absolutní hodnota ($x=\pm1$), a body, kde je nulový výraz pod odmocninou ($|x^2-1|=1$).`,
  tags: ['absolutní hodnota', 'třetí odmocnina', 'nevlastní derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Spojitost', b: String.raw`$D_f=\mathbb R$ a $f$ je složená ze spojitých funkcí, je tedy <b>spojitá na $\mathbb R$</b>. Navíc je sudá.` },
    { t: 'Problémové body a obecný vzorec', b: String.raw`Absolutní hodnota je nulová v $x=\pm1$. Pod odmocninou je nula, když $|x^2-1|=1$, tedy v $x=0$ a $x=\pm\sqrt2$. Jinde
$$f'(x)=\frac{2^{|x^2-1|}\cdot\log2\cdot\operatorname{sgn}(x^2-1)\cdot2x}{3\sqrt[3]{\left(2^{|x^2-1|}-2\right)^2}}.$$
Ve zvláštních bodech je $f$ spojitá, použijeme větu o limitě derivace.` },
    { t: 'Body ±1', b: String.raw`Pro $x\to1$ je $2^{|x^2-1|}\to1$ a jmenovatel $\to3\sqrt[3]{(-1)^2}=3$. Proto
$$f'_-(1)=-\frac23\log2,\qquad f'_+(1)=\frac23\log2.$$
Pro $x\to-1$ je $2x\to-2$ a $x^2-1>0$ vlevo od $-1$:
$$f'_-(-1)=-\frac23\log2,\qquad f'_+(-1)=\frac23\log2.$$` },
    { t: 'Body ±√2', b: String.raw`Čitatel jde k $2\log2\cdot(\pm2\sqrt2)$, jmenovatel k $0^+$. Proto
$$f'(\sqrt2)=+\infty,\qquad f'(-\sqrt2)=-\infty.$$` },
    { t: 'Bod 0', b: String.raw`Tady jde čitatel i jmenovatel k nule, počítáme z definice. Na $(-1,1)$ je $f(x)=\sqrt[3]{2\,(2^{-x^2}-1)}$ a $f(0)=0$:
$$\frac{f(x)}x=\sqrt[3]{2\cdot\frac{2^{-x^2}-1}{x^2}\cdot\frac1x}.$$
Podle VOLSF $\frac{2^{-x^2}-1}{x^2}=-\log2\cdot\frac{e^{-x^2\log2}-1}{-x^2\log2}\to-\log2$. Výraz pod odmocninou proto jde k $-\infty$ pro $x\to0+$ a k $+\infty$ pro $x\to0-$:
$$f'_+(0)=-\infty,\qquad f'_-(0)=+\infty.$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{2^{|x^2-1|}-2}$',
    x: [-2.4, 2.4], y: [-1.6, 3],
    fns: [{ f: x => cbrt(pow(2, abs(x * x - 1)) - 2), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 0, label: 'hrot' }, { x: 1, y: -1, label: 'zlom' }, { x: -1, y: -1, label: 'zlom' }, { x: sqrt(2), y: 0, label: 'svislá tečna' }, { x: -sqrt(2), y: 0 }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=x\cdot\exp\left(-\frac1{\log^2x}\right).$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$D_f=(0,1)\cup(1,\infty)$, $H_f=(0,\infty)$. Rostoucí na $(0,e^{-\sqrt[3]2}]$ a $(1,\infty)$, klesající na $[e^{-\sqrt[3]2},1)$; lokální maximum v $e^{-\sqrt[3]2}$ (hodnota asi $0{,}151$). Konkávní na $(0,e^{1-\sqrt3}]$ a $[e,e^{1+\sqrt3}]$, konvexní na $[e^{1-\sqrt3},1)$, $(1,e]$ a $[e^{1+\sqrt3},\infty)$; inflexe $e^{1-\sqrt3},e,e^{1+\sqrt3}$. Limity v $0+$ a v $1$ jsou $0$, v $+\infty$ je $+\infty$, asymptoty nejsou.`,
  hint: String.raw`Označte $L=\log x$. Znaménko $f'$ určuje $1+\frac2{L^3}$, znaménko $f''$ kubický polynom $L^3-3L^2+2$ s kořenem $1$.`,
  tags: ['průběh', 'logaritmus', 'exponenciála', 'inflexe', 'bez asymptot'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Potřebujeme $x>0$ a $\log x\neq0$, tedy $D_f=(0,1)\cup(1,\infty)$. Na $D_f$ je $f$ spojitá a kladná. Sudá, lichá ani periodická není (tvar $D_f$).` },
    { t: '2. Limity', b: String.raw`<ul>
<li>$x\to0+$: $\log x\to-\infty$, $\exp(\dots)\to e^0=1$, tedy $f\to0$.</li>
<li>$x\to1\pm$: $-\frac1{\log^2x}\to-\infty$, $\exp(\dots)\to0$, tedy $f\to0$.</li>
<li>$x\to+\infty$: $\exp(\dots)\to1$, tedy $f\to+\infty$.</li>
</ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pišme $L=\log x$. Protože $\left(-L^{-2}\right)'=\frac{2}{L^3}\cdot\frac1x$, je
$$f'(x)=e^{-1/L^2}\left(1+\frac2{L^3}\right)=e^{-1/L^2}\cdot\frac{L^3+2}{L^3}.$$
Nulový bod: $L=-\sqrt[3]2$, tedy $x_0=e^{-\sqrt[3]2}\approx0{,}284$.
<table class="sign"><tr><th>interval</th><th>$(0,x_0)$</th><th>$(x_0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
V $x_0$ je <b>lokální maximum</b> $f(x_0)=e^{-\sqrt[3]2-\frac1{\sqrt[3]4}}\approx0{,}151$. Globální extrémy nejsou: $f\to+\infty$ a infimum $0$ se nenabývá.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\frac{e^{-1/L^2}}x\left[\frac2{L^3}\left(1+\frac2{L^3}\right)-\frac6{L^4}\right]=\frac{2e^{-1/L^2}}{xL^6}\left(L^3-3L^2+2\right).$$
Uhodneme kořen $L=1$ a vydělíme: $L^3-3L^2+2=(L-1)(L^2-2L-2)$, další kořeny jsou $1\pm\sqrt3$.
<table class="sign"><tr><th>$L=\log x$</th><th>$(-\infty,1-\sqrt3)$</th><th>$(1-\sqrt3,0)$</th><th>$(0,1)$</th><th>$(1,1+\sqrt3)$</th><th>$(1+\sqrt3,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
<b>Inflexní body:</b> $e^{1-\sqrt3}\approx0{,}481$, $e$ (hodnota $f(e)=1$), $e^{1+\sqrt3}\approx15{,}4$.` },
    { t: '5. Asymptoty', b: String.raw`$\lim_{x\to\infty}\frac{f(x)}x=1$, ale s $y=-\frac1{L^2}\to0$
$$f(x)-x=x\left(e^y-1\right)=-\frac{e^y-1}y\cdot\frac x{\log^2x}\to-\infty,$$
protože $\frac x{\log^2x}\to\infty$ (škála). Asymptota v $+\infty$ <b>neexistuje</b>, svislé asymptoty také ne (limity v $0$ a $1$ jsou vlastní).` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(1,\infty)$ roste $f$ spojitě od $0$ do $+\infty$ a všude je $f>0$, proto $H_f=(0,\infty)$. Pro graf: $f'(x)\to1$ pro $x\to0+$ a $f'(x)\to0$ pro $x\to1$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=x\\,e^{-1/\\log^2x}$',
    x: [-0.2, 5], y: [-0.3, 3.5],
    fns: [{ f: x => x > 0 && x !== 1 ? x * exp(-1 / ln(x) ** 2) : NaN, label: '$f(x)$', plain: 'f' }],
    points: [{ x: exp(-cbrt(2)), y: exp(-cbrt(2) - 1 / cbrt(4)), label: 'lok. max' }, { x: Math.E, y: 1, label: 'inflexe' }, { x: exp(1 - sqrt(3)), y: exp(1 - sqrt(3) - 1 / (1 - sqrt(3)) ** 2) }, { x: 1, y: 0, open: true }, { x: 0, y: 0, open: true }],
    note: 'Třetí inflexní bod $e^{1+\\sqrt3}\\approx15{,}4$ je mimo výřez, graf je tam téměř rovný.',
  }],
},
]);
