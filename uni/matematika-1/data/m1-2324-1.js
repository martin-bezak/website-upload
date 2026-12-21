addSource({
  id: 'm1-2324-1',
  name: 'ZS 2023/24, 1. termín (5. 1. 2024)',
  lecturer: 'FSV 2023/24',
  year: '2023/24',
  file: 'M1_Pisemka_23_24_01.pdf',
}, [
{
  n: 1, cat: 'posl', points: 12, level: 2,
  task: String.raw`Spočtěte následující limitu posloupnosti.
$$\lim_{n\to\infty} n\log\left(\sqrt{n^2+2n}-n\right)$$`,
  answer: String.raw`$-\dfrac12$`,
  hint: String.raw`Argument logaritmu jde k $1$ (typ $\infty\cdot 0$). Rozšiřte rozdíl odmocnin a výraz zapište jako $\dfrac{\log y_n}{y_n-1}\cdot n(y_n-1)$.`,
  tags: ['rozšíření odmocnin', 'známé limity', 'VOLSF', 'aritmetika limit'],
  steps: [
    { t: 'Úprava argumentu logaritmu', b: String.raw`Označme $y_n=\sqrt{n^2+2n}-n$. Rozšířením výrazem $\sqrt{n^2+2n}+n$ dostaneme
$$y_n=\frac{(n^2+2n)-n^2}{\sqrt{n^2+2n}+n}=\frac{2n}{\sqrt{n^2+2n}+n}=\frac{2}{\sqrt{1+\frac2n}+1}.$$
Protože $\sqrt{1+\frac2n}\to1$ (spojitost odmocniny), je $y_n\to\frac22=1$, takže $\log y_n\to0$ a zadaná limita je typu „$\infty\cdot0$“.
Navíc $y_n\neq1$ pro všechna $n$, protože $\sqrt{n^2+2n}<\sqrt{n^2+2n+1}=n+1$, tj. $y_n<1$.` },
    { t: 'Rozklad na známou limitu', b: String.raw`Protože $y_n\ne1$, můžeme psát
$$n\log y_n=\frac{\log y_n}{y_n-1}\cdot n\,(y_n-1).$$
Proč: limitu $\frac{\log y}{y-1}\to1$ pro $y\to1$ známe a zbylý činitel $n(y_n-1)$ už je algebraický výraz.` },
    { t: 'Limita $\\frac{\\log y_n}{y_n-1}$', b: String.raw`Víme, že $\lim_{y\to1}\frac{\log y}{y-1}=1$. Posloupnost $y_n\to1$ a $y_n\ne1$ pro všechna $n$, proto podle <b>Heineho věty</b> (resp. věty o limitě složené funkce pro posloupnosti)
$$\lim_{n\to\infty}\frac{\log y_n}{y_n-1}=1.$$` },
    { t: 'Limita $n(y_n-1)$', b: String.raw`
$$y_n-1=\frac{2-1-\sqrt{1+\frac2n}}{1+\sqrt{1+\frac2n}}=\frac{1-\sqrt{1+\frac2n}}{1+\sqrt{1+\frac2n}}
=\frac{1-\left(1+\frac2n\right)}{\left(1+\sqrt{1+\frac2n}\right)^2}=\frac{-\frac2n}{\left(1+\sqrt{1+\frac2n}\right)^2}.$$
(V čitateli jsme rozšířili výrazem $1+\sqrt{1+\frac2n}$.) Tedy
$$n(y_n-1)=\frac{-2}{\left(1+\sqrt{1+\frac2n}\right)^2}\;\longrightarrow\;\frac{-2}{(1+1)^2}=-\frac12$$
z aritmetiky limit (jmenovatel má nenulovou limitu $4$).` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{n\to\infty}n\log\left(\sqrt{n^2+2n}-n\right)=1\cdot\left(-\frac12\right)=-\frac12.$$` },
  ],
  graphs: [{
    title: 'Členy $a_n=n\\log(\\sqrt{n^2+2n}-n)$ a limita $-1/2$',
    x: [0, 61], y: [-0.55, -0.28],
    seq: { a: n => n * Math.log(2 * n / (Math.sqrt(n * n + 2 * n) + n)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: -0.5, label: 'L = −1/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to0}\frac{\operatorname{arctg}x-\sin x}{e^x-\cos x-x^2-x}$$`,
  answer: String.raw`$-1$`,
  hint: String.raw`Čitatel i jmenovatel jdou k nule řádu $x^3$. Rozviňte všechny funkce Taylorovým polynomem do řádu $3$ a vydělte $x^3$.`,
  tags: ['Taylorův polynom', 'typ 0/0', 'aritmetika limit'],
  steps: [
    { t: 'Typ limity', b: String.raw`Pro $x\to0$: $\operatorname{arctg}0-\sin0=0$ a $e^0-\cos0-0-0=0$, jde o typ $\frac00$. Členy $x$ v čitateli se navzájem odečtou ($\operatorname{arctg}x\approx x$, $\sin x\approx x$) a ve jmenovateli je $x^2+x$ odečteno záměrně – musíme proto rozvinout funkce do vyššího řádu.` },
    { t: 'Taylorovy rozvoje v bodě 0', b: String.raw`Ze známých Taylorových polynomů (s Peanovým zbytkem):
$$\operatorname{arctg}x=x-\frac{x^3}{3}+o(x^3),\qquad \sin x=x-\frac{x^3}{6}+o(x^3),$$
$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3),\qquad \cos x=1-\frac{x^2}{2}+o(x^3).$$` },
    { t: 'Dosazení', b: String.raw`Čitatel:
$$\operatorname{arctg}x-\sin x=-\frac{x^3}{3}+\frac{x^3}{6}+o(x^3)=-\frac{x^3}{6}+o(x^3).$$
Jmenovatel:
$$e^x-\cos x-x^2-x=\Big(1+x+\tfrac{x^2}{2}+\tfrac{x^3}{6}\Big)-\Big(1-\tfrac{x^2}{2}\Big)-x^2-x+o(x^3)=\frac{x^3}{6}+o(x^3).$$` },
    { t: 'Vydělení $x^3$ a závěr', b: String.raw`Pro $x\ne0$ vydělíme čitatel i jmenovatel $x^3$:
$$\frac{\operatorname{arctg}x-\sin x}{e^x-\cos x-x^2-x}=\frac{-\frac16+\frac{o(x^3)}{x^3}}{\frac16+\frac{o(x^3)}{x^3}}\;\longrightarrow\;\frac{-\frac16}{\frac16}=-1,$$
protože $\frac{o(x^3)}{x^3}\to0$ a limita jmenovatele $\frac16\ne0$ (aritmetika limit).
<br>(Ekvivalentně: $\lim\frac{\operatorname{arctg}x-x}{x^3}=-\frac13$, $\lim\frac{x-\sin x}{x^3}=\frac16$, $\lim\frac{e^x-1-x-x^2/2}{x^3}=\frac16$, $\lim\frac{1-\cos x-x^2/2}{x^3}=0$.)` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\frac{\\operatorname{arctg}x-\\sin x}{e^x-\\cos x-x^2-x}$',
    x: [-1.5, 1.5], y: [-1.2, 0.1],
    fns: [{ f: x => (arctg(x) - sin(x)) / (exp(x) - cos(x) - x * x - x), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: -1, label: 'L = −1' }],
    points: [{ x: 0, y: -1, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 13, level: 2,
  task: String.raw`Spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\begin{cases}\dfrac{\log(1+x)}{x} & \text{pro } x\in(-1,\infty)\setminus\{0\},\\[2mm] 1 & \text{pro } x=0.\end{cases}$$`,
  answer: String.raw`$D_f=(-1,\infty)$, $f$ je všude spojitá a diferencovatelná. Pro $x\ne0$: $f'(x)=\dfrac{x-(1+x)\log(1+x)}{x^2(1+x)}$, v nule $f'(0)=-\dfrac12$.`,
  hint: String.raw`Mimo nulu derivujte podíl. V nule ověřte spojitost a derivaci spočtěte z definice: $\dfrac{\log(1+x)-x}{x^2}$ – Taylorův rozvoj logaritmu.`,
  tags: ['derivace z definice', 'Taylorův polynom', 'věta o limitě derivace', 'spojitost'],
  steps: [
    { t: 'Derivace mimo nulu', b: String.raw`Na otevřené množině $(-1,0)\cup(0,\infty)$ je $f$ podílem diferencovatelných funkcí s nenulovým jmenovatelem, tedy
$$f'(x)=\frac{\frac{1}{1+x}\cdot x-\log(1+x)}{x^2}=\frac{x-(1+x)\log(1+x)}{x^2(1+x)},\qquad x\in(-1,\infty)\setminus\{0\}.$$` },
    { t: 'Spojitost v nule', b: String.raw`Známá limita: $\displaystyle\lim_{x\to0}\frac{\log(1+x)}{x}=1=f(0)$, tedy $f$ je spojitá v $0$ (a tím na celém $D_f=(-1,\infty)$). Spojitost je nutná podmínka existence (vlastní) derivace – bez ní by nemělo smysl derivaci počítat.` },
    { t: 'Derivace v nule z definice', b: String.raw`
$$f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x}=\lim_{x\to0}\frac{\frac{\log(1+x)}{x}-1}{x}=\lim_{x\to0}\frac{\log(1+x)-x}{x^2}.$$
Taylorův rozvoj $\log(1+x)=x-\frac{x^2}{2}+o(x^2)$ dává
$$\frac{\log(1+x)-x}{x^2}=\frac{-\frac{x^2}{2}+o(x^2)}{x^2}=-\frac12+\frac{o(x^2)}{x^2}\to-\frac12.$$
Tedy $f'(0)=-\frac12$ (oboustranná, tj. $f'_+(0)=f'_-(0)=-\frac12$).` },
    { t: 'Kontrola větou o limitě derivace', b: String.raw`Protože $f$ je spojitá v $0$, lze $f'(0)$ získat i jako $\lim_{x\to0}f'(x)$, pokud existuje. Z rozvoje $(1+x)\log(1+x)=(1+x)\big(x-\frac{x^2}2+o(x^2)\big)=x+\frac{x^2}{2}+o(x^2)$:
$$f'(x)=\frac{-\frac{x^2}{2}+o(x^2)}{x^2(1+x)}\to-\frac12.$$
Shoduje se s výpočtem z definice.` },
    { t: 'Závěr', b: String.raw`$f$ má vlastní derivaci v každém bodě $D_f=(-1,\infty)$:
$f'(x)=\dfrac{x-(1+x)\log(1+x)}{x^2(1+x)}$ pro $x\ne0$ a $f'(0)=-\dfrac12$. Bod $-1$ do definičního oboru nepatří, jednostranné derivace tam nemají smysl.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac{\\log(1+x)}{x}$ a její derivace',
    x: [-0.95, 4], y: [-2, 3],
    fns: [
      { f: x => (x === 0 ? 1 : ln(1 + x) / x), label: '$f(x)$', plain: 'f' },
      { f: x => (x === 0 ? -0.5 : (x - (1 + x) * ln(1 + x)) / (x * x * (1 + x))), label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [{ x: 0, y: 1, label: 'f(0)=1' }, { x: 0, y: -0.5, label: "f'(0)=−1/2" }],
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 3,
  task: String.raw`Uvažujte funkci
$$f(x)=\sqrt{|\sin x|}\cdot\cos\left(\tfrac{x}{2}\right).$$
<ol type="a">
<li>Nalezněte body maxima a minima funkce $f$, pokud existují.</li>
<li>Určete obor hodnot funkce $f$.</li>
<li>Existuje otevřený interval $I$ obsahující bod $\frac{\pi}{2}$, na kterém je funkce $f$ konvexní?</li>
</ol>`,
  answer: String.raw`(a) Body (globálního) maxima: $\frac{\pi}{3}+4k\pi$, $\frac{11\pi}{3}+4k\pi$; body minima: $\frac{5\pi}{3}+4k\pi$, $\frac{7\pi}{3}+4k\pi$, $k\in\mathbb Z$. (Navíc ostré lokální minimum v $4k\pi$ a lokální maximum v $2\pi+4k\pi$ s hodnotou $0$.)
(b) $H_f=\left[-\sqrt{\tfrac{\sqrt3}{2}}\cdot\tfrac{\sqrt3}{2},\ \sqrt{\tfrac{\sqrt3}{2}}\cdot\tfrac{\sqrt3}{2}\right]\approx[-0{,}806;\,0{,}806]$.
(c) Neexistuje: $f''(\frac{\pi}{2})=-\frac{3\sqrt2}{8}<0$.`,
  hint: String.raw`$f$ je sudá a $4\pi$-periodická, stačí $[0,2\pi]$. Na $(0,\pi)$ se derivace pěkně zjednoduší pomocí součtového vzorce: $\cos x\cos\frac x2-\sin x\sin\frac x2=\cos\frac{3x}{2}$.`,
  tags: ['extrémy', 'obor hodnot', 'konvexita', 'periodická funkce', 'absolutní hodnota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$|\sin x|\ge0$, tedy $D_f=\mathbb R$ a $f$ je spojitá na $\mathbb R$ (složení spojitých funkcí).
<ul><li>$f(-x)=\sqrt{|\sin x|}\cos\frac x2=f(x)$ – $f$ je <b>sudá</b>.</li>
<li>$|\sin x|$ má periodu $\pi$, $\cos\frac x2$ periodu $4\pi$, tedy $f$ je <b>$4\pi$-periodická</b>.</li>
<li>Kombinací: $f(4\pi-x)=f(-x)=f(x)$, graf je symetrický i podle přímky $x=2\pi$.</li></ul>
Stačí tedy vyšetřit $f$ na $[0,2\pi]$.` },
    { t: '2. První derivace mimo body $k\\pi$', b: String.raw`Kde $\sin x\ne0$, je $|\sin x|>0$ a $f$ je diferencovatelná.
<br><b>Na $(0,\pi)$</b> ($\sin x>0$):
$$f'(x)=\frac{\cos x}{2\sqrt{\sin x}}\cos\frac x2-\sqrt{\sin x}\,\frac12\sin\frac x2=\frac{\cos x\cos\frac x2-\sin x\sin\frac x2}{2\sqrt{\sin x}}=\frac{\cos\frac{3x}{2}}{2\sqrt{\sin x}}.$$
<b>Na $(\pi,2\pi)$</b> ($|\sin x|=-\sin x$) analogicky
$$f'(x)=\frac{-\cos x\cos\frac x2+\sin x\sin\frac x2}{2\sqrt{-\sin x}}=-\frac{\cos\frac{3x}{2}}{2\sqrt{-\sin x}}.$$
Souhrnně $f'(x)=\operatorname{sgn}(\sin x)\dfrac{\cos\frac{3x}2}{2\sqrt{|\sin x|}}$ pro $x\ne k\pi$.` },
    { t: '3. Monotonie na $[0,2\\pi]$', b: String.raw`<ul>
<li>$(0,\pi)$: $\frac{3x}2\in(0,\frac{3\pi}2)$, $\cos\frac{3x}2>0$ pro $x<\frac\pi3$, $<0$ pro $x\in(\frac\pi3,\pi)$. Tedy $f$ roste na $[0,\frac\pi3]$ a klesá na $[\frac\pi3,\pi]$.</li>
<li>$(\pi,2\pi)$: $\frac{3x}2\in(\frac{3\pi}2,3\pi)$, $\cos\frac{3x}2>0$ pro $x<\frac{5\pi}3$ a $<0$ pro $x>\frac{5\pi}3$; se znaménkem minus: $f$ klesá na $[\pi,\frac{5\pi}3]$ a roste na $[\frac{5\pi}3,2\pi]$.</li></ul>
(Uzavřené intervaly smíme psát díky spojitosti $f$.)
Hodnoty: $f(\frac\pi3)=\sqrt{\frac{\sqrt3}2}\cos\frac\pi6=\sqrt{\frac{\sqrt3}2}\cdot\frac{\sqrt3}2=:M\approx0{,}806$, $f(\frac{5\pi}3)=\sqrt{\frac{\sqrt3}2}\cos\frac{5\pi}6=-M$, $f(0)=f(\pi)=f(2\pi)=0$.` },
    { t: '4. Body $k\\pi$ (jednostranné derivace)', b: String.raw`V bodech $k\pi$ je $f(k\pi)=0$ a $\sqrt{|\sin x|}\approx\sqrt{|x-k\pi|}$.
<ul><li>$k$ sudé ($\cos\frac{k\pi}2=\pm1$): $\frac{f(x)-f(k\pi)}{x-k\pi}\approx\pm\frac{\sqrt{|x-k\pi|}}{x-k\pi}$, jednostranné derivace jsou nevlastní ($\pm\infty$) – svislá tečna s „hrotem“. V $0$ je $f\ge0$ na okolí, tedy $0$ je lokální minimum; v $2\pi$ je $f\le0$ na okolí, tedy lokální maximum (obojí s hodnotou $0$).</li>
<li>$k$ liché ($\cos\frac{k\pi}2=0$): $f(x)\approx\sqrt{|x-k\pi|}\cdot\big(\mp\tfrac12(x-k\pi)\big)$, takže $f'(k\pi)=0$; $f$ zde mění znaménko, extrém tu není.</li></ul>` },
    { t: '(a) Body maxima a minima', b: String.raw`$f$ je spojitá a periodická, nabývá tedy maxima i minima (na $[0,4\pi]$ podle Weierstrassovy věty, a díky periodicitě na celém $\mathbb R$). Kandidáti jsou stacionární body a body $k\pi$; porovnáním hodnot ($M$, $-M$, $0$) a symetrií $x\mapsto4\pi-x$ (bod $\frac\pi3\mapsto\frac{11\pi}3$, $\frac{5\pi}3\mapsto\frac{7\pi}3$):
<ul><li><b>body maxima</b>: $\frac\pi3+4k\pi$, $\frac{11\pi}3+4k\pi$, hodnota $M=\sqrt{\frac{\sqrt3}{2}}\cdot\frac{\sqrt3}{2}$,</li>
<li><b>body minima</b>: $\frac{5\pi}3+4k\pi$, $\frac{7\pi}3+4k\pi$, hodnota $-M$, $k\in\mathbb Z$.</li></ul>
(Lokální, ne globální extrémy: minimum v $4k\pi$ a maximum v $2\pi+4k\pi$, hodnota $0$.)` },
    { t: '(b) Obor hodnot', b: String.raw`$f$ je spojitá na $\mathbb R$, nabývá hodnot $-M$ i $M$ a podle Darbouxovy vlastnosti všech hodnot mezi nimi. Větší ani menší hodnoty nenabývá (globální extrémy). Tedy
$$H_f=[-M,M]=\left[-\sqrt{\tfrac{\sqrt3}2}\cdot\tfrac{\sqrt3}2,\ \sqrt{\tfrac{\sqrt3}2}\cdot\tfrac{\sqrt3}2\right]=\left[-\tfrac{3^{3/4}}{2\sqrt2},\ \tfrac{3^{3/4}}{2\sqrt2}\right].$$` },
    { t: '(c) Konvexita v okolí $\\frac\\pi2$', b: String.raw`Na $(0,\pi)$ je $f'(x)=\frac12\cos\frac{3x}2\,(\sin x)^{-1/2}$, tedy
$$f''(x)=-\frac34\,\frac{\sin\frac{3x}2}{\sqrt{\sin x}}-\frac14\,\frac{\cos\frac{3x}2\cos x}{(\sin x)^{3/2}}.$$
V bodě $\frac\pi2$: $\sin\frac{3\pi}4=\frac{\sqrt2}2$, $\cos\frac\pi2=0$, proto $f''(\frac\pi2)=-\frac34\cdot\frac{\sqrt2}2=-\frac{3\sqrt2}8<0$.
Kdyby byla $f$ konvexní na otevřeném intervalu $I\ni\frac\pi2$, musela by mít (jako dvakrát diferencovatelná funkce) $f''\ge0$ na $I\cap(0,\pi)$, tedy i $f''(\frac\pi2)\ge0$ – spor. Naopak ze spojitosti $f''$ je $f''<0$ na jistém okolí $\frac\pi2$ a $f$ je tam ryze konkávní.
<b>Takový interval neexistuje.</b>` },
  ],
  note: 'Oficiální výsledky uvádějí obor hodnot jako $\\langle -\\sqrt{\\sqrt3/2}\\cdot\\frac{\\sqrt3}{2}, -\\sqrt{\\sqrt3/2}\\cdot\\frac{\\sqrt3}{2}\\rangle$ – u horní meze je chybně znaménko minus (překlep), správně $\\left[-M, M\\right]$.',
  graphs: [{
    title: 'Graf $f(x)=\\sqrt{|\\sin x|}\\cos\\frac{x}{2}$ (jedna perioda $4\\pi$)',
    x: [-1, 13.6], y: [-1.1, 1.1],
    fns: [{ f: x => sqrt(abs(sin(x))) * cos(x / 2), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.pow(Math.sqrt(3) / 2, 1.5), label: 'M' }, { y: -Math.pow(Math.sqrt(3) / 2, 1.5), label: '−M' }],
    points: [
      { x: PI / 3, y: Math.pow(Math.sqrt(3) / 2, 1.5), label: 'max π/3' },
      { x: 11 * PI / 3, y: Math.pow(Math.sqrt(3) / 2, 1.5), label: 'max 11π/3' },
      { x: 5 * PI / 3, y: -Math.pow(Math.sqrt(3) / 2, 1.5), label: 'min 5π/3' },
      { x: 7 * PI / 3, y: -Math.pow(Math.sqrt(3) / 2, 1.5), label: 'min 7π/3' },
      { x: PI / 2, y: sqrt(1) * cos(PI / 4), label: 'π/2: f″<0' },
    ],
  }],
},
]);
