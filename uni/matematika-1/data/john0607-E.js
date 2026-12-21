addSource({
  id: 'john0607-E',
  name: 'John – 2006/07, varianta E (29. 1. 2007)',
  lecturer: 'John',
  year: '2006/07',
  file: 'priklady_2006_2007_John.pdf',
}, [
{
  n: 1, cat: 'posl', level: 1,
  task: String.raw`Vypočtěte limitu posloupnosti
$$\lim_{n\to\infty}\frac{\sqrt[n]{n^3-\cos n}}{\sqrt[3]{n}}\cdot\arctan n.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Ukažte dvěma strážníky, že $\sqrt[n]{n^3-\cos n}\to1$; zbytek je $\frac1{\sqrt[3]n}\to0$ krát omezená posloupnost $\arctan n$.`,
  tags: ['n-tá odmocnina', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'Limita $n$-té odmocniny', b: String.raw`Pro $n\ge2$ je $\frac{n^3}2\le n^3-1\le n^3-\cos n\le n^3+1\le2n^3$, proto
$$\sqrt[n]{\tfrac12}\,\left(\sqrt[n]{n}\right)^3\le\sqrt[n]{n^3-\cos n}\le\sqrt[n]{2}\,\left(\sqrt[n]{n}\right)^3.$$
Známé limity $\sqrt[n]{a}\to1$ ($a>0$) a $\sqrt[n]{n}\to1$ dávají, že obě meze $\to1$; podle věty o dvou strážnících $\sqrt[n]{n^3-\cos n}\to1$.` },
    { t: 'Ostatní činitele', b: String.raw`$\frac1{\sqrt[3]n}\to0$ a $\arctan n\to\frac\pi2$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{n\to\infty}\frac{\sqrt[n]{n^3-\cos n}}{\sqrt[3]{n}}\cdot\arctan n=1\cdot0\cdot\frac\pi2=0.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti (konvergence k 0 je pomalá)',
    x: [0, 201], y: [0, 3],
    seq: { a: n => Math.pow(n ** 3 - cos(n), 1 / n) / cbrt(n) * arctan(n), from: 1, to: 200, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  n: 3, cat: 'der', level: 1,
  task: String.raw`Určete definiční obor a vypočtěte derivace (respektive jednostranné derivace) funkce $f$ dané předpisem
$$f(x)=\max\left\{x^2,\sqrt{|x|}\right\}$$
v bodech, kde existují.`,
  answer: String.raw`$D_f=\mathbb R$, $f$ spojitá, sudá. $f(x)=x^2$ pro $|x|\ge1$, $f(x)=\sqrt{|x|}$ pro $|x|\le1$. $f'(x)=2x$ pro $|x|>1$, $f'(x)=\frac1{2\sqrt x}$ na $(0,1)$, $f'(x)=-\frac1{2\sqrt{-x}}$ na $(-1,0)$. $f'_-(1)=\frac12$, $f'_+(1)=2$; $f'_-(-1)=-2$, $f'_+(-1)=-\frac12$; $f'_-(0)=-\infty$, $f'_+(0)=+\infty$.`,
  hint: String.raw`$x^2\ge\sqrt{|x|}\iff|x|\ge1$. V bodech $\pm1$ použijte větu o limitě derivace, v $0$ definici.`,
  tags: ['maximum', 'jednostranné derivace', 'nevlastní derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání', b: String.raw`$D_f=\mathbb R$. $x^2\ge\sqrt{|x|}\iff|x|^4\ge|x|\iff|x|=0$ nebo $|x|\ge1$. Tedy
$$f(x)=\begin{cases}x^2, & |x|\ge1,\\ \sqrt{|x|}, & |x|\le1.\end{cases}$$
$f$ je spojitá (maximum spojitých funkcí) a sudá.` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`$$f'(x)=\begin{cases}2x, & |x|>1,\\ \frac{1}{2\sqrt x}, & x\in(0,1),\\ -\frac1{2\sqrt{-x}}, & x\in(-1,0).\end{cases}$$` },
    { t: 'Body $\\pm1$', b: String.raw`$f$ je spojitá, podle věty o limitě derivace:
<ul><li>$f'_-(1)=\lim_{x\to1^-}\frac1{2\sqrt x}=\frac12$, $\;f'_+(1)=\lim_{x\to1^+}2x=2$.</li>
<li>$f'_-(-1)=\lim_{x\to-1^-}2x=-2$, $\;f'_+(-1)=\lim_{x\to-1^+}\left(-\frac1{2\sqrt{-x}}\right)=-\frac12$.</li></ul>
Derivace v $\pm1$ neexistuje (zlom).` },
    { t: 'Bod $0$', b: String.raw`Z definice, $f(0)=0$:
$$f'_+(0)=\lim_{h\to0^+}\frac{\sqrt h}{h}=\lim\frac1{\sqrt h}=+\infty,\qquad f'_-(0)=\lim_{h\to0^-}\frac{\sqrt{-h}}{h}=\lim_{h\to0^-}\frac{-1}{\sqrt{-h}}=-\infty.$$
V nule má graf hrot se svislou tečnou, derivace neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\max\\{x^2,\\sqrt{|x|}\\}$',
    x: [-1.8, 1.8], y: [0, 3.2],
    fns: [
      { f: x => max(x * x, Math.sqrt(Math.abs(x))), label: '$f(x)$', plain: 'f' },
      { f: x => x * x, label: '$x^2$', plain: 'x²', dash: true, color: 1 },
      { f: x => Math.sqrt(Math.abs(x)), label: '$\\sqrt{|x|}$', plain: '√|x|', dash: true, color: 2 },
    ],
    points: [{ x: 1, y: 1, label: 'zlom' }, { x: -1, y: 1, label: 'zlom' }, { x: 0, y: 0, label: 'hrot' }],
  }],
},
{
  n: 4, cat: 'fce', level: 1,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\frac{\log(x+1)}{\sqrt{2x+1}-\sqrt{7x+1}}.$$`,
  answer: String.raw`$-\dfrac25$`,
  hint: String.raw`Rozšiřte jmenovatel součtem odmocnin.`,
  tags: ['rozšíření odmocnin', 'známé limity'],
  steps: [
    { t: 'Rozšíření jmenovatele', b: String.raw`Typ $\frac00$. Pro $x\ne0$, $x>-\frac17$:
$$\sqrt{2x+1}-\sqrt{7x+1}=\frac{(2x+1)-(7x+1)}{\sqrt{2x+1}+\sqrt{7x+1}}=\frac{-5x}{\sqrt{2x+1}+\sqrt{7x+1}}.$$` },
    { t: 'Přepis', b: String.raw`$$\frac{\log(x+1)}{\sqrt{2x+1}-\sqrt{7x+1}}=\frac{\log(1+x)}{x}\cdot\frac{\sqrt{2x+1}+\sqrt{7x+1}}{-5}.$$` },
    { t: 'Závěr', b: String.raw`Známá limita $\frac{\log(1+x)}x\to1$ a spojitost odmocnin dávají
$$\lim_{x\to0}\frac{\log(x+1)}{\sqrt{2x+1}-\sqrt{7x+1}}=1\cdot\frac{1+1}{-5}=-\frac25.$$` },
  ],
  graphs: [{
    title: 'Graf zlomku',
    x: [-0.14, 1.2], y: [-0.8, 0],
    fns: [{ f: x => Math.log(x + 1) / (Math.sqrt(2 * x + 1) - Math.sqrt(7 * x + 1)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: -0.4, label: 'L = −2/5' }],
    points: [{ x: 0, y: -0.4, open: true }],
  }],
},
{
  n: 5, cat: 'prub', level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=2\sin^2x+\cos^2(2x).$$`,
  answer: String.raw`$D_f=\mathbb R$, sudá, $\pi$-periodická; $f=1-\cos2x+\cos^22x$. Na $[0,\frac\pi2]$ klesá na $[0,\frac\pi6]$, roste na $[\frac\pi6,\frac\pi2]$. Globální maximum $3$ v $\frac\pi2+k\pi$, lokální maximum $1$ v $k\pi$, globální minimum $\frac34$ v $\pm\frac\pi6+k\pi$. Inflexe v $\pm a+k\pi$, $\pm b+k\pi$, kde $\cos2a=\frac{1+\sqrt{33}}8$ ($a\approx0{,}284$), $\cos2b=\frac{1-\sqrt{33}}8$ ($b\approx1{,}103$); konkávní na $[-a,a]$ a $[b,\pi-b]$, konvexní na $[a,b]$ (mod $\pi$). Asymptoty nemá, $H_f=[\frac34,3]$.`,
  hint: String.raw`Pomocí $2\sin^2x=1-\cos2x$ jde o kvadratický výraz v $u=\cos2x$: $f=u^2-u+1$. Stačí vyšetřit $[0,\frac\pi2]$.`,
  tags: ['průběh', 'goniometrické funkce', 'periodicita', 'sudá funkce'],
  steps: [
    { t: '1. Definiční obor, symetrie, periodicita', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá. $2\sin^2x=1-\cos2x$, tedy
$$f(x)=1-\cos2x+\cos^22x.$$
$f$ je <b>sudá</b> a <b>$\pi$-periodická</b>, stačí vyšetřit $[0,\frac\pi2]$. Nulové body nemá: $u^2-u+1=(u-\frac12)^2+\frac34>0$.` },
    { t: '2. Limity', b: String.raw`$f$ je periodická a nekonstantní, limity v $\pm\infty$ neexistují.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=2\sin2x-4\cos2x\sin2x=2\sin2x\,(1-2\cos2x).$$
Na $(0,\frac\pi2)$ je $\sin2x>0$; $1-2\cos2x<0\iff\cos2x>\frac12\iff x<\frac\pi6$.
<table class="sign"><tr><th>interval</th><th>$(0,\frac\pi6)$</th><th>$(\frac\pi6,\frac\pi2)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td></tr></table>
$f(0)=1$, $f(\frac\pi6)=2\cdot\frac14+\frac14=\frac34$, $f(\frac\pi2)=2+1=3$. Se sudostí a periodou $\pi$: globální maxima $3$ v $\frac\pi2+k\pi$, lokální (ne globální) maxima $1$ v $k\pi$, globální minima $\frac34$ v $\pm\frac\pi6+k\pi$.` },
    { t: '4. Druhá derivace, konvexita, inflexe', b: String.raw`$$f''(x)=4\cos2x-8\cos4x=4u-8(2u^2-1)=-4(4u^2-u-2),\qquad u=\cos2x.$$
Kořeny $4u^2-u-2$: $u_{1,2}=\frac{1\pm\sqrt{33}}8$, tj. $u_1\approx0{,}843$, $u_2\approx-0{,}593$. $f''>0\iff u_2<\cos2x< u_1$.
Na $[0,\frac\pi2]$ je $\cos2x$ klesající z $1$ do $-1$; označme $a=\frac12\arccos u_1\approx0{,}284$, $b=\frac12\arccos u_2\approx1{,}103$.
<table class="sign"><tr><th>interval</th><th>$(0,a)$</th><th>$(a,b)$</th><th>$(b,\frac\pi2)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body $\pm a+k\pi$, $\pm b+k\pi$. Hodnoty (z $u^2=\frac{u+2}4$): $f=\frac32-\frac34u$, tj. $f(a)=\frac{45-3\sqrt{33}}{32}\approx0{,}868$, $f(b)=\frac{45+3\sqrt{33}}{32}\approx1{,}945$.` },
    { t: '5. Asymptoty, obor hodnot', b: String.raw`Asymptoty nemá (spojitá, periodická, nekonstantní). $H_f=\left[\frac34,3\right]$ (také přímo: $u^2-u+1$ na $[-1,1]$ má minimum $\frac34$ v $u=\frac12$ a maximum $3$ v $u=-1$).` },
    { t: '6. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=2\\sin^2x+\\cos^2 2x$',
    x: [-3.5, 3.5], y: [0.5, 3.3],
    fns: [{ f: x => 2 * sin(x) ** 2 + cos(2 * x) ** 2, label: '$f(x)$', plain: 'f' }],
    points: [
      { x: PI / 2, y: 3, label: 'max' }, { x: -PI / 2, y: 3, label: 'max' },
      { x: 0, y: 1, label: 'lok. max' },
      { x: PI / 6, y: 0.75, label: 'min' }, { x: -PI / 6, y: 0.75 }, { x: 5 * PI / 6, y: 0.75 }, { x: -5 * PI / 6, y: 0.75 },
      { x: 0.283914686, y: (45 - 3 * Math.sqrt(33)) / 32 }, { x: 1.102831599, y: (45 + 3 * Math.sqrt(33)) / 32, label: 'infl.' },
    ],
  }],
},
]);
