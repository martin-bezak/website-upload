addSource({
  id: 'barta1415-E',
  name: 'Bárta – ZS 2014/15, verze E (23. 2. 2015)',
  lecturer: 'Bárta',
  year: '2014/15',
  file: '5_zk_E',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\left(\sqrt[3]{3^n+2^n}-\sqrt[3]{3^n+n}\right)\cdot\left(\frac{3^n+2^n}{3^n+n}+(-1)^nn^2\right).$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rozdíl odmocnin rozšiřte pomocí $a-b=\frac{a^3-b^3}{a^2+ab+b^2}$. Vyjde násobek $\left(\frac{2}{\sqrt[3]9}\right)^n$, a protože $\sqrt[3]9>2$, tato geometrická posloupnost „přebije“ $n^2$.`,
  tags: ['rozšíření odmocnin', 'růstová škála', 'omezená krát nulová', 'aritmetika limit'],
  steps: [
    { t: 'Rozdíl třetích odmocnin', b: String.raw`Pro $a=\sqrt[3]{3^n+2^n}$, $b=\sqrt[3]{3^n+n}$ je $a^3-b^3=2^n-n$ a
$$a^2+ab+b^2=3^{2n/3}B_n,\quad B_n=\sqrt[3]{1+\left(\tfrac23\right)^n}^{\,2}+\sqrt[3]{1+\left(\tfrac23\right)^n}\sqrt[3]{1+\tfrac{n}{3^n}}+\sqrt[3]{1+\tfrac{n}{3^n}}^{\,2}$$
(z každé odmocniny jsme vytkli $3^{n/3}$). Tedy
$$a-b=\frac{2^n\left(1-\frac{n}{2^n}\right)}{3^{2n/3}B_n}=q^n\cdot\frac{1-\frac{n}{2^n}}{B_n},\qquad q=\frac{2}{3^{2/3}}=\frac2{\sqrt[3]9}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\left(\frac23\right)^n\to0$, $\frac n{3^n}\to0$, $\frac n{2^n}\to0$ (růstová škála). Ze spojitosti třetí odmocniny (Heine) $B_n\to1+1+1=3$, tedy $\frac{1-n2^{-n}}{B_n}\to\frac13$.</li>
<li>$\sqrt[3]9>\sqrt[3]8=2$, proto $0< q<1$ ($q\approx0{,}9615$).</li>
<li>$\dfrac{3^n+2^n}{3^n+n}=\dfrac{1+(2/3)^n}{1+n/3^n}\to1$.</li>
</ul>` },
    { t: 'Rozdělení součinu', b: String.raw`$$a_n=\frac{1-\frac{n}{2^n}}{B_n}\cdot\left(q^n\cdot\frac{3^n+2^n}{3^n+n}+(-1)^n\,n^2q^n\right).$$
<ul><li>$q^n\cdot\frac{3^n+2^n}{3^n+n}\to0\cdot1=0$.</li>
<li>$\left|(-1)^nn^2q^n\right|=n^2q^n\to0$ podle růstové škály ($n^a q^n\to0$ pro $0< q<1$; např. podílové kritérium: $\frac{(n+1)^2q^{n+1}}{n^2q^n}\to q<1$). Proto $(-1)^nn^2q^n\to0$ (posloupnost, jejíž absolutní hodnota jde k nule, jde k nule).</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{n\to\infty}a_n=\frac13\cdot(0+0)=0.$$
<p>Pozor: druhá závorka sama limitu nemá (osciluje mezi $\pm\infty$), proto ji nelze počítat zvlášť – musíme ji nejprve vynásobit nulovou posloupností $q^n$. Konvergence je pomalá ($q\approx0{,}96$), členy jsou zprvu velké.</p>` },
  ],
  graphs: [{
    title: 'Členy $a_n$ – oscilují, ale nakonec tlumeně k $0$',
    x: [0, 401], y: [-130, 130],
    seq: { a: n => { const A = cbrt(1 + Math.pow(2 / 3, n)), B = cbrt(1 + n * Math.pow(3, -n)); return Math.pow(2 / cbrt(9), n) * (1 - n * Math.pow(2, -n)) / (A * A + A * B + B * B) * ((1 + Math.pow(2 / 3, n)) / (1 + n * Math.pow(3, -n)) + (n % 2 ? -1 : 1) * n * n); }, from: 1, to: 400, label: '$a_n$' },
    fns: [{ f: x => x >= 1 ? x * x * Math.pow(2 / cbrt(9), x) / 3 : NaN, label: '$\\pm\\frac13 n^2q^n$', plain: 'n^2 q^n/3', dash: true },
          { f: x => x >= 1 ? -x * x * Math.pow(2 / cbrt(9), x) / 3 : NaN, label: '', plain: '-n^2 q^n/3', dash: true }],
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to\pi-}\left(\operatorname{cotg}\sqrt{\pi-x}\right)^2\cdot\ln\left(2-\operatorname{tg}\frac x4\right).$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Substituujte $t=\pi-x\to0^+$. Pak $\operatorname{tg}\frac x4=\operatorname{tg}\left(\frac\pi4-\frac t4\right)=\frac{1-\operatorname{tg}\frac t4}{1+\operatorname{tg}\frac t4}$, takže logaritmus je tvaru $\ln(1+w)$ s malým $w$.`,
  tags: ['typ ∞·0', 'VOLSF', 'známé limity', 'součtové vzorce'],
  steps: [
    { t: 'Substituce', b: String.raw`Položme $t=\pi-x$. Pro $x\to\pi^-$ je $t\to0^+$ a $t\ne0$, takže podle <b>VOLSF</b> stačí spočíst
$$\lim_{t\to0^+}\operatorname{cotg}^2\sqrt t\cdot\ln\left(2-\operatorname{tg}\left(\frac\pi4-\frac t4\right)\right).$$
První činitel $\to+\infty$, druhý $\to\ln(2-1)=0$ – typ $\infty\cdot0$.` },
    { t: 'Úprava logaritmu', b: String.raw`Označme $s=\frac t4$. Ze vzorce $\operatorname{tg}(\alpha-\beta)=\frac{\operatorname{tg}\alpha-\operatorname{tg}\beta}{1+\operatorname{tg}\alpha\operatorname{tg}\beta}$:
$$2-\operatorname{tg}\left(\frac\pi4-s\right)=2-\frac{1-\operatorname{tg}s}{1+\operatorname{tg}s}=1+w,\qquad w=\frac{2\operatorname{tg}s}{1+\operatorname{tg}s}.$$
Pro $s\in(0,\frac\pi4)$ je $w>0$ a $w\to0$.` },
    { t: 'Rozklad na známé limity', b: String.raw`$$\operatorname{cotg}^2\sqrt t\cdot\ln(1+w)=\frac{\ln(1+w)}{w}\cdot\cos^2\sqrt t\cdot\frac{2}{1+\operatorname{tg}s}\cdot\frac{\operatorname{tg}s}{s}\cdot\frac14\cdot\left(\frac{\sqrt t}{\sin\sqrt t}\right)^2,$$
neboť $\frac{w}{\sin^2\sqrt t}=\frac{2}{1+\operatorname{tg}s}\cdot\frac{\operatorname{tg}s}{s}\cdot\frac{s}{t}\cdot\frac{t}{\sin^2\sqrt t}$ a $\frac st=\frac14$.
<ul>
<li>$\frac{\ln(1+w)}{w}\to1$ – VOLSF (vnější $\frac{\ln(1+y)}y\to1$, vnitřní $w\to0$, $w\ne0$ na $P_+(0)$).</li>
<li>$\cos^2\sqrt t\to1$, $\frac{2}{1+\operatorname{tg}s}\to2$ (spojitost).</li>
<li>$\frac{\operatorname{tg}s}{s}\to1$ – známá limita (VOLSF, $s=\frac t4\ne0$).</li>
<li>$\frac{\sqrt t}{\sin\sqrt t}\to1$ – VOLSF s vnější $\frac{z}{\sin z}\to1$, vnitřní $z=\sqrt t\to0^+$, $z\ne0$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to\pi-}\left(\operatorname{cotg}\sqrt{\pi-x}\right)^2\ln\left(2-\operatorname{tg}\frac x4\right)=1\cdot1\cdot2\cdot1\cdot\frac14\cdot1=\frac12.$$
<p>Intuice: $\operatorname{cotg}^2\sqrt t\approx\frac1t$ a $\ln(2-\operatorname{tg}\frac x4)\approx2\cdot\frac t4=\frac t2$ (derivace $\operatorname{tg}$ v $\frac\pi4$ je $2$).</p>` },
  ],
  graphs: [{
    title: 'Graf $h(x)=\\operatorname{cotg}^2\\sqrt{\\pi-x}\\cdot\\ln\\left(2-\\operatorname{tg}\\frac x4\\right)$ pro $x<\\pi$',
    x: [0.5, 3.3], y: [0, 0.7],
    fns: [{ f: x => x < PI ? Math.pow(cos(sqrt(PI - x)) / sin(sqrt(PI - x)), 2) * ln(2 - tg(x / 4)) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
    points: [{ x: PI, y: 0.5, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\operatorname{sgn}(\sin(\pi x))\cdot\ln\left((2-x^2)\sqrt{x+\frac14}\right).$$`,
  answer: String.raw`$D_g=\left(-\frac14,\sqrt2\right)$. $g$ je spojitá na $D_g\setminus\{1\}$, v bodě $1$ nespojitá ($\lim_{x\to1^\mp}g=\pm\ln\frac{\sqrt5}2$, $g(1)=0$). S $h(x)=\ln\left((2-x^2)\sqrt{x+\frac14}\right)$, $h'(x)=-\frac{2x}{2-x^2}+\frac{2}{4x+1}$: $g'=-h'$ na $(-\frac14,0)\cup(1,\sqrt2)$, $g'=h'$ na $(0,1)$; $g'_-(0)=-2$, $g'_+(0)=2$, $g'(0)$ neexistuje; $g'(1)=-\infty$ (nevlastní, z definice).`,
  hint: String.raw`Na $D_g$ je $\sin(\pi x)=0$ jen v bodech $0$ a $1$. Spočtěte hodnotu logaritmu v těchto bodech – v $0$ je nulová!`,
  tags: ['signum', 'jednostranné derivace', 'věta o limitě derivace', 'derivace z definice'],
  steps: [
    { t: 'Definiční obor a rozepsání', b: String.raw`Potřebujeme $x+\frac14\ge0$ a $(2-x^2)\sqrt{x+\frac14}>0$, tj. $x>-\frac14$ a $x^2<2$: $D_g=\left(-\frac14,\sqrt2\right)$.
Označme $h(x)=\ln(2-x^2)+\frac12\ln\left(x+\frac14\right)$. Na $D_g$ je $\sin\pi x<0$ na $(-\frac14,0)$, $>0$ na $(0,1)$, $<0$ na $(1,\sqrt2)$ a $=0$ v bodech $0,1$:
$$g(x)=\begin{cases}-h(x), & x\in(-\frac14,0)\cup(1,\sqrt2),\\ h(x), & x\in(0,1),\\ 0, & x\in\{0,1\}.\end{cases}$$
Na otevřených intervalech je $g$ spojitá. Hodnoty: $h(0)=\ln\left(2\cdot\frac12\right)=0$, $h(1)=\ln\frac{\sqrt5}{2}\approx0{,}112>0$.` },
    { t: 'Spojitost v bodech 0 a 1', b: String.raw`<b>Bod 0:</b> $\lim_{x\to0^\pm}g(x)=\pm h(0)=0=g(0)$ – spojitá.
<p><b>Bod 1:</b> $\lim_{x\to1^-}g(x)=h(1)=\ln\frac{\sqrt5}2$, $\lim_{x\to1^+}g(x)=-\ln\frac{\sqrt5}2$, $g(1)=0$ – <b>nespojitá</b> (ani zleva, ani zprava).</p>` },
    { t: 'Derivace na intervalech', b: String.raw`$$h'(x)=\frac{-2x}{2-x^2}+\frac12\cdot\frac{1}{x+\frac14}=-\frac{2x}{2-x^2}+\frac{2}{4x+1},$$
$g'=-h'$ na $(-\frac14,0)\cup(1,\sqrt2)$, $g'=h'$ na $(0,1)$.` },
    { t: 'Derivace v bodě 0', b: String.raw`$g$ je v $0$ spojitá, $h'(0)=0+2=2$. Podle <b>věty o limitě derivace</b>:
$$g'_-(0)=\lim_{x\to0^-}\left(-h'(x)\right)=-2,\qquad g'_+(0)=\lim_{x\to0^+}h'(x)=2.$$
$g'(0)$ neexistuje (zlom).` },
    { t: 'Derivace v bodě 1', b: String.raw`$g$ zde není spojitá, počítáme z definice ($g(1)=0$):
$$g'_-(1)=\lim_{x\to1^-}\frac{h(x)}{x-1}=\frac{\ln\frac{\sqrt5}2}{0^-}=-\infty,\qquad g'_+(1)=\lim_{x\to1^+}\frac{-h(x)}{x-1}=\frac{-\ln\frac{\sqrt5}2}{0^+}=-\infty.$$
Obě jednostranné derivace jsou $-\infty$, tedy $g'(1)=-\infty$ (nevlastní derivace v bodě nespojitosti; vlastní derivace zde existovat nemůže).` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\operatorname{sgn}(\\sin\\pi x)\\ln\\left((2-x^2)\\sqrt{x+1/4}\\right)$',
    x: [-0.3, 1.5], y: [-1, 3],
    fns: [{ f: x => sgn(sin(PI * x)) * ln((2 - x * x) * sqrt(x + 0.25)), label: '$g(x)$', plain: 'g' }],
    asymptotes: [{ x: -0.25 }, { x: Math.SQRT2 }],
    points: [
      { x: 0, y: 0, label: 'zlom' },
      { x: 1, y: 0, label: 'g(1)=0' }, { x: 1, y: Math.log(Math.sqrt(5) / 2), open: true }, { x: 1, y: -Math.log(Math.sqrt(5) / 2), open: true },
    ],
    note: 'Plný bod = funkční hodnota $g(1)=0$, prázdné body = jednostranné limity.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=x^{\frac1{16}\ln x}.$$`,
  answer: String.raw`$D_f=(0,\infty)$, $f(x)=e^{\frac{\ln^2x}{16}}$, $f(1/x)=f(x)$. $\lim_{x\to0^+}f=\lim_{x\to\infty}f=+\infty$. Klesající na $(0,1]$, rostoucí na $[1,\infty)$, globální minimum $f(1)=1$. Konvexní na $(0,e^{4-2\sqrt2}]$ a $[e^{4+2\sqrt2},\infty)$, konkávní na $[e^{4-2\sqrt2},e^{4+2\sqrt2}]$, inflexní body $e^{4\pm2\sqrt2}$ ($\approx3{,}23$ a $\approx922{,}6$). Svislá asymptota $x=0$, v $+\infty$ asymptota není. $H_f=[1,\infty)$.`,
  hint: String.raw`Mocninu s proměnným základem i exponentem přepište: $x^{\frac1{16}\ln x}=e^{\frac1{16}\ln x\cdot\ln x}=e^{\frac{\ln^2x}{16}}$. Při hledání inflexí substituujte $u=\ln x$.`,
  tags: ['průběh', 'exponenciála', 'logaritmus', 'f(x)^g(x)'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Obecná mocnina $a^b$ je definována pro $a>0$: $D_f=(0,\infty)$ a
$$f(x)=e^{\frac1{16}\ln x\cdot\ln x}=e^{\frac{\ln^2x}{16}}.$$
$f$ je spojitá, kladná, není sudá/lichá/periodická. Zajímavá symetrie: $\ln\frac1x=-\ln x$, proto $f\left(\frac1x\right)=f(x)$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`Pro $x\to0^+$ i $x\to+\infty$ je $|\ln x|\to\infty$, tedy $\frac{\ln^2x}{16}\to+\infty$ a ze VOLSF (vnější $\lim_{y\to\infty}e^y=\infty$):
$$\lim_{x\to0^+}f(x)=+\infty,\qquad\lim_{x\to+\infty}f(x)=+\infty.$$` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=e^{\frac{\ln^2x}{16}}\cdot\frac{2\ln x}{16}\cdot\frac1x=f(x)\,\frac{\ln x}{8x}.$$
$f(x)>0$, $x>0$, znaménko určuje $\ln x$: <b>klesající na $(0,1]$, rostoucí na $[1,\infty)$</b>. V bodě $1$ je <b>globální minimum</b> $f(1)=e^0=1$. Globální maximum neexistuje.` },
    { t: '4. Problémové body', b: String.raw`$f$ je diferencovatelná na celém otevřeném $D_f$, žádné jednostranné derivace neřešíme.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`$$f''(x)=f'(x)\frac{\ln x}{8x}+f(x)\frac{\frac1x\cdot8x-8\ln x}{64x^2}=\frac{f(x)}{64x^2}\left(\ln^2x-8\ln x+8\right).$$
Znaménko určuje $u^2-8u+8$ pro $u=\ln x$; kořeny $u=4\pm2\sqrt2$, mezi nimi záporné.
<table class="sign"><tr><th>interval</th><th>$(0,e^{4-2\sqrt2})$</th><th>$(e^{4-2\sqrt2},e^{4+2\sqrt2})$</th><th>$(e^{4+2\sqrt2},\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní body: $x_1=e^{4-2\sqrt2}\approx3{,}23$ ($f(x_1)\approx1{,}090$), $x_2=e^{4+2\sqrt2}\approx922{,}6$ ($f(x_2)\approx18{,}43$).` },
    { t: '6. Asymptoty', b: String.raw`$x=0$ je svislá asymptota ($\lim_{x\to0^+}f=+\infty$). V $+\infty$:
$$\lim_{x\to\infty}\frac{f(x)}{x}=\lim_{x\to\infty}e^{\frac{\ln^2x}{16}-\ln x}=\lim e^{\ln x\left(\frac{\ln x}{16}-1\right)}=+\infty,$$
asymptota v $+\infty$ neexistuje.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$f$ je spojitá, minimum $1$, limita $+\infty$: $H_f=[1,\infty)$. Druhý inflexní bod je daleko ($x\approx923$), proto přidáváme i graf ve velkém rozsahu.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=x^{\\frac1{16}\\ln x}$ v okolí minima',
    x: [0, 12], y: [0, 3],
    fns: [{ f: x => x > 0 ? exp(ln(x) ** 2 / 16) : NaN, label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 0 }],
    points: [{ x: 1, y: 1, label: 'min' }, { x: Math.exp(4 - 2 * Math.SQRT2), y: Math.exp((4 - 2 * Math.SQRT2) ** 2 / 16), label: 'inflexe' }],
  }, {
    title: 'Graf $f$ ve velkém rozsahu – druhá inflexe u $x\\approx 923$',
    x: [0, 1500], y: [0, 30],
    fns: [{ f: x => x > 0 ? exp(ln(x) ** 2 / 16) : NaN, label: '$f(x)$', plain: 'f' }],
    points: [{ x: Math.exp(4 + 2 * Math.SQRT2), y: Math.exp((4 + 2 * Math.SQRT2) ** 2 / 16), label: 'inflexe' }],
  }],
},
]);
