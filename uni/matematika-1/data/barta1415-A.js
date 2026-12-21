addSource({
  id: 'barta1415-A',
  name: 'Bárta – ZS 2014/15, verze A (20. 1. 2015)',
  lecturer: 'Bárta',
  year: '2014/15',
  file: '5_zk_A',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{2\cdot n!}{(n-1)!+2^n}\sin\left(\frac{n\pi}{2}\right)+n^2\cos\left(\frac{\pi}{2}-\frac1n\right).$$`,
  answer: String.raw`Limita neexistuje: $a_{4k}\to+\infty$, $a_{4k+3}\to-\infty$.`,
  hint: String.raw`Zkraťte $\frac{n!}{(n-1)!}=n$ a použijte $\cos\left(\frac\pi2-\frac1n\right)=\sin\frac1n$. Pak vytkněte $n$ a sledujte, co dělá $\sin\frac{n\pi}{2}$ na různých podposloupnostech.`,
  tags: ['neexistence limity', 'vybraná podposloupnost', 'podílové kritérium', 'Heineho věta', 'faktoriál'],
  steps: [
    { t: 'Úprava prvního zlomku', b: String.raw`
Protože $n!=n\cdot(n-1)!$, vydělíme čitatel i jmenovatel $(n-1)!$:
$$\frac{2\cdot n!}{(n-1)!+2^n}=\frac{2n}{1+\dfrac{2^n}{(n-1)!}}.$$
Limita $\dfrac{2^n}{(n-1)!}$: podle <b>podílového kritéria</b> pro $b_n=\dfrac{2^n}{(n-1)!}>0$ je
$$\frac{b_{n+1}}{b_n}=\frac{2^{n+1}}{n!}\cdot\frac{(n-1)!}{2^n}=\frac2n\to0<1,$$
tedy $b_n\to0$ (faktoriál roste rychleji než exponenciála).` },
    { t: 'Úprava druhého členu', b: String.raw`
Ze vzorce $\cos\left(\frac\pi2-y\right)=\sin y$ dostaneme
$$n^2\cos\left(\frac\pi2-\frac1n\right)=n^2\sin\frac1n=n\cdot\frac{\sin\frac1n}{\frac1n}.$$
Podle <b>Heineho věty</b> (posloupnost $x_n=\frac1n\to0$, $x_n\ne0$) a známé limity $\lim_{x\to0}\frac{\sin x}{x}=1$ je $\dfrac{\sin\frac1n}{\frac1n}\to1$.` },
    { t: 'Vytknutí n', b: String.raw`
Celkem
$$a_n=n\left(\frac{2}{1+\frac{2^n}{(n-1)!}}\sin\frac{n\pi}{2}+\frac{\sin\frac1n}{\frac1n}\right).$$
Závorka nemá limitu, protože $\sin\frac{n\pi}2$ nabývá periodicky hodnot $1,0,-1,0$. Ukážeme proto, že dvě vybrané podposloupnosti mají různé limity.` },
    { t: 'Podposloupnost n = 4k', b: String.raw`
Pro $n=4k$ je $\sin(2k\pi)=0$, tedy z aritmetiky limit
$$a_{4k}=4k\left(0+\frac{\sin\frac1{4k}}{\frac1{4k}}\right)\to(+\infty)\cdot1=+\infty.$$` },
    { t: 'Podposloupnost n = 4k+3', b: String.raw`
Pro $n=4k+3$ je $\sin\left(2k\pi+\frac{3\pi}2\right)=-1$, tedy
$$a_{4k+3}=(4k+3)\left(-\frac{2}{1+\frac{2^{4k+3}}{(4k+2)!}}+\frac{\sin\frac1{4k+3}}{\frac1{4k+3}}\right)\to(+\infty)\cdot\left(-\frac{2}{1+0}+1\right)=(+\infty)\cdot(-1)=-\infty.$$
(Vybraná podposloupnost konvergentní posloupnosti má stejnou limitu, proto jsme mohli použít limity z kroků 1 a 2.)` },
    { t: 'Závěr', b: String.raw`Kdyby $\lim a_n$ existovala, musely by všechny vybrané podposloupnosti mít tutéž limitu. Ale $a_{4k}\to+\infty$ a $a_{4k+3}\to-\infty$, proto <b>limita neexistuje</b>.
<p>(Pro úplnost: $a_{4k+1}\to+\infty$ a $a_{4k+2}\to+\infty$.)</p>` },
  ],
  graphs: [{
    title: 'Členy $a_n$ – oscilují mezi $+\\infty$ a $-\\infty$',
    x: [0, 41], y: [-45, 125],
    seq: { a: n => 2 * n / (1 + Math.pow(2, n) / fact(n - 1)) * sin(n * PI / 2) + n * n * sin(1 / n), from: 1, to: 40, label: '$a_n$' },
  }, {
    title: 'Podíl $a_n/n$ – hromadí se u $1$, $3$ a $-1$',
    x: [0, 41], y: [-1.5, 3.5],
    seq: { a: n => (2 * n / (1 + Math.pow(2, n) / fact(n - 1)) * sin(n * PI / 2) + n * n * sin(1 / n)) / n, from: 1, to: 40, label: '$a_n/n$' },
    hlines: [{ y: 1, label: '1' }, { y: 3, label: '3' }, { y: -1, label: '−1' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0+}\frac{e^{\sqrt{\cos x}}-e^{1+\sin x}}{\sqrt{|\ln\cos x|}}.$$`,
  answer: String.raw`$-\sqrt2\,e$`,
  hint: String.raw`V čitateli vytkněte $e$ a rozdělte jej na $\left(e^{\sqrt{\cos x}-1}-1\right)-\left(e^{\sin x}-1\right)$. Jmenovatel se chová jako $x/\sqrt2$ (použijte $\frac{\ln y}{y-1}\to1$ a $\frac{1-\cos x}{x^2}\to\frac12$). Vše vydělte $x$.`,
  tags: ['známé limity', 'VOLSF', 'aritmetika limit', 'spojitost odmocniny'],
  steps: [
    { t: 'Rozklad čitatele', b: String.raw`
Pro malá $x>0$ je $\cos x\in(0,1)$, tedy $\ln\cos x<0$ a $|\ln\cos x|=-\ln\cos x$. V čitateli vytkneme $e$:
$$e^{\sqrt{\cos x}}-e^{1+\sin x}=e\left[\left(e^{\sqrt{\cos x}-1}-1\right)-\left(e^{\sin x}-1\right)\right].$$
Čitatel i jmenovatel jdou k nule (typ $\frac00$); obojí vydělíme $x$ (pro $x>0$ je $x=\sqrt{x^2}$).` },
    { t: 'Čitatel lomeno x', b: String.raw`
$$\frac{e^{\sin x}-1}{x}=\frac{e^{\sin x}-1}{\sin x}\cdot\frac{\sin x}{x}\to1\cdot1=1,$$
první limita podle <b>VOLSF</b> (vnější $\lim_{y\to0}\frac{e^y-1}{y}=1$, vnitřní $\sin x\to0$ a $\sin x\ne0$ na $P_+(0,\pi)$).
$$\frac{e^{\sqrt{\cos x}-1}-1}{x}=\frac{e^{\sqrt{\cos x}-1}-1}{\sqrt{\cos x}-1}\cdot\frac{\cos x-1}{x^2}\cdot\frac{x}{\sqrt{\cos x}+1},$$
kde jsme použili $\sqrt{\cos x}-1=\frac{\cos x-1}{\sqrt{\cos x}+1}$. První zlomek $\to1$ (VOLSF, $\sqrt{\cos x}-1\ne0$ na $P_+(0,\frac\pi2)$), druhý $\to-\frac12$ (známá limita), třetí $\to\frac{0}{2}=0$ (spojitost). Celkem $\to 1\cdot(-\frac12)\cdot0=0$.
<p>Tedy $\dfrac{\text{čitatel}}{x}\to e\,(0-1)=-e$.</p>` },
    { t: 'Jmenovatel lomeno x', b: String.raw`
$$\frac{\sqrt{-\ln\cos x}}{x}=\sqrt{\frac{-\ln\cos x}{x^2}}=\sqrt{\frac{\ln\cos x}{\cos x-1}\cdot\frac{1-\cos x}{x^2}}.$$
<ul><li>$\dfrac{\ln\cos x}{\cos x-1}\to1$ podle VOLSF: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $\cos x\to1$ a $\cos x\ne1$ na $P_+(0,\frac\pi2)$.</li>
<li>$\dfrac{1-\cos x}{x^2}\to\dfrac12$ (známá limita).</li></ul>
Výraz pod odmocninou jde k $\frac12$ a odmocnina je v bodě $\frac12$ spojitá (VOLSF ve variantě se spojitou vnější funkcí), tedy jmenovatel$/x\to\frac1{\sqrt2}$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (limita jmenovatele $\frac1{\sqrt2}\ne0$):
$$\lim_{x\to0+}\frac{e^{\sqrt{\cos x}}-e^{1+\sin x}}{\sqrt{|\ln\cos x|}}=\frac{-e}{1/\sqrt2}=-\sqrt2\,e\approx-3{,}844.$$
<p>Intuice: $\sqrt{\cos x}\approx1-\frac{x^2}4$ je „mnohem blíž“ k 1 než $1+\sin x\approx1+x$, takže čitatel $\approx -e\,x$, jmenovatel $\approx x/\sqrt2$.</p>` },
  ],
  graphs: [{
    title: 'Graf $h(x)=\\dfrac{e^{\\sqrt{\\cos x}}-e^{1+\\sin x}}{\\sqrt{|\\ln\\cos x|}}$ pro $x>0$',
    x: [0, 1.4], y: [-5, -2],
    fns: [{ f: x => x > 0 ? (exp(sqrt(cos(x))) - exp(1 + sin(x))) / sqrt(abs(ln(cos(x)))) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: -Math.SQRT2 * Math.E, label: 'L = −√2·e' }],
    points: [{ x: 0, y: -Math.SQRT2 * Math.E, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\operatorname{sgn}(x^2-5x+6)\ln(x^2-3).$$`,
  answer: String.raw`$D_g=(-\infty,-\sqrt3)\cup(\sqrt3,\infty)$. $g$ je spojitá na $D_g\setminus\{3\}$, v bodě $3$ nespojitá (skok z $-\ln6$ na $\ln6$, $g(3)=0$). $g'(x)=\frac{2x}{x^2-3}$ na $(-\infty,-\sqrt3)\cup(\sqrt3,2)\cup(3,\infty)$, $g'(x)=-\frac{2x}{x^2-3}$ na $(2,3)$; $g'_-(2)=4$, $g'_+(2)=-4$, $g'(2)$ neexistuje; $g'(3)=+\infty$ (nevlastní, z definice).`,
  hint: String.raw`$x^2-5x+6=(x-2)(x-3)$, problémové body jsou $2$ a $3$. Všimněte si, že $\ln(2^2-3)=0$. V bodě $3$ je funkce nespojitá – derivaci tam počítejte z definice.`,
  tags: ['signum', 'jednostranné derivace', 'věta o limitě derivace', 'derivace z definice'],
  steps: [
    { t: 'Definiční obor a rozepsání', b: String.raw`$\ln(x^2-3)$ vyžaduje $x^2>3$: $D_g=(-\infty,-\sqrt3)\cup(\sqrt3,\infty)$. Protože $x^2-5x+6=(x-2)(x-3)$:
$$g(x)=\begin{cases}\ln(x^2-3), & x\in(-\infty,-\sqrt3)\cup(\sqrt3,2)\cup(3,\infty),\\ 0, & x\in\{2,3\},\\ -\ln(x^2-3), & x\in(2,3).\end{cases}$$
Na otevřených intervalech je $g$ (až na znaménko) složení spojitých funkcí, tedy spojitá. Problémové body: $2$ a $3$.` },
    { t: 'Spojitost v bodě 2', b: String.raw`$$\lim_{x\to2^-}g(x)=\ln(4-3)=0,\qquad\lim_{x\to2^+}g(x)=-\ln1=0,\qquad g(2)=0.$$
<b>$g$ je spojitá v $2$</b> (díky tomu, že $\ln(x^2-3)$ má v bodě $2$ nulu).` },
    { t: 'Spojitost v bodě 3', b: String.raw`$$\lim_{x\to3^-}g(x)=-\ln6,\qquad\lim_{x\to3^+}g(x)=\ln6,\qquad g(3)=0.$$
<b>$g$ není v bodě $3$ spojitá ani zleva, ani zprava.</b> Celkem: $g$ je spojitá na $(-\infty,-\sqrt3)$, $(\sqrt3,3)$, $(3,\infty)$.` },
    { t: 'Derivace mimo problémové body', b: String.raw`$$g'(x)=\frac{2x}{x^2-3}\ \text{ na }(-\infty,-\sqrt3)\cup(\sqrt3,2)\cup(3,\infty),\qquad g'(x)=-\frac{2x}{x^2-3}\ \text{ na }(2,3).$$` },
    { t: 'Derivace v bodě 2', b: String.raw`$g$ je v $2$ spojitá, můžeme tedy použít <b>větu o limitě derivace</b> (jednostranně):
$$g'_-(2)=\lim_{x\to2^-}\frac{2x}{x^2-3}=\frac41=4,\qquad g'_+(2)=\lim_{x\to2^+}\left(-\frac{2x}{x^2-3}\right)=-4.$$
Jednostranné derivace se liší, <b>$g'(2)$ neexistuje</b> (graf má „zlom“).` },
    { t: 'Derivace v bodě 3', b: String.raw`$g$ zde není spojitá, větu o limitě derivace použít nelze; počítáme z definice ($g(3)=0$):
$$g'_+(3)=\lim_{x\to3^+}\frac{\ln(x^2-3)-0}{x-3}=\frac{\ln6}{0^+}=+\infty,\qquad g'_-(3)=\lim_{x\to3^-}\frac{-\ln(x^2-3)-0}{x-3}=\frac{-\ln6}{0^-}=+\infty.$$
Obě jednostranné derivace jsou $+\infty$, tedy $g'(3)=+\infty$ (nevlastní derivace; vlastní derivace v bodě nespojitosti existovat nemůže).` },
  ],
  scoring: 'Dle opravené práce: 0,5 b D_g, 0,5 b spojitost mimo 2, 3, 1,5 b spojitost v 2, 1,5 b nespojitost v 3, 2 b derivace mimo problémové body, 1,5 b derivace v 2, 2,5 b derivace v 3.',
  graphs: [{
    title: 'Graf $g(x)=\\operatorname{sgn}(x^2-5x+6)\\ln(x^2-3)$',
    x: [-4, 5], y: [-3, 3.5],
    fns: [{ f: x => sgn(x * x - 5 * x + 6) * ln(x * x - 3), label: '$g(x)$', plain: 'g' }],
    asymptotes: [{ x: Math.sqrt(3) }, { x: -Math.sqrt(3) }],
    points: [
      { x: 2, y: 0, label: 'zlom' },
      { x: 3, y: 0, label: 'g(3)=0' }, { x: 3, y: -Math.log(6), open: true }, { x: 3, y: Math.log(6), open: true },
    ],
    note: 'Přímky $x=\\pm\\sqrt3$ jsou svislé asymptoty ($\\ln(x^2-3)\\to-\\infty$).',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 1,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{x^2-x}{x^2+1}.$$`,
  answer: String.raw`$D_f=\mathbb R$, spojitá, není sudá ani lichá. $\lim_{x\to\pm\infty}f=1$. Rostoucí na $(-\infty,-1-\sqrt2]$ a $[-1+\sqrt2,\infty)$, klesající na $[-1-\sqrt2,-1+\sqrt2]$; globální maximum $f(-1-\sqrt2)=\frac{1+\sqrt2}2$, globální minimum $f(-1+\sqrt2)=\frac{1-\sqrt2}2$. Konvexní na $(-\infty,-2-\sqrt3]$ a $[-2+\sqrt3,1]$, konkávní na $[-2-\sqrt3,-2+\sqrt3]$ a $[1,\infty)$; inflexe v $-2-\sqrt3$, $-2+\sqrt3$, $1$. Asymptota $y=1$ v $\pm\infty$. $H_f=\left[\frac{1-\sqrt2}2,\frac{1+\sqrt2}2\right]$.`,
  hint: String.raw`Racionální lomená funkce bez nulových bodů jmenovatele. Pomůže zápis $f(x)=1-\frac{x+1}{x^2+1}$.`,
  tags: ['průběh', 'racionální funkce', 'globální extrémy', 'vodorovná asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$x^2+1>0$, tedy $D_f=\mathbb R$ a $f$ je spojitá (podíl polynomů). $f(-1)=1$, $f(1)=0$, $f(-x)\ne\pm f(x)$ – není sudá ani lichá, není periodická. Nulové body: $x(x-1)=0\iff x\in\{0,1\}$; $f<0$ na $(0,1)$, jinde $f\ge0$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$$\lim_{x\to\pm\infty}\frac{x^2-x}{x^2+1}=\lim_{x\to\pm\infty}\frac{1-\frac1x}{1+\frac1{x^2}}=1.$$
Užitečný je zápis $f(x)=1-\dfrac{x+1}{x^2+1}$: pro $x>-1$ je $f<1$, pro $x<-1$ je $f>1$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\frac{(2x-1)(x^2+1)-(x^2-x)\,2x}{(x^2+1)^2}=\frac{x^2+2x-1}{(x^2+1)^2}.$$
Nulové body: $x=-1\pm\sqrt2$ ($\approx-2{,}414$ a $0{,}414$). $f'>0$ vně kořenů, $f'<0$ mezi nimi:
<b>rostoucí na $(-\infty,-1-\sqrt2]$ a $[-1+\sqrt2,\infty)$, klesající na $[-1-\sqrt2,-1+\sqrt2]$.</b>
<p>V kritických bodech platí $x^2=1-2x$, tedy $f(x)=\frac{1-3x}{2(1-x)}$:
$$f(-1-\sqrt2)=\frac{1+\sqrt2}{2}\approx1{,}207\ (\text{lok. max}),\qquad f(-1+\sqrt2)=\frac{1-\sqrt2}{2}\approx-0{,}207\ (\text{lok. min}).$$
Protože $\lim_{\pm\infty}f=1$ leží mezi těmito hodnotami, jsou to i <b>globální</b> extrémy.</p>` },
    { t: '4. Problémové body', b: String.raw`$f$ je diferencovatelná na celém $\mathbb R$, žádné problémové body (jednostranné derivace) zde nejsou.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`$$f''(x)=\frac{(2x+2)(x^2+1)^2-(x^2+2x-1)\cdot2(x^2+1)\cdot2x}{(x^2+1)^4}=\frac{-2(x-1)(x^2+4x+1)}{(x^2+1)^3}.$$
Kořeny: $x=1$ a $x=-2\pm\sqrt3$ ($\approx-3{,}732$ a $-0{,}268$).
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2-\sqrt3)$</th><th>$(-2-\sqrt3,-2+\sqrt3)$</th><th>$(-2+\sqrt3,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body: $-2-\sqrt3$, $-2+\sqrt3$, $1$.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou ($f$ spojitá na $\mathbb R$). V $\pm\infty$ je asymptota $y=1$ (limita je konečná). Graf protíná asymptotu v bodě $x=-1$.` },
    { t: '7. Obor hodnot a graf', b: String.raw`Ze spojitosti a globálních extrémů: $H_f=\left[\frac{1-\sqrt2}{2},\frac{1+\sqrt2}{2}\right]$. Graf viz níže.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\dfrac{x^2-x}{x^2+1}$',
    x: [-8, 6], y: [-0.5, 1.5],
    fns: [{ f: x => (x * x - x) / (x * x + 1), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 1 }],
    points: [
      { x: -1 - Math.SQRT2, y: (1 + Math.SQRT2) / 2, label: 'max' },
      { x: -1 + Math.SQRT2, y: (1 - Math.SQRT2) / 2, label: 'min' },
      { x: -2 - Math.sqrt(3), y: ((-2 - Math.sqrt(3)) ** 2 + 2 + Math.sqrt(3)) / ((-2 - Math.sqrt(3)) ** 2 + 1), label: 'inflexe' },
      { x: -2 + Math.sqrt(3), y: ((-2 + Math.sqrt(3)) ** 2 + 2 - Math.sqrt(3)) / ((-2 + Math.sqrt(3)) ** 2 + 1), label: 'inflexe' },
      { x: 1, y: 0, label: 'inflexe' },
      { x: 0, y: 0, label: '' },
    ],
  }],
},
]);
