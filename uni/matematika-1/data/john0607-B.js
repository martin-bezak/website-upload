addSource({
  id: 'john0607-B',
  name: 'John – 2006/07, varianta B (15. 1. 2007)',
  lecturer: 'John',
  year: '2006/07',
  file: 'priklady_2006_2007_John.pdf',
}, [
{
  n: 1, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu posloupnosti
$$\lim_{n\to\infty}\frac{2^{100}-\left(4-\frac{10}n\right)^{50}}{8^{34}-\left(4+\frac{10}n\right)^{51}}.$$`,
  answer: String.raw`$-\dfrac{25}{102}$`,
  hint: String.raw`Všimněte si, že $2^{100}=4^{50}$ a $8^{34}=2^{102}=4^{51}$ – jde o typ $\frac00$. Použijte $a^k-b^k=(a-b)(a^{k-1}+a^{k-2}b+\dots+b^{k-1})$.`,
  tags: ['a^k − b^k', 'aritmetika limit', 'typ 0/0'],
  steps: [
    { t: 'Rozpoznání typu', b: String.raw`$2^{100}=4^{50}$ a $8^{34}=2^{102}=4^{51}$. Proto
$$\frac{4^{50}-\left(4-\frac{10}n\right)^{50}}{4^{51}-\left(4+\frac{10}n\right)^{51}}$$
a čitatel i jmenovatel jdou k $0$ (spojitost mocniny): typ $\frac00$.` },
    { t: 'Rozklad rozdílu mocnin', b: String.raw`Ze vzorce $a^k-b^k=(a-b)\sum_{j=0}^{k-1}a^jb^{k-1-j}$:
$$4^{50}-\left(4-\tfrac{10}n\right)^{50}=\frac{10}n\sum_{j=0}^{49}4^j\left(4-\tfrac{10}n\right)^{49-j},\qquad 4^{51}-\left(4+\tfrac{10}n\right)^{51}=-\frac{10}n\sum_{j=0}^{50}4^j\left(4+\tfrac{10}n\right)^{50-j}.$$` },
    { t: 'Limity součtů', b: String.raw`Po zkrácení $\frac{10}n$ zůstanou součty s pevným počtem sčítanců; každý sčítanec jde k $4^{49}$, resp. $4^{50}$. Z aritmetiky limit
$$\sum_{j=0}^{49}4^j\left(4-\tfrac{10}n\right)^{49-j}\to50\cdot4^{49},\qquad \sum_{j=0}^{50}4^j\left(4+\tfrac{10}n\right)^{50-j}\to51\cdot4^{50}.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\frac{2^{100}-\left(4-\frac{10}n\right)^{50}}{8^{34}-\left(4+\frac{10}n\right)^{51}}=\frac{50\cdot4^{49}}{-51\cdot4^{50}}=-\frac{50}{204}=-\frac{25}{102}.$$
(Jiný pohled: jde o podíl derivací $\frac{(t^{50})'}{-(t^{51})'}$ v bodě $t=4$.)` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $-25/102$',
    x: [0, 401], y: [-0.3, 0],
    seq: { a: n => (Math.pow(2, 100) - Math.pow(4 - 10 / n, 50)) / (Math.pow(8, 34) - Math.pow(4 + 10 / n, 51)), from: 10, to: 400, label: '$a_n$' },
    hlines: [{ y: -25 / 102, label: 'L = −25/102' }],
  }],
},
{
  n: 3, cat: 'der', level: 2,
  task: String.raw`Určete definiční obor a vypočtěte derivace (respektive jednostranné derivace) funkce
$$f(x)=|x^2-2x-3|\log|x|$$
ve všech bodech, kde existují.`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$. $f'(x)=(2x-2)\log|x|+\frac{x^2-2x-3}{x}$ na $(-\infty,-1)\cup(3,\infty)$, $f'(x)=-(2x-2)\log|x|-\frac{x^2-2x-3}{x}$ na $(-1,0)\cup(0,3)$; $f'(-1)=0$; $f'_+(3)=4\log3$, $f'_-(3)=-4\log3$.`,
  hint: String.raw`$x^2-2x-3=(x+1)(x-3)$. Problémové body jsou $-1$ a $3$. V $-1$ je $\log|x|=0$ – součin dvou funkcí jdoucích k nule.`,
  tags: ['absolutní hodnota', 'logaritmus', 'jednostranné derivace'],
  steps: [
    { t: 'Definiční obor a rozepsání', b: String.raw`$\log|x|$ je definován pro $x\neq0$: $D_f=\mathbb R\setminus\{0\}$. $x^2-2x-3=(x+1)(x-3)$ je $\ge0$ na $(-\infty,-1]\cup[3,\infty)$ a $<0$ na $(-1,3)$:
$$f(x)=\begin{cases}(x^2-2x-3)\log|x|, & x\in(-\infty,-1]\cup[3,\infty),\\ -(x^2-2x-3)\log|x|, & x\in(-1,0)\cup(0,3).\end{cases}$$
$f$ je spojitá na $D_f$.` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`$(\log|x|)'=\frac1x$, proto
$$f'(x)=\pm\left[(2x-2)\log|x|+\frac{x^2-2x-3}{x}\right],$$
se znaménkem $+$ na $(-\infty,-1)\cup(3,\infty)$ a $-$ na $(-1,0)\cup(0,3)$.` },
    { t: 'Bod $-1$', b: String.raw`$f$ je v $-1$ spojitá. Výraz v hranaté závorce má v $-1$ hodnotu $(-4)\cdot\log1+\frac{0}{-1}=0$, takže obě jednostranné limity $f'$ jsou $0$ a podle věty o limitě derivace $f'_\pm(-1)=0$. Tedy <b>$f'(-1)=0$</b>.
(Z definice: $\left|\frac{f(x)}{x+1}\right|=|x-3|\,|\log|x||\to4\cdot0=0$.)` },
    { t: 'Bod $3$', b: String.raw`Hranatá závorka má v $3$ hodnotu $4\log3+0=4\log3$. Podle věty o limitě derivace
$$f'_+(3)=4\log3,\qquad f'_-(3)=-4\log3.$$
Oboustranná derivace v $3$ neexistuje (zlom), protože $\log3\ne0$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=|x^2-2x-3|\\log|x|$',
    x: [-3.5, 5], y: [-8, 15],
    fns: [{ f: x => abs(x * x - 2 * x - 3) * Math.log(Math.abs(x)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: 0, label: "f'(−1)=0" }, { x: 3, y: 0, label: 'zlom ±4 ln 3' }],
    note: 'Pro $x\\to0$ je $f(x)\\to-\\infty$; bod $0$ do $D_f$ nepatří.',
  }],
},
{
  n: 4, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\frac{\log(1+x)-\frac12x\sqrt{x+4}}{x^2}.$$`,
  answer: String.raw`$-\dfrac58$`,
  hint: String.raw`Taylorovy rozvoje do řádu $2$: $\log(1+x)=x-\frac{x^2}2+o(x^2)$ a $\sqrt{x+4}=2\sqrt{1+\frac x4}=2+\frac x4+o(x)$.`,
  tags: ['Taylorův polynom', 'o-notace'],
  steps: [
    { t: 'Typ limity', b: String.raw`Čitatel $\to0-0=0$, jmenovatel $\to0$: typ $\frac00$. Lineární členy se odečtou, potřebujeme rozvoj čitatele do řádu $2$.` },
    { t: 'Taylorovy rozvoje', b: String.raw`$$\log(1+x)=x-\tfrac{x^2}2+o(x^2),\qquad \sqrt{x+4}=2\left(1+\tfrac x4\right)^{1/2}=2\left(1+\tfrac x8+o(x)\right)=2+\tfrac x4+o(x),$$
tedy $\frac12x\sqrt{x+4}=x+\frac{x^2}8+o(x^2)$.` },
    { t: 'Závěr', b: String.raw`$$\frac{\log(1+x)-\frac12x\sqrt{x+4}}{x^2}=\frac{-\frac{x^2}2-\frac{x^2}8+o(x^2)}{x^2}=-\frac58+\frac{o(x^2)}{x^2}\;\to\;-\frac58.$$` },
  ],
  graphs: [{
    title: 'Graf zlomku v okolí nuly',
    x: [-0.8, 2], y: [-1.5, 0],
    fns: [{ f: x => (Math.log(1 + x) - x * Math.sqrt(x + 4) / 2) / (x * x), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: -5 / 8, label: 'L = −5/8' }],
    points: [{ x: 0, y: -5 / 8, open: true }],
  }],
},
{
  n: 5, cat: 'prub', level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=8\sin x+\operatorname{tg}(x).$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{\frac\pi2+k\pi\}$, lichá, $2\pi$-periodická. Na $(-\frac\pi2,\frac\pi2)$ roste; na $(\frac\pi2,\frac{3\pi}2)$ roste na $(\frac\pi2,\frac{2\pi}3]$, klesá na $[\frac{2\pi}3,\frac{4\pi}3]$, roste na $[\frac{4\pi}3,\frac{3\pi}2)$. Lokální maximum $3\sqrt3$ v $\frac{2\pi}3+2k\pi$, lokální minimum $-3\sqrt3$ v $\frac{4\pi}3+2k\pi$. Inflexe v $k\pi$ a $\pm x_0+2k\pi$, $x_0=\arccos 2^{-2/3}\approx0{,}889$. Svislé asymptoty $x=\frac\pi2+k\pi$, $H_f=\mathbb R$.`,
  hint: String.raw`$f'(x)=\frac{8\cos^3x+1}{\cos^2x}$. Vyšetřete jednu periodu $(-\frac\pi2,\frac{3\pi}2)$ a využijte lichost.`,
  tags: ['průběh', 'goniometrické funkce', 'periodicita', 'svislé asymptoty'],
  steps: [
    { t: '1. Definiční obor, symetrie, periodicita', b: String.raw`$\operatorname{tg}$ není definován v bodech $\frac\pi2+k\pi$: $D_f=\mathbb R\setminus\{\frac\pi2+k\pi:k\in\mathbb Z\}$. Na $D_f$ je $f$ spojitá, <b>lichá</b> a <b>$2\pi$-periodická</b> (ne $\pi$-periodická kvůli $\sin$). Stačí vyšetřit $(-\frac\pi2,\frac\pi2)\cup(\frac\pi2,\frac{3\pi}2)$.
Nulové body: $\sin x\left(8+\frac1{\cos x}\right)=0\iff\sin x=0$ nebo $\cos x=-\frac18$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$\lim_{x\to\frac\pi2^-}f(x)=8+\infty=+\infty$, $\lim_{x\to\frac\pi2^+}f(x)=-\infty$, analogicky $\lim_{x\to\frac{3\pi}2^-}f(x)=+\infty$, $\lim_{x\to\frac{3\pi}2^+}f(x)=-\infty$ (pozor: $\operatorname{tg}$ je $\pi$-periodický). V $\pm\infty$ limita neexistuje.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=8\cos x+\frac1{\cos^2x}=\frac{8\cos^3x+1}{\cos^2x}.$$
Znaménko určuje $8\cos^3x+1$, kladné $\iff\cos x>-\frac12$.
<ul><li>Na $(-\frac\pi2,\frac\pi2)$ je $\cos x>0$, $f'>0$: $f$ roste.</li>
<li>Na $(\frac\pi2,\frac{3\pi}2)$: $\cos x>-\frac12$ na $(\frac\pi2,\frac{2\pi}3)\cup(\frac{4\pi}3,\frac{3\pi}2)$, $\cos x<-\frac12$ na $(\frac{2\pi}3,\frac{4\pi}3)$.</li></ul>
<table class="sign"><tr><th>interval</th><th>$(-\frac\pi2,\frac\pi2)$</th><th>$(\frac\pi2,\frac{2\pi}3)$</th><th>$(\frac{2\pi}3,\frac{4\pi}3)$</th><th>$(\frac{4\pi}3,\frac{3\pi}2)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
Lokální maximum $f(\frac{2\pi}3)=8\cdot\frac{\sqrt3}2-\sqrt3=3\sqrt3$, lokální minimum $f(\frac{4\pi}3)=-3\sqrt3$ (plus perioda $2k\pi$). Globální extrémy nejsou (limity $\pm\infty$).` },
    { t: '4. Druhá derivace, konvexita, inflexe', b: String.raw`$$f''(x)=-8\sin x+\frac{2\sin x}{\cos^3x}=\frac{2\sin x\,(1-4\cos^3x)}{\cos^3x}.$$
Nulové body: $\sin x=0$ ($x=k\pi$) a $\cos^3x=\frac14$, tj. $\cos x=2^{-2/3}$, $x=\pm x_0$, $x_0=\arccos2^{-2/3}\approx0{,}889$.
<table class="sign"><tr><th>interval</th><th>$(-\frac\pi2,-x_0)$</th><th>$(-x_0,0)$</th><th>$(0,x_0)$</th><th>$(x_0,\frac\pi2)$</th><th>$(\frac\pi2,\pi)$</th><th>$(\pi,\frac{3\pi}2)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
(Na $(\frac\pi2,\frac{3\pi}2)$ je $\cos^3x<0$, tedy $1-4\cos^3x>0$ a znaménko $f''$ je $-\operatorname{sgn}\sin x$.)
Inflexní body: $k\pi$ (hodnota $0$) a $\pm x_0+2k\pi$ s hodnotou $\pm\left(8\sin x_0+\operatorname{tg}x_0\right)\approx\pm7{,}45$.` },
    { t: '5. Asymptoty', b: String.raw`Svislé asymptoty $x=\frac\pi2+k\pi$ (jednostranné limity jsou nevlastní). V $\pm\infty$ asymptoty nejsou (limita neexistuje, funkce je periodická a neomezená).` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(-\frac\pi2,\frac\pi2)$ je $f$ spojitá a roste od $-\infty$ do $+\infty$, proto $H_f=\mathbb R$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=8\\sin x+\\mathrm{tg}\\,x$',
    x: [-2.2, 5.2], y: [-14, 14],
    fns: [{ f: x => 8 * sin(x) + tg(x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: -PI / 2 }, { x: PI / 2 }, { x: 3 * PI / 2 }],
    points: [
      { x: 2 * PI / 3, y: 3 * Math.sqrt(3), label: 'max' },
      { x: 4 * PI / 3, y: -3 * Math.sqrt(3), label: 'min' },
      { x: 0, y: 0, label: 'infl.' }, { x: PI, y: 0, label: 'infl.' },
      { x: Math.acos(Math.pow(2, -2 / 3)), y: 8 * sin(Math.acos(Math.pow(2, -2 / 3))) + tg(Math.acos(Math.pow(2, -2 / 3))), label: 'infl.' },
      { x: -Math.acos(Math.pow(2, -2 / 3)), y: -(8 * sin(Math.acos(Math.pow(2, -2 / 3))) + tg(Math.acos(Math.pow(2, -2 / 3)))) },
    ],
  }],
},
]);
