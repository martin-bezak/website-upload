addSource({
  id: 'vlasak1819-D',
  name: 'Vlasák – ZS 2018/19, písemka D',
  lecturer: 'Vlasák',
  year: '2018/19',
  file: 'pisemky_vlasak_ZS_2018.pdf',
}, [
{
  n: 1, cat: 'posl', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu posloupnosti
$$\lim_{n\to\infty}\frac{\log\left(1^1+2^2+\dots+n^n\right)}{\sqrt{n^4+2n^3\log(n)}-\sqrt{n^4-n^3}}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Součet $S_n=1^1+\dots+n^n$ odhadněte $n^n\le S_n\le n\cdot n^n$ (dva strážníci pro $\frac{\log S_n}{n\log n}$). Jmenovatel rozšiřte součtem odmocnin – chová se jako $n\log n$.`,
  tags: ['dva strážníci', 'rozšíření odmocnin', 'růstová škála', 'logaritmus'],
  steps: [
    { t: 'Odhad čitatele', b: String.raw`Označme $S_n=1^1+2^2+\dots+n^n$. Poslední sčítanec je největší a sčítanců je $n$, proto
$$n^n\le S_n\le n\cdot n^n\quad\Longrightarrow\quad n\log n\le\log S_n\le(n+1)\log n,$$
(logaritmus je rostoucí). Pro $n\ge2$ dělením $n\log n>0$:
$$1\le\frac{\log S_n}{n\log n}\le1+\frac1n\to1,$$
takže podle <b>dvou strážníků</b> $\dfrac{\log S_n}{n\log n}\to1$.` },
    { t: 'Úprava jmenovatele', b: String.raw`Rozšíříme součtem odmocnin:
$$\sqrt{n^4+2n^3\log n}-\sqrt{n^4-n^3}=\frac{2n^3\log n+n^3}{\sqrt{n^4+2n^3\log n}+\sqrt{n^4-n^3}}=\frac{n(2\log n+1)}{\sqrt{1+\frac{2\log n}{n}}+\sqrt{1-\frac1n}}$$
(v posledním kroku jsme vytkli $n^2$ z odmocnin a zkrátili).` },
    { t: 'Složení', b: String.raw`
$$a_n=\frac{\log S_n}{n\log n}\cdot\frac{n\log n}{\text{jmenovatel}}=\frac{\log S_n}{n\log n}\cdot\frac{\sqrt{1+\frac{2\log n}{n}}+\sqrt{1-\frac1n}}{2+\frac1{\log n}}.$$` },
    { t: 'Dílčí limity a závěr', b: String.raw`<ul>
<li>$\frac{\log n}{n}\to0$ podle <b>růstové škály</b> (logaritmus roste pomaleji než mocnina), ze spojitosti odmocniny $\sqrt{1+\frac{2\log n}n}\to1$, také $\sqrt{1-\frac1n}\to1$.</li>
<li>$\frac1{\log n}\to0$, jmenovatel $\to2$.</li>
</ul>
Z aritmetiky limit: $\lim a_n=1\cdot\dfrac{1+1}{2}=1$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita 1',
    x: [0, 2001], y: [0.75, 1.03],
    seq: { a: n => { let s = 0; for (let k = 1; k <= n; k++) s += Math.pow(k / n, n);
      const num = n * ln(n) + ln(s), den = n * (2 * ln(n) + 1) / (sqrt(1 + 2 * ln(n) / n) + sqrt(1 - 1 / n));
      return num / den; }, from: 2, to: 2000, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
    note: 'Konvergence je velmi pomalá (odchylka řádu $1/\\log n$). Pro výpočet je $\\log S_n=n\\log n+\\log\\sum (k/n)^n$, aby nepřetekla čísla.',
  }],
},
{
  n: 2, cat: 'fce', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to\frac\pi6}\left(2\sin(x)\right)^{\frac{2}{\pi-6x}}.$$`,
  answer: String.raw`$e^{-\sqrt{1/3}}=e^{-1/\sqrt3}$`,
  hint: String.raw`Typ $1^\infty$. Substituujte $y=x-\frac\pi6\to0$; pak $2\sin x=\cos y+\sqrt3\sin y$ a exponent je $-\frac1{3y}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'součtový vzorec'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`V okolí $\frac\pi6$ je $2\sin x>0$, tedy
$$(2\sin x)^{\frac2{\pi-6x}}=\exp\left(\frac{2\ln(2\sin x)}{\pi-6x}\right).$$
Základ $\to2\cdot\frac12=1$, exponent $\to\pm\infty$: typ $1^\infty$.` },
    { t: 'Rozklad exponentu', b: String.raw`Pro $x\neq\frac\pi6$ blízko $\frac\pi6$ je $2\sin x\neq1$ ($\sin$ je prostý na $(-\frac\pi2,\frac\pi2)$), takže
$$\frac{2\ln(2\sin x)}{\pi-6x}=\frac{\ln(2\sin x)}{2\sin x-1}\cdot\frac{2\sin x-1}{x-\frac\pi6}\cdot\frac{2(x-\frac\pi6)}{\pi-6x},\qquad \frac{2(x-\frac\pi6)}{\pi-6x}=-\frac13.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\frac{\ln z}{z-1}\to1$ pro $z\to1$; vnitřní $z=2\sin x\to1$, $z\neq1$ na prstencovém okolí – <b>VOLSF</b>, limita $1$.</li>
<li>S $y=x-\frac\pi6$: $2\sin x=2\sin\left(\frac\pi6+y\right)=\cos y+\sqrt3\sin y$, tedy
$$\frac{2\sin x-1}{x-\frac\pi6}=\frac{\cos y-1}{y}+\sqrt3\,\frac{\sin y}{y}\to0+\sqrt3=\sqrt3$$
(známé limity $\frac{\cos y-1}{y^2}\cdot y\to-\frac12\cdot0$ a $\frac{\sin y}{y}\to1$). (Jde vlastně o derivaci $2\sin x$ v bodě $\frac\pi6$: $2\cos\frac\pi6=\sqrt3$.)</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot\sqrt3\cdot\left(-\frac13\right)=-\frac{1}{\sqrt3}$. Ze spojitosti exponenciály
$$\lim_{x\to\frac\pi6}(2\sin x)^{\frac2{\pi-6x}}=e^{-1/\sqrt3}=e^{-\sqrt{1/3}}\approx0{,}561.$$` },
  ],
  graphs: [{
    title: 'Graf $(2\\sin x)^{2/(\\pi-6x)}$ v okolí $\\pi/6$',
    x: [0.05, 1.3], y: [0, 1],
    fns: [{ f: x => Math.pow(2 * sin(x), 2 / (PI - 6 * x)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.exp(-1 / Math.sqrt(3)), label: 'L = e^{-1/√3}' }],
    points: [{ x: PI / 6, y: Math.exp(-1 / Math.sqrt(3)), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 3,
  task: String.raw`Vyšetřete spojitost funkce $f$ a spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\operatorname{sgn}(x^3-4x)\sin(x^3-2x^2).$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R\setminus\{-2\}$ (v $-2$ není spojitá ani zleva, ani zprava).
$f'(x)=\operatorname{sgn}(x^3-4x)\cos(x^3-2x^2)(3x^2-4x)$ pro $x\in\mathbb R\setminus\{0,\pm2\}$, $f'(0)=0$, $f'(-2)=+\infty$, $f'_+(2)=4$, $f'_-(2)=-4$, tedy $f'(2)$ neexistuje.`,
  hint: String.raw`$\operatorname{sgn}(x^3-4x)$ je po částech konstantní se skoky v $0,\pm2$. Rozhoduje, zda je v těchto bodech $\sin(x^3-2x^2)$ nulový. V bodě $-2$ počítejte derivaci z definice.`,
  tags: ['signum', 'nespojitost', 'derivace z definice', 'nevlastní derivace'],
  steps: [
    { t: 'Rozepsání znaménka', b: String.raw`$x^3-4x=x(x-2)(x+2)$, proto
$$\operatorname{sgn}(x^3-4x)=\begin{cases}-1, & x\in(-\infty,-2)\cup(0,2),\\ 1, & x\in(-2,0)\cup(2,\infty),\\ 0, & x\in\{0,\pm2\}.\end{cases}$$
Mimo body $0,\pm2$ je $f=\pm\sin(x^3-2x^2)$, tedy spojitá a diferencovatelná s
$$f'(x)=\operatorname{sgn}(x^3-4x)\cos(x^3-2x^2)(3x^2-4x).$$` },
    { t: 'Spojitost v $0,\\pm2$', b: String.raw`Ve všech třech bodech je $f=0$. Výraz $x^3-2x^2=x^2(x-2)$:
<ul>
<li>v $0$ a $2$ je $\sin(x^3-2x^2)\to\sin0=0$, a protože $|\operatorname{sgn}|\le1$, je $f\to0=f(0)$, resp. $f(2)$: <b>spojitá</b>;</li>
<li>v $-2$: $\sin(x^3-2x^2)\to\sin(-16)=-\sin16$. Protože $16\in(5\pi,6\pi)$, je $\sin16\approx-0{,}288<0$. Limita zleva je $(-1)(-\sin 16)=\sin16\approx-0{,}288$, zprava $-\sin16\approx0{,}288$, obě $\neq f(-2)=0$: <b>není spojitá ani zleva, ani zprava</b>.</li>
</ul>` },
    { t: 'Derivace v 0', b: String.raw`Z definice, s odhadem $|\sin t|\le|t|$:
$$\left|\frac{f(x)-f(0)}{x}\right|\le\frac{|x^3-2x^2|}{|x|}=|x^2-2x|\to0,$$
tedy podle dvou strážníků <b>$f'(0)=0$</b>.` },
    { t: 'Derivace v 2', b: String.raw`$f$ je spojitá v $2$, použijeme větu o limitě derivace ($\cos0=1$, $3\cdot4-8=4$):
$$f'_-(2)=\lim_{x\to2-}(-1)\cos(x^3-2x^2)(3x^2-4x)=-4,\qquad f'_+(2)=4.$$
<b>$f'(2)$ neexistuje.</b>` },
    { t: 'Derivace v $-2$ (z definice)', b: String.raw`V bodě nespojitosti nelze použít větu o limitě derivace, počítáme z definice ($f(-2)=0$):
<ul>
<li>zleva: $\dfrac{f(x)-0}{x+2}$, čitatel $\to\sin16<0$, jmenovatel $\to0^-$, tedy podíl $\to+\infty$;</li>
<li>zprava: čitatel $\to-\sin16>0$, jmenovatel $\to0^+$, podíl $\to+\infty$.</li>
</ul>
Obě jednostranné derivace jsou $+\infty$, tedy <b>$f'(-2)=+\infty$</b> (nevlastní derivace v bodě nespojitosti – funkce „přeskočí“ zdola nahoru přes hodnotu $0$).` },
  ],
  note: 'V oficiálním řešení je ve vzorci pro $f\'$ překlep $\\cos(x^3-2x)$ – správně $\\cos(x^3-2x^2)$.',
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{sgn}(x^3-4x)\\sin(x^3-2x^2)$',
    x: [-2.4, 2.6], y: [-1.2, 1.2],
    fns: [{ f: x => sgn(x ** 3 - 4 * x) * sin(x ** 3 - 2 * x ** 2), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -2, y: 0, label: 'f(−2)=0' }, { x: -2, y: sin(16), open: true }, { x: -2, y: -sin(16), open: true },
             { x: 0, y: 0, label: "f'(0)=0" }, { x: 2, y: 0, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\sqrt[3]{\frac{x^2}{x-3}}.$$
(a) Určete intervaly monotonie funkce $f$, nalezněte její lokální extrémy a určete její obor hodnot.<br>
(b) Určete intervaly, na kterých je $f$ konvexní. Určete intervaly, na kterých je $f$ konkávní. Nalezněte inflexní body.<br>
(c) Načrtněte obrázek funkce $f$.`,
  answer: String.raw`(a) Rostoucí na $(-\infty,0]$ a $[6,+\infty)$, klesající na $[0,3)$ a $(3,6]$. Lokální maximum v $0$ ($f(0)=0$), lokální minimum v $6$ ($f(6)=\sqrt[3]{12}$). $H(f)=(-\infty,0]\cup[\sqrt[3]{12},+\infty)$.
(b) Konvexní na $(-\infty,0)$, $(0,6-3\sqrt3)$, $(3,6+3\sqrt3)$, konkávní na $(6-3\sqrt3,3)$, $(6+3\sqrt3,+\infty)$. Inflexní body $6\pm3\sqrt3$.`,
  hint: String.raw`Derivaci zjednodušte do tvaru $f'(x)=\frac{x-6}{3\sqrt[3]{x}\sqrt[3]{(x-3)^4}}$. V bodě $0$ je hrot (nevlastní jednostranné derivace).`,
  tags: ['průběh', 'třetí odmocnina', 'hrot', 'obor hodnot'],
  steps: [
    { t: '1. Definiční obor, spojitost', b: String.raw`$D_f=\mathbb R\setminus\{3\}$, na $D_f$ je $f$ spojitá (třetí odmocnina je definovaná a spojitá na $\mathbb R$). Funkce není sudá ani lichá. $f(x)=0\iff x=0$; $f<0$ pro $x<3$, $x\ne0$, a $f>0$ pro $x>3$.` },
    { t: '2. Limity', b: String.raw`$\frac{x^2}{x-3}\to-\infty$ pro $x\to-\infty$ i $x\to3^-$, a $\to+\infty$ pro $x\to+\infty$ i $x\to3^+$. Proto
$$\lim_{x\to-\infty}f=-\infty,\quad\lim_{x\to3^-}f=-\infty,\quad\lim_{x\to3^+}f=+\infty,\quad\lim_{x\to+\infty}f=+\infty.$$
Přímka $x=3$ je svislá asymptota. V $\pm\infty$: $\frac{f(x)}{x}=\sqrt[3]{\frac{1}{x(x-3)}}\to0$, ale $f\to\pm\infty$, takže šikmá asymptota neexistuje.` },
    { t: '3. První derivace', b: String.raw`Pro $x\neq0,3$:
$$f'(x)=\frac13\left(\frac{x^2}{x-3}\right)^{-2/3}\cdot\frac{2x(x-3)-x^2}{(x-3)^2}=\frac{x(x-6)}{3(x-3)^2\sqrt[3]{\frac{x^4}{(x-3)^2}}}=\frac{x-6}{3\sqrt[3]{x}\,\sqrt[3]{(x-3)^4}}.$$
Znaménko $f'$ je znaménko $(x-6)\cdot x$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,3)$</th><th>$(3,6)$</th><th>$(6,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
<b>Rostoucí na $(-\infty,0]$ a $[6,\infty)$, klesající na $[0,3)$ a $(3,6]$.</b> (Na $[0,3)\cup(3,6]$ jako celku klesající není – přes bod $3$ funkce „skočí“ z $-\infty$ na $+\infty$.)` },
    { t: '4. Extrémy, derivace v 0, obor hodnot', b: String.raw`V $0$ je $f$ spojitá, podle věty o limitě derivace $f'_-(0)=\lim_{x\to0^-}\frac{x-6}{3\sqrt[3]x\sqrt[3]{(x-3)^4}}=\frac{-6}{0^-}=+\infty$ a $f'_+(0)=-\infty$ – graf má v $0$ hrot. <b>Lokální maximum v $0$</b>, $f(0)=0$; <b>lokální minimum v $6$</b>, $f(6)=\sqrt[3]{36/3}=\sqrt[3]{12}\approx2{,}29$.
Obor hodnot: na $(-\infty,3)$ roste z $-\infty$ do $0$ a klesá zpět k $-\infty$ (spojitost, Darbouxova vlastnost): hodnoty $(-\infty,0]$. Na $(3,\infty)$ klesá z $+\infty$ do $\sqrt[3]{12}$ a roste do $+\infty$: hodnoty $[\sqrt[3]{12},\infty)$.
$$H(f)=(-\infty,0]\cup[\sqrt[3]{12},+\infty).$$` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Derivujeme $f'(x)=\frac13(x-6)x^{-1/3}(x-3)^{-4/3}$ (reálné liché odmocniny) jako součin:
$$f''(x)=\frac19x^{-4/3}(x-3)^{-7/3}\Big[3x(x-3)-(x-6)(x-3)-4x(x-6)\Big]=\frac{-2\left(x^2-12x+9\right)}{9\sqrt[3]{x^4}\sqrt[3]{(x-3)^7}}.$$
$\sqrt[3]{x^4}>0$, znaménko $\sqrt[3]{(x-3)^7}$ je znaménko $x-3$. Kořeny $x^2-12x+9$ jsou $6\pm3\sqrt3\approx0{,}80$ a $11{,}20$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0;0{,}80)$</th><th>$(0{,}80;3)$</th><th>$(3;11{,}2)$</th><th>$(11{,}2;\infty)$</th></tr>
<tr><td>$-(x^2-12x+9)$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$x-3$</td><td>$-$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f''$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr></table>
<b>Konvexní na $(-\infty,0)$, $(0,6-3\sqrt3)$, $(3,6+3\sqrt3)$; konkávní na $(6-3\sqrt3,3)$, $(6+3\sqrt3,\infty)$. Inflexní body $6\pm3\sqrt3$.</b> (V $0$ se konvexita nemění – je tam hrot.)` },
    { t: '6. Graf', b: 'Viz graf níže: hrot v počátku (lokální maximum), svislá asymptota $x=3$, minimum v $6$, dvě inflexe.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{x^2/(x-3)}$',
    x: [-8, 22], y: [-5, 5],
    fns: [{ f: x => cbrt(x * x / (x - 3)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 3 }],
    points: [{ x: 0, y: 0, label: 'max (hrot)' }, { x: 6, y: cbrt(12), label: 'min' },
             { x: 6 - 3 * Math.sqrt(3), y: cbrt(Math.pow(6 - 3 * Math.sqrt(3), 2) / (3 - 3 * Math.sqrt(3))), label: 'inflexe' },
             { x: 6 + 3 * Math.sqrt(3), y: cbrt(Math.pow(6 + 3 * Math.sqrt(3), 2) / (3 + 3 * Math.sqrt(3))), label: 'inflexe' }],
  }],
},
]);
