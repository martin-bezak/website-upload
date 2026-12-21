addSource({ id: 'johanis2021-B', name: 'Johanis – ZS 2020/21, písemka B', lecturer: 'Johanis', year: '2020/21', file: 'Johanis 2020-21.rar / 3_pisemkaB.pdf' }, [
{
  n: 1, cat: 'posl', points: 10, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{\left(1+\frac1n\right)^{21}-\left(1+\frac{30}{n^2}\right)^{7}-\frac{21}{n}}{\sqrt{n^4+19}-n^2}\cdot\sqrt[n]{2n^2+n\cdot n^n}.$$`,
  answer: String.raw`$140$`,
  hint: String.raw`Čitatel rozviňte binomickou větou – členy řádu $1$, $\frac1n$ i $\frac1{n^2}$ se vyruší a zbude $\frac{1330}{n^3}+\dots$. Jmenovatel rozšiřte na $\frac{19}{\sqrt{n^4+19}+n^2}$ a z odmocniny vytkněte $n$.`,
  tags: ['binomická věta', 'rozšíření odmocnin', 'n-tá odmocnina', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'Rozvoj čitatele binomickou větou', b: String.raw`Podle binomické věty
$$\left(1+\tfrac1n\right)^{21}=1+\frac{21}{n}+\frac{\binom{21}{2}}{n^2}+\frac{\binom{21}{3}}{n^3}+\sum_{k=4}^{21}\frac{\binom{21}{k}}{n^k}=1+\frac{21}n+\frac{210}{n^2}+\frac{1330}{n^3}+\sum_{k=4}^{21}\frac{\binom{21}{k}}{n^k},$$
$$\left(1+\tfrac{30}{n^2}\right)^{7}=1+\frac{7\cdot30}{n^2}+\sum_{k=2}^{7}\frac{\binom7k30^k}{n^{2k}}=1+\frac{210}{n^2}+\sum_{k=2}^{7}\frac{\binom7k30^k}{n^{2k}}.$$
Po odečtení (a odečtení $\frac{21}n$) se členy $1$, $\frac{21}n$, $\frac{210}{n^2}$ vyruší:
$$C_n:=\text{čitatel}=\frac{1330}{n^3}+\sum_{k=4}^{21}\frac{\binom{21}{k}}{n^k}-\sum_{k=2}^{7}\frac{\binom7k30^k}{n^{2k}}.$$
Proto $n^3C_n=1330+\sum_{k=4}^{21}\binom{21}{k}n^{3-k}-\sum_{k=2}^{7}\binom7k30^kn^{3-2k}\to1330$, protože jde o konečný součet členů tvaru $c\,n^{-j}$, $j\ge1$, které jdou k nule (aritmetika limit).` },
    { t: 'Jmenovatel – rozšíření', b: String.raw`Typ $\infty-\infty$ odstraníme rozšířením:
$$\sqrt{n^4+19}-n^2=\frac{(n^4+19)-n^4}{\sqrt{n^4+19}+n^2}=\frac{19}{n^2\left(\sqrt{1+\frac{19}{n^4}}+1\right)}.$$` },
    { t: 'n-tá odmocnina', b: String.raw`Vytkneme $n^n$ (tj. $n$ před odmocninu):
$$\sqrt[n]{2n^2+n\cdot n^n}=n\sqrt[n]{n+2n^{2-n}}.$$
Pro $n\ge2$ je $0<2n^{2-n}\le2\le 2n$, tedy $\sqrt[n]{n}\le\sqrt[n]{n+2n^{2-n}}\le\sqrt[n]{3n}=\sqrt[n]3\,\sqrt[n]n$. Protože $\sqrt[n]n\to1$ a $\sqrt[n]3\to1$, podle <b>dvou strážníků</b> $\sqrt[n]{n+2n^{2-n}}\to1$.` },
    { t: 'Složení', b: String.raw`$$a_n=\frac{C_n\,n^2\left(\sqrt{1+\frac{19}{n^4}}+1\right)}{19}\cdot n\sqrt[n]{n+2n^{2-n}}=\left(n^3C_n\right)\cdot\frac{\sqrt{1+\frac{19}{n^4}}+1}{19}\cdot\sqrt[n]{n+2n^{2-n}}.$$
(Mocniny $n$ se přesně vykrátí: $n^2\cdot n/n^3=1$.)` },
    { t: 'Závěr', b: String.raw`$\sqrt{1+\frac{19}{n^4}}\to1$ (spojitost odmocniny), takže z aritmetiky limit
$$\lim_{n\to\infty}a_n=1330\cdot\frac{2}{19}\cdot1=\frac{2660}{19}=140.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $140$',
    x: [25, 305], y: [100, 145],
    seq: { a: n => ((1 + 1 / n) ** 21 - (1 + 30 / (n * n)) ** 7 - 21 / n) * (sqrt(n ** 4 + 19) + n * n) / 19 * n * exp(ln(n + 2 * Math.pow(n, 2 - n)) / n), from: 30, to: 300, label: '$a_n$' },
    hlines: [{ y: 140, label: 'L = 140' }],
    note: 'Konvergence je pomalá (odchylka řádu $\\frac{\\log n}{n}$ z $n$-té odmocniny).',
  }],
},
{
  n: 2, cat: 'fce', points: 11, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0^+}\left(\frac{1+\sqrt{x}\cdot2^x}{1+\sqrt{x}\cdot5^x}\right)^{\frac{\sqrt{1+\sin x}-\cos x}{x^2}}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp$. Exponent se chová jako $\frac{1}{2x}$, logaritmus základu jako $x^{3/2}\log\frac25$ – součin jde k nule.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x>0$ je základ kladný, takže výraz je roven $e^{E(x)}$, kde
$$E(x)=\frac{\sqrt{1+\sin x}-\cos x}{x^2}\cdot\log\frac{1+\sqrt x\,2^x}{1+\sqrt x\,5^x}.$$
Základ $\to\frac11=1$, exponent: čitatel $\to0$, jmenovatel $\to0$ – uvidíme, že jde do $+\infty$. Jde o typ $1^\infty$.` },
    { t: 'Exponent: (√(1+sin x) − cos x)/x', b: String.raw`$$\frac{\sqrt{1+\sin x}-\cos x}{x}=\frac{\sqrt{1+\sin x}-1}{x}+\frac{1-\cos x}{x}=\frac{\sin x}{x}\cdot\frac{1}{\sqrt{1+\sin x}+1}+\frac{1-\cos x}{x^2}\cdot x.$$
Ze známých limit $\frac{\sin x}x\to1$, $\frac{1-\cos x}{x^2}\to\frac12$ a spojitosti odmocniny: $\to1\cdot\frac12+\frac12\cdot0=\frac12$.` },
    { t: 'Logaritmus základu', b: String.raw`Označme $w(x)=\dfrac{\sqrt x(2^x-5^x)}{1+\sqrt x\,5^x}$; pak $\dfrac{1+\sqrt x\,2^x}{1+\sqrt x\,5^x}=1+w(x)$. Platí $w(x)\to0$ a $w(x)\ne0$ pro $x>0$ (neboť $2^x<5^x$). Podle VOLSF a známé limity $\frac{\log(1+w)}{w}\to1$:
$$\lim_{x\to0^+}\frac{\log(1+w(x))}{w(x)}=1.$$
Dále
$$\frac{w(x)}{x^{3/2}}=\frac{2^x-5^x}{x}\cdot\frac{1}{1+\sqrt x\,5^x}=\left(\frac{2^x-1}{x}-\frac{5^x-1}{x}\right)\frac{1}{1+\sqrt x\,5^x}\to(\log2-\log5)\cdot1=\log\frac25,$$
ze známé limity $\frac{a^x-1}{x}\to\log a$.` },
    { t: 'Limita exponentu', b: String.raw`$$E(x)=\frac{\sqrt{1+\sin x}-\cos x}{x}\cdot\frac{\log(1+w)}{w}\cdot\frac{w}{x^{3/2}}\cdot\sqrt x\;\longrightarrow\;\frac12\cdot1\cdot\log\frac25\cdot0=0.$$
(Kontrola mocnin: $\frac{1}{x^2}=\frac1x\cdot\frac{1}{x^{3/2}}\cdot\sqrt x$.) Pozor, nestačí říct „exponent $\to\infty$, základ $\to1$“ – to je neurčitý výraz; rozhoduje rychlost.` },
    { t: 'Závěr', b: String.raw`Exponenciála je spojitá v $0$, proto
$$\lim_{x\to0^+}\left(\frac{1+\sqrt{x}\,2^x}{1+\sqrt{x}\,5^x}\right)^{\frac{\sqrt{1+\sin x}-\cos x}{x^2}}=e^0=1.$$
Přestože jde o typ $1^\infty$, exponent roste jen jako $\frac1{2x}$, zatímco logaritmus základu klesá rychleji (jako $x^{3/2}$).` },
  ],
  graphs: [{
    title: 'Graf výrazu pro $x>0$',
    x: [0, 1.5], y: [0.4, 1.05],
    fns: [{ f: x => x > 0 ? Math.pow((1 + sqrt(x) * Math.pow(2, x)) / (1 + sqrt(x) * Math.pow(5, x)), (sqrt(1 + sin(x)) - cos(x)) / (x * x)) : NaN, label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    points: [{ x: 0, y: 1, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\cos\Big((x+2)\big(1+\max\{x^3-x^4,0\}\big)\Big).$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. $f'(x)=-\sin(x+2)$ pro $x<0$ a $x>1$; na $(0,1)$ je $f'(x)=-\sin\big((x+2)(1+x^3-x^4)\big)\cdot\big(1+x^3-x^4+(x+2)(3x^2-4x^3)\big)$; $f'(0)=-\sin2$; v bodě $1$ derivace neexistuje: $f'_-(1)=2\sin3$, $f'_+(1)=-\sin3$.`,
  hint: String.raw`$x^3-x^4=x^3(1-x)\ge0$ právě na $[0,1]$. Problémové body jsou $0$ a $1$; v $0$ má $x^3-x^4$ nulovou derivaci, v $1$ ne.`,
  tags: ['maximum', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání maxima', b: String.raw`$x^3-x^4=x^3(1-x)$ je nezáporné právě pro $x\in[0,1]$. Proto
$$m(x):=\max\{x^3-x^4,0\}=\begin{cases}x^3-x^4,&x\in[0,1],\\0,&\text{jinak},\end{cases}\qquad f(x)=\begin{cases}\cos\big((x+2)(1+x^3-x^4)\big),&x\in[0,1],\\\cos(x+2),&\text{jinak}.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Funkce $x^3-x^4$ i $0$ jsou spojité, maximum dvou spojitých funkcí je spojité ($\max\{a,b\}=\frac{a+b+|a-b|}{2}$). Funkce $f$ je složením spojitých funkcí, tedy <b>spojitá na celém $\mathbb R$</b>.` },
    { t: 'Derivace mimo body 0 a 1', b: String.raw`Pro $x<0$ nebo $x>1$: $f'(x)=-\sin(x+2)$.
Pro $x\in(0,1)$ označme $u(x)=(x+2)(1+x^3-x^4)$; pak $u'(x)=1+x^3-x^4+(x+2)(3x^2-4x^3)$ a
$$f'(x)=-\sin\big(u(x)\big)\,u'(x).$$` },
    { t: 'Bod 0', b: String.raw`Funkce $f$ je v $0$ spojitá, můžeme použít větu o limitě derivace:
$$f'_-(0)=\lim_{x\to0^-}\left(-\sin(x+2)\right)=-\sin2,\qquad f'_+(0)=\lim_{x\to0^+}\left(-\sin(u(x))u'(x)\right)=-\sin(2)\cdot u'(0)=-\sin2,$$
protože $u(0)=2$, $u'(0)=1+0+2\cdot0=1$. Obě jednostranné derivace se rovnají, <b>$f'(0)=-\sin2$</b>. (Důvod: $x^3-x^4$ má v nule nulovou derivaci, „lom“ maxima je tam hladký.)` },
    { t: 'Bod 1', b: String.raw`Opět $f$ je spojitá v $1$, věta o limitě derivace dává
$$f'_-(1)=\lim_{x\to1^-}\left(-\sin(u(x))u'(x)\right)=-\sin(3)\cdot u'(1),\quad u'(1)=1+0+3\cdot(3-4)=-2,$$
tedy $f'_-(1)=2\sin3$, a
$$f'_+(1)=\lim_{x\to1^+}\left(-\sin(x+2)\right)=-\sin3.$$
Protože $\sin3\ne0$ ($3\in(0,\pi)$), je $2\sin3\ne-\sin3$ a <b>$f'(1)$ neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\cos\\big((x+2)(1+\\max\\{x^3-x^4,0\\})\\big)$',
    x: [-1, 2.2], y: [-1.1, 0.7],
    fns: [{ f: x => cos((x + 2) * (1 + max(x ** 3 - x ** 4, 0))), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: cos(2), label: 'hladký přechod' }, { x: 1, y: cos(3), label: 'roh' }],
    note: 'V bodě $0$ je přechod hladký, v bodě $1$ má graf roh.',
  }],
},
{
  n: 4, cat: 'prub', points: 18, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt{\left|1-\frac1x\right|}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$, $f\ge0$, $f(1)=0$. Rostoucí na $(-\infty,0)$ a na $[1,\infty)$, klesající na $(0,1]$; globální minimum $0$ v $x=1$, maximum neexistuje; $f'_\pm(1)=\pm\infty$ (hrot). Konvexní na $(-\infty,0)$ a $(0,\frac34]$, konkávní na $[\frac34,1]$ a $[1,\infty)$; inflexe v $\frac34$ ($f=\frac1{\sqrt3}$). Asymptoty: $x=0$, $y=1$ v $\pm\infty$. $H_f=[0,\infty)$.`,
  hint: String.raw`Rozlište znaménko $1-\frac1x=\frac{x-1}{x}$: kladné pro $x<0$ a $x>1$, záporné na $(0,1)$. Na každém úseku odstraňte absolutní hodnotu.`,
  tags: ['průběh', 'absolutní hodnota', 'odmocnina', 'hrot', 'nevlastní derivace'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{0\}$; odmocnina z absolutní hodnoty je definována vždy. Na $D_f$ je $f$ spojitá. Není sudá ani lichá, ani periodická. $f\ge0$, $f(x)=0\iff x=1$.
Označme $u(x)=1-\frac1x=\frac{x-1}x$: $u>0$ pro $x\in(-\infty,0)\cup(1,\infty)$, $u<0$ pro $x\in(0,1)$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$\lim_{x\to\pm\infty}f(x)=\sqrt{|1-0|}=1$ (spojitost). $\lim_{x\to0^\pm}\left|1-\frac1x\right|=+\infty$, tedy $\lim_{x\to0^\pm}f(x)=+\infty$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\in(-\infty,0)\cup(1,\infty)$ je $f=\sqrt{u}$ a pro $x\in(0,1)$ je $f=\sqrt{-u}$; $u'(x)=\frac1{x^2}$. Tedy
$$f'(x)=\frac{1}{2x^2\sqrt{1-\frac1x}}>0\ \text{ na }(-\infty,0)\cup(1,\infty),\qquad f'(x)=-\frac{1}{2x^2\sqrt{\frac1x-1}}<0\ \text{ na }(0,1).$$
<b>$f$ je rostoucí na $(-\infty,0)$ a na $[1,\infty)$, klesající na $(0,1]$.</b>
V $x=1$ je lokální a zároveň globální minimum $f(1)=0$ ($f\ge0$). Globální maximum neexistuje ($f\to\infty$ u nuly).` },
    { t: '4. Derivace v bodě 1', b: String.raw`$f$ je v $1$ spojitá, podle věty o limitě derivace
$$f'_+(1)=\lim_{x\to1^+}\frac{1}{2x^2\sqrt{1-\frac1x}}=+\infty,\qquad f'_-(1)=\lim_{x\to1^-}\frac{-1}{2x^2\sqrt{\frac1x-1}}=-\infty.$$
Derivace v $1$ neexistuje, graf tam má <b>hrot</b> (obě větve mají svislou tečnu).` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Derivováním (na obou typech intervalů vyjde stejný tvar):
$$f''(x)=-\frac{4x-3}{4x^4\,|u(x)|^{3/2}},\qquad |u(x)|=\left|1-\tfrac1x\right|.$$
(Např. pro $u>0$: $f'=\frac12u^{-1/2}x^{-2}$, $f''=-\frac14u^{-3/2}x^{-4}-u^{-1/2}x^{-3}=-\frac14u^{-3/2}x^{-4}(1+4xu)$ a $1+4xu=4x-3$.)
Znaménko je tedy opačné ke znaménku $4x-3$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,\frac34)$</th><th>$(\frac34,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konvexní</td><td>konkávní</td><td>konkávní</td></tr></table>
Inflexní bod: $x=\frac34$, $f(\frac34)=\sqrt{\left|1-\frac43\right|}=\frac1{\sqrt3}$. Bod $1$ inflexní není (konkávní z obou stran, je to hrot).` },
    { t: '6. Asymptoty', b: String.raw`$x=0$ je svislá asymptota (oboustranně $+\infty$). V $\pm\infty$ je $\lim f=1$, tedy vodorovná asymptota $y=1$ v $+\infty$ i v $-\infty$.` },
    { t: '7. Obor hodnot', b: String.raw`Na $(0,1]$ je $f$ spojitá, klesající, s limitou $+\infty$ v $0^+$ a hodnotou $0$ v $1$, tedy $f((0,1])=[0,\infty)$. Proto $H_f=[0,\infty)$.` },
    { t: '8. Graf', b: 'Viz graf níže. Na $(-\\infty,0)$ graf roste od asymptoty $y=1$ k $+\\infty$; na $(1,\\infty)$ roste od $0$ k $1$ (pod asymptotou).' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt{|1-1/x|}$',
    x: [-5, 5], y: [-0.2, 3.5],
    fns: [{ f: x => sqrt(abs(1 - 1 / x)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 0 }, { y: 1 }],
    points: [
      { x: 1, y: 0, label: 'min (hrot)' },
      { x: 0.75, y: 1 / sqrt(3), label: 'inflexe' },
    ],
  }],
},
]);
