addSource({
  id: 'barta2223-B',
  name: 'Bárta – ZS 2022/23, verze B (18. 1. 2023)',
  lecturer: 'Bárta',
  year: '2022/23',
  file: 'zk_pisemky2223.pdf (verze B) + 2_Barta_2022_2023_pisemky_reseni_pisB.pdf',
}, [
{
  n: 1, cat: 'posl', points: 10, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{2^n\cdot\sqrt{4^n+5n^4}-4^n}{n^4+2}.$$`,
  answer: String.raw`$\dfrac52$`,
  hint: String.raw`V čitateli je „$\infty-\infty$“ ($2^n\sqrt{4^n}=4^n$). Rozšiřte výrazem $2^n\sqrt{4^n+5n^4}+4^n$ a pak vytkněte $4^n$.`,
  tags: ['rozšíření odmocnin', 'vytýkání', 'podílové kritérium', 'věta o limitě odmocniny'],
  steps: [
    { t: 'Rozšíření na rozdíl čtverců', b: String.raw`Člen $2^n\sqrt{4^n+5n^4}$ se chová jako $2^n\cdot2^n=4^n$, takže čitatel je typu „$\infty-\infty$“. Rozšíříme podle $a-b=\frac{a^2-b^2}{a+b}$:
$$2^n\sqrt{4^n+5n^4}-4^n=\frac{4^n(4^n+5n^4)-4^{2n}}{2^n\sqrt{4^n+5n^4}+4^n}=\frac{4^n\cdot5n^4}{2^n\sqrt{4^n+5n^4}+4^n}.$$` },
    { t: 'Vytknutí', b: String.raw`Ve jmenovateli vytkneme $4^n$ (z odmocniny vytkneme $2^n$):
$$2^n\sqrt{4^n+5n^4}+4^n=4^n\left(\sqrt{1+\frac{5n^4}{4^n}}+1\right),$$
takže čitatel zadaného zlomku je $\dfrac{5n^4}{\sqrt{1+\frac{5n^4}{4^n}}+1}$. Ve jmenovateli $n^4+2=n^4\left(1+\frac2{n^4}\right)$. Po zkrácení $n^4$:
$$a_n=\frac{5}{\left(\sqrt{1+\frac{5n^4}{4^n}}+1\right)\left(1+\frac2{n^4}\right)}.$$` },
    { t: 'Limita $5n^4/4^n$', b: String.raw`Označme $c_n=\frac{5n^4}{4^n}$. Podílové kritérium:
$$\frac{c_{n+1}}{c_n}=\frac{5(n+1)^4}{4^{n+1}}\cdot\frac{4^n}{5n^4}=\left(1+\frac1n\right)^4\cdot\frac14\to\frac14<1,$$
proto $c_n\to0$. (Též z růstové škály $n^4\ll4^n$.)` },
    { t: 'Věta o odmocnině a závěr', b: String.raw`$1+c_n\to1$, podle věty o limitě odmocniny $\sqrt{1+c_n}\to\sqrt1=1$. Dále $\frac2{n^4}\to0$. Jmenovatel má limitu $(1+1)(1+0)=2\neq0$, takže z aritmetiky limit
$$\lim_{n\to\infty}a_n=\frac{5}{2\cdot1}=\frac52.$$` },
  ],
  scoring: '2 b rozšíření, 2 b vytknutí 4ⁿ, 1 b vydělení n⁴, 1 b aritmetika limit, 1 b výsledek, 2 b zdůvodnění 5n⁴/4ⁿ → 0, 1 b věta o odmocninách.',
  graphs: [{
    title: 'Členy posloupnosti a limita $5/2$',
    x: [0, 41], y: [0, 3],
    seq: { a: n => 5 * n ** 4 / (Math.sqrt(1 + 5 * n ** 4 / Math.pow(4, n)) + 1) / (n ** 4 + 2), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 2.5, label: 'L = 5/2' }],
    note: 'Vzorec je algebraicky upraven (rozšíření), aby se v plovoucí čárce neodečítala dvě obrovská skoro stejná čísla.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}\left(\frac{\cos\left(1+\frac1x\right)}{\cos\left(1+\frac1{x^2}\right)}\right)^x.$$`,
  answer: String.raw`$e^{-\operatorname{tg}1}$`,
  hint: String.raw`Typ $1^\infty$. Exponent $x\ln(\dots)$ rozložte pomocí $\frac{\ln y}{y-1}$; zbude $\frac{\cos(1+\frac1x)-\cos(1+\frac1{x^2})}{\frac1x}$, které spočtete l'Hospitalem (nebo z definice derivace cos v bodě 1).`,
  tags: ['typ 1^∞', 'VOLSF', 'l\'Hospital', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro velká $x$ jsou $1+\frac1x$ i $1+\frac1{x^2}$ blízko $1\in(0,\frac\pi2)$, oba kosiny jsou kladné. Proto
$$\left(\frac{\cos(1+\frac1x)}{\cos(1+\frac1{x^2})}\right)^x=\exp\left(x\ln\frac{\cos(1+\frac1x)}{\cos(1+\frac1{x^2})}\right).$$
Základ $\to\frac{\cos1}{\cos1}=1$, exponent $x\to\infty$: typ $1^\infty$. Počítáme limitu exponentu.` },
    { t: 'Rozklad exponentu', b: String.raw`Označme $y(x)=\frac{\cos(1+\frac1x)}{\cos(1+\frac1{x^2})}$. Pak $y-1=\frac{\cos(1+\frac1x)-\cos(1+\frac1{x^2})}{\cos(1+\frac1{x^2})}$ a pro $x\neq1$ (viz níže $y\neq1$):
$$x\ln y=\frac{\ln y}{y-1}\cdot\frac{1}{\cos\left(1+\frac1{x^2}\right)}\cdot\frac{\cos\left(1+\frac1x\right)-\cos\left(1+\frac1{x^2}\right)}{\frac1x}.$$` },
    { t: 'První dva činitele', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to\infty}\frac{\ln y(x)}{y(x)-1}=1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $y(x)\to1$, podmínka (P): $y(x)\neq1$ na $P(+\infty)$ – kosinus je prostý na okolí bodu $1$ a $1+\frac1x\neq1+\frac1{x^2}$ pro $x\neq1$.</li>
<li>$\displaystyle\lim_{x\to\infty}\frac{1}{\cos(1+\frac1{x^2})}=\frac1{\cos1}$ podle VOLSF s podmínkou (S): funkce $\frac1{\cos t}$ je spojitá v bodě $1$.</li>
</ul>` },
    { t: 'Třetí činitel – l\'Hospitalovo pravidlo', b: String.raw`$\displaystyle\lim_{x\to\infty}\frac{\cos(1+\frac1x)-\cos(1+\frac1{x^2})}{\frac1x}$ je typu $\frac00$; čitatel i jmenovatel jsou diferencovatelné a derivace jmenovatele $-\frac1{x^2}\neq0$. Podle l'Hospitalova pravidla (pokud limita vpravo existuje):
$$=\lim_{x\to\infty}\frac{-\sin(1+\frac1x)\cdot\left(-\frac1{x^2}\right)+\sin(1+\frac1{x^2})\cdot\left(-\frac2{x^3}\right)}{-\frac1{x^2}}=\lim_{x\to\infty}\left(-\sin\left(1+\tfrac1x\right)+\tfrac2x\sin\left(1+\tfrac1{x^2}\right)\right)=-\sin1,$$
kde jsme použili spojitost sinu (VOLSF (S)) a aritmetiku limit ($\frac2x\to0$, sinus omezený).` },
    { t: 'Limita exponentu a závěr', b: String.raw`Z aritmetiky limit: $x\ln y\to1\cdot\frac{1}{\cos1}\cdot(-\sin1)=-\operatorname{tg}1$. Exponenciála je spojitá v $-\operatorname{tg}1$, proto
$$\lim_{x\to+\infty}\left(\frac{\cos(1+\frac1x)}{\cos(1+\frac1{x^2})}\right)^x=e^{-\operatorname{tg}1}\approx0{,}2107.$$` },
  ],
  scoring: '1 b přepis na exp, 1 b limita exponentu, 2 b rozklad, 3 b VOLSF (P) pro ln y/(y−1), 2 b VOLSF (S) pro 1/cos, 1 b l\'Hospital, 2 b derivace, 1 b AL + VOLSF, 1 b spojitost exp, 1 b výsledek (celkem 7 b za metody a výsledek, 8 b za zdůvodnění).',
  graphs: [{
    title: 'Graf funkce pro velká $x$',
    x: [1, 60], y: [0, 0.6],
    fns: [{ f: x => Math.pow(cos(1 + 1 / x) / cos(1 + 1 / (x * x)), x), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.exp(-Math.tan(1)), label: 'L = e^{-tg 1} ≈ 0,211' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\left[\frac{x}{1+x^2}\right]\sin(x^2+x),$$
kde $[z]$ značí celou část čísla $z$.`,
  answer: String.raw`$g(x)=0$ pro $x\ge0$, $g(x)=-\sin(x^2+x)$ pro $x<0$. $g$ je spojitá na $\mathbb R$. $g'(x)=0$ pro $x>0$, $g'(x)=-(2x+1)\cos(x^2+x)$ pro $x<0$; $g'_+(0)=0$, $g'_-(0)=-1$, $g'(0)$ neexistuje.`,
  hint: String.raw`Odhadněte $\frac{x}{1+x^2}$: pro $x>0$ leží v $(0,\frac12]$, pro $x<0$ v $[-\frac12,0)$. Celá část je tedy jen $0$ nebo $-1$.`,
  tags: ['celá část', 'funkce po částech', 'věta o limitě derivace', 'jednostranné derivace'],
  steps: [
    { t: 'Rozepsání celé části', b: String.raw`Z AG nerovnosti $1+x^2\ge2|x|$, tedy $\left|\frac{x}{1+x^2}\right|\le\frac12$. Proto
<ul><li>pro $x>0$: $0<\frac{x}{1+x^2}<1$, tedy $\left[\frac{x}{1+x^2}\right]=0$;</li>
<li>pro $x=0$: celá část je $0$;</li>
<li>pro $x<0$: $-1<\frac{x}{1+x^2}<0$, tedy $\left[\frac{x}{1+x^2}\right]=-1$.</li></ul>
$$g(x)=\begin{cases}0,&x\ge0,\\-\sin(x^2+x),&x<0.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Na $(0,\infty)$ i $(-\infty,0)$ je $g$ spojitá (konstanta, resp. složení spojitých funkcí).
V bodě $0$: $g(0)=0$, $\lim_{x\to0^+}g(x)=0$, $\lim_{x\to0^-}g(x)=-\sin0=0$ (spojitost sinu). Tedy <b>$g$ je spojitá v $0$, a tedy na celém $\mathbb R$</b>.` },
    { t: 'Derivace mimo nulu', b: String.raw`$$g'(x)=0\ \ (x>0),\qquad g'(x)=-\cos(x^2+x)\cdot(2x+1)\ \ (x<0).$$` },
    { t: 'Derivace v nule', b: String.raw`$g$ je spojitá v $0$, použijeme větu o limitě derivace:
$$g'_+(0)=\lim_{x\to0^+}0=0,\qquad g'_-(0)=\lim_{x\to0^-}\big(-\cos(x^2+x)(2x+1)\big)=-1.$$
Jednostranné derivace se liší, <b>$g'(0)$ neexistuje</b>.` },
  ],
  scoring: '1 b spojitost mimo 0, 1 b g(0), 1+1 b jednostranné limity, 1 b spojitost v 0, 1+1 b derivace mimo 0, 1+1 b jednostranné derivace v 0, 1 b neexistence g′(0).',
  graphs: [{
    title: 'Graf $g(x)=\\left[\\frac{x}{1+x^2}\\right]\\sin(x^2+x)$',
    x: [-3, 2], y: [-1.3, 1.3],
    fns: [{ f: x => floor(x / (1 + x * x)) * sin(x * x + x), label: '$g(x)$', plain: 'g' }],
    points: [{ x: 0, y: 0, label: 'zlom, $g\'(0)$ neex.' }],
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=2\sqrt{x^2-3x+2}+x.$$`,
  answer: String.raw`$D_f=(-\infty,1]\cup[2,\infty)$, spojitá na $D_f$. Klesající na $(-\infty,1]$, rostoucí na $[2,\infty)$; $f(1)=1$ globální minimum, $f(2)=2$ lokální minimum; $f'_-(1)=-\infty$, $f'_+(2)=+\infty$. $f''(x)=-\frac{1}{2(x^2-3x+2)^{3/2}}<0$ – konkávní na $(-\infty,1)$ i $(2,\infty)$. Asymptoty $y=3x-3$ v $+\infty$ a $y=-x+3$ v $-\infty$. $H_f=[1,\infty)$.`,
  hint: String.raw`$x^2-3x+2=(x-1)(x-2)$. Pro rozhodnutí o znaménku $f'$ na $(-\infty,1)$ porovnejte $3-2x$ a $\sqrt{x^2-3x+2}$ umocněním (obě strany kladné).`,
  tags: ['průběh', 'odmocnina', 'šikmá asymptota', 'jednostranné derivace'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$x^2-3x+2=(x-1)(x-2)\ge0\iff x\le1$ nebo $x\ge2$, tedy $D_f=(-\infty,1]\cup[2,\infty)$; $f$ je na $D_f$ spojitá. Není sudá, lichá ani periodická.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$\lim_{x\to+\infty}f(x)=+\infty$ (součet dvou výrazů jdoucích do $+\infty$).
Pro $x\to-\infty$ je typ „$\infty-\infty$“; vytkneme $x$ (pozor, $\sqrt{x^2}=|x|=-x$):
$$f(x)=x\left(-2\sqrt{1-\tfrac3x+\tfrac2{x^2}}+1\right)\to(-\infty)\cdot(-2+1)=+\infty.$$
V krajních bodech intervalů ze spojitosti: $f(1)=1$, $f(2)=2$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\in(-\infty,1)\cup(2,\infty)$:
$$f'(x)=\frac{2x-3}{\sqrt{x^2-3x+2}}+1.$$
<ul><li>$x>2$: $2x-3>0$, tedy $f'>0$ – <b>$f$ roste na $[2,\infty)$</b>.</li>
<li>$x<1$: $f'(x)<0\iff 3-2x>\sqrt{x^2-3x+2}$. Obě strany kladné, umocníme: $9-12x+4x^2>x^2-3x+2\iff3x^2-9x+7>0$, což platí vždy (diskriminant $81-84<0$). Tedy <b>$f$ klesá na $(-\infty,1]$</b>.</li></ul>
Globální minimum $f(1)=1$, lokální minimum $f(2)=2$ (krajní bod $D_f$). Globální maximum neexistuje.` },
    { t: '4. Jednostranné derivace v krajních bodech', b: String.raw`$f$ je spojitá v $1$ zleva a v $2$ zprava, podle věty o limitě derivace:
$$f'_-(1)=\lim_{x\to1^-}\left(\frac{2x-3}{\sqrt{x^2-3x+2}}+1\right)=\frac{-1}{0^+}+1=-\infty,\qquad f'_+(2)=\frac{1}{0^+}+1=+\infty.$$
Graf má v obou bodech svislou tečnu.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Označme $Q=x^2-3x+2$. Derivujeme $\frac{2x-3}{\sqrt Q}$:
$$f''(x)=\frac{2\sqrt Q-(2x-3)\frac{2x-3}{2\sqrt Q}}{Q}=\frac{4Q-(2x-3)^2}{2Q^{3/2}}=\frac{4x^2-12x+8-4x^2+12x-9}{2Q^{3/2}}=\frac{-1}{2(x^2-3x+2)^{3/2}}<0.$$
<b>$f$ je konkávní na $(-\infty,1]$ i na $[2,\infty)$</b>, inflexní body nemá.` },
    { t: '6. Asymptoty', b: String.raw`V $+\infty$: $\lim\frac{f(x)}x=\lim\left(2\sqrt{1-\frac3x+\frac2{x^2}}+1\right)=3$ a
$$\lim_{x\to+\infty}(f(x)-3x)=\lim 2\left(\sqrt{x^2-3x+2}-x\right)=\lim\frac{2(-3x+2)}{\sqrt{x^2-3x+2}+x}=2\cdot\left(-\frac32\right)=-3.$$
Asymptota <b>$y=3x-3$</b>.
V $-\infty$: $\lim\frac{f(x)}x=-2+1=-1$ a
$$\lim_{x\to-\infty}(f(x)+x)=\lim2\left(\sqrt{x^2-3x+2}+x\right)=\lim\frac{2(-3x+2)}{\sqrt{x^2-3x+2}-x}=\lim\frac{2(-3+\frac2x)}{-\sqrt{1-\frac3x+\frac2{x^2}}-1}=3.$$
Asymptota <b>$y=-x+3$</b>. Svislé asymptoty nejsou.` },
    { t: '7. Obor hodnot', b: String.raw`Na $(-\infty,1]$ klesá z $+\infty$ na $1$, na $[2,\infty)$ roste z $2$ do $+\infty$. Ze spojitosti $H_f=[1,\infty)\cup[2,\infty)=[1,\infty)$.` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  scoring: '1 b D_f a symetrie, 1 b limity v 1 a 2, 1 b limita v −∞, 1 b f′, 2 b monotonie, 1 b H_f, 1 b f″, 2 b konkávnost, 2 b asymptoty, 3 b graf.',
  graphs: [{
    title: 'Graf $f(x)=2\\sqrt{x^2-3x+2}+x$',
    x: [-5, 6], y: [-1, 14],
    fns: [{ f: x => 2 * sqrt(x * x - 3 * x + 2) + x, label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 3, q: -3 }, { k: -1, q: 3 }],
    points: [
      { x: 1, y: 1, label: 'glob. min, svislá tečna' },
      { x: 2, y: 2, label: 'lok. min, svislá tečna' },
    ],
  }],
},
]);
