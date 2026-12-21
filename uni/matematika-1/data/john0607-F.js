addSource({
  id: 'john0607-F',
  name: 'John – 2006/07, varianta F (8. 2. 2007)',
  lecturer: 'John',
  year: '2006/07',
  file: 'priklady_2006_2007_John.pdf',
}, [
{
  n: 1, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu posloupnosti
$$\lim_{n\to\infty}n\left(3^{\frac1n}-3^{\frac{1}{\sqrt{n^3}}}\right).$$`,
  answer: String.raw`$\log3$`,
  hint: String.raw`Odečtěte a přičtěte $1$ a použijte známou limitu $\lim_{y\to0}\frac{3^y-1}{y}=\log3$ (Heineho věta).`,
  tags: ['Heineho věta', 'známé limity', 'a^x'],
  steps: [
    { t: 'Rozdělení', b: String.raw`Typ $\infty\cdot0$. Zapíšeme
$$n\left(3^{\frac1n}-3^{n^{-3/2}}\right)=n\left(3^{\frac1n}-1\right)-n\left(3^{n^{-3/2}}-1\right).$$` },
    { t: 'Známá limita', b: String.raw`$\lim_{y\to0}\frac{3^y-1}{y}=\lim_{y\to0}\frac{e^{y\log3}-1}{y\log3}\log3=\log3$. Podle <b>Heineho věty</b> pro posloupnosti $y_n\to0$, $y_n\neq0$ platí $\frac{3^{y_n}-1}{y_n}\to\log3$.` },
    { t: 'Jednotlivé členy', b: String.raw`<ul>
<li>$n\left(3^{1/n}-1\right)=\dfrac{3^{1/n}-1}{1/n}\to\log3$ ($y_n=\frac1n$).</li>
<li>$n\left(3^{n^{-3/2}}-1\right)=\dfrac{3^{n^{-3/2}}-1}{n^{-3/2}}\cdot n^{-1/2}\to\log3\cdot0=0$ ($y_n=n^{-3/2}$).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}n\left(3^{\frac1n}-3^{\frac{1}{\sqrt{n^3}}}\right)=\log3-0=\log3\approx1{,}0986.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $\\log 3$',
    x: [0, 201], y: [0, 1.2],
    seq: { a: n => n * (Math.pow(3, 1 / n) - Math.pow(3, 1 / Math.sqrt(n ** 3))), from: 1, to: 200, label: '$a_n$' },
    hlines: [{ y: Math.log(3), label: 'L = ln 3' }],
  }],
},
{
  n: 3, cat: 'der', level: 1,
  task: String.raw`Určete definiční obor a vypočtěte derivace (respektive jednostranné derivace) funkce $f$ dané předpisem
$$f(x)=|x-1|\cdot\operatorname{sgn}(x+1)$$
v bodech, kde existují.`,
  answer: String.raw`$D_f=\mathbb R$. $f(x)=x-1$ na $(-\infty,-1)\cup[1,\infty)$, $f(x)=1-x$ na $(-1,1]$, $f(-1)=0$. $f'(x)=1$ na $(-\infty,-1)\cup(1,\infty)$, $f'(x)=-1$ na $(-1,1)$; $f'_-(1)=-1$, $f'_+(1)=1$; $f'(-1)=+\infty$ (obě jednostranné derivace $+\infty$; $f$ je v $-1$ nespojitá).`,
  hint: String.raw`Rozepište $f$ na intervalech $(-\infty,-1)$, $(-1,1)$, $(1,\infty)$. V bodě $-1$ (skok) počítejte z definice.`,
  tags: ['signum', 'absolutní hodnota', 'nevlastní derivace', 'derivace z definice'],
  steps: [
    { t: 'Rozepsání', b: String.raw`$D_f=\mathbb R$.
$$f(x)=\begin{cases}-(1-x)=x-1, & x<-1,\\ 0, & x=-1,\\ 1-x, & -1< x\le1,\\ x-1, & x\ge1.\end{cases}$$
V $-1$: $\lim_{x\to-1^-}f=-2$, $\lim_{x\to-1^+}f=2$, $f(-1)=0$ – nespojitá z obou stran. Jinde je $f$ spojitá.` },
    { t: 'Derivace na intervalech', b: String.raw`$f'(x)=1$ na $(-\infty,-1)\cup(1,\infty)$, $f'(x)=-1$ na $(-1,1)$.` },
    { t: 'Bod $1$', b: String.raw`$f$ je spojitá a v okolí $1$ platí $f(x)=|x-1|$, tedy $f'_-(1)=-1$, $f'_+(1)=1$ (věta o limitě derivace). Derivace v $1$ neexistuje.` },
    { t: 'Bod $-1$ (z definice)', b: String.raw`$$f'_-(-1)=\lim_{x\to-1^-}\frac{(x-1)-0}{x+1}=\frac{-2}{0^-}=+\infty,\qquad f'_+(-1)=\lim_{x\to-1^+}\frac{(1-x)-0}{x+1}=\frac{2}{0^+}=+\infty.$$
Tedy $f'(-1)=+\infty$ – nevlastní derivace v bodě nespojitosti (spojitost plyne jen z existence <i>vlastní</i> derivace).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=|x-1|\\operatorname{sgn}(x+1)$',
    x: [-3.5, 3], y: [-4.5, 3],
    fns: [{ f: x => abs(x - 1) * sgn(x + 1), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: 0, label: 'f(−1)=0' }, { x: -1, y: -2, open: true }, { x: -1, y: 2, open: true }, { x: 1, y: 0, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0-}\frac{\tan x-\sqrt{1+5x}+1}{\sin(x^2)}.$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Čitatel se chová jako $x-\frac52x=-\frac32x$, jmenovatel jako $x^2$. Pozor na znaménko při $x\to0^-$.`,
  tags: ['známé limity', 'nevlastní limita', 'jednostranná limita'],
  steps: [
    { t: 'Typ limity', b: String.raw`Definováno pro $x\ge-\frac15$. Čitatel $\to0-1+1=0$, jmenovatel $\to0$: typ $\frac00$.` },
    { t: 'Čitatel', b: String.raw`$$\frac{\tan x-\left(\sqrt{1+5x}-1\right)}{x}=\frac{\tan x}{x}-\frac{5}{\sqrt{1+5x}+1}\to1-\frac52=-\frac32,$$
kde jsme rozšířili $\sqrt{1+5x}-1=\frac{5x}{\sqrt{1+5x}+1}$ a použili $\frac{\tan x}x\to1$.` },
    { t: 'Jmenovatel', b: String.raw`$\frac{\sin(x^2)}{x^2}\to1$ podle VOLSF ($\frac{\sin y}y\to1$, vnitřní $y=x^2\neq0$ pro $x\ne0$).` },
    { t: 'Závěr', b: String.raw`$$\frac{\tan x-\sqrt{1+5x}+1}{\sin(x^2)}=\frac{\frac{\text{čitatel}}x}{\frac{\sin x^2}{x^2}}\cdot\frac1x,\qquad\frac{\frac{\text{čitatel}}x}{\frac{\sin x^2}{x^2}}\to-\frac32<0,\quad\frac1x\to-\infty\ (x\to0^-).$$
Součin záporné vlastní limity a $-\infty$:
$$\lim_{x\to0^-}\frac{\tan x-\sqrt{1+5x}+1}{\sin(x^2)}=+\infty.$$
(Zprava by limita byla $-\infty$, oboustranná neexistuje.)` },
  ],
  graphs: [{
    title: 'Graf zlomku vlevo od nuly a srovnání s $-\\frac{3}{2x}$',
    x: [-0.2, 0.02], y: [0, 150],
    fns: [
      { f: x => (x >= 0 ? NaN : (Math.tan(x) - Math.sqrt(1 + 5 * x) + 1) / sin(x * x)), label: '$g(x)$', plain: 'g' },
      { f: x => (x >= 0 ? NaN : -1.5 / x), label: '$-\\frac{3}{2x}$', plain: '−3/(2x)', dash: true },
    ],
    asymptotes: [{ x: 0 }],
  }],
},
{
  n: 5, cat: 'prub', level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\log\left(x+\frac1x\right).$$`,
  answer: String.raw`$D_f=(0,\infty)$, spojitá. Klesá na $(0,1]$, roste na $[1,\infty)$, globální minimum $f(1)=\log2$. Konvexní na $(0,\sqrt{2+\sqrt5}]$, konkávní na $[\sqrt{2+\sqrt5},\infty)$, inflexe v $\sqrt{2+\sqrt5}\approx2{,}058$. Svislá asymptota $x=0$, v $+\infty$ asymptota není. $H_f=[\log2,\infty)$.`,
  hint: String.raw`$x+\frac1x>0\iff x>0$. Pište $f(x)=\log(x^2+1)-\log x$, derivace se pak počítají snadno.`,
  tags: ['průběh', 'logaritmus', 'svislá asymptota'],
  steps: [
    { t: '1. Definiční obor', b: String.raw`$x+\frac1x=\frac{x^2+1}{x}>0\iff x>0$. $D_f=(0,\infty)$, $f$ je spojitá, $f(x)=\log(x^2+1)-\log x$. Není sudá, lichá ani periodická. Nulové body nemá: $x+\frac1x\ge2>1$ (AG nerovnost), tedy $f\ge\log 2>0$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$x\to0^+$: $x+\frac1x\to+\infty$, $f\to+\infty$. $x\to+\infty$: $x+\frac1x\to+\infty$, $f\to+\infty$.` },
    { t: '3. První derivace, monotonie', b: String.raw`$$f'(x)=\frac{2x}{x^2+1}-\frac1x=\frac{x^2-1}{x(x^2+1)}.$$
$f'<0$ na $(0,1)$, $f'>0$ na $(1,\infty)$. <b>Klesá na $(0,1]$, roste na $[1,\infty)$</b>, globální minimum $f(1)=\log2$. Globální maximum neexistuje.` },
    { t: '4. Druhá derivace, konvexita, inflexe', b: String.raw`$$f''(x)=\frac{2(x^2+1)-4x^2}{(x^2+1)^2}+\frac1{x^2}=\frac{2(1-x^2)x^2+(x^2+1)^2}{x^2(x^2+1)^2}=\frac{-x^4+4x^2+1}{x^2(x^2+1)^2}.$$
$-x^4+4x^2+1=0\iff x^2=2+\sqrt5$ (kořen $2-\sqrt5<0$ nevyhovuje). Pro $x\in(0,\sqrt{2+\sqrt5})$ je $f''>0$ (konvexní), pro $x>\sqrt{2+\sqrt5}$ je $f''<0$ (konkávní).
Inflexní bod $x_0=\sqrt{2+\sqrt5}\approx2{,}058$, $f(x_0)\approx0{,}934$.` },
    { t: '5. Asymptoty', b: String.raw`Svislá asymptota $x=0$ (zprava $f\to+\infty$). V $+\infty$: $\frac{f(x)}x=\frac{\log(x+1/x)}{x}\to0$ (růstová škála, $\log(x+\frac1x)\le\log(2x)$ pro $x\ge1$), ale $f(x)-0\cdot x\to+\infty$ – asymptota neexistuje.` },
    { t: '6. Obor hodnot a graf', b: String.raw`$H_f=[\log2,\infty)$ (spojitost, minimum, limita $+\infty$).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\log(x+1/x)$',
    x: [-0.3, 8], y: [0, 3],
    fns: [{ f: x => Math.log(x + 1 / x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 0 }],
    points: [{ x: 1, y: Math.LN2, label: 'min' }, { x: Math.sqrt(2 + Math.sqrt(5)), y: Math.log(Math.sqrt(2 + Math.sqrt(5)) + 1 / Math.sqrt(2 + Math.sqrt(5))), label: 'inflexe' }],
  }],
},
]);
