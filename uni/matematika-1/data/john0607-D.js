addSource({
  id: 'john0607-D',
  name: 'John – 2006/07, varianta D (22. 1. 2007)',
  lecturer: 'John',
  year: '2006/07',
  file: 'priklady_2006_2007_John.pdf',
}, [
{
  n: 1, cat: 'posl', level: 1,
  task: String.raw`Vypočtěte limitu posloupnosti
$$\lim_{n\to\infty}\frac{\sqrt{n^2+1}-\sqrt[4]{n^4+1}}{n^{\frac54}}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Pro $a=\sqrt{n^2+1}$, $b=\sqrt[4]{n^4+1}$ použijte $a-b=\dfrac{a^4-b^4}{(a+b)(a^2+b^2)}$.`,
  tags: ['rozšíření odmocnin', 'a⁴−b⁴', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření', b: String.raw`Čitatel je typu $\infty-\infty$. S $a=\sqrt{n^2+1}$, $b=\sqrt[4]{n^4+1}$ je $a^4-b^4=(n^2+1)^2-(n^4+1)=2n^2$ a
$$a-b=\frac{a^4-b^4}{(a+b)(a^2+b^2)}=\frac{2n^2}{(a+b)(a^2+b^2)}.$$` },
    { t: 'Vytknutí', b: String.raw`$a+b=n\left(\sqrt{1+\frac1{n^2}}+\sqrt[4]{1+\frac1{n^4}}\right)=n\,A_n$, $\;a^2+b^2=n^2\left(1+\frac1{n^2}+\sqrt{1+\frac1{n^4}}\right)=n^2B_n$, kde $A_n\to2$, $B_n\to2$ (spojitost odmocnin). Tedy
$$\frac{a-b}{n^{5/4}}=\frac{2n^2}{n^3A_nB_n\,n^{5/4}}=\frac{2}{n^{9/4}A_nB_n}.$$` },
    { t: 'Závěr', b: String.raw`$n^{9/4}\to\infty$ a $A_nB_n\to4$, proto
$$\lim_{n\to\infty}\frac{\sqrt{n^2+1}-\sqrt[4]{n^4+1}}{n^{5/4}}=0.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti',
    x: [0, 21], y: [-0.01, 0.25],
    seq: { a: n => (Math.sqrt(n * n + 1) - Math.pow(n ** 4 + 1, 0.25)) / Math.pow(n, 1.25), from: 1, to: 20, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  n: 3, cat: 'der', level: 2,
  task: String.raw`Určete definiční obor a vypočtěte derivace (respektive jednostranné derivace) funkce $f$ dané předpisem
$$f(x)=\exp\left(\frac1{x^2-1}\right)$$
pro $x\in(-\infty,-1)\cup(-1,1)\cup(1,\infty)$, $f(-1)=0$, $f(1)=1$ v bodech, kde existují.`,
  answer: String.raw`$D_f=\mathbb R$. Pro $x\ne\pm1$: $f'(x)=-\frac{2x}{(x^2-1)^2}\exp\left(\frac1{x^2-1}\right)$. $f'_-(-1)=-\infty$, $f'_+(-1)=0$; $f'_-(1)=+\infty$, $f'_+(1)=+\infty$, tedy $f'(1)=+\infty$. ($f$ je v $-1$ spojitá zprava, v $1$ není spojitá z žádné strany.)`,
  hint: String.raw`Rozlište, zda se k $\pm1$ blížíte z vnitřku $(-1,1)$ (exponent $\to-\infty$) nebo zvenku (exponent $\to+\infty$). V bodech $\pm1$ počítejte z definice.`,
  tags: ['derivace z definice', 'nevlastní derivace', 'jednostranné derivace', 'exponenciála'],
  steps: [
    { t: 'Definiční obor a chování u $\\pm1$', b: String.raw`Funkce je dodefinována v $\pm1$, proto $D_f=\mathbb R$. Pro $|x|<1$ je $x^2-1<0$, pro $|x|>1$ je $x^2-1>0$; při $x\to\pm1$ tedy
$$\frac1{x^2-1}\to-\infty\ \text{(zevnitř)},\qquad\frac1{x^2-1}\to+\infty\ \text{(zvenku)},$$
a $f\to0$ zevnitř, $f\to+\infty$ zvenku. V $-1$ je $f$ spojitá zprava (hodnota $0$), zleva ne; v $1$ (hodnota $1$) není spojitá ani zleva, ani zprava.` },
    { t: 'Derivace pro $x\\ne\\pm1$', b: String.raw`$$f'(x)=\exp\left(\frac1{x^2-1}\right)\cdot\left(-\frac{2x}{(x^2-1)^2}\right).$$` },
    { t: 'Bod $-1$', b: String.raw`$f(-1)=0$.
<ul><li>Zprava ($x\in(-1,1)$): substitucí $y=\frac1{x^2-1}\to-\infty$; protože $x^2-1=(x+1)(x-1)$, je $\frac{1}{x+1}=(x-1)\,y$ a
$$f'_+(-1)=\lim_{x\to-1^+}\frac{e^{y}}{x+1}=\lim(x-1)\cdot y\,e^{y}=(-2)\cdot0=0,$$
neboť $\lim_{y\to-\infty}ye^y=0$ (růstová škála).</li>
<li>Zleva: $f(x)\to+\infty$ a $x+1\to0^-$, tedy $f'_-(-1)=\lim\frac{f(x)-0}{x+1}=\frac{+\infty}{0^-}=-\infty$.</li></ul>` },
    { t: 'Bod $1$', b: String.raw`$f(1)=1$.
<ul><li>Zleva: $f(x)\to0$, tedy $f(x)-1\to-1$ a $x-1\to0^-$: $\;f'_-(1)=\frac{-1}{0^-}=+\infty$.</li>
<li>Zprava: $f(x)-1\to+\infty$, $x-1\to0^+$: $\;f'_+(1)=+\infty$.</li></ul>
Obě jednostranné derivace jsou $+\infty$, tedy $f'(1)=+\infty$ (nevlastní derivace v bodě nespojitosti).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=e^{1/(x^2-1)}$, $f(-1)=0$, $f(1)=1$',
    x: [-2.6, 2.6], y: [-0.3, 4],
    fns: [{ f: x => (x === 1 ? 1 : x === -1 ? 0 : exp(1 / (x * x - 1))), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: -1 }, { x: 1 }, { y: 1 }],
    points: [{ x: -1, y: 0, label: 'f(−1)=0' }, { x: 1, y: 1, label: 'f(1)=1' }, { x: 1, y: 0, open: true }],
    note: 'Prázdný bod $[1,0]$ je limita zleva; zvenku jde $f$ k $+\\infty$, v $\\pm\\infty$ k $1$.',
  }],
},
{
  n: 4, cat: 'fce', level: 1,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0+}\frac{\sqrt{\sin x\cdot\log(x+1)}}{e^x-\sqrt[3]{\cos x}}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Čitatel i jmenovatel vydělte $x$. V čitateli $\sqrt{\sin x\log(1+x)}=x\sqrt{\frac{\sin x}x\cdot\frac{\log(1+x)}x}$.`,
  tags: ['známé limity', 'VOLSF', 'aritmetika limit'],
  steps: [
    { t: 'Čitatel', b: String.raw`Pro $x\in(0,1)$ je $\sin x>0$, $\log(1+x)>0$ a
$$\frac{\sqrt{\sin x\log(1+x)}}{x}=\sqrt{\frac{\sin x}{x}\cdot\frac{\log(1+x)}{x}}\to\sqrt{1\cdot1}=1$$
(známé limity a spojitost odmocniny).` },
    { t: 'Jmenovatel', b: String.raw`$$\frac{e^x-\sqrt[3]{\cos x}}{x}=\frac{e^x-1}{x}-\frac{\sqrt[3]{\cos x}-1}{x}.$$
První zlomek $\to1$. Druhý: s $y=\cos x-1\ne0$ na $P(0,2\pi)$ je
$$\frac{\sqrt[3]{1+y}-1}{x}=\frac{(1+y)^{1/3}-1}{y}\cdot\frac{\cos x-1}{x^2}\cdot x\to\frac13\cdot\left(-\frac12\right)\cdot0=0$$
(VOLSF). Jmenovatel$/x\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0^+}\frac{\sqrt{\sin x\log(x+1)}}{e^x-\sqrt[3]{\cos x}}=\frac{1}{1}=1.$$` },
  ],
  graphs: [{
    title: 'Graf zlomku vpravo od nuly',
    x: [0, 1.2], y: [0.3, 1.1],
    fns: [{ f: x => (x <= 0 ? NaN : Math.sqrt(sin(x) * Math.log(x + 1)) / (exp(x) - cbrt(cos(x)))), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    points: [{ x: 0, y: 1, open: true }],
  }],
},
{
  n: 5, cat: 'prub', level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\arctan\frac{1}{x^3-3x}.$$
(Bez úvah o konkávnosti a konvexnosti.)`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0,\pm\sqrt3\}$, lichá, nemá nulové body. $f'(x)=\frac{-3(x^2-1)}{(x^3-3x)^2+1}$. Roste na $[-1,0)$ a $(0,1]$, klesá na $(-\infty,-\sqrt3)$, $(-\sqrt3,-1]$, $[1,\sqrt3)$, $(\sqrt3,\infty)$. Lokální minimum $f(-1)=\arctan\frac12$, lokální maximum $f(1)=-\arctan\frac12$. Skoky v $0,\pm\sqrt3$ (jednostranné limity $\pm\frac\pi2$). Asymptota $y=0$ v $\pm\infty$, $H_f=(-\frac\pi2,0)\cup(0,\frac\pi2)$.`,
  hint: String.raw`Derivace má jednoduchý jmenovatel $(x^3-3x)^2+1>0$. Jednostranné limity v $0$, $\pm\sqrt3$ určete podle znaménka $x^3-3x=x(x^2-3)$.`,
  tags: ['průběh', 'arctan', 'lichá funkce', 'jednostranné limity'],
  steps: [
    { t: '1. Definiční obor, symetrie', b: String.raw`$x^3-3x=x(x-\sqrt3)(x+\sqrt3)\ne0$: $D_f=\mathbb R\setminus\{0,-\sqrt3,\sqrt3\}$. $f$ je na $D_f$ spojitá a <b>lichá</b> (lichý polynom, $\arctan$ lichý). Nulové body nemá ($\frac1{x^3-3x}\neq0$).
Znaménko $x^3-3x$: kladné na $(-\sqrt3,0)\cup(\sqrt3,\infty)$, záporné na $(-\infty,-\sqrt3)\cup(0,\sqrt3)$; $f$ má stejné znaménko.` },
    { t: '2. Limity v krajních bodech', b: String.raw`<ul>
<li>$x\to\pm\infty$: $\frac1{x^3-3x}\to0$, $f\to\arctan0=0$.</li>
<li>$x\to0^-$: $x^3-3x\to0^+$, $\frac1{x^3-3x}\to+\infty$, $f\to\frac\pi2$; $x\to0^+$: $f\to-\frac\pi2$.</li>
<li>$x\to\sqrt3^-$: $f\to-\frac\pi2$; $x\to\sqrt3^+$: $f\to\frac\pi2$; $x\to-\sqrt3^-$: $f\to-\frac\pi2$; $x\to-\sqrt3^+$: $f\to\frac\pi2$.</li>
</ul>
(Vše podle VOLSF s vnější $\lim_{y\to\pm\infty}\arctan y=\pm\frac\pi2$.) V bodech $0,\pm\sqrt3$ má tedy $f$ „skok“ délky $\pi$ – nelze ji tam spojitě dodefinovat.` },
    { t: '3. První derivace', b: String.raw`$$f'(x)=\frac{1}{1+\frac{1}{(x^3-3x)^2}}\cdot\frac{-(3x^2-3)}{(x^3-3x)^2}=\frac{-3(x^2-1)}{(x^3-3x)^2+1}.$$
Jmenovatel je kladný, znaménko určuje $-(x^2-1)$: $f'>0$ pro $|x|<1$, $f'<0$ pro $|x|>1$.` },
    { t: '4. Monotonie a extrémy', b: String.raw`<table class="sign"><tr><th>interval</th><th>$(-\infty,-\sqrt3)$</th><th>$(-\sqrt3,-1)$</th><th>$(-1,0)$</th><th>$(0,1)$</th><th>$(1,\sqrt3)$</th><th>$(\sqrt3,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>klesá</td><td>roste</td><td>roste</td><td>klesá</td><td>klesá</td></tr></table>
Pozor: monotonie platí jen na jednotlivých intervalech ($D_f$ není interval).
Lokální minimum $f(-1)=\arctan\frac12\approx0{,}464$, lokální maximum $f(1)=\arctan\left(-\frac12\right)=-\arctan\frac12$. Globální extrémy nejsou (hodnoty se blíží $\pm\frac\pi2$, ale nedosáhnou jich).` },
    { t: '5. Asymptoty', b: String.raw`Vodorovná asymptota $y=0$ v $\pm\infty$. Svislé asymptoty nejsou ($|f|<\frac\pi2$).` },
    { t: '6. Obor hodnot', b: String.raw`Pro $x>0$: na $(0,1]$ roste z $-\frac\pi2$ do $-\arctan\frac12$, na $[1,\sqrt3)$ klesá zpět k $-\frac\pi2$, na $(\sqrt3,\infty)$ klesá z $\frac\pi2$ k $0$. Hodnoty: $\left(-\frac\pi2,-\arctan\frac12\right]\cup\left(0,\frac\pi2\right)$. Z lichosti pro $x<0$: $\left(-\frac\pi2,0\right)\cup\left[\arctan\frac12,\frac\pi2\right)$. Celkem
$$H_f=\left(-\tfrac\pi2,0\right)\cup\left(0,\tfrac\pi2\right).$$` },
    { t: '7. Graf', b: 'Viz graf níže (prázdné body = jednostranné limity v bodech mimo $D_f$).' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\arctan\\frac{1}{x^3-3x}$',
    x: [-4, 4], y: [-1.8, 1.8],
    fns: [{ f: x => arctan(1 / (x ** 3 - 3 * x)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 0 }],
    points: [
      { x: -1, y: Math.atan(0.5), label: 'lok. min' }, { x: 1, y: -Math.atan(0.5), label: 'lok. max' },
      { x: 0, y: PI / 2, open: true }, { x: 0, y: -PI / 2, open: true },
      { x: Math.sqrt(3), y: PI / 2, open: true }, { x: Math.sqrt(3), y: -PI / 2, open: true },
      { x: -Math.sqrt(3), y: PI / 2, open: true }, { x: -Math.sqrt(3), y: -PI / 2, open: true },
    ],
  }],
},
]);
