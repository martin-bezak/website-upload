addSource({
  id: 'sbirka-limity',
  name: 'Sbírka – Limity z písemných prací',
  lecturer: 'sbírka',
  year: '—',
  file: 'Priklady_limity.pdf',
}, [
{
  id: 'sbirka-limity-A1', n: 1, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}a_n,\qquad\text{kde } a_1=\sin\frac{\pi}{3},\quad a_{n+1}=\sin a_n.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rekurentní posloupnost: dokažte omezenost a monotonii (použijte $\sin x< x$ pro $x>0$), pak v rekurenci přejděte k limitě.`,
  tags: ['rekurentní posloupnost', 'monotonie', 'omezenost', 'spojitost sin'],
  steps: [
    { t: 'Omezenost (indukcí)', b: String.raw`
Ukážeme, že $0< a_n\le 1$ pro všechna $n$. Pro $n=1$ je $a_1=\frac{\sqrt3}{2}\in(0,1]$.
Je-li $a_n\in(0,1]\subset(0,\pi)$, je $\sin a_n>0$ a zároveň $\sin a_n\le 1$, tedy $a_{n+1}\in(0,1]$.` },
    { t: 'Monotonie', b: String.raw`
Pro $x>0$ platí $\sin x< x$. Protože $a_n>0$, je $a_{n+1}=\sin a_n< a_n$.
Posloupnost je tedy <b>ostře klesající</b> a zdola omezená nulou.` },
    { t: 'Existence limity', b: String.raw`
Monotónní omezená posloupnost má vlastní limitu. Označme $A=\lim a_n$; z $0< a_n\le\frac{\sqrt3}{2}$ plyne $A\in[0,\tfrac{\sqrt3}{2}]$.` },
    { t: 'Rovnice pro limitu', b: String.raw`
Funkce $\sin$ je spojitá v bodě $A$, proto podle Heineho věty $\sin a_n\to\sin A$. Limitním přechodem v $a_{n+1}=\sin a_n$ (vybraná posloupnost $a_{n+1}$ má touž limitu $A$) dostáváme
$$A=\sin A.$$
Pro $A>0$ by platilo $\sin A< A$, takže jediné řešení v $[0,\frac{\sqrt3}{2}]$ je $A=0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=0.$$
(Konvergence je velmi pomalá – řádově $a_n\approx\sqrt{3/n}$, viz graf.)` },
  ],
  graphs: [{
    title: 'Členy $a_{n+1}=\\sin a_n$, $a_1=\\sin(\\pi/3)$',
    x: [0, 61], y: [0, 0.95],
    seq: { a: n => { let a = Math.sin(Math.PI / 3); for (let i = 1; i < n; i++) a = Math.sin(a); return a; }, from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  id: 'sbirka-limity-A6', n: 6, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}n^{5/2}\arcsin\left(\sqrt{n^5+1}-\sqrt{n^5-1}\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Rozdíl odmocnin rozšiřte součtem, argument arcsinu jde k nule – použijte známou limitu $\frac{\arcsin y}{y}\to1$.`,
  tags: ['rozšíření odmocnin', 'Heineho věta', 'známé limity'],
  steps: [
    { t: 'Úprava argumentu', b: String.raw`
Označme $y_n=\sqrt{n^5+1}-\sqrt{n^5-1}$. Rozšířením součtem odmocnin:
$$y_n=\frac{(n^5+1)-(n^5-1)}{\sqrt{n^5+1}+\sqrt{n^5-1}}=\frac{2}{\sqrt{n^5+1}+\sqrt{n^5-1}}.$$
Odtud $y_n>0$ a $y_n\to0$ (jmenovatel $\to\infty$). Pro $n\ge2$ je $y_n<1$, výraz má smysl.` },
    { t: 'Rozklad na součin', b: String.raw`
$$n^{5/2}\arcsin y_n=\frac{\arcsin y_n}{y_n}\cdot n^{5/2}y_n .$$` },
    { t: 'Limita druhého činitele', b: String.raw`
$$n^{5/2}y_n=\frac{2n^{5/2}}{\sqrt{n^5+1}+\sqrt{n^5-1}}=\frac{2}{\sqrt{1+n^{-5}}+\sqrt{1-n^{-5}}}\to\frac{2}{1+1}=1$$
(aritmetika limit a spojitost odmocniny v bodě $1$).` },
    { t: 'Limita prvního činitele', b: String.raw`
Známá limita $\lim_{y\to0}\frac{\arcsin y}{y}=1$. Protože $y_n\to0$ a $y_n\neq0$, podle <b>Heineho věty</b> je $\frac{\arcsin y_n}{y_n}\to1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{n\to\infty}n^{5/2}\arcsin\left(\sqrt{n^5+1}-\sqrt{n^5-1}\right)=1\cdot1=1.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti (od $n=2$) a limita $1$',
    x: [1, 31], y: [0.9995, 1.006],
    seq: { a: n => Math.pow(n, 2.5) * arcsin(2 / (sqrt(n ** 5 + 1) + sqrt(n ** 5 - 1))), from: 2, to: 30, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
    note: 'Pro $n=1$ není člen definován ($\\arcsin\\sqrt2$); posloupnost se k limitě blíží velmi rychle.',
  }],
},
{
  id: 'sbirka-limity-A14', n: 14, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(\sqrt[3]{2n+a}-\sqrt[3]{2n+b}\right)\cdot\sqrt[3]{(n+1)(3n+2)},\qquad a,b\in\mathbb R,\ a>0,\ b>0.$$`,
  answer: String.raw`$\dfrac{a-b}{3}\sqrt[3]{\dfrac34}$`,
  hint: String.raw`Rozdíl třetích odmocnin rozšiřte podle $A-B=\frac{A^3-B^3}{A^2+AB+B^2}$ a porovnejte řády $n^{2/3}$ v čitateli i jmenovateli.`,
  tags: ['rozšíření odmocnin', 'parametr', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření rozdílu třetích odmocnin', b: String.raw`
Označme $A=\sqrt[3]{2n+a}$, $B=\sqrt[3]{2n+b}$. Pak
$$A-B=\frac{A^3-B^3}{A^2+AB+B^2}=\frac{a-b}{A^2+AB+B^2}.$$
Jmenovatel je kladný, výraz je tedy v pořádku.` },
    { t: 'Vytknutí $n^{2/3}$', b: String.raw`
$$\sqrt[3]{(n+1)(3n+2)}=n^{2/3}\sqrt[3]{\left(1+\tfrac1n\right)\left(3+\tfrac2n\right)},$$
$$A^2+AB+B^2=n^{2/3}\Big[\sqrt[3]{2+\tfrac an}^{\,2}+\sqrt[3]{2+\tfrac an}\sqrt[3]{2+\tfrac bn}+\sqrt[3]{2+\tfrac bn}^{\,2}\Big].$$` },
    { t: 'Limity jednotlivých částí', b: String.raw`
Po zkrácení $n^{2/3}$:
$$a_n=(a-b)\,\frac{\sqrt[3]{(1+\frac1n)(3+\frac2n)}}{\sqrt[3]{2+\frac an}^{\,2}+\sqrt[3]{2+\frac an}\sqrt[3]{2+\frac bn}+\sqrt[3]{2+\frac bn}^{\,2}}.$$
Ze spojitosti třetí odmocniny: čitatel $\to\sqrt[3]{3}$, jmenovatel $\to3\sqrt[3]{4}\neq0$.` },
    { t: 'Závěr', b: String.raw`Aritmetika limit dává
$$\lim_{n\to\infty}a_n=(a-b)\frac{\sqrt[3]3}{3\sqrt[3]4}=\frac{a-b}{3}\sqrt[3]{\frac34}.$$
(Pro $a=b$ je posloupnost nulová a výsledek $0$ souhlasí.)` },
  ],
  graphs: [{
    title: 'Volba $a=3$, $b=1$: limita $\\frac23\\sqrt[3]{3/4}\\approx0{,}6057$',
    x: [0, 61], y: [0.5, 0.62],
    seq: { a: n => (cbrt(2 * n + 3) - cbrt(2 * n + 1)) * cbrt((n + 1) * (3 * n + 2)), from: 1, to: 60, label: '$a_n$ ($a=3,b=1$)' },
    hlines: [{ y: 2 / 3 * cbrt(0.75), label: 'L ≈ 0,6057' }],
  }],
},
{
  id: 'sbirka-limity-A18', n: 18, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\sqrt{n^2+1}\left(\frac{\pi}{2}-\operatorname{arctg}n\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Pro $x>0$ platí $\frac\pi2-\operatorname{arctg}x=\operatorname{arctg}\frac1x$.`,
  tags: ['arctg', 'Heineho věta', 'typ ∞·0'],
  steps: [
    { t: 'Typ výrazu', b: String.raw`$\sqrt{n^2+1}\to\infty$ a $\frac\pi2-\operatorname{arctg}n\to0$, jde o neurčitý výraz typu $\infty\cdot0$.` },
    { t: 'Užitečná identita', b: String.raw`
Pro $x>0$ je $\operatorname{arctg}x+\operatorname{arctg}\frac1x=\frac\pi2$ (derivace levé strany je $\frac1{1+x^2}-\frac{1}{x^2}\cdot\frac{1}{1+x^{-2}}=0$, tedy je konstantní, a pro $x=1$ je rovna $\frac\pi4+\frac\pi4$). Proto
$$\frac\pi2-\operatorname{arctg}n=\operatorname{arctg}\frac1n.$$` },
    { t: 'Rozklad na známé limity', b: String.raw`
$$\sqrt{n^2+1}\,\operatorname{arctg}\frac1n=\sqrt{1+\frac1{n^2}}\cdot\frac{\operatorname{arctg}\frac1n}{\frac1n}.$$
První činitel $\to1$ (spojitost odmocniny). Ve druhém je $y_n=\frac1n\to0$, $y_n\ne0$, a známá limita $\lim_{y\to0}\frac{\operatorname{arctg}y}{y}=1$ dává podle <b>Heineho věty</b> limitu $1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\sqrt{n^2+1}\left(\frac{\pi}{2}-\operatorname{arctg}n\right)=1\cdot1=1.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1$',
    x: [0, 41], y: [0.98, 1.13],
    seq: { a: n => sqrt(n * n + 1) * arctg(1 / n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'sbirka-limity-A19', n: 19, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\log\left(10^{n^2}+10^n+n^2\right)\sin\left(\frac{2n}{n^3+n}\right).$$`,
  answer: String.raw`$2\log 10\approx4{,}605$ (při $\log=\ln$; pro dekadický logaritmus by vyšlo $2$)`,
  hint: String.raw`Z logaritmu vytkněte nejrychleji rostoucí člen $10^{n^2}$, sinus nahraďte jeho argumentem pomocí $\frac{\sin y}{y}\to1$.`,
  tags: ['logaritmus', 'růstová škála', 'Heineho věta', 'typ ∞·0'],
  steps: [
    { t: 'Úprava logaritmu', b: String.raw`
Vytkneme nejrychleji rostoucí člen:
$$\log\left(10^{n^2}+10^n+n^2\right)=n^2\log10+\log\left(1+10^{n-n^2}+n^2\,10^{-n^2}\right).$$
Podle růstové škály $10^{n-n^2}\to0$ a $n^2 10^{-n^2}\to0$, takže druhý sčítanec $\to\log1=0$ (spojitost $\log$).` },
    { t: 'Úprava sinu', b: String.raw`
$\frac{2n}{n^3+n}=\frac{2}{n^2+1}=:y_n\to0$, $y_n\ne0$. Píšeme $\sin y_n=\frac{\sin y_n}{y_n}\cdot y_n$, kde $\frac{\sin y_n}{y_n}\to1$ (Heineho věta, známá limita).` },
    { t: 'Složení', b: String.raw`
$$a_n=\frac{\sin y_n}{y_n}\cdot\frac{2}{n^2+1}\left[n^2\log10+\log\left(1+10^{n-n^2}+n^210^{-n^2}\right)\right]$$
$$=\frac{\sin y_n}{y_n}\cdot\frac{2}{1+\frac1{n^2}}\left[\log10+\frac{\log\left(1+10^{n-n^2}+n^210^{-n^2}\right)}{n^2}\right].$$` },
    { t: 'Závěr', b: String.raw`Aritmetika limit:
$$\lim_{n\to\infty}a_n=1\cdot2\cdot(\log10+0)=2\log10\approx4{,}605.$$
Ve sbírce je uveden výsledek $2$ – ten odpovídá dekadickému logaritmu ($\log_{10}10=1$). V přednáškách FSV znamená $\log$ přirozený logaritmus, proto $2\log10$.` },
  ],
  note: 'Sbírka uvádí výsledek 2; to platí pro dekadický logaritmus. Pro přirozený logaritmus (značení z přednášky) vychází $2\\ln 10\\approx4{,}605$ (ověřeno numericky).',
  graphs: [{
    title: 'Členy posloupnosti a limita $2\\ln10$',
    x: [0, 31], y: [2.4, 4.8],
    seq: { a: n => (n * n * Math.LN10 + Math.log1p(Math.pow(10, n - n * n) + n * n * Math.pow(10, -n * n))) * sin(2 / (n * n + 1)), from: 1, to: 30, label: '$a_n$' },
    hlines: [{ y: 2 * Math.LN10, label: 'L = 2 ln 10' }],
  }],
},
{
  id: 'sbirka-limity-A21', n: 21, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\frac{(n^2+1)^{100}-(n+2)^{200}+400n^{199}}{1+2+3+\ldots+n^{99}}.$$`,
  answer: String.raw`$-159\,000$`,
  hint: String.raw`Jmenovatel je součet aritmetické posloupnosti $1+\dots+N$ s $N=n^{99}$. V čitateli binomickou větou najděte první nevymizelý koeficient.`,
  tags: ['binomická věta', 'polynomy', 'součet aritmetické řady'],
  steps: [
    { t: 'Jmenovatel', b: String.raw`
Jde o součet $1+2+\dots+N$ pro $N=n^{99}$:
$$1+2+\dots+n^{99}=\frac{n^{99}(n^{99}+1)}{2}=\frac{n^{198}}{2}\left(1+n^{-99}\right).$$` },
    { t: 'Čitatel – binomická věta', b: String.raw`
$$(n^2+1)^{100}=n^{200}+100\,n^{198}+P_1(n),\qquad \deg P_1\le196,$$
$$(n+2)^{200}=n^{200}+200\cdot2\,n^{199}+\binom{200}{2}2^2\,n^{198}+P_2(n),\qquad\deg P_2\le197.$$
$\binom{200}{2}\cdot4=19900\cdot4=79600$. Tedy
$$\text{čitatel}=\underbrace{(1-1)}_{0}n^{200}+\underbrace{(-400+400)}_{0}n^{199}+(100-79600)\,n^{198}+P_1-P_2=-79500\,n^{198}+P(n),$$
kde $P=P_1-P_2$ je polynom stupně nejvýše $197$.` },
    { t: 'Vydělení $n^{198}$', b: String.raw`
$$a_n=\frac{-79500+\frac{P(n)}{n^{198}}}{\frac12\left(1+n^{-99}\right)}.$$
Protože $\deg P\le197$, je $\frac{P(n)}{n^{198}}\to0$ (každý člen $c\,n^k/n^{198}$, $k\le197$, jde k nule).` },
    { t: 'Závěr', b: String.raw`Aritmetika limit (jmenovatel $\to\frac12\neq0$):
$$\lim_{n\to\infty}a_n=\frac{-79500}{1/2}=-159\,000.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $-159\\,000$ (pomalá konvergence)',
    x: [0, 2001], y: [-300000, -155000],
    seq: { a: n => { let s = 0; for (let j = 1; j <= 100; j++) s += binom(100, j) * Math.pow(n, 2 - 2 * j); for (let i = 2; i <= 200; i++) s -= binom(200, i) * Math.pow(2, i) * Math.pow(n, 2 - i); return 2 * s / (1 + Math.pow(n, -99)); }, from: 50, to: 2000, label: '$a_n$' },
    note: 'Čitatel je kvůli přesnosti počítán přes rozepsané binomické koeficienty (členy $n^{200}$ a $n^{199}$ se přesně odečtou). Odchylka od limity klesá jen jako $1/n$.',
    hlines: [{ y: -159000, label: 'L = −159000' }],
  }],
},
{
  id: 'sbirka-limity-A28', n: 28, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu v závislosti na parametru:
$$\lim_{n\to\infty}\left(\sqrt{\log(n+1)}-\sqrt{\log n}\right)\cdot n^{\alpha},\qquad\alpha\in\mathbb R.$$`,
  answer: String.raw`Pro $\alpha\le1$ je limita $0$, pro $\alpha>1$ je limita $+\infty$.`,
  hint: String.raw`Rozšiřte součtem odmocnin; dostanete $\log(1+\frac1n)\approx\frac1n$ a ve jmenovateli $2\sqrt{\log n}$. Pak porovnejte $n^{\alpha-1}$ s $\sqrt{\log n}$ (růstová škála).`,
  tags: ['parametr', 'rozšíření odmocnin', 'růstová škála', 'logaritmus'],
  steps: [
    { t: 'Rozšíření rozdílu odmocnin', b: String.raw`
$$\sqrt{\log(n+1)}-\sqrt{\log n}=\frac{\log(n+1)-\log n}{\sqrt{\log(n+1)}+\sqrt{\log n}}=\frac{\log\left(1+\frac1n\right)}{\sqrt{\log(n+1)}+\sqrt{\log n}}.$$` },
    { t: 'Známá limita v čitateli', b: String.raw`
$\log(1+\frac1n)=\frac1n\cdot c_n$, kde $c_n=\frac{\log(1+1/n)}{1/n}\to1$ (Heine + $\frac{\log(1+y)}{y}\to1$). Tedy
$$a_n=c_n\cdot\frac{n^{\alpha-1}}{\sqrt{\log(n+1)}+\sqrt{\log n}}.$$` },
    { t: 'Případ $\\alpha\\le1$', b: String.raw`
Pak $0< n^{\alpha-1}\le1$ (omezená posloupnost) a $\frac{1}{\sqrt{\log(n+1)}+\sqrt{\log n}}\to0$, protože jmenovatel $\to+\infty$. Součin omezené a jdoucí k nule jde k nule, s $c_n\to1$ tedy $a_n\to0$.` },
    { t: 'Případ $\\alpha>1$', b: String.raw`
Označme $\beta=\alpha-1>0$. Jmenovatel je $\le 2\sqrt{\log(n+1)}$, takže
$$a_n\ge c_n\,\frac{n^{\beta}}{2\sqrt{\log(n+1)}}\,.$$
Podle růstové škály $\frac{\sqrt{\log (n+1)}}{n^{\beta}}\to0^+$, tedy $\frac{n^\beta}{2\sqrt{\log(n+1)}}\to+\infty$, a protože $c_n\to1$, je $a_n\to+\infty$ (srovnávací kritérium).` },
    { t: 'Závěr', b: String.raw`
$$\lim_{n\to\infty}\left(\sqrt{\log(n+1)}-\sqrt{\log n}\right)n^{\alpha}=\begin{cases}0,&\alpha\le1,\\+\infty,&\alpha>1.\end{cases}$$
Pozor: pro $\alpha=1$ jde limita k nule jen velmi pomalu (jako $\frac{1}{2\sqrt{\log n}}$).` },
  ],
  graphs: [{
    title: 'Hraniční případ $\\alpha=1$: členy jdou (pomalu) k nule',
    x: [0, 201], y: [0, 0.9],
    seq: { a: n => (Math.log1p(1 / n) / (sqrt(log(n + 1)) + sqrt(log(n)))) * n, from: 1, to: 200, label: '$a_n$ pro $\\alpha=1$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }, {
    title: 'Případ $\\alpha=1{,}5$: členy rostou nade všechny meze',
    x: [0, 201], y: [0, 3.3],
    seq: { a: n => (Math.log1p(1 / n) / (sqrt(log(n + 1)) + sqrt(log(n)))) * Math.pow(n, 1.5), from: 1, to: 200, label: '$a_n$ pro $\\alpha=1{,}5$' },
  }],
},
{
  id: 'sbirka-limity-A37', n: 37, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(1-\frac{\operatorname{arctg}n}{\sqrt{2n^2+1}}\right)^{n/3}.$$`,
  answer: String.raw`$e^{-\frac{\pi}{6\sqrt2}}\approx0{,}6906$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp\left(\frac n3\log(1-y_n)\right)$ a použijte $\frac{\log(1-y)}{-y}\to1$.`,
  tags: ['typ 1^∞', 'Heineho věta', 'spojitost exp'],
  steps: [
    { t: 'Typ limity', b: String.raw`
Označme $y_n=\frac{\operatorname{arctg}n}{\sqrt{2n^2+1}}$. Čitatel je omezený ($\to\frac\pi2$), jmenovatel $\to\infty$, tedy $y_n\to0$ a $y_n>0$. Základ $\to1$, exponent $\to\infty$: typ $1^\infty$.` },
    { t: 'Přepis přes exponenciálu', b: String.raw`
$$\left(1-y_n\right)^{n/3}=\exp\left(\frac n3\log(1-y_n)\right)=\exp\left(-\frac{n\,y_n}{3}\cdot\frac{\log(1-y_n)}{-y_n}\right).$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul>
<li>$\displaystyle n\,y_n=\frac{\operatorname{arctg}n}{\sqrt{2+\frac1{n^2}}}\to\frac{\pi/2}{\sqrt2}=\frac{\pi}{2\sqrt2}$ (aritmetika limit).</li>
<li>$\displaystyle\frac{\log(1-y_n)}{-y_n}\to1$ podle Heineho věty: $-y_n\to0$, $-y_n\neq0$ a $\lim_{z\to0}\frac{\log(1+z)}{z}=1$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent $\to-\frac13\cdot\frac{\pi}{2\sqrt2}\cdot1=-\frac{\pi}{6\sqrt2}$ a díky spojitosti $\exp$:
$$\lim_{n\to\infty}\left(1-\frac{\operatorname{arctg}n}{\sqrt{2n^2+1}}\right)^{n/3}=e^{-\frac{\pi}{6\sqrt2}}\approx0{,}6906.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $e^{-\\pi/(6\\sqrt2)}$',
    x: [0, 61], y: [0.6, 0.8],
    seq: { a: n => Math.pow(1 - arctg(n) / sqrt(2 * n * n + 1), n / 3), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: Math.exp(-Math.PI / (6 * Math.SQRT2)), label: 'L ≈ 0,6906' }],
  }],
},
{
  id: 'sbirka-limity-A42', n: 42, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}a_n,\qquad\text{kde } a_1=4,\quad a_{n+1}=3-\frac{2}{a_n}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Kandidáti na limitu jsou řešení $A=3-\frac2A$, tj. $1$ a $2$. Indukcí ukažte $a_n>2$ a že posloupnost klesá.`,
  tags: ['rekurentní posloupnost', 'monotonie', 'omezenost'],
  steps: [
    { t: 'Kandidáti na limitu', b: String.raw`
Pokud $a_n\to A\neq0$, pak limitním přechodem v rekurenci (aritmetika limit) $A=3-\frac2A$, tj. $A^2-3A+2=0$, $A\in\{1,2\}$.` },
    { t: 'Omezenost zdola: $a_n>2$', b: String.raw`
Indukcí: $a_1=4>2$. Je-li $a_n>2$, je $0<\frac2{a_n}<1$, a tedy $a_{n+1}=3-\frac2{a_n}>2$.` },
    { t: 'Monotonie', b: String.raw`
$$a_{n+1}-a_n=3-\frac2{a_n}-a_n=-\frac{a_n^2-3a_n+2}{a_n}=-\frac{(a_n-1)(a_n-2)}{a_n}<0,$$
protože $a_n>2$. Posloupnost je <b>ostře klesající</b>.` },
    { t: 'Existence a hodnota limity', b: String.raw`
Klesající a zdola omezená posloupnost má vlastní limitu $A$, přitom $A\ge2$ (neostré nerovnosti se limitním přechodem zachovají). Protože $A\neq0$, platí $A\in\{1,2\}$, tedy $A=2$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=2.$$` },
  ],
  graphs: [{
    title: 'Členy rekurentní posloupnosti a limita $2$',
    x: [0, 21], y: [1.8, 4.2],
    seq: { a: n => { let a = 4; for (let i = 1; i < n; i++) a = 3 - 2 / a; return a; }, from: 1, to: 20, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }, { y: 1, label: 'pevný bod 1' }],
  }],
},
{
  id: 'sbirka-limity-A45', n: 45, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\sqrt[n]{\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}}.$$`,
  answer: String.raw`$\dfrac{2}{\sqrt3}$`,
  hint: String.raw`Nejdřív rozšiřte rozdíl odmocnin – dostanete $\frac{2^n}{\sqrt{\cdot}+\sqrt{\cdot}}$. Pak $n$-tou odmocninu konstanty mezi dvěma kladnými mezemi odhadněte strážníky.`,
  tags: ['n-tá odmocnina', 'rozšíření odmocnin', 'dva strážníci'],
  steps: [
    { t: 'Rozšíření rozdílu odmocnin', b: String.raw`
$$\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}=\frac{2^n}{\sqrt{3^n+2\cdot2^n}+\sqrt{3^n+2^n}}=\frac{2^n}{3^{n/2}\,s_n},$$
kde $s_n=\sqrt{1+2\left(\frac23\right)^n}+\sqrt{1+\left(\frac23\right)^n}$.` },
    { t: 'Odmocnění', b: String.raw`
$$a_n=\sqrt[n]{\frac{2^n}{3^{n/2}s_n}}=\frac{2}{\sqrt3}\cdot\frac{1}{\sqrt[n]{s_n}}.$$` },
    { t: 'Strážníci pro $\\sqrt[n]{s_n}$', b: String.raw`
Protože $0<\left(\frac23\right)^n\le1$, platí $2\le s_n\le\sqrt3+\sqrt2<4$. Odtud
$$\sqrt[n]2\le\sqrt[n]{s_n}\le\sqrt[n]4,$$
a protože $\sqrt[n]c\to1$ pro každé $c>0$, podle <b>věty o dvou strážnících</b> $\sqrt[n]{s_n}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=\frac{2}{\sqrt3}\approx1{,}1547.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2/\\sqrt3$',
    x: [0, 81], y: [0.3, 1.2],
    seq: { a: n => Math.pow(Math.pow(2 / sqrt(3), n) / (sqrt(1 + 2 * Math.pow(2 / 3, n)) + sqrt(1 + Math.pow(2 / 3, n))), 1 / n), from: 1, to: 80, label: '$a_n$' },
    hlines: [{ y: 2 / sqrt(3), label: 'L = 2/√3' }],
    note: 'Konvergence je pomalá, jde jako $\\sqrt[n]{1/2}$.',
  }],
},
{
  id: 'sbirka-limity-A47', n: 47, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(\sqrt{n^2+2n}-n\right)^{3n}.$$`,
  answer: String.raw`$e^{-3/2}$`,
  hint: String.raw`Základ jde k $1$, exponent k $\infty$ (typ $1^\infty$). Spočtěte $n(b_n-1)$, kde $b_n=\sqrt{n^2+2n}-n$.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'Heineho věta'],
  steps: [
    { t: 'Základ', b: String.raw`
$$b_n=\sqrt{n^2+2n}-n=\frac{2n}{\sqrt{n^2+2n}+n}=\frac{2}{\sqrt{1+\frac2n}+1}\to1.$$
Jde o typ $1^\infty$. Navíc $b_n<1$.` },
    { t: 'Rychlost, s jakou $b_n\\to1$', b: String.raw`
$$1-b_n=\frac{\sqrt{1+\frac2n}+1-2}{\sqrt{1+\frac2n}+1}=\frac{\sqrt{1+\frac2n}-1}{\sqrt{1+\frac2n}+1}=\frac{\frac2n}{\left(\sqrt{1+\frac2n}+1\right)^2}.$$
Proto $n(b_n-1)=-\dfrac{2}{\left(\sqrt{1+\frac2n}+1\right)^2}\to-\dfrac24=-\dfrac12$.` },
    { t: 'Přepis přes exponenciálu', b: String.raw`
$$b_n^{3n}=\exp\left(3n\log b_n\right)=\exp\left(3\,n(b_n-1)\cdot\frac{\log\left(1+(b_n-1)\right)}{b_n-1}\right).$$
Podle Heineho věty ($b_n-1\to0$, $b_n-1\neq0$) je $\frac{\log(1+(b_n-1))}{b_n-1}\to1$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to3\cdot\left(-\frac12\right)\cdot1=-\frac32$, ze spojitosti $\exp$:
$$\lim_{n\to\infty}\left(\sqrt{n^2+2n}-n\right)^{3n}=e^{-3/2}\approx0{,}2231.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $e^{-3/2}$',
    x: [0, 61], y: [0.2, 0.4],
    seq: { a: n => Math.pow(2 / (sqrt(1 + 2 / n) + 1), 3 * n), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: Math.exp(-1.5), label: 'L = e^{-3/2}' }],
  }],
},
{
  id: 'sbirka-limity-A48', n: 48, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\frac{\sqrt[3]{n^3+6n}-\sqrt[3]{n^3+7}}{\sqrt{n^2+4}-\sqrt{n^2+1}}.$$`,
  answer: String.raw`$\dfrac43$`,
  hint: String.raw`Rozšiřte zvlášť čitatel (vzorec pro $A^3-B^3$) i jmenovatel (součet odmocnin) a porovnejte řády.`,
  tags: ['rozšíření odmocnin', 'aritmetika limit'],
  steps: [
    { t: 'Čitatel', b: String.raw`
S $A=\sqrt[3]{n^3+6n}$, $B=\sqrt[3]{n^3+7}$:
$$A-B=\frac{A^3-B^3}{A^2+AB+B^2}=\frac{6n-7}{A^2+AB+B^2}.$$` },
    { t: 'Jmenovatel', b: String.raw`
$$\sqrt{n^2+4}-\sqrt{n^2+1}=\frac{3}{\sqrt{n^2+4}+\sqrt{n^2+1}}.$$` },
    { t: 'Složení a vytknutí', b: String.raw`
$$a_n=\frac{(6n-7)\left(\sqrt{n^2+4}+\sqrt{n^2+1}\right)}{3\left(A^2+AB+B^2\right)}=\frac{\left(6-\frac7n\right)\left(\sqrt{1+\frac4{n^2}}+\sqrt{1+\frac1{n^2}}\right)}{3\left(\frac{A^2}{n^2}+\frac{AB}{n^2}+\frac{B^2}{n^2}\right)},$$
kde $\frac An=\sqrt[3]{1+\frac6{n^2}}\to1$ a $\frac Bn=\sqrt[3]{1+\frac7{n^3}}\to1$.` },
    { t: 'Závěr', b: String.raw`Aritmetika limit:
$$\lim_{n\to\infty}a_n=\frac{6\cdot2}{3\cdot3}=\frac43.$$` },
  ],
  note: 'Ve výsledcích sbírky je u tohoto příkladu uvedeno $e^{-3/2}$ (zřejmě omylem zkopírováno z příkladu 47). Správně je $4/3$ – ověřeno numericky ($a_{10^7}\\approx1{,}3333332$).',
  graphs: [{
    title: 'Členy posloupnosti a limita $4/3$',
    x: [0, 61], y: [-0.2, 1.5],
    seq: { a: n => ((6 * n - 7) * (sqrt(n * n + 4) + sqrt(n * n + 1))) / (3 * (cbrt(n ** 3 + 6 * n) ** 2 + cbrt(n ** 3 + 6 * n) * cbrt(n ** 3 + 7) + cbrt(n ** 3 + 7) ** 2)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 4 / 3, label: 'L = 4/3' }],
  }],
},
{
  id: 'sbirka-limity-A71', n: 71, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\frac{(n+1)^5-n^5}{n^4\sqrt[n]{\log(n+1)}}\cdot\sin\left(n\frac{\pi}{2}\right).$$`,
  answer: String.raw`Limita neexistuje (vybrané posloupnosti mají limity $5$, $0$ a $-5$).`,
  hint: String.raw`Zlomek má limitu $5$; $\sin(n\pi/2)$ nabývá cyklicky hodnot $1,0,-1,0$. Vyberte vhodné podposloupnosti.`,
  tags: ['vybrané posloupnosti', 'neexistence limity', 'dva strážníci', 'n-tá odmocnina'],
  steps: [
    { t: 'Limita zlomku', b: String.raw`
Binomická věta: $(n+1)^5-n^5=5n^4+10n^3+10n^2+5n+1$, tedy
$$\frac{(n+1)^5-n^5}{n^4}=5+\frac{10}{n}+\frac{10}{n^2}+\frac5{n^3}+\frac1{n^4}\to5.$$` },
    { t: 'Odmocnina z logaritmu', b: String.raw`
Pro $n\ge2$ platí $1\le\log(n+1)\le n$ (neboť $\log3>1$ a $\log(n+1)\le n$). Proto
$$1\le\sqrt[n]{\log(n+1)}\le\sqrt[n]{n}\to1,$$
a podle <b>dvou strážníků</b> $\sqrt[n]{\log(n+1)}\to1$. Celkem $b_n:=\frac{(n+1)^5-n^5}{n^4\sqrt[n]{\log(n+1)}}\to5$.` },
    { t: 'Chování sinu', b: String.raw`
$\sin\left(n\frac\pi2\right)=1$ pro $n=4k+1$, $=-1$ pro $n=4k+3$ a $=0$ pro $n$ sudá.` },
    { t: 'Vybrané posloupnosti', b: String.raw`
$$a_{4k+1}=b_{4k+1}\to5,\qquad a_{4k+3}=-b_{4k+3}\to-5.$$
(Vybraná posloupnost z konvergentní $b_n$ má stejnou limitu $5$.)` },
    { t: 'Závěr', b: String.raw`Dvě vybrané posloupnosti mají různé limity, proto <b>limita $\lim a_n$ neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Členy oscilují mezi hodnotami blízko $5$, $0$ a $-5$',
    x: [0, 61], y: [-7, 7],
    seq: { a: n => ((n + 1) ** 5 - n ** 5) / (n ** 4 * Math.pow(log(n + 1), 1 / n)) * [0, 1, 0, -1][n % 4], from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 5, label: '5' }, { y: -5, label: '−5' }],
  }],
},
{
  id: 'sbirka-limity-A77', n: 77, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(\sqrt[n]{n^n+n}-n\right).$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Vytkněte $n$: $\;n\left(\sqrt[n]{1+n^{1-n}}-1\right)$ a použijte Bernoulliho nerovnost $\sqrt[n]{1+x}\le1+\frac xn$.`,
  tags: ['n-tá odmocnina', 'Bernoulliho nerovnost', 'dva strážníci', 'typ ∞−∞'],
  steps: [
    { t: 'Typ a úprava', b: String.raw`
Oba členy rostou jako $n$, jde o typ $\infty-\infty$. Vytkneme $n^n$ pod odmocninou:
$$\sqrt[n]{n^n+n}-n=n\left(\sqrt[n]{1+n^{1-n}}-1\right).$$` },
    { t: 'Odhad pomocí Bernoulliho nerovnosti', b: String.raw`
Pro $x\ge0$ je $(1+\frac xn)^n\ge1+x$ (Bernoulli), tj. $\sqrt[n]{1+x}\le1+\frac xn$. S $x=n^{1-n}$:
$$0\le n\left(\sqrt[n]{1+n^{1-n}}-1\right)\le n\cdot\frac{n^{1-n}}{n}=n^{1-n}.$$` },
    { t: 'Dva strážníci', b: String.raw`
$n^{1-n}=\frac{1}{n^{n-1}}\to0$ (pro $n\ge2$ je $n^{n-1}\ge n$). Podle věty o dvou strážnících
$$\lim_{n\to\infty}\left(\sqrt[n]{n^n+n}-n\right)=0.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $0$',
    x: [0, 16], y: [-0.05, 1.1],
    seq: { a: n => n * Math.expm1(Math.log1p(Math.pow(n, 1 - n)) / n), from: 1, to: 15, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  id: 'sbirka-limity-A96', n: 96, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(\frac{n^2+2^n}{n^8+2^n}\right)^{2^n/n^8}.$$`,
  answer: String.raw`$\dfrac1e$`,
  hint: String.raw`Základ zapište jako $1+y_n$ s $y_n=\frac{n^2-n^8}{n^8+2^n}$ a spočtěte limitu součinu $y_n\cdot\frac{2^n}{n^8}$ (růstová škála).`,
  tags: ['typ 1^∞', 'růstová škála', 'Heineho věta'],
  steps: [
    { t: 'Typ limity', b: String.raw`
Podle růstové škály $\frac{n^k}{2^n}\to0$, proto základ $\frac{n^2/2^n+1}{n^8/2^n+1}\to1$ a exponent $\frac{2^n}{n^8}\to+\infty$: typ $1^\infty$.` },
    { t: 'Přepis', b: String.raw`
$$\frac{n^2+2^n}{n^8+2^n}=1+y_n,\qquad y_n=\frac{n^2-n^8}{n^8+2^n}\to0,\quad y_n\neq0\ (n\ge2).$$
$$a_n=\exp\left(\frac{2^n}{n^8}\log(1+y_n)\right)=\exp\left(\frac{2^n}{n^8}\,y_n\cdot\frac{\log(1+y_n)}{y_n}\right).$$` },
    { t: 'Limita součinu', b: String.raw`
$$\frac{2^n}{n^8}\,y_n=\frac{2^n(n^2-n^8)}{n^8(n^8+2^n)}=\frac{n^{-6}-1}{\frac{n^8}{2^n}+1}\to\frac{0-1}{0+1}=-1$$
(vydělili jsme čitatele i jmenovatele výrazem $n^8 2^n$, růstová škála).` },
    { t: 'Závěr', b: String.raw`$\frac{\log(1+y_n)}{y_n}\to1$ (Heine), tedy exponent $\to-1$ a ze spojitosti $\exp$:
$$\lim_{n\to\infty}a_n=e^{-1}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti: dlouho $\\approx1$, po $n\\approx45$ (kdy $2^n$ předběhne $n^8$) klesnou k $1/e$',
    x: [0, 121], y: [0.3, 1.05],
    seq: { a: n => Math.exp(Math.pow(2, n) / n ** 8 * Math.log1p((n * n - n ** 8) / (n ** 8 + Math.pow(2, n)))), from: 1, to: 120, label: '$a_n$' },
    hlines: [{ y: Math.exp(-1), label: 'L = 1/e' }],
  }],
},
{
  id: 'sbirka-limity-A100', n: 100, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}n\left(2^{1/n}-2^{1/\sqrt{n^3}}\right).$$`,
  answer: String.raw`$\log 2$`,
  hint: String.raw`Vytkněte $2^{1/\sqrt{n^3}}$ a použijte $\frac{2^z-1}{z}\to\log2$.`,
  tags: ['exponenciála', 'Heineho věta', 'známé limity'],
  steps: [
    { t: 'Vytknutí', b: String.raw`
$$n\left(2^{1/n}-2^{n^{-3/2}}\right)=2^{n^{-3/2}}\cdot n\left(2^{z_n}-1\right),\qquad z_n=\frac1n-\frac1{n^{3/2}}.$$
Pro $n\ge2$ je $z_n>0$ a $z_n\to0$.` },
    { t: 'Známá limita', b: String.raw`
$$n\left(2^{z_n}-1\right)=\frac{2^{z_n}-1}{z_n}\cdot n z_n,\qquad nz_n=1-\frac{1}{\sqrt n}\to1.$$
Z $\lim_{z\to0}\frac{2^z-1}{z}=\lim_{z\to0}\log2\cdot\frac{e^{z\log2}-1}{z\log2}=\log2$ a Heineho věty plyne $\frac{2^{z_n}-1}{z_n}\to\log2$.` },
    { t: 'Závěr', b: String.raw`$2^{n^{-3/2}}\to2^0=1$ (spojitost), tedy
$$\lim_{n\to\infty}n\left(2^{1/n}-2^{1/\sqrt{n^3}}\right)=1\cdot\log2\cdot1=\log2.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $\\ln2$',
    x: [0, 151], y: [0, 0.75],
    seq: { a: n => n * (Math.pow(2, 1 / n) - Math.pow(2, Math.pow(n, -1.5))), from: 1, to: 150, label: '$a_n$' },
    hlines: [{ y: Math.LN2, label: 'L = ln 2' }],
  }],
},
{
  id: 'sbirka-limity-A103', n: 103, cat: 'posl', level: 2,
  task: String.raw`Je dáno číslo $a\in[1,3]$. Rozhodněte, zda existuje $\lim\limits_{n\to\infty}a_n$ a spočtěte ji, pokud
$$a_1=a,\qquad a_{n+1}=4-\frac{3}{a_n}.$$`,
  answer: String.raw`Limita vždy existuje: pro $a=1$ je $\lim a_n=1$, pro $a\in(1,3]$ je $\lim a_n=3$.`,
  hint: String.raw`Pevné body rekurence jsou $1$ a $3$. Funkce $f(x)=4-\frac3x$ je rostoucí a zobrazuje $(1,3]$ do $(1,3]$.`,
  tags: ['rekurentní posloupnost', 'parametr', 'monotonie'],
  steps: [
    { t: 'Kandidáti na limitu', b: String.raw`
Je-li $a_n\to A\neq0$, pak $A=4-\frac3A$, tj. $A^2-4A+3=(A-1)(A-3)=0$, $A\in\{1,3\}$.` },
    { t: 'Případ $a=1$', b: String.raw`$a_2=4-3=1$, posloupnost je konstantní, $\lim a_n=1$.` },
    { t: 'Případ $a\\in(1,3]$: omezenost', b: String.raw`
$f(x)=4-\frac3x$ je na $(0,\infty)$ rostoucí, $f(1)=1$, $f(3)=3$. Je-li $a_n\in(1,3]$, je $a_{n+1}=f(a_n)\in(f(1),f(3)]=(1,3]$. Indukcí $a_n\in(1,3]$ pro všechna $n$.` },
    { t: 'Monotonie', b: String.raw`
$$a_{n+1}-a_n=4-\frac3{a_n}-a_n=-\frac{(a_n-1)(a_n-3)}{a_n}\ge0,$$
protože $a_n-1>0$ a $a_n-3\le0$. Posloupnost je neklesající a shora omezená číslem $3$, má tedy vlastní limitu $A$.` },
    { t: 'Závěr', b: String.raw`Z monotonie $A\ge a_1=a>1$, a $A\in\{1,3\}$, takže $A=3$.
<ul><li>$a=1$: $\lim a_n=1$,</li><li>$a\in(1,3]$: $\lim a_n=3$ (pro $a=3$ je posloupnost konstantní).</li></ul>` },
  ],
  graphs: [{
    title: 'Volba $a=1{,}2$: členy rostou k $3$',
    x: [0, 21], y: [1, 3.2],
    seq: { a: n => { let a = 1.2; for (let i = 1; i < n; i++) a = 4 - 3 / a; return a; }, from: 1, to: 20, label: '$a_n$ ($a=1{,}2$)' },
    hlines: [{ y: 3, label: 'L = 3' }, { y: 1, label: 'pevný bod 1' }],
  }],
},
{
  id: 'sbirka-limity-A106', n: 106, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\frac{n\left[\log\left(n^3+\frac14\right)-\log\left(n^3\right)\right](-1)^n\sqrt[n]{n^n+n}}{1-\cos\left(\frac{1}{\sqrt n}\right)}.$$`,
  answer: String.raw`Limita neexistuje (sudé členy $\to\frac12$, liché $\to-\frac12$).`,
  hint: String.raw`Bez $(-1)^n$ má výraz limitu $\frac12$ – rozložte na známé limity $\frac{\log(1+y)}{y}$ a $\frac{1-\cos t}{t^2}$.`,
  tags: ['vybrané posloupnosti', 'známé limity', 'neexistence limity'],
  steps: [
    { t: 'Logaritmus', b: String.raw`
$\log(n^3+\frac14)-\log n^3=\log\left(1+y_n\right)$, $y_n=\frac{1}{4n^3}\to0$. Tedy
$$n\log(1+y_n)=\frac{\log(1+y_n)}{y_n}\cdot\frac{1}{4n^2}.$$` },
    { t: 'Odmocnina', b: String.raw`
$\sqrt[n]{n^n+n}=n\sqrt[n]{1+n^{1-n}}$, kde $1\le\sqrt[n]{1+n^{1-n}}\le\sqrt[n]2\to1$ (strážníci).` },
    { t: 'Jmenovatel', b: String.raw`
S $t_n=\frac1{\sqrt n}\to0$: $1-\cos t_n=\frac{1-\cos t_n}{t_n^2}\cdot\frac1n$, kde $\frac{1-\cos t_n}{t_n^2}\to\frac12$.` },
    { t: 'Absolutní hodnota členů', b: String.raw`
$$|a_n|=\frac{\frac{\log(1+y_n)}{y_n}\cdot\frac{1}{4n^2}\cdot n\sqrt[n]{1+n^{1-n}}}{\frac{1-\cos t_n}{t_n^2}\cdot\frac1n}=\frac{\frac{\log(1+y_n)}{y_n}\sqrt[n]{1+n^{1-n}}}{4\cdot\frac{1-\cos t_n}{t_n^2}}\to\frac{1\cdot1}{4\cdot\frac12}=\frac12.$$` },
    { t: 'Závěr', b: String.raw`$a_n=(-1)^n|a_n|$, takže $a_{2k}\to\frac12$ a $a_{2k+1}\to-\frac12$. Dvě vybrané posloupnosti mají různé limity, proto <b>limita neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Sudé členy $\\to1/2$, liché $\\to-1/2$',
    x: [0, 61], y: [-1, 0.8],
    seq: { a: n => (n % 2 ? -1 : 1) * n * Math.log1p(1 / (4 * n ** 3)) * n * Math.pow(1 + Math.pow(n, 1 - n), 1 / n) / (2 * sin(1 / (2 * sqrt(n))) ** 2), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 0.5, label: '1/2' }, { y: -0.5, label: '−1/2' }],
  }],
},
{
  id: 'sbirka-limity-A111', n: 111, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left[\sqrt[4]{n^4+4n^3}-n\right],\qquad\text{kde }[\cdots]\text{ značí celou část.}$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Výraz uvnitř jde k $1$, ale <i>zdola</i>. Ukažte, že pro všechna $n$ leží v intervalu $(0,1)$.`,
  tags: ['celá část', 'odhad', 'rozšíření odmocnin'],
  steps: [
    { t: 'Pozor na past', b: String.raw`
Označme $x_n=\sqrt[4]{n^4+4n^3}-n$. Rozšířením ($A^4-B^4=(A-B)(A^3+A^2B+AB^2+B^3)$):
$$x_n=\frac{4n^3}{A^3+A^2n+An^2+n^3}\to\frac44=1,\qquad A=\sqrt[4]{n^4+4n^3}.$$
Celá část ale <b>není spojitá v bodě $1$</b>, nelze tedy psát „$[x_n]\to[1]=1$“. Musíme zjistit, z které strany se $x_n$ k $1$ blíží.` },
    { t: 'Odhad $0< x_n<1$', b: String.raw`
$x_n>0$, protože $n^4+4n^3>n^4$. Dále
$$x_n<1\iff n^4+4n^3<(n+1)^4=n^4+4n^3+6n^2+4n+1,$$
což platí pro každé $n\in\mathbb N$.` },
    { t: 'Závěr', b: String.raw`Pro všechna $n$ je $x_n\in(0,1)$, tedy $[x_n]=0$ a
$$\lim_{n\to\infty}\left[\sqrt[4]{n^4+4n^3}-n\right]=0.$$` },
  ],
  graphs: [{
    title: 'Výraz $x_n=\\sqrt[4]{n^4+4n^3}-n$ roste k $1$ zdola, proto $[x_n]=0$',
    x: [0, 41], y: [-0.1, 1.1],
    seq: { a: n => 4 * n ** 3 / (Math.pow(n ** 4 + 4 * n ** 3, 0.75) + Math.pow(n ** 4 + 4 * n ** 3, 0.5) * n + Math.pow(n ** 4 + 4 * n ** 3, 0.25) * n * n + n ** 3), from: 1, to: 40, label: '$x_n$' },
    hlines: [{ y: 1, label: '1' }, { y: 0, label: '[x_n] = 0' }],
  }],
},
{
  id: 'sbirka-limity-A121', n: 121, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(\left(25+\frac1n\right)^6-\left(5+\frac1n\right)^{12}\right)\cdot\sqrt[6]{(n+2)^7-(n-1)^7}.$$`,
  answer: String.raw`$-54\cdot5^{10}\cdot\sqrt[6]{21}\approx-8{,}759\cdot10^{8}$`,
  hint: String.raw`Vytkněte $5^{12}$: $(1+\frac{1}{25n})^6-(1+\frac{1}{5n})^{12}$ a použijte binomickou větu (stačí lineární členy). Rozdíl sedmých mocnin je řádu $21n^6$.`,
  tags: ['binomická věta', 'typ 0·∞', 'aritmetika limit'],
  steps: [
    { t: 'První závorka', b: String.raw`
$25^6=5^{12}$, proto
$$\left(25+\tfrac1n\right)^6-\left(5+\tfrac1n\right)^{12}=5^{12}\left[\left(1+\tfrac{1}{25n}\right)^6-\left(1+\tfrac{1}{5n}\right)^{12}\right].$$
Binomická věta: $(1+u)^k=1+ku+u^2Q_k(u)$, kde $Q_k$ je polynom (omezený pro $|u|\le1$). Tedy
$$\left[\ldots\right]=\frac{6}{25n}-\frac{12}{5n}+\frac{R_n}{n^2}=-\frac{54}{25n}+\frac{R_n}{n^2},$$
kde $R_n$ je omezená posloupnost. První závorka je $\frac{1}{n}\left(-54\cdot5^{10}+\frac{5^{12}R_n}{n}\right)$.` },
    { t: 'Druhý činitel', b: String.raw`
$(n+2)^7-(n-1)^7=7\cdot(2-(-1))\,n^6+P(n)=21n^6+P(n)$, $\deg P\le5$. Tedy
$$\sqrt[6]{(n+2)^7-(n-1)^7}=n\sqrt[6]{21+\frac{P(n)}{n^6}},\qquad\frac{P(n)}{n^6}\to0.$$` },
    { t: 'Složení', b: String.raw`
Faktory $\frac1n$ a $n$ se zkrátí:
$$a_n=\left(-54\cdot5^{10}+\frac{5^{12}R_n}{n}\right)\sqrt[6]{21+\frac{P(n)}{n^6}}.$$` },
    { t: 'Závěr', b: String.raw`$\frac{R_n}{n}\to0$ (omezená krát jdoucí k nule), ze spojitosti šesté odmocniny:
$$\lim_{n\to\infty}a_n=-54\cdot5^{10}\cdot\sqrt[6]{21}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $-54\\cdot5^{10}\\sqrt[6]{21}\\approx-8{,}759\\cdot10^8$',
    x: [4, 81], y: [-1.0e9, -8.6e8],
    seq: { a: n => (Math.pow(25 + 1 / n, 6) - Math.pow(5 + 1 / n, 12)) * Math.pow((n + 2) ** 7 - (n - 1) ** 7, 1 / 6), from: 5, to: 80, label: '$a_n$' },
    hlines: [{ y: -54 * Math.pow(5, 10) * Math.pow(21, 1 / 6), label: 'L' }],
  }],
},
{
  id: 'sbirka-limity-A123', n: 123, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\sqrt[n]{\frac{4^n+3^n\sin(2^n)}{5^n+4^n\cos(n!)}}.$$`,
  answer: String.raw`$\dfrac45$`,
  hint: String.raw`Sinus a kosinus jsou omezené: čitatel je mezi $4^n\pm3^n$, jmenovatel mezi $5^n\pm4^n$. Pak dva strážníci.`,
  tags: ['dva strážníci', 'n-tá odmocnina', 'omezené funkce'],
  steps: [
    { t: 'Odhady čitatele a jmenovatele', b: String.raw`
Protože $|\sin|\le1$, $|\cos|\le1$:
$$4^n-3^n\le4^n+3^n\sin(2^n)\le4^n+3^n,\qquad 0<5^n-4^n\le5^n+4^n\cos(n!)\le5^n+4^n.$$
Všechny výrazy jsou kladné, odmocnina má smysl.` },
    { t: 'Strážníci', b: String.raw`
$$\frac45\sqrt[n]{\frac{1-(3/4)^n}{1+(4/5)^n}}\le a_n\le\frac45\sqrt[n]{\frac{1+(3/4)^n}{1-(4/5)^n}}.$$
Pro $n\ge4$ leží oba zlomky pod odmocninami v intervalu $[\frac15,\,5]$ ($(4/5)^4<\frac12$), proto jsou jejich $n$-té odmocniny mezi $\sqrt[n]{1/5}$ a $\sqrt[n]5$, které obě jdou k $1$.` },
    { t: 'Závěr', b: String.raw`Dolní i horní odhad jde k $\frac45$, podle věty o dvou strážnících
$$\lim_{n\to\infty}a_n=\frac45.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti ($n\\le18$, kdy je $n!$ v počítači přesné) a limita $4/5$',
    x: [0, 19], y: [0.6, 1],
    seq: { a: n => Math.pow((Math.pow(4, n) + Math.pow(3, n) * sin(Math.pow(2, n))) / (Math.pow(5, n) + Math.pow(4, n) * cos(fact(n))), 1 / n), from: 1, to: 18, label: '$a_n$' },
    hlines: [{ y: 0.8, label: 'L = 4/5' }],
  }],
},
{
  id: 'sbirka-limity-A128', n: 128, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(\frac{\log n}{\log(n+1)}\right)^{n\log n}.$$`,
  answer: String.raw`$\dfrac1e$`,
  hint: String.raw`Základ je $1-y_n$ s $y_n=\frac{\log(1+1/n)}{\log(n+1)}$. Spočtěte $\lim n\log n\cdot y_n$.`,
  tags: ['typ 1^∞', 'logaritmus', 'Heineho věta'],
  steps: [
    { t: 'Úprava základu', b: String.raw`
$$\frac{\log n}{\log(n+1)}=1-\frac{\log(n+1)-\log n}{\log(n+1)}=1-y_n,\qquad y_n=\frac{\log\left(1+\frac1n\right)}{\log(n+1)}.$$
$y_n>0$, $y_n\to0$; exponent $n\log n\to\infty$: typ $1^\infty$.` },
    { t: 'Přepis', b: String.raw`
$$a_n=\exp\left(n\log n\cdot\log(1-y_n)\right)=\exp\left(-n\log n\,y_n\cdot\frac{\log(1-y_n)}{-y_n}\right).$$` },
    { t: 'Limita součinu', b: String.raw`
$$n\log n\cdot y_n=\underbrace{n\log\left(1+\tfrac1n\right)}_{\to1}\cdot\underbrace{\frac{\log n}{\log(n+1)}}_{=1-y_n\to1}\to1.$$
(První činitel: Heine a $\frac{\log(1+t)}{t}\to1$ pro $t=\frac1n$.) Rovněž $\frac{\log(1-y_n)}{-y_n}\to1$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to-1$, ze spojitosti exponenciály
$$\lim_{n\to\infty}\left(\frac{\log n}{\log(n+1)}\right)^{n\log n}=e^{-1}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti (od $n=2$) a limita $1/e$',
    x: [0, 101], y: [0.35, 0.55],
    seq: { a: n => Math.pow(log(n) / log(n + 1), n * log(n)), from: 2, to: 100, label: '$a_n$' },
    hlines: [{ y: Math.exp(-1), label: 'L = 1/e' }],
  }],
},
{
  id: 'sbirka-limity-A129', n: 129, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\frac{\left(1+\frac1n\right)^{21}-\left(1+\frac{30}{n^2}\right)^{7}-\frac{21}{n}}{\sqrt{n^4+20}-\sqrt{n^4+1}}\cdot\sqrt[n]{n^n+2}.$$`,
  answer: String.raw`$140$`,
  hint: String.raw`V čitateli se binomickou větou vyruší členy řádu $1$, $\frac1n$ i $\frac1{n^2}$; zůstane $\frac{\binom{21}{3}}{n^3}$. Jmenovatel je $\approx\frac{19}{2n^2}$, odmocnina $\approx n$.`,
  tags: ['binomická věta', 'rozšíření odmocnin', 'n-tá odmocnina'],
  steps: [
    { t: 'Čitatel – binomická věta', b: String.raw`
$$\left(1+\tfrac1n\right)^{21}=1+\frac{21}{n}+\frac{\binom{21}2}{n^2}+\frac{\binom{21}3}{n^3}+\frac{R_n}{n^4}=1+\frac{21}n+\frac{210}{n^2}+\frac{1330}{n^3}+\frac{R_n}{n^4},$$
$$\left(1+\tfrac{30}{n^2}\right)^7=1+\frac{7\cdot30}{n^2}+\frac{S_n}{n^4}=1+\frac{210}{n^2}+\frac{S_n}{n^4},$$
kde $R_n,S_n$ jsou omezené. Čitatel $=\dfrac{1330}{n^3}+\dfrac{R_n-S_n}{n^4}$.` },
    { t: 'Jmenovatel', b: String.raw`
$$\sqrt{n^4+20}-\sqrt{n^4+1}=\frac{19}{\sqrt{n^4+20}+\sqrt{n^4+1}}=\frac{19}{n^2\left(\sqrt{1+20n^{-4}}+\sqrt{1+n^{-4}}\right)}.$$` },
    { t: 'Odmocnina', b: String.raw`
$\sqrt[n]{n^n+2}=n\sqrt[n]{1+2n^{-n}}$ a $1\le\sqrt[n]{1+2n^{-n}}\le\sqrt[n]3\to1$ (strážníci).` },
    { t: 'Složení', b: String.raw`
$$a_n=\frac{\left(1330+\frac{R_n-S_n}{n}\right)\frac1{n^3}\cdot n^2\left(\sqrt{1+20n^{-4}}+\sqrt{1+n^{-4}}\right)}{19}\cdot n\sqrt[n]{1+2n^{-n}}$$
$$=\frac{1330+\frac{R_n-S_n}{n}}{19}\left(\sqrt{1+20n^{-4}}+\sqrt{1+n^{-4}}\right)\sqrt[n]{1+2n^{-n}}.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=\frac{1330}{19}\cdot2\cdot1=70\cdot2=140.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $140$',
    x: [19, 401], y: [60, 150],
    seq: { a: n => (Math.pow(1 + 1 / n, 21) - Math.pow(1 + 30 / (n * n), 7) - 21 / n) * (sqrt(n ** 4 + 20) + sqrt(n ** 4 + 1)) / 19 * n * Math.pow(1 + 2 * Math.pow(n, -n), 1 / n), from: 20, to: 400, label: '$a_n$' },
    hlines: [{ y: 140, label: 'L = 140' }],
  }],
},
{
  id: 'sbirka-limity-A131', n: 131, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\frac{\log\left(1+n^2+2^n\right)\cdot n!}{(n+30)!\left(\sqrt{n^{60}+1}-n^{30}\right)\sqrt[n]{\sin n+n^n}}.$$`,
  answer: String.raw`$2\log2$`,
  hint: String.raw`$\log(1+n^2+2^n)\approx n\log2$, $\frac{n!}{(n+30)!}\approx n^{-30}$, $\sqrt{n^{60}+1}-n^{30}\approx\frac{1}{2n^{30}}$, $\sqrt[n]{\sin n+n^n}\approx n$.`,
  tags: ['faktoriál', 'rozšíření odmocnin', 'růstová škála', 'n-tá odmocnina'],
  steps: [
    { t: 'Logaritmus', b: String.raw`
$$\log(1+n^2+2^n)=n\log2+\log\left(1+(1+n^2)2^{-n}\right),$$
takže $\frac{\log(1+n^2+2^n)}{n}\to\log2$ (růstová škála: $(1+n^2)2^{-n}\to0$).` },
    { t: 'Faktoriály', b: String.raw`
$$\frac{n!}{(n+30)!}=\frac1{(n+1)(n+2)\cdots(n+30)},\qquad\frac{n^{30}\,n!}{(n+30)!}=\prod_{k=1}^{30}\frac{n}{n+k}\to1$$
(součin pevného počtu $30$ činitelů, každý $\to1$).` },
    { t: 'Rozdíl odmocnin a $n$-tá odmocnina', b: String.raw`
$$\sqrt{n^{60}+1}-n^{30}=\frac{1}{\sqrt{n^{60}+1}+n^{30}},\qquad\frac{\sqrt{n^{60}+1}+n^{30}}{n^{30}}=\sqrt{1+n^{-60}}+1\to2.$$
$\sqrt[n]{\sin n+n^n}=n\sqrt[n]{1+\frac{\sin n}{n^n}}$ a pro $n\ge2$ je $\frac12\le1+\frac{\sin n}{n^n}\le2$, tedy (strážníci) $\sqrt[n]{1+\frac{\sin n}{n^n}}\to1$.` },
    { t: 'Složení', b: String.raw`
$$a_n=\frac{\log(1+n^2+2^n)}{n}\cdot\frac{n^{30}n!}{(n+30)!}\cdot\frac{\sqrt{n^{60}+1}+n^{30}}{n^{30}}\cdot\frac{1}{\sqrt[n]{1+\frac{\sin n}{n^n}}}.$$
(Mocniny $n$ se přesně zkrátí: $n\cdot n^{-30}\cdot n^{30}\cdot n^{-1}=1$.)` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=\log2\cdot1\cdot2\cdot1=2\log2\approx1{,}386.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2\\ln2$ (konvergence je pomalá kvůli $\\prod n/(n+k)$)',
    x: [0, 3001], y: [0, 1.5],
    seq: { a: n => { let p = 1; for (let k = 1; k <= 30; k++) p *= n / (n + k); return (n * Math.LN2 + Math.log1p((1 + n * n) * Math.pow(2, -n))) / n * p * (sqrt(1 + Math.pow(n, -60)) + 1) / Math.pow(1 + sin(n) / Math.pow(n, n), 1 / n); }, from: 1, to: 3000, label: '$a_n$' },
    hlines: [{ y: 2 * Math.LN2, label: 'L = 2 ln 2' }],
  }],
},
{
  id: 'sbirka-limity-A137', n: 137, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\left(\left(n^{10}+n^3\right)^7-\left(n^7+1\right)^{10}\right)\cdot\left(\sqrt[3]{\left(1+\frac1{n^9}\right)^7}-1\right)^7.$$`,
  answer: String.raw`$-\dfrac{7^7}{3^6}$`,
  hint: String.raw`$(n^{10}+n^3)^7=n^{70}(1+n^{-7})^7$ a $(n^7+1)^{10}=n^{70}(1+n^{-7})^{10}$. Druhá závorka: $\frac{(1+t)^{7/3}-1}{t}\to\frac73$.`,
  tags: ['binomická věta', 'známé limity', 'typ ∞·0'],
  steps: [
    { t: 'První závorka', b: String.raw`
S $t=n^{-7}$:
$$(n^{10}+n^3)^7-(n^7+1)^{10}=n^{70}\left[(1+t)^7-(1+t)^{10}\right]=n^{70}\left[(7-10)t+t^2Q(t)\right]=n^{63}\left(-3+\frac{Q_n}{n^7}\right),$$
kde $Q_n=Q(n^{-7})$ je omezená (binomická věta).` },
    { t: 'Druhá závorka', b: String.raw`
S $s_n=n^{-9}\to0$: $\sqrt[3]{(1+s_n)^7}-1=(1+s_n)^{7/3}-1$. Známá limita $\lim_{s\to0}\frac{(1+s)^{a}-1}{s}=a$ dává
$$\left((1+s_n)^{7/3}-1\right)^7=\left(\frac{(1+s_n)^{7/3}-1}{s_n}\right)^7\cdot n^{-63}.$$` },
    { t: 'Složení', b: String.raw`
$$a_n=\left(-3+\frac{Q_n}{n^7}\right)\left(\frac{(1+s_n)^{7/3}-1}{s_n}\right)^7\to(-3)\left(\frac73\right)^7.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=-3\cdot\frac{7^7}{3^7}=-\frac{7^7}{3^6}\approx-1129{,}69.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti (od $n=2$, přesný výpočet) a limita $-7^7/3^6$',
    x: [1, 16], y: [-1250, -1100],
    seq: { a: n => { const N = BigInt(n); const d = Number((N ** 10n + N ** 3n) ** 7n - (N ** 7n + 1n) ** 10n); return d * Math.pow(Math.expm1(7 / 3 * Math.log1p(Math.pow(n, -9))), 7); }, from: 2, to: 15, label: '$a_n$' },
    hlines: [{ y: -Math.pow(7, 7) / Math.pow(3, 6), label: 'L ≈ −1129,7' }],
  }],
},
{
  id: 'sbirka-limity-A147', n: 147, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\frac{(n+1)^{n+1}-\sqrt{n^{n+2}(n+2)^n}}{n^n}.$$`,
  answer: String.raw`$\dfrac32e$`,
  hint: String.raw`Vydělte $n^n$: $a_n=(n+1)\left(1+\frac1n\right)^n-n\left(1+\frac2n\right)^{n/2}$. Oba členy rozviňte do řádu $\frac1n$ pomocí $\log(1+x)=x-\frac{x^2}2+O(x^3)$.`,
  tags: ['Taylorův rozvoj', 'typ ∞−∞', 'číslo e'],
  steps: [
    { t: 'Úprava', b: String.raw`
$$a_n=\frac{(n+1)^{n+1}}{n^n}-\frac{n^{n/2+1}(n+2)^{n/2}}{n^n}=(n+1)\left(1+\tfrac1n\right)^n-n\left(1+\tfrac2n\right)^{n/2}.$$
Oba členy $\approx en$, jde o typ $\infty-\infty$; potřebujeme přesnost až do řádu $1$.` },
    { t: 'Rozvoj exponentů', b: String.raw`
Z $\log(1+x)=x-\frac{x^2}{2}+O(x^3)$:
$$n\log\left(1+\tfrac1n\right)=1-\frac1{2n}+O\!\left(\tfrac1{n^2}\right),\qquad\frac n2\log\left(1+\tfrac2n\right)=1-\frac1n+O\!\left(\tfrac1{n^2}\right).$$
Pomocí $e^z=1+z+O(z^2)$:
$$\left(1+\tfrac1n\right)^n=e\left(1-\frac1{2n}+O\!\left(\tfrac1{n^2}\right)\right),\qquad\left(1+\tfrac2n\right)^{n/2}=e\left(1-\frac1n+O\!\left(\tfrac1{n^2}\right)\right).$$` },
    { t: 'Dosazení', b: String.raw`
$$a_n=e\left[(n+1)\left(1-\frac1{2n}\right)-n\left(1-\frac1n\right)+O\!\left(\tfrac1n\right)\right]=e\left[n+1-\frac12-\frac1{2n}-n+1+O\!\left(\tfrac1n\right)\right].$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=e\left(1-\frac12+1\right)=\frac32e\approx4{,}077.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $3e/2$',
    x: [0, 101], y: [2.5, 4.3],
    seq: { a: n => (n + 1) * Math.exp(n * Math.log1p(1 / n)) - n * Math.exp(n / 2 * Math.log1p(2 / n)), from: 2, to: 100, label: '$a_n$' },
    hlines: [{ y: 1.5 * Math.E, label: 'L = 3e/2' }],
  }],
},
{
  id: 'sbirka-limity-A153', n: 153, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}n^4\log^3n\left(\sqrt[4]{\log(n+8)}-\sqrt[4]{\log n}\right)^4.$$`,
  answer: String.raw`$16$`,
  hint: String.raw`Rozdíl čtvrtých odmocnin rozšiřte pomocí $A^4-B^4=(A-B)(A^3+A^2B+AB^2+B^3)$; v čitateli zbude $\log(1+\frac8n)$.`,
  tags: ['rozšíření odmocnin', 'logaritmus', 'známé limity'],
  steps: [
    { t: 'Rozšíření', b: String.raw`
$A=\sqrt[4]{\log(n+8)}$, $B=\sqrt[4]{\log n}$ ($n\ge2$):
$$A-B=\frac{A^4-B^4}{A^3+A^2B+AB^2+B^3}=\frac{\log\left(1+\frac8n\right)}{B^3\left(r_n^3+r_n^2+r_n+1\right)},\qquad r_n=\frac AB=\sqrt[4]{\frac{\log(n+8)}{\log n}}.$$` },
    { t: 'Limita $r_n$', b: String.raw`
$\frac{\log(n+8)}{\log n}=1+\frac{\log(1+8/n)}{\log n}\to1$, tedy $r_n\to1$ a $r_n^3+r_n^2+r_n+1\to4$.` },
    { t: 'Dosazení', b: String.raw`
$B^{12}=\log^3n$, proto
$$a_n=n^4\log^3n\cdot\frac{\log^4\left(1+\frac8n\right)}{\log^3n\,(r_n^3+r_n^2+r_n+1)^4}=\frac{\left(n\log\left(1+\frac8n\right)\right)^4}{(r_n^3+r_n^2+r_n+1)^4}.$$` },
    { t: 'Závěr', b: String.raw`$n\log(1+\frac8n)=8\cdot\frac{\log(1+8/n)}{8/n}\to8$ (Heine). Tedy
$$\lim_{n\to\infty}a_n=\frac{8^4}{4^4}=2^4=16.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $16$',
    x: [0, 201], y: [0, 17],
    seq: { a: n => { const r = Math.pow(log(n + 8) / log(n), 0.25); return Math.pow(n * Math.log1p(8 / n), 4) / Math.pow(r ** 3 + r ** 2 + r + 1, 4); }, from: 2, to: 200, label: '$a_n$' },
    hlines: [{ y: 16, label: 'L = 16' }],
  }],
},
{
  id: 'sbirka-limity-A158', n: 158, cat: 'posl', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{n\to\infty}\log n\cdot\left(\operatorname{arctg}\log n-\operatorname{arctg}n\right).$$`,
  answer: String.raw`$-1$`,
  hint: String.raw`Použijte $\operatorname{arctg}x=\frac\pi2-\operatorname{arctg}\frac1x$ pro $x>0$ na oba arkustangenty.`,
  tags: ['arctg', 'Heineho věta', 'růstová škála'],
  steps: [
    { t: 'Identita', b: String.raw`
Pro $x>0$ je $\operatorname{arctg}x=\frac\pi2-\operatorname{arctg}\frac1x$. Pro $n\ge2$ je $\log n>0$, proto
$$\operatorname{arctg}\log n-\operatorname{arctg}n=\operatorname{arctg}\frac1n-\operatorname{arctg}\frac1{\log n}.$$` },
    { t: 'Rozdělení', b: String.raw`
$$a_n=\frac{\log n}{n}\cdot\frac{\operatorname{arctg}\frac1n}{\frac1n}-\frac{\operatorname{arctg}\frac1{\log n}}{\frac1{\log n}}.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul><li>$\frac{\log n}{n}\to0$ (růstová škála), $\frac{\operatorname{arctg}(1/n)}{1/n}\to1$ (Heine).</li>
<li>$y_n=\frac1{\log n}\to0$, $y_n\neq0$, proto $\frac{\operatorname{arctg}y_n}{y_n}\to1$ (Heine).</li></ul>` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=0\cdot1-1=-1.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti (od $n=2$) a limita $-1$ (pomalá konvergence)',
    x: [0, 201], y: [-1.05, 0],
    seq: { a: n => log(n) * (arctg(log(n)) - arctg(n)), from: 2, to: 200, label: '$a_n$' },
    hlines: [{ y: -1, label: 'L = −1' }],
  }],
},
{
  id: 'sbirka-limity-B2', n: 2, cat: 'posl', level: 3,
  task: String.raw`Určete $\alpha>0$ tak, aby následující limita byla vlastní:
$$\lim_{n\to\infty}\frac{(n^\alpha+1)^3+\alpha(-1)^n}{\left(\sqrt{n^2+1}-n\right)n^2}.$$`,
  answer: String.raw`Limita je vlastní právě pro $\alpha\in(0,\tfrac13]$: pro $\alpha<\frac13$ je rovna $0$, pro $\alpha=\frac13$ je rovna $2$; pro $\alpha>\frac13$ je $+\infty$. (Nenulová vlastní limita jen pro $\alpha=\frac13$.)`,
  hint: String.raw`Jmenovatel je $\frac{n}{\sqrt{1+1/n^2}+1}\approx\frac n2$. Porovnejte $(n^\alpha+1)^3\approx n^{3\alpha}$ s $n$.`,
  tags: ['parametr', 'rozšíření odmocnin', 'oscilace'],
  steps: [
    { t: 'Jmenovatel', b: String.raw`
$$\left(\sqrt{n^2+1}-n\right)n^2=\frac{n^2}{\sqrt{n^2+1}+n}=\frac{n}{\sqrt{1+\frac1{n^2}}+1}.$$
Označme $d_n=\sqrt{1+\frac1{n^2}}+1\to2$. Pak
$$a_n=d_n\cdot\frac{(n^\alpha+1)^3}{n}+d_n\cdot\frac{\alpha(-1)^n}{n}.$$` },
    { t: 'Oscilující člen', b: String.raw`$\left|\frac{\alpha(-1)^n}{n}\right|=\frac\alpha n\to0$, tedy druhý sčítanec $\to0$ pro každé $\alpha$.` },
    { t: 'Hlavní člen', b: String.raw`
$$\frac{(n^\alpha+1)^3}{n}=n^{3\alpha-1}\left(1+n^{-\alpha}\right)^3,\qquad(1+n^{-\alpha})^3\to1\ (\alpha>0).$$
<ul><li>$\alpha>\frac13$: $n^{3\alpha-1}\to+\infty$, limita $=+\infty$.</li>
<li>$\alpha=\frac13$: $n^0=1$, limita $=2\cdot1=2$.</li>
<li>$0<\alpha<\frac13$: $n^{3\alpha-1}\to0$, limita $=0$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Limita je vlastní pro $\alpha\in(0,\frac13]$; pro $\alpha=\frac13$ je rovna $2$, pro menší $\alpha$ je nulová.` },
  ],
  note: 'Sbírka uvádí jen $\\alpha=1/3$. Doslova vzato je ale limita vlastní (rovná 0) i pro každé $\\alpha\\in(0,1/3)$; $\\alpha=1/3$ je jediná hodnota s nenulovou vlastní limitou. Ověřeno numericky.',
  graphs: [{
    title: 'Pro $\\alpha=1/3$ jdou členy k $2$ (velmi pomalu, odchylka $\\sim n^{-1/3}$)',
    x: [0, 3001], y: [1.8, 6],
    seq: { a: n => (Math.pow(Math.pow(n, 1 / 3) + 1, 3) + (n % 2 ? -1 : 1) / 3) * (sqrt(1 + 1 / (n * n)) + 1) / n, from: 2, to: 3000, label: '$a_n$, $\\alpha=1/3$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  id: 'sbirka-limity-C3', n: 3, cat: 'posl', level: 3,
  task: String.raw`Naleznete všechny hodnoty parametru takové, aby posloupnost byla (a) omezená, (b) konvergentní:
$$\left\{(-1)^n\operatorname{arctg}\left(\frac{2}{n^2+1}\right)\left(\log\left(e^{n^3}-2\right)\right)^{\alpha}\right\},\qquad\alpha\in\mathbb R.$$`,
  answer: String.raw`(a) omezená právě pro $\alpha\le\frac23$; (b) konvergentní právě pro $\alpha<\frac23$ (limita $0$).`,
  hint: String.raw`$|a_n|\approx\frac{2}{n^2}\cdot n^{3\alpha}=2n^{3\alpha-2}$. Rozhoduje znaménko $3\alpha-2$; v hraničním případě $|a_n|\to2$ a znaménko alternuje.`,
  tags: ['parametr', 'omezenost', 'konvergence', 'vybrané posloupnosti'],
  steps: [
    { t: 'Úprava logaritmu', b: String.raw`
$$\log\left(e^{n^3}-2\right)=n^3+\log\left(1-2e^{-n^3}\right)=n^3c_n,\qquad c_n=1+\frac{\log(1-2e^{-n^3})}{n^3}\to1.$$
(Pro $n\ge2$ je výraz kladný, mocnina $(\cdot)^\alpha$ má smysl.)` },
    { t: 'Úprava arkustangenty', b: String.raw`
$\operatorname{arctg}\frac{2}{n^2+1}=\frac{2}{n^2+1}d_n$, $d_n=\frac{\operatorname{arctg}y_n}{y_n}\to1$ pro $y_n=\frac{2}{n^2+1}\to0$ (Heine).` },
    { t: 'Absolutní hodnota', b: String.raw`
$$|a_n|=\frac{2n^{3\alpha}}{n^2+1}d_nc_n^{\alpha}=2n^{3\alpha-2}\cdot\frac{n^2}{n^2+1}\,d_n\,c_n^\alpha,$$
kde poslední tři činitele jdou k $1$ (spojitost mocniny v bodě $1$).` },
    { t: 'Rozbor případů', b: String.raw`
<ul><li>$\alpha<\frac23$: $|a_n|\to0$, tedy $a_n\to0$ – konvergentní, a tedy i omezená.</li>
<li>$\alpha=\frac23$: $|a_n|\to2$, tedy $a_{2k}\to2$, $a_{2k+1}\to-2$. Posloupnost je omezená (konvergentní $|a_n|$ je omezená), ale nekonverguje.</li>
<li>$\alpha>\frac23$: $|a_n|\to+\infty$ – posloupnost není omezená, tedy ani konvergentní.</li></ul>` },
    { t: 'Závěr', b: String.raw`(a) omezená $\iff\alpha\le\frac23$, (b) konvergentní $\iff\alpha<\frac23$.` },
  ],
  graphs: [{
    title: 'Hraniční případ $\\alpha=2/3$: členy se střídají kolem $\\pm2$',
    x: [0, 41], y: [-2.6, 2.6],
    seq: { a: n => (n % 2 ? -1 : 1) * arctg(2 / (n * n + 1)) * Math.pow(n ** 3 + Math.log1p(-2 * Math.exp(-(n ** 3))), 2 / 3), from: 2, to: 40, label: '$a_n$, $\\alpha=2/3$' },
    hlines: [{ y: 2, label: '2' }, { y: -2, label: '−2' }],
  }],
},
{
  id: 'sbirka-limity-D1', n: 1, cat: 'posl', level: 2,
  task: String.raw`Vhodným užitím l'Hospitalova pravidla nebo Taylorova rozvoje určete limitu
$$\lim_{n\to\infty}n\left(\left(1+\frac1n\right)^n-e\right).$$`,
  answer: String.raw`$-\dfrac e2$`,
  hint: String.raw`$\left(1+\frac1n\right)^n=e^{n\log(1+1/n)}$; rozviňte $\log(1+x)=x-\frac{x^2}{2}+O(x^3)$.`,
  tags: ['Taylorův rozvoj', 'číslo e'],
  steps: [
    { t: 'Rozvoj exponentu', b: String.raw`
S $x=\frac1n$: $\;n\log\left(1+\frac1n\right)=\frac1x\left(x-\frac{x^2}2+O(x^3)\right)=1-\frac{1}{2n}+O\!\left(\frac1{n^2}\right)$.` },
    { t: 'Rozvoj exponenciály', b: String.raw`
$$\left(1+\tfrac1n\right)^n-e=e\left(e^{-\frac1{2n}+O(n^{-2})}-1\right)=e\left(-\frac1{2n}+O\!\left(\frac1{n^2}\right)\right),$$
protože $e^z-1=z+O(z^2)$ pro $z\to0$.` },
    { t: 'Závěr', b: String.raw`$$n\left(\left(1+\tfrac1n\right)^n-e\right)=e\left(-\frac12+O\!\left(\tfrac1n\right)\right)\to-\frac e2\approx-1{,}359.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $-e/2$',
    x: [0, 61], y: [-1.4, -0.6],
    seq: { a: n => n * Math.E * Math.expm1(n * Math.log1p(1 / n) - 1), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: -Math.E / 2, label: 'L = −e/2' }],
  }],
},
{
  id: 'sbirka-limity-D19', n: 19, cat: 'posl', level: 2,
  task: String.raw`Vhodným užitím l'Hospitalova pravidla nebo Taylorova rozvoje určete limitu
$$\lim_{n\to\infty}n^8\left(5-4\cos\frac1{n^2}-\sqrt{1+\frac4{n^4}}\right).$$`,
  answer: String.raw`$\dfrac{11}{6}$`,
  hint: String.raw`Substituce $y=\frac1{n^2}$: rozviňte $\cos y$ a $\sqrt{1+4y^2}$ do řádu $y^4$.`,
  tags: ['Taylorův rozvoj', 'Heineho věta'],
  steps: [
    { t: 'Substituce', b: String.raw`
S $y=\frac1{n^2}\to0$ je $n^8=y^{-4}$ a výraz je $\dfrac{5-4\cos y-\sqrt{1+4y^2}}{y^4}$. Podle Heineho věty stačí spočítat limitu funkce pro $y\to0^+$.` },
    { t: 'Taylorovy rozvoje', b: String.raw`
$$\cos y=1-\frac{y^2}{2}+\frac{y^4}{24}+O(y^6)\ \Rightarrow\ 4\cos y=4-2y^2+\frac{y^4}{6}+O(y^6),$$
$$\sqrt{1+u}=1+\frac u2-\frac{u^2}8+O(u^3),\ u=4y^2\ \Rightarrow\ \sqrt{1+4y^2}=1+2y^2-2y^4+O(y^6).$$` },
    { t: 'Dosazení', b: String.raw`
$$5-4\cos y-\sqrt{1+4y^2}=5-4+2y^2-\frac{y^4}6-1-2y^2+2y^4+O(y^6)=\frac{11}{6}y^4+O(y^6).$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}n^8\left(5-4\cos\frac1{n^2}-\sqrt{1+\frac4{n^4}}\right)=\lim_{y\to0^+}\left(\frac{11}6+O(y^2)\right)=\frac{11}{6}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $11/6$',
    x: [0, 31], y: [0.5, 1.9],
    seq: { a: n => { const y = 1 / (n * n); return (8 * sin(y / 2) ** 2 - 4 * y * y / (sqrt(1 + 4 * y * y) + 1)) / (y ** 4); }, from: 1, to: 30, label: '$a_n$' },
    hlines: [{ y: 11 / 6, label: 'L = 11/6' }],
  }],
},
{
  id: 'sbirka-limity-A2', n: 2, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\frac{2\sqrt{1+x}-3\sqrt[3]{1+x}+\cos x}{x^2}.$$`,
  answer: String.raw`$-\dfrac{5}{12}$`,
  hint: String.raw`Rozdělte čitatel na $2\left(\sqrt{1+x}-1-\frac x2\right)-3\left(\sqrt[3]{1+x}-1-\frac x3\right)+(\cos x-1)$ (konstanty i lineární členy se vyruší) a každou část vydělte $x^2$.`,
  tags: ['rozšíření odmocnin', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Rozdělení čitatele', b: String.raw`
Čitatel i jmenovatel jdou k nule. Protože $2\cdot1-3\cdot1+1=0$ a $2\cdot\frac x2-3\cdot\frac x3=0$, platí
$$2\sqrt{1+x}-3\sqrt[3]{1+x}+\cos x=2\left(\sqrt{1+x}-1-\tfrac x2\right)-3\left(\sqrt[3]{1+x}-1-\tfrac x3\right)+(\cos x-1).$$` },
    { t: 'Odmocnina druhá', b: String.raw`
S $B=1+\frac x2$: $\sqrt{1+x}-B=\dfrac{(1+x)-B^2}{\sqrt{1+x}+B}=\dfrac{-x^2/4}{\sqrt{1+x}+1+\frac x2}$, tedy
$$\frac{\sqrt{1+x}-1-\frac x2}{x^2}=\frac{-1/4}{\sqrt{1+x}+1+\frac x2}\to-\frac18.$$` },
    { t: 'Odmocnina třetí', b: String.raw`
S $A=\sqrt[3]{1+x}$, $C=1+\frac x3$: $(1+\frac x3)^3=1+x+\frac{x^2}3+\frac{x^3}{27}$, proto
$$A-C=\frac{A^3-C^3}{A^2+AC+C^2}=\frac{-\frac{x^2}{3}-\frac{x^3}{27}}{A^2+AC+C^2},\qquad\frac{A-C}{x^2}=\frac{-\frac13-\frac{x}{27}}{A^2+AC+C^2}\to\frac{-1/3}{3}=-\frac19.$$` },
    { t: 'Kosinus', b: String.raw`Známá limita $\displaystyle\lim_{x\to0}\frac{\cos x-1}{x^2}=-\frac12$.` },
    { t: 'Závěr', b: String.raw`Aritmetika limit:
$$\lim_{x\to0}\frac{2\sqrt{1+x}-3\sqrt[3]{1+x}+\cos x}{x^2}=2\left(-\frac18\right)-3\left(-\frac19\right)-\frac12=-\frac14+\frac13-\frac12=-\frac5{12}.$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac{2\\sqrt{1+x}-3\\sqrt[3]{1+x}+\\cos x}{x^2}$',
    x: [-0.95, 2], y: [-0.5, 0],
    fns: [{ f: x => (2 * sqrt(1 + x) - 3 * cbrt(1 + x) + cos(x)) / (x * x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -5 / 12, label: 'L = −5/12' }],
    points: [{ x: 0, y: -5 / 12, open: true }],
  }],
},
{
  id: 'sbirka-limity-A4', n: 4, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0^+}\left(\frac{1+\operatorname{tg}x}{1+\sin x}\right)^{1/x^3}.$$`,
  answer: String.raw`$\sqrt e$`,
  hint: String.raw`Typ $1^\infty$. Základ $=1+y$, $y=\frac{\operatorname{tg}x-\sin x}{1+\sin x}$, a $\operatorname{tg}x-\sin x=\operatorname{tg}x\,(1-\cos x)$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`
$$\frac{1+\operatorname{tg}x}{1+\sin x}=1+y(x),\qquad y(x)=\frac{\operatorname{tg}x-\sin x}{1+\sin x}=\frac{\operatorname{tg}x\,(1-\cos x)}{1+\sin x}.$$
Pro $x\in(0,\frac\pi2)$ je $y(x)>0$, $y(x)\to0$. Funkce je rovna $\exp\left(\frac{\log(1+y)}{x^3}\right)$.` },
    { t: 'Rozklad exponentu', b: String.raw`
$$\frac{\log(1+y)}{x^3}=\frac{\log(1+y)}{y}\cdot\frac{\operatorname{tg}x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac1{1+\sin x}.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul><li>$\frac{\log(1+y)}{y}\to1$ podle <b>VOLSF</b>: vnější $\lim_{t\to0}\frac{\log(1+t)}{t}=1$, vnitřní $y(x)\to0$ a $y(x)\ne0$ na $P^+(0,\frac\pi2)$.</li>
<li>$\frac{\operatorname{tg}x}{x}\to1$, $\frac{1-\cos x}{x^2}\to\frac12$ (známé limity), $\frac1{1+\sin x}\to1$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Exponent $\to\frac12$, ze spojitosti $\exp$:
$$\lim_{x\to0^+}\left(\frac{1+\operatorname{tg}x}{1+\sin x}\right)^{1/x^3}=e^{1/2}=\sqrt e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in(0;1{,}2)$',
    x: [0, 1.2], y: [1.3, 1.7],
    fns: [{ f: x => Math.pow((1 + tg(x)) / (1 + sin(x)), 1 / x ** 3), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.sqrt(Math.E), label: 'L = √e' }],
    points: [{ x: 0, y: Math.sqrt(Math.E), open: true }],
  }],
},
{
  id: 'sbirka-limity-A8', n: 8, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0^+}\frac{e^x+\frac{2\log(\cos x)}{x^2}}{\sqrt x}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Čitatel jde k $1+2\cdot(-\frac12)=0$. Zjistěte, jak rychle: $e^x-1\approx x$ a $1+\frac{2\log\cos x}{x^2}\approx-\frac{x^2}6$.`,
  tags: ['Taylorův rozvoj', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Typ limity', b: String.raw`
$\frac{\log\cos x}{x^2}=\frac{\log(1+(\cos x-1))}{\cos x-1}\cdot\frac{\cos x-1}{x^2}\to1\cdot\left(-\frac12\right)$ (VOLSF), tedy čitatel $\to1-1=0$ a jde o typ $\frac00$.` },
    { t: 'Rozdělení', b: String.raw`
$$\frac{e^x+\frac{2\log\cos x}{x^2}}{\sqrt x}=\sqrt x\cdot\frac{e^x-1}{x}+\frac{x^2+2\log\cos x}{x^{5/2}}.$$
První sčítanec $\to0\cdot1=0$.` },
    { t: 'Taylorův rozvoj $\\log\\cos x$', b: String.raw`
$\cos x=1-\frac{x^2}2+\frac{x^4}{24}+O(x^6)$ a $\log(1+u)=u-\frac{u^2}2+O(u^3)$ s $u=\cos x-1=-\frac{x^2}{2}+\frac{x^4}{24}+O(x^6)$:
$$\log\cos x=-\frac{x^2}{2}+\frac{x^4}{24}-\frac{x^4}{8}+O(x^6)=-\frac{x^2}{2}-\frac{x^4}{12}+O(x^6).$$
Tedy $x^2+2\log\cos x=-\frac{x^4}{6}+O(x^6)$.` },
    { t: 'Druhý sčítanec', b: String.raw`$$\frac{x^2+2\log\cos x}{x^{5/2}}=x^{3/2}\left(-\frac16+O(x^2)\right)\to0.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0^+}\frac{e^x+\frac{2\log(\cos x)}{x^2}}{\sqrt x}=0+0=0.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in(0;1{,}4)$',
    x: [0, 1.4], y: [-0.05, 1.8],
    fns: [{ f: x => (exp(x) + 2 * log(cos(x)) / (x * x)) / sqrt(x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 0, label: 'L = 0' }],
    points: [{ x: 0, y: 0, open: true }],
  }],
},
{
  id: 'sbirka-limity-A9', n: 9, cat: 'fce', level: 3,
  task: String.raw`Pro která $\alpha\in\mathbb R$ existuje vlastní limita
$$\lim_{x\to0^+}\frac{\log\left(\sqrt{1+x^2}-x^\alpha\right)}{x^\alpha}\ ?$$`,
  answer: String.raw`Pro $\alpha\in(0,2]$ (pro $\alpha\in(0,2)$ je limita $-1$, pro $\alpha=2$ je $-\frac12$).`,
  hint: String.raw`Pro $\alpha>0$ zapište argument logaritmu jako $1+u$ s $u=\sqrt{1+x^2}-1-x^\alpha$ a porovnejte $\sqrt{1+x^2}-1\approx\frac{x^2}2$ s $x^\alpha$. Případy $\alpha\le0$ rozeberte zvlášť.`,
  tags: ['parametr', 'VOLSF', 'rozšíření odmocnin'],
  steps: [
    { t: 'Případ $\\alpha<0$', b: String.raw`$x^\alpha\to+\infty$, tedy $\sqrt{1+x^2}-x^\alpha<0$ na nějakém $P^+(0,\delta)$ a logaritmus není definován – limita nemá smysl.` },
    { t: 'Případ $\\alpha=0$', b: String.raw`Výraz je $\log\left(\sqrt{1+x^2}-1\right)$ a $\sqrt{1+x^2}-1\to0^+$, tedy limita je $-\infty$ – není vlastní.` },
    { t: 'Případ $\\alpha>0$: přepis', b: String.raw`
Označme $u(x)=\sqrt{1+x^2}-1-x^\alpha\to0$. Protože $\sqrt{1+x^2}-1=\frac{x^2}{\sqrt{1+x^2}+1}$,
$$\frac{u(x)}{x^\alpha}=\frac{x^{2-\alpha}}{\sqrt{1+x^2}+1}-1.$$
Na malém $P^+(0)$ je $u(x)\neq0$ (viz limity níže, které jsou nenulové), takže podle <b>VOLSF</b> $\frac{\log(1+u)}{u}\to1$ a
$$\frac{\log(1+u)}{x^\alpha}=\frac{\log(1+u)}{u}\cdot\frac{u}{x^\alpha}.$$` },
    { t: 'Limita $u/x^\\alpha$', b: String.raw`
<ul><li>$0<\alpha<2$: $x^{2-\alpha}\to0$, tedy $\frac{u}{x^\alpha}\to-1$, limita $=-1$.</li>
<li>$\alpha=2$: $\frac{u}{x^2}\to\frac12-1=-\frac12$, limita $=-\frac12$.</li>
<li>$\alpha>2$: $x^{2-\alpha}\to+\infty$, limita $=+\infty$ (pro $u>0$ je logaritmus kladný).</li></ul>` },
    { t: 'Závěr', b: String.raw`Vlastní limita existuje právě pro $\alpha\in(0,2]$.` },
  ],
  graphs: [{
    title: 'Volby $\\alpha=1$ (limita $-1$), $\\alpha=2$ (limita $-1/2$) a $\\alpha=3$ (limita $+\\infty$)',
    x: [0, 1], y: [-1.5, 1.5],
    fns: [
      { f: x => log(sqrt(1 + x * x) - x) / x, label: '$\\alpha=1$', plain: 'α=1' },
      { f: x => log(sqrt(1 + x * x) - x * x) / (x * x), label: '$\\alpha=2$', plain: 'α=2' },
      { f: x => log(sqrt(1 + x * x) - x ** 3) / x ** 3, label: '$\\alpha=3$', plain: 'α=3', dash: true },
    ],
    hlines: [{ y: -1, label: '−1' }, { y: -0.5, label: '−1/2' }],
  }],
},
{
  id: 'sbirka-limity-A11', n: 11, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to2}\frac{2^{2^x}-2^{x^2}}{2^x-x^2}.$$`,
  answer: String.raw`$16\log2$`,
  hint: String.raw`Vytkněte $2^{x^2}$ a použijte VOLSF s vnitřní funkcí $z=2^x-x^2\to0$.`,
  tags: ['VOLSF', 'exponenciála', 'typ 0/0'],
  steps: [
    { t: 'Typ limity', b: String.raw`V bodě $2$: $2^{2^2}-2^{4}=0$ a $2^2-2^2=0$ – typ $\frac00$.` },
    { t: 'Úprava', b: String.raw`Označme $z(x)=2^x-x^2$. Pak
$$\frac{2^{2^x}-2^{x^2}}{2^x-x^2}=2^{x^2}\cdot\frac{2^{z(x)}-1}{z(x)}.$$` },
    { t: 'VOLSF', b: String.raw`
Vnější funkce: $\lim_{z\to0}\frac{2^z-1}{z}=\log2$. Vnitřní: $z(x)\to0$ pro $x\to2$ a $z(x)\neq0$ na $P(2,1)$ – rovnice $2^x=x^2$ má na $(1,3)$ jediné řešení $x=2$ (další kořeny jsou $4$ a záporný kořen $\approx-0{,}77$). Podle věty o limitě složené funkce je $\frac{2^{z(x)}-1}{z(x)}\to\log2$.` },
    { t: 'Závěr', b: String.raw`$2^{x^2}\to2^4=16$ (spojitost), tedy
$$\lim_{x\to2}\frac{2^{2^x}-2^{x^2}}{2^x-x^2}=16\log2\approx11{,}09.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $2$',
    x: [1.3, 2.7], y: [0, 25],
    fns: [{ f: x => (Math.pow(2, Math.pow(2, x)) - Math.pow(2, x * x)) / (Math.pow(2, x) - x * x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 16 * Math.LN2, label: 'L = 16 ln 2' }],
    points: [{ x: 2, y: 16 * Math.LN2, open: true }],
  }],
},
{
  id: 'sbirka-limity-A15', n: 15, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0^+}\left(1-\sqrt{\arcsin x}\right)^{\frac{1}{\sqrt[4]{1-\cos x}}}.$$`,
  answer: String.raw`$e^{-\sqrt[4]2}$`,
  hint: String.raw`Typ $1^\infty$; $\sqrt{\arcsin x}\approx\sqrt x$ a $\sqrt[4]{1-\cos x}\approx\sqrt[4]{x^2/2}=\frac{\sqrt x}{\sqrt[4]2}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`
Označme $y(x)=\sqrt{\arcsin x}\to0^+$. Pro malé $x>0$ je $0< y<1$ a
$$f(x)=\exp\left(\frac{\log(1-y)}{\sqrt[4]{1-\cos x}}\right)=\exp\left(-\frac{\log(1-y)}{-y}\cdot\frac{y}{\sqrt[4]{1-\cos x}}\right).$$` },
    { t: 'Logaritmus', b: String.raw`$\frac{\log(1-y)}{-y}\to1$ podle VOLSF (vnější $\frac{\log(1+t)}{t}\to1$, vnitřní $-y(x)\to0$, $-y(x)\ne0$ na $P^+(0,1)$).` },
    { t: 'Poměr odmocnin', b: String.raw`
$$\frac{y}{\sqrt[4]{1-\cos x}}=\frac{\sqrt{\arcsin x}}{\sqrt[4]{1-\cos x}}=\sqrt{\frac{\arcsin x}{x}}\cdot\sqrt[4]{\frac{x^2}{1-\cos x}}\to\sqrt1\cdot\sqrt[4]{2}=\sqrt[4]2,$$
podle známých limit $\frac{\arcsin x}{x}\to1$, $\frac{1-\cos x}{x^2}\to\frac12$ a spojitosti odmocnin.` },
    { t: 'Závěr', b: String.raw`Exponent $\to-\sqrt[4]2$, ze spojitosti $\exp$:
$$\lim_{x\to0^+}\left(1-\sqrt{\arcsin x}\right)^{\frac1{\sqrt[4]{1-\cos x}}}=e^{-\sqrt[4]2}\approx0{,}3045.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in(0;0{,}8)$ (pro $x\\ge\\sin1$ je základ záporný)',
    x: [0, 0.8], y: [0, 0.4],
    fns: [{ f: x => Math.pow(1 - sqrt(arcsin(x)), 1 / Math.pow(1 - cos(x), 0.25)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-Math.pow(2, 0.25)), label: 'L = e^{−⁴√2}' }],
    points: [{ x: 0, y: Math.exp(-Math.pow(2, 0.25)), open: true }],
  }],
},
{
  id: 'sbirka-limity-A20', n: 20, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to+\infty}\left(\frac{2\sqrt{x+1}+\sqrt x}{\sqrt{x+15}+2\sqrt x}\right)^x.$$`,
  answer: String.raw`$e^{-13/6}$`,
  hint: String.raw`Typ $1^\infty$. Spočtěte $x\left(\frac ND-1\right)=x\frac{N-D}{D}$; rozdíl $N-D$ obsahuje rozdíly odmocnin, které rozšíříte.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'limita v nekonečnu'],
  steps: [
    { t: 'Typ', b: String.raw`Označme $N=2\sqrt{x+1}+\sqrt x$, $D=\sqrt{x+15}+2\sqrt x$. Po vydělení $\sqrt x$: $\frac ND\to\frac33=1$, exponent $\to\infty$: typ $1^\infty$.` },
    { t: 'Rozdíl $N-D$', b: String.raw`
$$N-D=2\left(\sqrt{x+1}-\sqrt x\right)-\left(\sqrt{x+15}-\sqrt x\right)=\frac{2}{\sqrt{x+1}+\sqrt x}-\frac{15}{\sqrt{x+15}+\sqrt x}.$$
Tedy
$$\sqrt x\,(N-D)=\frac2{\sqrt{1+\frac1x}+1}-\frac{15}{\sqrt{1+\frac{15}x}+1}\to1-\frac{15}2=-\frac{13}{2}.$$` },
    { t: 'Exponent', b: String.raw`S $y(x)=\frac{N-D}{D}\to0$:
$$x\,y(x)=\sqrt x\,(N-D)\cdot\frac{\sqrt x}{D}=\sqrt x\,(N-D)\cdot\frac{1}{\sqrt{1+\frac{15}x}+2}\to-\frac{13}2\cdot\frac13=-\frac{13}{6}.$$
Funkce $=\exp\left(x\,y\cdot\frac{\log(1+y)}{y}\right)$ a $\frac{\log(1+y)}{y}\to1$ (VOLSF; $y(x)\neq0$ pro velká $x$, protože $x\,y(x)\to-\frac{13}6\neq0$).` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}\left(\frac{2\sqrt{x+1}+\sqrt x}{\sqrt{x+15}+2\sqrt x}\right)^x=e^{-13/6}\approx0{,}1146.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in[0;300]$',
    x: [0, 300], y: [0, 1.05],
    fns: [{ f: x => Math.pow((2 * sqrt(x + 1) + sqrt(x)) / (sqrt(x + 15) + 2 * sqrt(x)), x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-13 / 6), label: 'L = e^{−13/6}' }],
  }],
},
{
  id: 'sbirka-limity-A26', n: 26, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\left(\frac{2-2\cos x}{\sin(x^2)}\right)^{1/x^2}.$$`,
  answer: String.raw`$e^{-1/12}$`,
  hint: String.raw`Typ $1^\infty$; potřebujete rozvoj $2-2\cos x=x^2-\frac{x^4}{12}+O(x^6)$ a $\sin(x^2)=x^2+O(x^6)$.`,
  tags: ['typ 1^∞', 'Taylorův rozvoj'],
  steps: [
    { t: 'Typ', b: String.raw`$\frac{2-2\cos x}{\sin x^2}=\frac{2(1-\cos x)}{x^2}\cdot\frac{x^2}{\sin x^2}\to2\cdot\frac12\cdot1=1$, exponent $\to+\infty$: typ $1^\infty$.` },
    { t: 'Přepis', b: String.raw`
$$\frac{2-2\cos x}{\sin(x^2)}=1+y(x),\qquad y(x)=\frac{2-2\cos x-\sin(x^2)}{\sin(x^2)},$$
funkce $=\exp\left(\frac{\log(1+y)}{y}\cdot\frac{y}{x^2}\right)$.` },
    { t: 'Taylorovy rozvoje', b: String.raw`
$$2-2\cos x=x^2-\frac{x^4}{12}+O(x^6),\qquad\sin(x^2)=x^2-\frac{x^6}{6}+O(x^{10}).$$
Tedy $2-2\cos x-\sin(x^2)=-\frac{x^4}{12}+O(x^6)$ a
$$\frac{y}{x^2}=\frac{-\frac{x^4}{12}+O(x^6)}{x^2\sin(x^2)}=\frac{-\frac1{12}+O(x^2)}{\frac{\sin x^2}{x^2}}\to-\frac1{12}.$$` },
    { t: 'Závěr', b: String.raw`$y(x)\neq0$ na malém prstencovém okolí (z rozvoje), $\frac{\log(1+y)}{y}\to1$ (VOLSF), tedy
$$\lim_{x\to0}\left(\frac{2-2\cos x}{\sin(x^2)}\right)^{1/x^2}=e^{-1/12}\approx0{,}9200.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.2, 1.2], y: [0.85, 1.25],
    fns: [{ f: x => Math.pow((2 - 2 * cos(x)) / sin(x * x), 1 / (x * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-1 / 12), label: 'L = e^{−1/12}' }],
    points: [{ x: 0, y: Math.exp(-1 / 12), open: true }],
  }],
},
{
  id: 'sbirka-limity-A29', n: 29, cat: 'fce', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to\frac{3\pi}{2}}\frac{\sin(\sin(\cos x))\,\cos x}{\cos\left(\frac\pi2\sin x\right)}.$$`,
  answer: String.raw`$\dfrac4\pi$`,
  hint: String.raw`Substituce $t=x-\frac{3\pi}2$: $\cos x=\sin t$, $\sin x=-\cos t$ a $\cos\left(\frac\pi2\cos t\right)=\sin\left(\frac\pi2(1-\cos t)\right)$.`,
  tags: ['substituce', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Substituce', b: String.raw`
S $t=x-\frac{3\pi}2\to0$: $\cos x=\sin t$, $\sin x=-\cos t$ a (sudost kosinu)
$$\cos\left(\tfrac\pi2\sin x\right)=\cos\left(\tfrac\pi2\cos t\right)=\sin\left(\tfrac\pi2-\tfrac\pi2\cos t\right)=\sin\left(\tfrac\pi2(1-\cos t)\right).$$
Zkoumáme $\displaystyle g(t)=\frac{\sin(\sin(\sin t))\sin t}{\sin\left(\frac\pi2(1-\cos t)\right)}$ pro $t\to0$ (typ $\frac00$).` },
    { t: 'Rozklad', b: String.raw`
Pro malé $t\neq0$:
$$g(t)=\frac{\sin(\sin(\sin t))}{\sin(\sin t)}\cdot\frac{\sin(\sin t)}{\sin t}\cdot\frac{\sin^2t}{t^2}\cdot\frac{t^2}{1-\cos t}\cdot\frac{\frac\pi2(1-\cos t)}{\sin\left(\frac\pi2(1-\cos t)\right)}\cdot\frac2\pi.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul><li>První dva zlomky $\to1$ podle VOLSF s vnější $\frac{\sin s}{s}\to1$; vnitřní funkce $\sin(\sin t)$, resp. $\sin t$, jdou k $0$ a jsou nenulové na $P(0,1)$.</li>
<li>$\frac{\sin^2t}{t^2}\to1$, $\frac{t^2}{1-\cos t}\to2$.</li>
<li>Pátý zlomek $\to1$ (VOLSF, vnitřní $\frac\pi2(1-\cos t)\to0$ a je nenulová na $P(0,1)$).</li></ul>` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to\frac{3\pi}2}\frac{\sin(\sin(\cos x))\cos x}{\cos\left(\frac\pi2\sin x\right)}=1\cdot1\cdot1\cdot2\cdot1\cdot\frac2\pi=\frac4\pi\approx1{,}273.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $3\\pi/2$',
    x: [3.3, 6.4], y: [0, 1.5],
    fns: [{ f: x => sin(sin(cos(x))) * cos(x) / cos(PI / 2 * sin(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 4 / Math.PI, label: 'L = 4/π' }],
    points: [{ x: 1.5 * Math.PI, y: 4 / Math.PI, open: true }],
  }],
},
{
  id: 'sbirka-limity-A31', n: 31, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to+\infty}\left[(x+2)\log(x+1)-(x+3)\log(x+2)+\log x\right].$$`,
  answer: String.raw`$-1$`,
  hint: String.raw`Přeskupte: $(x+2)\left[\log(x+1)-\log(x+2)\right]+\log\frac{x}{x+2}$.`,
  tags: ['logaritmus', 'typ ∞−∞', 'VOLSF'],
  steps: [
    { t: 'Přeskupení', b: String.raw`
Jednotlivé členy jdou k $\pm\infty$ (typ $\infty-\infty$). Rozepíšeme $(x+3)\log(x+2)=(x+2)\log(x+2)+\log(x+2)$:
$$f(x)=(x+2)\log\frac{x+1}{x+2}+\log\frac{x}{x+2}=(x+2)\log\left(1-\frac1{x+2}\right)+\log\frac{x}{x+2}.$$` },
    { t: 'První sčítanec', b: String.raw`
S $y=-\frac1{x+2}\to0$, $y\ne0$:
$$(x+2)\log\left(1-\tfrac1{x+2}\right)=-\frac{\log(1+y)}{y}\to-1\quad\text{(VOLSF)}.$$` },
    { t: 'Druhý sčítanec', b: String.raw`$\frac{x}{x+2}\to1$ a $\log$ je spojitý v $1$, tedy $\log\frac{x}{x+2}\to0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}f(x)=-1+0=-1.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in(0;40]$',
    x: [0, 40], y: [-4.5, 0],
    fns: [{ f: x => (x + 2) * log(x + 1) - (x + 3) * log(x + 2) + log(x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -1, label: 'L = −1' }],
  }],
},
{
  id: 'sbirka-limity-A32', n: 32, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu v závislosti na parametru:
$$\lim_{x\to\frac\pi4}\frac{\sin\left(\pi\left(x-\frac\pi4\right)\right)}{\cos2x}\cdot\left(x-\frac\pi4\right)^k,\qquad k\in\mathbb Z.$$`,
  answer: String.raw`$0$ pro $k>0$; $-\frac\pi2$ pro $k=0$; $-\infty$ pro $k<0$ sudé; neexistuje pro $k<0$ liché.`,
  hint: String.raw`Substituce $t=x-\frac\pi4$: $\cos2x=-\sin2t$. Zlomek má limitu $-\frac\pi2$, zbytek rozhoduje $t^k$.`,
  tags: ['parametr', 'substituce', 'jednostranné limity'],
  steps: [
    { t: 'Substituce', b: String.raw`
$t=x-\frac\pi4\to0$, $\cos2x=\cos\left(2t+\frac\pi2\right)=-\sin2t$. Zkoumáme $g(t)\,t^k$, kde
$$g(t)=\frac{\sin\pi t}{-\sin2t}=-\frac\pi2\cdot\frac{\sin\pi t}{\pi t}\cdot\frac{2t}{\sin2t}\to-\frac\pi2.$$` },
    { t: 'Případ $k>0$', b: String.raw`$t^k\to0$, tedy limita $=-\frac\pi2\cdot0=0$.` },
    { t: 'Případ $k=0$', b: String.raw`Limita je $-\frac\pi2$.` },
    { t: 'Případ $k<0$', b: String.raw`
$t^k=\frac{1}{t^{|k|}}$.
<ul><li>$k$ sudé: $t^{|k|}\to0^+$, tedy $t^k\to+\infty$ a $g(t)t^k\to-\frac\pi2\cdot(+\infty)=-\infty$.</li>
<li>$k$ liché: $t^k\to+\infty$ pro $t\to0^+$ a $\to-\infty$ pro $t\to0^-$. Jednostranné limity jsou $-\infty$ a $+\infty$, oboustranná limita <b>neexistuje</b>.</li></ul>` },
    { t: 'Závěr', b: String.raw`$0$ ($k>0$), $-\frac\pi2$ ($k=0$), $-\infty$ ($k<0$ sudé), neexistuje ($k<0$ liché).` },
  ],
  graphs: [{
    title: 'Volby $k=0$ (limita $-\\pi/2$), $k=1$ (limita $0$) a $k=-1$ (limita neexistuje)',
    x: [0.2, 1.37], y: [-5, 5],
    fns: [
      { f: x => sin(PI * (x - PI / 4)) / cos(2 * x), label: '$k=0$', plain: 'k=0' },
      { f: x => sin(PI * (x - PI / 4)) / cos(2 * x) * (x - PI / 4), label: '$k=1$', plain: 'k=1' },
      { f: x => sin(PI * (x - PI / 4)) / cos(2 * x) / (x - PI / 4), label: '$k=-1$', plain: 'k=−1', dash: true },
    ],
    hlines: [{ y: -Math.PI / 2, label: '−π/2' }],
    points: [{ x: PI / 4, y: -Math.PI / 2, open: true }, { x: PI / 4, y: 0, open: true }],
  }],
},
{
  id: 'sbirka-limity-A33', n: 33, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\left(2e^{\frac{4x}{x+1}}-1\right)^{\frac{x^2+1}{3x}}.$$`,
  answer: String.raw`$e^{8/3}$`,
  hint: String.raw`Typ $1^\infty$: základ $=1+y$, $y=2\left(e^{z}-1\right)$ se $z=\frac{4x}{x+1}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Typ a přepis', b: String.raw`
Se $z(x)=\frac{4x}{x+1}\to0$ je základ $1+y$, $y=2(e^{z}-1)\to0$; exponent $\frac{x^2+1}{3x}\to\pm\infty$. Funkce je
$$\exp\left(\frac{\log(1+y)}{y}\cdot y\cdot\frac{x^2+1}{3x}\right).$$
($y\neq0$ pro $x\neq0$, protože $z\neq0$.)` },
    { t: 'Součin $y\\cdot$exponent', b: String.raw`
$$y\cdot\frac{x^2+1}{3x}=2\cdot\frac{e^z-1}{z}\cdot\frac{4x}{x+1}\cdot\frac{x^2+1}{3x}=2\cdot\frac{e^z-1}{z}\cdot\frac{4(x^2+1)}{3(x+1)}\to2\cdot1\cdot\frac43=\frac83$$
(VOLSF pro $\frac{e^z-1}{z}$: $z(x)\to0$, $z(x)\ne0$ na $P(0,1)$).` },
    { t: 'Závěr', b: String.raw`$\frac{\log(1+y)}{y}\to1$, exponent $\to\frac83$, tedy (oboustranně)
$$\lim_{x\to0}\left(2e^{\frac{4x}{x+1}}-1\right)^{\frac{x^2+1}{3x}}=e^{8/3}\approx14{,}39.$$` },
  ],
  graphs: [{
    title: 'Graf funkce (definována pro $x>-0{,}148$, kde je základ kladný)',
    x: [-0.14, 1], y: [0, 30],
    fns: [{ f: x => Math.pow(2 * exp(4 * x / (x + 1)) - 1, (x * x + 1) / (3 * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(8 / 3), label: 'L = e^{8/3}' }],
    points: [{ x: 0, y: Math.exp(8 / 3), open: true }],
  }],
},
{
  id: 'sbirka-limity-A38', n: 38, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to1}\frac{(x-1)^2}{\log\left(\cos(\pi2^x)\right)}.$$`,
  answer: String.raw`$-\dfrac{1}{2\pi^2\log^22}$`,
  hint: String.raw`$\cos(\pi2^x)=\cos u$ s $u=\pi2^x-2\pi=2\pi(2^{x-1}-1)\to0$. Pak $\log\cos u\approx\cos u-1\approx-\frac{u^2}2$.`,
  tags: ['VOLSF', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Substituce', b: String.raw`
Položme $u(x)=\pi2^x-2\pi=2\pi\left(2^{x-1}-1\right)\to0$. Díky periodicitě $\cos(\pi2^x)=\cos u$. Pro $x\neq1$ blízko $1$ je $0<|u|<\frac\pi2$, tedy $\cos u\in(0,1)$.` },
    { t: 'Rozklad', b: String.raw`
$$\frac{(x-1)^2}{\log\cos u}=\frac{\cos u-1}{\log\left(1+(\cos u-1)\right)}\cdot\frac{u^2}{\cos u-1}\cdot\frac{(x-1)^2}{u^2}.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul><li>První zlomek $\to1$ (VOLSF, vnitřní $\cos u-1\to0$, $\ne0$).</li>
<li>Druhý $\to-2$ (VOLSF a $\frac{1-\cos u}{u^2}\to\frac12$, $u\ne0$).</li>
<li>$\frac{u}{x-1}=2\pi\cdot\frac{2^{x-1}-1}{x-1}\to2\pi\log2$, tedy třetí $\to\frac1{4\pi^2\log^22}$.</li></ul>` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to1}\frac{(x-1)^2}{\log\cos(\pi2^x)}=1\cdot(-2)\cdot\frac{1}{4\pi^2\log^22}=-\frac{1}{2\pi^2\log^22}\approx-0{,}1054.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $1$',
    x: [0.6, 1.3], y: [-0.15, 0],
    fns: [{ f: x => (x - 1) ** 2 / log(cos(PI * Math.pow(2, x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -1 / (2 * Math.PI ** 2 * Math.LN2 ** 2), label: 'L ≈ −0,1054' }],
    points: [{ x: 1, y: -1 / (2 * Math.PI ** 2 * Math.LN2 ** 2), open: true }],
  }],
},
{
  id: 'sbirka-limity-A49', n: 49, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to+\infty}\frac{\log(x^3-\operatorname{arctg}x)}{\log(x^2+\operatorname{arctg}x)}.$$`,
  answer: String.raw`$\dfrac32$`,
  hint: String.raw`Z argumentů logaritmů vytkněte $x^3$, resp. $x^2$, a pak čitatel i jmenovatel vydělte $\log x$.`,
  tags: ['logaritmus', 'limita v nekonečnu', 'aritmetika limit'],
  steps: [
    { t: 'Vytknutí', b: String.raw`
$$\log(x^3-\operatorname{arctg}x)=3\log x+\log\left(1-\frac{\operatorname{arctg}x}{x^3}\right),\qquad\log(x^2+\operatorname{arctg}x)=2\log x+\log\left(1+\frac{\operatorname{arctg}x}{x^2}\right).$$` },
    { t: 'Dělení $\\log x$', b: String.raw`
$$f(x)=\frac{3+\frac{1}{\log x}\log\left(1-\frac{\operatorname{arctg}x}{x^3}\right)}{2+\frac1{\log x}\log\left(1+\frac{\operatorname{arctg}x}{x^2}\right)}.$$
$\operatorname{arctg}$ je omezený, tedy $\frac{\operatorname{arctg}x}{x^3}\to0$, $\frac{\operatorname{arctg}x}{x^2}\to0$; logaritmy $\to\log1=0$ a $\frac1{\log x}\to0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}f(x)=\frac{3+0}{2+0}=\frac32.$$` },
  ],
  note: 'Sbírka uvádí výsledek $-1/6$, což je zjevně chyba (posun ve výsledcích); správně je $3/2$ – ověřeno numericky ($f(10^{20})\\approx1{,}5$).',
  graphs: [{
    title: 'Graf funkce pro $x\\in[1{,}5;\\,300]$ (konvergence je pomalá)',
    x: [1.5, 300], y: [0.7, 1.6],
    fns: [{ f: x => log(x ** 3 - arctg(x)) / log(x * x + arctg(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 1.5, label: 'L = 3/2' }],
  }],
},
{
  id: 'sbirka-limity-A76', n: 76, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\frac{\sqrt{e^{(x^6)}-1}}{x\log(\cos x)}.$$`,
  answer: String.raw`Limita neexistuje: zprava $-2$, zleva $2$.`,
  hint: String.raw`$\sqrt{x^6}=|x|^3$, ne $x^3$! Spočtěte jednostranné limity.`,
  tags: ['jednostranné limity', 'absolutní hodnota', 'známé limity'],
  steps: [
    { t: 'Rozklad', b: String.raw`
Pro $x\neq0$ blízko $0$:
$$\frac{\sqrt{e^{x^6}-1}}{x\log\cos x}=\sqrt{\frac{e^{x^6}-1}{x^6}}\cdot\frac{\sqrt{x^6}}{x\cdot x^2}\cdot\frac{x^2}{\log\cos x}=\sqrt{\frac{e^{x^6}-1}{x^6}}\cdot\frac{|x|^3}{x^3}\cdot\frac{x^2}{\log\cos x}.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul><li>$\frac{e^{x^6}-1}{x^6}\to1$ (VOLSF), odmocnina je spojitá $\Rightarrow\to1$.</li>
<li>$\frac{\log\cos x}{x^2}=\frac{\log(1+(\cos x-1))}{\cos x-1}\cdot\frac{\cos x-1}{x^2}\to-\frac12$, tedy $\frac{x^2}{\log\cos x}\to-2$.</li>
<li>$\frac{|x|^3}{x^3}=\operatorname{sgn}x$: zprava $1$, zleva $-1$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Limita zprava $=1\cdot1\cdot(-2)=-2$, limita zleva $=1\cdot(-1)\cdot(-2)=2$. Jednostranné limity se liší, <b>limita neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce: zleva $\\to2$, zprava $\\to-2$',
    x: [-1.2, 1.2], y: [-3, 3],
    fns: [{ f: x => sqrt(exp(x ** 6) - 1) / (x * log(cos(x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 2, label: '2' }, { y: -2, label: '−2' }],
    points: [{ x: 0, y: 2, open: true }, { x: 0, y: -2, open: true }],
  }],
},
{
  id: 'sbirka-limity-A88', n: 88, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to\frac{3\pi}2}\left(4x^2-9\pi^2\right)\cdot\frac{\cos x}{1+\sin x}.$$`,
  answer: String.raw`$24\pi$`,
  hint: String.raw`Substituce $t=x-\frac{3\pi}2$: $\cos x=\sin t$, $1+\sin x=1-\cos t$, $4x^2-9\pi^2=(2x-3\pi)(2x+3\pi)$.`,
  tags: ['substituce', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Substituce', b: String.raw`
$t=x-\frac{3\pi}2\to0$: $\cos x=\sin t$, $\sin x=-\cos t$, $4x^2-9\pi^2=(2x-3\pi)(2x+3\pi)=2t\,(2t+6\pi)$.` },
    { t: 'Rozklad', b: String.raw`
$$g(t)=2t(2t+6\pi)\frac{\sin t}{1-\cos t}=2(2t+6\pi)\cdot\frac{\sin t}{t}\cdot\frac{t^2}{1-\cos t}.$$` },
    { t: 'Závěr', b: String.raw`Ze známých limit $\frac{\sin t}t\to1$, $\frac{t^2}{1-\cos t}\to2$:
$$\lim_{x\to\frac{3\pi}2}(4x^2-9\pi^2)\frac{\cos x}{1+\sin x}=2\cdot6\pi\cdot1\cdot2=24\pi\approx75{,}40.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $3\\pi/2$',
    x: [3.5, 6.2], y: [50, 85],
    fns: [{ f: x => (4 * x * x - 9 * PI * PI) * cos(x) / (1 + sin(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 24 * Math.PI, label: 'L = 24π' }],
    points: [{ x: 1.5 * Math.PI, y: 24 * Math.PI, open: true }],
  }],
},
{
  id: 'sbirka-limity-A97', n: 97, cat: 'fce', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to+\infty}x\left(2^{\left(\sqrt{x^2+x+1}-\sqrt{x^2+x}\right)}-2^{1/x}\right).$$`,
  answer: String.raw`$-\dfrac{\log2}{2}$`,
  hint: String.raw`Vytkněte $2^{1/x}$ a použijte $\frac{2^z-1}{z}\to\log2$ se $z=a(x)-\frac1x$, kde $a(x)=\sqrt{x^2+x+1}-\sqrt{x^2+x}\approx\frac1{2x}$.`,
  tags: ['exponenciála', 'rozšíření odmocnin', 'VOLSF', 'limita v nekonečnu'],
  steps: [
    { t: 'Exponent', b: String.raw`
$$a(x)=\sqrt{x^2+x+1}-\sqrt{x^2+x}=\frac{1}{\sqrt{x^2+x+1}+\sqrt{x^2+x}},\qquad x\,a(x)=\frac{1}{\sqrt{1+\frac1x+\frac1{x^2}}+\sqrt{1+\frac1x}}\to\frac12.$$` },
    { t: 'Vytknutí', b: String.raw`
S $z(x)=a(x)-\frac1x$:
$$f(x)=x\,2^{1/x}\left(2^{z(x)}-1\right)=2^{1/x}\cdot\frac{2^{z(x)}-1}{z(x)}\cdot x\,z(x).$$
$x\,z(x)=x\,a(x)-1\to-\frac12$; zejména $z(x)\ne0$ pro velká $x$ a $z(x)\to0$.` },
    { t: 'Dílčí limity', b: String.raw`$2^{1/x}\to1$ (spojitost), $\frac{2^{z}-1}{z}\to\log2$ (VOLSF).` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}f(x)=1\cdot\log2\cdot\left(-\frac12\right)=-\frac{\log2}{2}\approx-0{,}347.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in[0{,}5;\\,60]$',
    x: [0.5, 60], y: [-1.4, 0],
    fns: [{ f: x => x * (Math.pow(2, 1 / (sqrt(x * x + x + 1) + sqrt(x * x + x))) - Math.pow(2, 1 / x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -Math.LN2 / 2, label: 'L = −ln2/2' }],
  }],
},
{
  id: 'sbirka-limity-A102', n: 102, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to\pi^-}\frac{\sqrt{1+\cos x}}{\log\left(\frac x\pi\right)}.$$
Existuje oboustranná limita?`,
  answer: String.raw`$\lim_{x\to\pi^-}=-\dfrac{\pi}{\sqrt2}$; zprava je limita $\dfrac{\pi}{\sqrt2}$, oboustranná limita tedy neexistuje.`,
  hint: String.raw`$1+\cos x=1-\cos(x-\pi)$, takže $\sqrt{1+\cos x}\approx\frac{|x-\pi|}{\sqrt2}$; $\log\frac x\pi\approx\frac{x-\pi}{\pi}$.`,
  tags: ['jednostranné limity', 'absolutní hodnota', 'známé limity'],
  steps: [
    { t: 'Substituce', b: String.raw`
$t=x-\pi\to0$: $\cos x=-\cos t$, tedy $1+\cos x=1-\cos t$, a $\log\frac x\pi=\log\left(1+\frac t\pi\right)$.` },
    { t: 'Rozklad', b: String.raw`
$$g(t)=\frac{\sqrt{1-\cos t}}{\log(1+\frac t\pi)}=\sqrt{\frac{1-\cos t}{t^2}}\cdot\frac{|t|}{t}\cdot\pi\cdot\frac{\frac t\pi}{\log(1+\frac t\pi)}.$$
($\sqrt{t^2}=|t|$.)` },
    { t: 'Limity', b: String.raw`
$\sqrt{\frac{1-\cos t}{t^2}}\to\frac1{\sqrt2}$, poslední zlomek $\to1$ (VOLSF). Faktor $\frac{|t|}{t}$ je $-1$ pro $t<0$ ($x<\pi$) a $1$ pro $t>0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to\pi^-}\frac{\sqrt{1+\cos x}}{\log\frac x\pi}=-\frac{\pi}{\sqrt2},\qquad\lim_{x\to\pi^+}\frac{\sqrt{1+\cos x}}{\log\frac x\pi}=\frac{\pi}{\sqrt2}.$$
Jednostranné limity se liší, <b>oboustranná limita neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $\\pi$',
    x: [1.2, 5], y: [-4, 4],
    fns: [{ f: x => sqrt(1 + cos(x)) / log(x / PI), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -Math.PI / Math.SQRT2, label: '−π/√2' }, { y: Math.PI / Math.SQRT2, label: 'π/√2' }],
    points: [{ x: PI, y: -Math.PI / Math.SQRT2, open: true }, { x: PI, y: Math.PI / Math.SQRT2, open: true }],
  }],
},
{
  id: 'sbirka-limity-A114', n: 114, cat: 'fce', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0^+}\left(\frac{(x^2)^x+x^{(x^2)}}{2}\right)^{\frac{1}{x\log x}}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`$(x^2)^x=e^{2x\log x}$, $x^{x^2}=e^{x^2\log x}$ a $x\log x\to0$. Typ $1^\infty$.`,
  tags: ['typ 1^∞', 'VOLSF', 'růstová škála'],
  steps: [
    { t: 'Přepis', b: String.raw`
$x\log x\to0$ pro $x\to0^+$ (růstová škála), proto $(x^2)^x=e^{2x\log x}\to1$ a $x^{x^2}=e^{x^2\log x}\to1$. Základ $=1+y$,
$$y(x)=\frac{\left(e^{2x\log x}-1\right)+\left(e^{x^2\log x}-1\right)}{2}\to0,$$
exponent $\frac1{x\log x}\to-\infty$: typ $1^\infty$. Pro $x\in(0,1)$ je $y<0$, tedy $y\ne0$.` },
    { t: 'Limita $y/(x\\log x)$', b: String.raw`
$$\frac{y}{x\log x}=\frac{e^{2x\log x}-1}{2x\log x}+\frac{e^{x^2\log x}-1}{x^2\log x}\cdot\frac x2.$$
Podle VOLSF ($\frac{e^w-1}{w}\to1$, vnitřní funkce $2x\log x$ a $x^2\log x$ jdou k $0$ a jsou nenulové na $(0,1)$) je to $\to1+1\cdot0=1$.` },
    { t: 'Závěr', b: String.raw`
$$f(x)=\exp\left(\frac{\log(1+y)}{y}\cdot\frac{y}{x\log x}\right)\to e^{1\cdot1}=e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in(0;0{,}6]$',
    x: [0, 0.6], y: [2.4, 3.5],
    fns: [{ f: x => Math.pow((Math.pow(x * x, x) + Math.pow(x, x * x)) / 2, 1 / (x * log(x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.E, label: 'L = e' }],
    points: [{ x: 0, y: Math.E, open: true }],
  }],
},
{
  id: 'sbirka-limity-A122', n: 122, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\frac{3^{(2^{x+1}-2)}-1}{\sqrt{1-\cos x}}.$$`,
  answer: String.raw`Neexistuje: zleva $-2\sqrt2\log2\log3$, zprava $2\sqrt2\log2\log3$.`,
  hint: String.raw`$u=2^{x+1}-2=2(2^x-1)\approx2x\log2$, $3^u-1\approx u\log3$, $\sqrt{1-\cos x}\approx\frac{|x|}{\sqrt2}$.`,
  tags: ['jednostranné limity', 'VOLSF', 'absolutní hodnota'],
  steps: [
    { t: 'Rozklad', b: String.raw`
S $u(x)=2^{x+1}-2=2(2^x-1)$ (pro $x\ne0$ je $u\ne0$, $u\to0$):
$$f(x)=\frac{3^u-1}{u}\cdot\frac{2(2^x-1)}{x}\cdot\frac{x}{|x|}\cdot\frac{1}{\sqrt{\frac{1-\cos x}{x^2}}}.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul><li>$\frac{3^u-1}{u}\to\log3$ (VOLSF), $\frac{2^x-1}{x}\to\log2$.</li>
<li>$\sqrt{\frac{1-\cos x}{x^2}}\to\frac1{\sqrt2}$.</li>
<li>$\frac{x}{|x|}=\operatorname{sgn}x$.</li></ul>` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0^\pm}f(x)=\pm\log3\cdot2\log2\cdot\sqrt2=\pm2\sqrt2\log2\log3\approx\pm2{,}154.$$
Jednostranné limity jsou různé, <b>limita neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-2, 2], y: [-4, 6],
    fns: [{ f: x => (Math.pow(3, Math.pow(2, x + 1) - 2) - 1) / sqrt(1 - cos(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 2 * Math.SQRT2 * Math.LN2 * Math.log(3), label: '2√2 ln2 ln3' }, { y: -2 * Math.SQRT2 * Math.LN2 * Math.log(3), label: '−2√2 ln2 ln3' }],
    points: [{ x: 0, y: 2 * Math.SQRT2 * Math.LN2 * Math.log(3), open: true }, { x: 0, y: -2 * Math.SQRT2 * Math.LN2 * Math.log(3), open: true }],
  }],
},
{
  id: 'sbirka-limity-A124', n: 124, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\frac{\sqrt[3]{1+\operatorname{arctg}3x}-\sqrt[3]{1-\arcsin2x}}{\sqrt[4]{1-\arcsin4x}-\sqrt[4]{1+\operatorname{arctg}5x}}.$$`,
  answer: String.raw`$-\dfrac{20}{27}$`,
  hint: String.raw`Od každé odmocniny odečtěte a přičtěte $1$ a použijte $\frac{\sqrt[k]{1+y}-1}{y}\to\frac1k$.`,
  tags: ['VOLSF', 'známé limity', 'odmocniny'],
  steps: [
    { t: 'Pomocná limita', b: String.raw`
$\displaystyle\frac{\sqrt[3]{1+y}-1}{y}=\frac{1}{\sqrt[3]{1+y}^{\,2}+\sqrt[3]{1+y}+1}\to\frac13$ a obdobně $\displaystyle\frac{\sqrt[4]{1+y}-1}{y}=\frac{1}{\sqrt[4]{1+y}^{\,3}+\sqrt[4]{1+y}^{\,2}+\sqrt[4]{1+y}+1}\to\frac14$ pro $y\to0$.` },
    { t: 'Čitatel / $x$', b: String.raw`
$$\frac{\sqrt[3]{1+\operatorname{arctg}3x}-1}{\operatorname{arctg}3x}\cdot\frac{\operatorname{arctg}3x}{x}-\frac{\sqrt[3]{1-\arcsin2x}-1}{-\arcsin2x}\cdot\frac{-\arcsin2x}{x}\to\frac13\cdot3-\frac13\cdot(-2)=\frac53.$$
(VOLSF: vnitřní funkce $\operatorname{arctg}3x$, $-\arcsin2x$ jsou na $P(0)$ nenulové.)` },
    { t: 'Jmenovatel / $x$', b: String.raw`
$$\frac{\sqrt[4]{1-\arcsin4x}-1}{x}-\frac{\sqrt[4]{1+\operatorname{arctg}5x}-1}{x}\to\frac14\cdot(-4)-\frac14\cdot5=-\frac94.$$` },
    { t: 'Závěr', b: String.raw`Po vydělení čitatele i jmenovatele $x$ (aritmetika limit, limita jmenovatele $\ne0$):
$$\lim_{x\to0}f(x)=\frac{5/3}{-9/4}=-\frac{20}{27}.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-0.25, 0.2], y: [-1, -0.5],
    fns: [{ f: x => (cbrt(1 + arctg(3 * x)) - cbrt(1 - arcsin(2 * x))) / (Math.pow(1 - arcsin(4 * x), 0.25) - Math.pow(1 + arctg(5 * x), 0.25)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -20 / 27, label: 'L = −20/27' }],
    points: [{ x: 0, y: -20 / 27, open: true }],
  }],
},
{
  id: 'sbirka-limity-A126', n: 126, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu (nápad!)
$$\lim_{x\to0}\frac{2^{x+1}-4^x-1}{2\cdot3^x-9^x-1}.$$`,
  answer: String.raw`$\left(\dfrac{\log2}{\log3}\right)^2$`,
  hint: String.raw`Čitatel i jmenovatel jsou (až na znaménko) úplné čtverce: $4^x-2\cdot2^x+1=(2^x-1)^2$.`,
  tags: ['úplný čtverec', 'známé limity'],
  steps: [
    { t: 'Nápad: úplné čtverce', b: String.raw`
$$2^{x+1}-4^x-1=-\left(4^x-2\cdot2^x+1\right)=-(2^x-1)^2,\qquad2\cdot3^x-9^x-1=-(3^x-1)^2.$$` },
    { t: 'Úprava', b: String.raw`
$$f(x)=\left(\frac{2^x-1}{3^x-1}\right)^2=\left(\frac{\frac{2^x-1}{x}}{\frac{3^x-1}{x}}\right)^2.$$` },
    { t: 'Závěr', b: String.raw`Ze známé limity $\frac{a^x-1}{x}\to\log a$ a aritmetiky limit:
$$\lim_{x\to0}f(x)=\left(\frac{\log2}{\log3}\right)^2\approx0{,}398.$$` },
  ],
  graphs: [{
    title: 'Graf funkce',
    x: [-3, 3], y: [0, 1],
    fns: [{ f: x => (Math.pow(2, x + 1) - Math.pow(4, x) - 1) / (2 * Math.pow(3, x) - Math.pow(9, x) - 1), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: (Math.LN2 / Math.log(3)) ** 2, label: 'L ≈ 0,398' }],
    points: [{ x: 0, y: (Math.LN2 / Math.log(3)) ** 2, open: true }],
  }],
},
{
  id: 'sbirka-limity-A130', n: 130, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to1}\frac{\operatorname{tg}\left(\frac\pi2x\right)\log\sqrt{\sin\left(\frac\pi2x\right)}}{x-1}.$$`,
  answer: String.raw`$\dfrac\pi8$`,
  hint: String.raw`Substituce $t=x-1$, $s=\frac{\pi}2t$: $\sin\frac{\pi x}2=\cos s$, $\operatorname{tg}\frac{\pi x}{2}=-\operatorname{cotg}s$.`,
  tags: ['substituce', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Substituce', b: String.raw`
$s=\frac\pi2(x-1)\to0$: $\sin\left(\frac\pi2x\right)=\sin\left(s+\frac\pi2\right)=\cos s$, $\operatorname{tg}\left(\frac\pi2x\right)=-\operatorname{cotg}s$, $x-1=\frac{2s}\pi$, $\log\sqrt{\cos s}=\frac12\log\cos s$.
$$f=\frac{-\operatorname{cotg}s\cdot\frac12\log\cos s}{\frac{2s}{\pi}}=-\frac\pi4\cdot\frac{\log\cos s}{s\,\operatorname{tg}s}.$$` },
    { t: 'Rozklad', b: String.raw`
$$\frac{\log\cos s}{s\operatorname{tg}s}=\frac{\log(1+(\cos s-1))}{\cos s-1}\cdot\frac{\cos s-1}{s^2}\cdot\frac{s}{\operatorname{tg}s}\to1\cdot\left(-\frac12\right)\cdot1=-\frac12$$
(VOLSF s vnitřní funkcí $\cos s-1\neq0$ na $P(0,\pi)$).` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to1}f(x)=-\frac\pi4\cdot\left(-\frac12\right)=\frac\pi8\approx0{,}393.$$` },
  ],
  graphs: [{
    title: 'Graf funkce na $(0;2)$',
    x: [0.05, 1.95], y: [0, 0.5],
    fns: [{ f: x => tg(PI / 2 * x) * log(sqrt(sin(PI / 2 * x))) / (x - 1), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.PI / 8, label: 'L = π/8' }],
    points: [{ x: 1, y: Math.PI / 8, open: true }],
  }],
},
{
  id: 'sbirka-limity-A132', n: 132, cat: 'fce', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0^+}\left(\frac{1+\sqrt{\operatorname{tg}x}}{1+\sqrt{\sin x}}\right)^{\frac{1}{\sqrt x\sin^2x}}.$$`,
  answer: String.raw`$e^{1/4}$`,
  hint: String.raw`Typ $1^\infty$. $\sqrt{\operatorname{tg}x}-\sqrt{\sin x}=\frac{\operatorname{tg}x-\sin x}{\sqrt{\operatorname{tg}x}+\sqrt{\sin x}}$ a $\operatorname{tg}x-\sin x=\operatorname{tg}x(1-\cos x)\approx\frac{x^3}{2}$.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`
Základ $=1+y$, kde
$$y(x)=\frac{\sqrt{\operatorname{tg}x}-\sqrt{\sin x}}{1+\sqrt{\sin x}}=\frac{\operatorname{tg}x\,(1-\cos x)}{\left(\sqrt{\operatorname{tg}x}+\sqrt{\sin x}\right)\left(1+\sqrt{\sin x}\right)}>0$$
pro $x\in(0,\frac\pi2)$, $y\to0$. Funkce $=\exp\left(\frac{\log(1+y)}{y}\cdot\frac{y}{\sqrt x\sin^2x}\right)$.` },
    { t: 'Limita $\\frac{y}{\\sqrt x\\sin^2x}$', b: String.raw`
$$\frac{y}{\sqrt x\sin^2x}=\frac{\operatorname{tg}x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac{x^2}{\sin^2x}\cdot\frac{1}{\sqrt{\frac{\operatorname{tg}x}{x}}+\sqrt{\frac{\sin x}x}}\cdot\frac1{1+\sqrt{\sin x}}$$
(rozepsali jsme $x\cdot x^2/(\sqrt x\cdot\sqrt x\cdot x^2)=1$). Limita: $1\cdot\frac12\cdot1\cdot\frac12\cdot1=\frac14$.` },
    { t: 'Závěr', b: String.raw`$\frac{\log(1+y)}{y}\to1$ (VOLSF, $y\ne0$), tedy
$$\lim_{x\to0^+}f(x)=e^{1/4}\approx1{,}284.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in(0;1{,}2)$',
    x: [0, 1.2], y: [1, 1.6],
    fns: [{ f: x => Math.pow((1 + sqrt(tg(x))) / (1 + sqrt(sin(x))), 1 / (sqrt(x) * sin(x) ** 2)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(0.25), label: 'L = e^{1/4}' }],
    points: [{ x: 0, y: Math.exp(0.25), open: true }],
  }],
},
{
  id: 'sbirka-limity-A134', n: 134, cat: 'fce', level: 3,
  task: String.raw`Vypočtěte $\lim\limits_{x\to0}f(x)$, kde
$$f(x)=\begin{cases}\dfrac{e^x-\cos\sqrt x}{x}, & x>0,\\[3mm]\left(\dfrac{2+x^26^x}{2+x^24^x}\right)^{2/x^3}, & x<0.\end{cases}$$`,
  answer: String.raw`$\dfrac32$ (obě jednostranné limity jsou $\frac32$)`,
  hint: String.raw`Spočtěte zvlášť limitu zprava ($e^x-1$ a $1-\cos\sqrt x$) a zleva (typ $1^\infty$, rozdíl $6^x-4^x$).`,
  tags: ['jednostranné limity', 'typ 1^∞', 'VOLSF'],
  steps: [
    { t: 'Limita zprava', b: String.raw`
$$\frac{e^x-\cos\sqrt x}{x}=\frac{e^x-1}{x}+\frac{1-\cos\sqrt x}{(\sqrt x)^2}\to1+\frac12=\frac32$$
(VOLSF s vnitřní funkcí $\sqrt x\to0^+$, $\sqrt x\ne0$).` },
    { t: 'Zleva: přepis', b: String.raw`
$$\frac{2+x^26^x}{2+x^24^x}=1+y,\qquad y(x)=\frac{x^2(6^x-4^x)}{2+x^24^x}\to0,$$
$y\neq0$ pro $x<0$ ($6^x\neq4^x$). Funkce $=\exp\left(\frac{\log(1+y)}{y}\cdot\frac{2y}{x^3}\right)$ – typ $1^\infty$.` },
    { t: 'Zleva: exponent', b: String.raw`
$$\frac{2y}{x^3}=\frac{2}{2+x^24^x}\cdot\frac{6^x-4^x}{x}=\frac{2}{2+x^24^x}\left(\frac{6^x-1}{x}-\frac{4^x-1}{x}\right)\to1\cdot(\log6-\log4)=\log\frac32.$$` },
    { t: 'Závěr', b: String.raw`Limita zleva $=e^{\log(3/2)}=\frac32$ (spojitost $\exp$), limita zprava $=\frac32$. Jednostranné limity se rovnají, tedy
$$\lim_{x\to0}f(x)=\frac32.$$` },
  ],
  graphs: [{
    title: 'Graf po částech definované funkce',
    x: [-1.5, 1.5], y: [0.8, 3],
    fns: [{ f: x => x > 0 ? (exp(x) - cos(sqrt(x))) / x : x < 0 ? Math.pow((2 + x * x * Math.pow(6, x)) / (2 + x * x * Math.pow(4, x)), 2 / x ** 3) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 1.5, label: 'L = 3/2' }],
    points: [{ x: 0, y: 1.5, open: true }],
  }],
},
{
  id: 'sbirka-limity-A142', n: 142, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to-\frac\pi2}\frac{\operatorname{tg}x\cdot\log(\sin^2x)}{\sqrt{1+\sin x}}.$$`,
  answer: String.raw`Neexistuje: zleva $-\sqrt2$, zprava $\sqrt2$.`,
  hint: String.raw`$t=x+\frac\pi2$: $\sin x=-\cos t$, $\operatorname{tg}x=-\operatorname{cotg}t$, $1+\sin x=1-\cos t$, $\sqrt{t^2}=|t|$.`,
  tags: ['jednostranné limity', 'substituce', 'známé limity'],
  steps: [
    { t: 'Substituce', b: String.raw`
$t=x+\frac\pi2\to0$: $\sin x=-\cos t$, $\sin^2x=\cos^2t$, $\operatorname{tg}x=-\operatorname{cotg}t$, $1+\sin x=1-\cos t$.
$$g(t)=\frac{-\operatorname{cotg}t\cdot\log(\cos^2t)}{\sqrt{1-\cos t}}.$$` },
    { t: 'Rozklad', b: String.raw`
$\log(\cos^2t)=\log(1-\sin^2t)$. Pro malé $t\ne0$ (vynásobíme a vydělíme $-\sin^2t$, $t^2$ a $t$):
$$g(t)=\frac{t}{\operatorname{tg}t}\cdot\frac{\log(1-\sin^2t)}{-\sin^2t}\cdot\frac{\sin^2t}{t^2}\cdot\frac{t}{\sqrt{1-\cos t}}.$$` },
    { t: 'Limity', b: String.raw`
<ul><li>$\frac{t}{\operatorname{tg}t}\to1$, $\frac{\sin^2t}{t^2}\to1$.</li>
<li>$\frac{\log(1-\sin^2t)}{-\sin^2t}\to1$ (VOLSF, vnitřní $-\sin^2t\to0$, $\neq0$ na $P(0,\pi)$).</li>
<li>$\frac{t}{\sqrt{1-\cos t}}=\frac{t}{|t|}\cdot\frac{1}{\sqrt{(1-\cos t)/t^2}}$, kde $\sqrt{t^2}=|t|$; to jde k $\sqrt2$ pro $t\to0^+$ a k $-\sqrt2$ pro $t\to0^-$.</li></ul>` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to-\frac\pi2^-}f=-\sqrt2,\qquad\lim_{x\to-\frac\pi2^+}f=\sqrt2.$$ Oboustranná limita <b>neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $-\\pi/2$',
    x: [-2.7, -0.4], y: [-3, 3],
    fns: [{ f: x => tg(x) * log(sin(x) ** 2) / sqrt(1 + sin(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.SQRT2, label: '√2' }, { y: -Math.SQRT2, label: '−√2' }],
    points: [{ x: -PI / 2, y: Math.SQRT2, open: true }, { x: -PI / 2, y: -Math.SQRT2, open: true }],
  }],
},
{
  id: 'sbirka-limity-A144', n: 144, cat: 'fce', level: 3,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\frac{\sqrt{1+\cos x\cdot\log(\cos x)}-\sqrt{1+\log(\cos x)}}{\sqrt[3]{\operatorname{tg}x}-\sqrt[3]{\sin x}}\cdot\frac{\sqrt[3]{x}}{\sin^2x}.$$`,
  answer: String.raw`$\dfrac34$`,
  hint: String.raw`Rozšiřte oba rozdíly odmocnin. V čitateli vznikne $(\cos x-1)\log\cos x$, ve jmenovateli $\operatorname{tg}x(1-\cos x)$ – faktor $1-\cos x$ se zkrátí.`,
  tags: ['rozšíření odmocnin', 'známé limity', 'VOLSF'],
  steps: [
    { t: 'Čitatel', b: String.raw`
S $a=\cos x\log\cos x$, $b=\log\cos x$:
$$\sqrt{1+a}-\sqrt{1+b}=\frac{a-b}{\sqrt{1+a}+\sqrt{1+b}}=\frac{(\cos x-1)\log\cos x}{\sqrt{1+a}+\sqrt{1+b}}.$$` },
    { t: 'Jmenovatel', b: String.raw`
S $T=\sqrt[3]{\operatorname{tg}x}$, $S=\sqrt[3]{\sin x}$:
$$T-S=\frac{\operatorname{tg}x-\sin x}{T^2+TS+S^2}=\frac{\operatorname{tg}x\,(1-\cos x)}{T^2+TS+S^2}.$$` },
    { t: 'Zkrácení', b: String.raw`
Pro $x\neq0$ blízko nuly ($1-\cos x\neq0$):
$$f(x)=\frac{-\log\cos x\cdot\left(T^2+TS+S^2\right)\sqrt[3]x}{\left(\sqrt{1+a}+\sqrt{1+b}\right)\operatorname{tg}x\,\sin^2x}=\frac{-\log\cos x}{x^2}\cdot\frac{T^2+TS+S^2}{\sqrt[3]{x^2}}\cdot\frac{x}{\operatorname{tg}x}\cdot\frac{x^2}{\sin^2x}\cdot\frac{1}{\sqrt{1+a}+\sqrt{1+b}}.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul><li>$\frac{-\log\cos x}{x^2}\to\frac12$ (VOLSF, viz $\frac{\log(1+u)}{u}$ s $u=\cos x-1$).</li>
<li>$\frac{T^2+TS+S^2}{\sqrt[3]{x^2}}=\sqrt[3]{\tfrac{\operatorname{tg}x}{x}}^{\,2}+\sqrt[3]{\tfrac{\operatorname{tg}x}{x}}\sqrt[3]{\tfrac{\sin x}{x}}+\sqrt[3]{\tfrac{\sin x}{x}}^{\,2}\to3$.</li>
<li>$\frac{x}{\operatorname{tg}x}\to1$, $\frac{x^2}{\sin^2x}\to1$, $a,b\to0$, tedy poslední zlomek $\to\frac12$.</li></ul>` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0}f(x)=\frac12\cdot3\cdot1\cdot1\cdot\frac12=\frac34.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.15, 1.15], y: [0.6, 1.8],
    fns: [{ f: x => (sqrt(1 + cos(x) * log(cos(x))) - sqrt(1 + log(cos(x)))) / (cbrt(tg(x)) - cbrt(sin(x))) * cbrt(x) / sin(x) ** 2, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 0.75, label: 'L = 3/4' }],
    points: [{ x: 0, y: 0.75, open: true }],
  }],
},
{
  id: 'sbirka-limity-A146', n: 146, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to\frac\pi4}\left(\frac{\operatorname{tg}x+\operatorname{cotg}x}{2}\right)^{\operatorname{tg}^22x}.$$`,
  answer: String.raw`$\sqrt e$`,
  hint: String.raw`$\operatorname{tg}x+\operatorname{cotg}x=\frac{2}{\sin2x}$. Pak substituce $u=2x-\frac\pi2$.`,
  tags: ['typ 1^∞', 'goniometrické identity', 'substituce'],
  steps: [
    { t: 'Zjednodušení základu', b: String.raw`
$$\operatorname{tg}x+\operatorname{cotg}x=\frac{\sin^2x+\cos^2x}{\sin x\cos x}=\frac{2}{\sin2x},$$
tedy základ $=\frac{1}{\sin2x}\to1$, exponent $\operatorname{tg}^22x\to+\infty$: typ $1^\infty$.` },
    { t: 'Substituce', b: String.raw`
$u=2x-\frac\pi2\to0$: $\sin2x=\cos u$, $\operatorname{tg}2x=-\operatorname{cotg}u$. Funkce
$$\left(\frac1{\cos u}\right)^{\operatorname{cotg}^2u}=\exp\left(-\operatorname{cotg}^2u\,\log\cos u\right).$$` },
    { t: 'Exponent', b: String.raw`
$$-\operatorname{cotg}^2u\log\cos u=-\frac{u^2}{\operatorname{tg}^2u}\cdot\frac{\log(1+(\cos u-1))}{\cos u-1}\cdot\frac{\cos u-1}{u^2}\to-1\cdot1\cdot\left(-\frac12\right)=\frac12.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to\frac\pi4}\left(\frac{\operatorname{tg}x+\operatorname{cotg}x}{2}\right)^{\operatorname{tg}^22x}=e^{1/2}=\sqrt e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce na $(0;\\pi/2)$',
    x: [0.1, 1.47], y: [0.9, 1.8],
    fns: [{ f: x => Math.pow((tg(x) + cotg(x)) / 2, tg(2 * x) ** 2), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.sqrt(Math.E), label: 'L = √e' }],
    points: [{ x: PI / 4, y: Math.sqrt(Math.E), open: true }],
  }],
},
{
  id: 'sbirka-limity-A154', n: 154, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\left(\frac{e^x-1}{x}\right)^{\frac1{\sqrt{1-\cos x}}}.$$`,
  answer: String.raw`Neexistuje: zleva $e^{-1/\sqrt2}$, zprava $e^{1/\sqrt2}$.`,
  hint: String.raw`Typ $1^\infty$; $\frac{e^x-1}{x}-1\approx\frac x2$ a $\sqrt{1-\cos x}\approx\frac{|x|}{\sqrt2}$.`,
  tags: ['typ 1^∞', 'jednostranné limity', 'Taylorův rozvoj'],
  steps: [
    { t: 'Přepis', b: String.raw`
Základ $=1+y$, $y(x)=\frac{e^x-1-x}{x}\to0$, $y\ne0$ pro $x\ne0$ ($e^x>1+x$). Funkce
$$=\exp\left(\frac{\log(1+y)}{y}\cdot\frac{y}{\sqrt{1-\cos x}}\right).$$` },
    { t: 'Pomocná limita', b: String.raw`$\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}=\frac12$ (z Taylorova rozvoje $e^x=1+x+\frac{x^2}2+o(x^2)$).` },
    { t: 'Exponent', b: String.raw`
$$\frac{y}{\sqrt{1-\cos x}}=\frac{e^x-1-x}{x^2}\cdot\frac{x}{|x|}\cdot\frac{1}{\sqrt{\frac{1-\cos x}{x^2}}}\to\frac12\cdot\operatorname{sgn}x\cdot\sqrt2=\frac{\operatorname{sgn}x}{\sqrt2}.$$` },
    { t: 'Závěr', b: String.raw`Zprava $e^{1/\sqrt2}\approx2{,}028$, zleva $e^{-1/\sqrt2}\approx0{,}493$. Jednostranné limity se liší, <b>limita neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-2, 2], y: [0, 3],
    fns: [{ f: x => Math.pow((exp(x) - 1) / x, 1 / sqrt(1 - cos(x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(1 / Math.SQRT2), label: 'e^{1/√2}' }, { y: Math.exp(-1 / Math.SQRT2), label: 'e^{−1/√2}' }],
    points: [{ x: 0, y: Math.exp(1 / Math.SQRT2), open: true }, { x: 0, y: Math.exp(-1 / Math.SQRT2), open: true }],
  }],
},
{
  id: 'sbirka-limity-B1', n: 1, cat: 'fce', level: 2,
  task: String.raw`Určete $a,b\in\mathbb R$ tak, aby platilo
$$\lim_{x\to+\infty}\left(\sqrt[3]{x^3-x}-ax-b\right)=0.$$`,
  answer: String.raw`$a=1$, $b=0$`,
  hint: String.raw`Jde o šikmou asymptotu: $a=\lim\frac{\sqrt[3]{x^3-x}}{x}$, $b=\lim\left(\sqrt[3]{x^3-x}-ax\right)$.`,
  tags: ['parametr', 'asymptota', 'rozšíření odmocnin'],
  steps: [
    { t: 'Nutná podmínka pro $a$', b: String.raw`
Platí-li rovnost, pak $\frac{\sqrt[3]{x^3-x}-ax-b}{x}\to0$, tedy
$$a=\lim_{x\to+\infty}\frac{\sqrt[3]{x^3-x}}{x}=\lim_{x\to+\infty}\sqrt[3]{1-\frac1{x^2}}=1.$$` },
    { t: 'Nutná podmínka pro $b$', b: String.raw`
$b=\lim\left(\sqrt[3]{x^3-x}-x\right)$. S $A=\sqrt[3]{x^3-x}$:
$$A-x=\frac{A^3-x^3}{A^2+Ax+x^2}=\frac{-x}{x^2\left(\sqrt[3]{1-x^{-2}}^{\,2}+\sqrt[3]{1-x^{-2}}+1\right)}\to0\cdot\frac13=0.$$
Tedy $b=0$.` },
    { t: 'Ověření a závěr', b: String.raw`Pro $a=1,b=0$ jsme právě spočetli $\lim(\sqrt[3]{x^3-x}-x)=0$. Jediná vyhovující dvojice je $a=1$, $b=0$ – přímka $y=x$ je asymptotou grafu v $+\infty$.` },
  ],
  graphs: [{
    title: 'Graf $y=\\sqrt[3]{x^3-x}$ a asymptota $y=x$',
    x: [-4, 4], y: [-4, 4],
    fns: [{ f: x => cbrt(x ** 3 - x), label: '$\\sqrt[3]{x^3-x}$', plain: 'f' }],
    asymptotes: [{ k: 1, q: 0 }],
  }],
},
{
  id: 'sbirka-limity-D7', n: 7, cat: 'fce', level: 2,
  task: String.raw`Vhodným užitím l'Hospitalova pravidla nebo Taylorova rozvoje určete limitu
$$\lim_{x\to0^+}\frac{\arcsin x-\sin x}{e^x-x-\cos x-x^2}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Rozviňte všechny funkce do řádu $x^3$.`,
  tags: ['Taylorův rozvoj'],
  steps: [
    { t: 'Čitatel', b: String.raw`
$\arcsin x=x+\frac{x^3}{6}+o(x^3)$, $\sin x=x-\frac{x^3}{6}+o(x^3)$, tedy $\arcsin x-\sin x=\frac{x^3}{3}+o(x^3)$.` },
    { t: 'Jmenovatel', b: String.raw`
$e^x=1+x+\frac{x^2}2+\frac{x^3}6+o(x^3)$, $\cos x=1-\frac{x^2}{2}+o(x^3)$:
$$e^x-x-\cos x-x^2=\left(1-1\right)+(x-x)+\left(\frac12+\frac12-1\right)x^2+\frac{x^3}{6}+o(x^3)=\frac{x^3}6+o(x^3).$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0^+}\frac{\frac{x^3}{3}+o(x^3)}{\frac{x^3}{6}+o(x^3)}=\lim_{x\to0^+}\frac{\frac13+\frac{o(x^3)}{x^3}}{\frac16+\frac{o(x^3)}{x^3}}=2.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x\\in(0;1]$',
    x: [0, 1], y: [1.5, 4.5],
    fns: [{ f: x => (arcsin(x) - sin(x)) / (exp(x) - x - cos(x) - x * x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 2, label: 'L = 2' }],
    points: [{ x: 0, y: 2, open: true }],
  }],
},
]);
