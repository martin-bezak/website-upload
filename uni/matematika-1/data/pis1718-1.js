addSource({
  id: 'pis1718-1',
  name: '2017/18 – zkoušková písemka 1',
  lecturer: 'FSV 2017/18',
  year: '2017/18',
  file: 'Písemky s řešením (2017-2018) – Písemka 1',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{n\to\infty}(-1)^n\sqrt[n]{\frac{10^n+\cos n+n^3}{2^n+\sin n!+n^{10}}}.$$`,
  answer: String.raw`Limita neexistuje: $\sqrt[n]{\cdots}\to5$, takže sudé členy $\to5$ a liché $\to-5$.`,
  hint: String.raw`Bez znaménka $(-1)^n$ vytkněte pod odmocninou $10^n$ a $2^n$. Zbylé $n$-té odmocniny jdou k $1$ (dva strážníci). Potom porovnejte sudé a liché členy.`,
  tags: ['vytknutí nejrychleji rostoucího členu', 'n-tá odmocnina', 'dva strážníci', 'vybraná posloupnost', 'limita neexistuje'],
  steps: [
    { t: 'Odmocnina bez znaménka', b: String.raw`
Nejdřív vyřešíme posloupnost bez střídavého znaménka. Označme
$$a_n=\sqrt[n]{\frac{10^n+\cos n+n^3}{2^n+\sin n!+n^{10}}}.$$
V čitateli roste nejrychleji $10^n$, ve jmenovateli $2^n$ (růstová škála: $n^k\ll q^n$ pro $q>1$). Vytkneme je:
$$a_n=\frac{10\,\sqrt[n]{1+\frac{\cos n}{10^n}+\frac{n^3}{10^n}}}{2\,\sqrt[n]{1+\frac{\sin n!}{2^n}+\frac{n^{10}}{2^n}}}=5\,\frac{\sqrt[n]{b_n}}{\sqrt[n]{c_n}},$$
kde $b_n=1+\frac{\cos n}{10^n}+\frac{n^3}{10^n}$ a $c_n=1+\frac{\sin n!}{2^n}+\frac{n^{10}}{2^n}$.` },
    { t: 'Limity $b_n$ a $c_n$', b: String.raw`
<ul>
<li>$\left|\frac{\cos n}{10^n}\right|\le\frac1{10^n}\to0$ a $\left|\frac{\sin n!}{2^n}\right|\le\frac1{2^n}\to0$ (omezená krát nulová).</li>
<li>$\frac{n^3}{10^n}\to0$ a $\frac{n^{10}}{2^n}\to0$ podle růstové škály (mocnina $\ll$ exponenciála).</li>
</ul>
Z aritmetiky limit tedy $b_n\to1$ a $c_n\to1$.` },
    { t: 'Proč $\\sqrt[n]{b_n}\\to1$ (dva strážníci)', b: String.raw`
Pozor: nestačí říct „$1^{0}$“ – odmocnina je $b_n^{1/n}$ a jak základ, tak exponent se mění. Použijeme strážníky.
Protože $b_n\to1$, existuje $n_0$ tak, že pro $n\ge n_0$ je $\frac12\le b_n\le2$. Odmocnina je rostoucí, tedy
$$\sqrt[n]{\tfrac12}\le\sqrt[n]{b_n}\le\sqrt[n]{2}.$$
Obě krajní posloupnosti jdou k $1$ (známá limita $\sqrt[n]{a}\to1$ pro $a>0$), proto podle <b>věty o dvou strážnících</b> $\sqrt[n]{b_n}\to1$. Úplně stejně $\sqrt[n]{c_n}\to1$.
Z aritmetiky limit (jmenovatel má limitu $1\ne0$): $a_n\to5\cdot\frac11=5$.` },
    { t: 'Vliv znaménka $(-1)^n$ – vybrané posloupnosti', b: String.raw`
Zadaná posloupnost je $x_n=(-1)^na_n$. Uvažujme dvě vybrané posloupnosti:
$$x_{2k}=a_{2k}\to5,\qquad x_{2k+1}=-a_{2k+1}\to-5.$$
(Vybraná posloupnost z konvergentní $a_n$ má tutéž limitu $5$.)
Kdyby $\lim x_n$ existovala, musely by mít všechny vybrané posloupnosti stejnou limitu (<b>věta o limitě vybrané posloupnosti</b>). Protože $5\ne-5$, <b>limita neexistuje</b>.` },
  ],
  scoring: '3 b vytknutí, 3 b b_n, c_n → 1, 5 b strážníci pro n-tou odmocninu, 4 b závěr (vybrané posloupnosti).',
  graphs: [{
    title: 'Členy $x_n=(-1)^n\\sqrt[n]{\\cdots}$ – sudé se blíží $5$, liché $-5$',
    x: [0, 301], y: [-6, 6],
    seq: { a: n => (n % 2 ? -1 : 1) * 5 * Math.pow((1 + cos(n) / Math.pow(10, n) + n ** 3 / Math.pow(10, n)) / (1 + (n <= 18 ? sin(fact(n)) : 0) / Math.pow(2, n) + n ** 10 / Math.pow(2, n)), 1 / n), from: 1, to: 300, label: '$x_n$' },
    hlines: [{ y: 5, label: '5' }, { y: -5, label: '−5' }],
    note: 'Konvergence je pomalá, protože $n^{10}$ přeroste $2^n$ až kolem $n\\approx59$. Člen $\\sin n!/2^n$ je pro $n>18$ v grafu vynechán (v double nelze $n!$ přesně spočítat), jeho vliv je ale menší než $2^{-19}$.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{x\to0}\frac{\frac{\pi}{2}-\operatorname{arctg}\frac{1}{|x|}}{\sqrt{1-\cos x}}.$$`,
  answer: String.raw`$\sqrt2$`,
  hint: String.raw`Funkce je sudá, stačí limita zprava. Pro $x>0$ platí $\frac\pi2-\operatorname{arctg}\frac1x=\operatorname{arctg}x$; jmenovatel přepište pomocí $\frac{1-\cos x}{x^2}$.`,
  tags: ['sudá funkce', 'známé limity', 'arctg', 'jednostranné limity'],
  steps: [
    { t: 'Sudost – stačí limita zprava', b: String.raw`
Označme zadanou funkci $f$. Je definovaná na prstencovém okolí $P(0,2\pi)$ (tam $1-\cos x>0$) a je <b>sudá</b>: $|{-x}|=|x|$ a $\cos(-x)=\cos x$.
Proto $\lim_{x\to0^-}f(x)=\lim_{x\to0^+}f(x)$ a stačí spočítat limitu zprava. (Kvůli $|x|$ by se jinak musely počítat obě jednostranné limity.)` },
    { t: 'Úprava pro $x>0$', b: String.raw`
Pro $x>0$ je $|x|=x$ a $\sqrt{x^2}=x$, takže
$$f(x)=\frac{\frac\pi2-\operatorname{arctg}\frac1x}{x}\cdot\frac{x}{\sqrt{1-\cos x}}=\frac{\frac\pi2-\operatorname{arctg}\frac1x}{x}\cdot\frac{1}{\sqrt{\dfrac{1-\cos x}{x^2}}}.$$` },
    { t: 'První zlomek', b: String.raw`
Pro $x>0$ platí identita $\operatorname{arctg}x+\operatorname{arctg}\frac1x=\frac\pi2$, tedy
$$\lim_{x\to0^+}\frac{\frac\pi2-\operatorname{arctg}\frac1x}{x}=\lim_{x\to0^+}\frac{\operatorname{arctg}x}{x}=1$$
(známá limita). Ve vzorovém řešení je totéž odvozeno l'Hospitalovým pravidlem: typ $\frac00$, derivace čitatele je $-\frac{1}{1+1/x^2}\cdot\left(-\frac1{x^2}\right)=\frac1{1+x^2}\to1$, derivace jmenovatele $1$.` },
    { t: 'Druhý zlomek', b: String.raw`
Známá limita $\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$. Odmocnina je spojitá v bodě $\frac12$, takže
$$\lim_{x\to0^+}\frac{1}{\sqrt{\frac{1-\cos x}{x^2}}}=\frac1{\sqrt{1/2}}=\sqrt2.$$` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit $\lim_{x\to0^+}f(x)=1\cdot\sqrt2=\sqrt2$, ze sudosti i $\lim_{x\to0^-}f(x)=\sqrt2$. Tedy
$$\lim_{x\to0}\frac{\frac{\pi}{2}-\operatorname{arctg}\frac{1}{|x|}}{\sqrt{1-\cos x}}=\sqrt2.$$` },
  ],
  scoring: '6 b limita s arctg, 4 b limita s cos, 4 b zpracování absolutní hodnoty (sudost / jednostranné limity), 1 b závěr.',
  graphs: [{
    title: 'Graf $f(x)=\\dfrac{\\pi/2-\\operatorname{arctg}(1/|x|)}{\\sqrt{1-\\cos x}}$',
    x: [-3, 3], y: [0, 2],
    fns: [{ f: x => (PI / 2 - arctg(1 / abs(x))) / sqrt(1 - cos(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.SQRT2, label: 'L = √2' }],
    points: [{ x: 0, y: Math.SQRT2, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 15, level: 2,
  task: String.raw`Vyšetřete, ve kterých bodech je funkce
$$f(x)=\begin{cases}\dfrac{x-\sin x}{x^3}, & x\in\mathbb R\setminus\{0\},\\[2mm] \dfrac16, & x=0,\end{cases}$$
spojitá. Dále nalezněte (i jednostranné) derivace funkce $f$.`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. Pro $x\ne0$: $f'(x)=\dfrac{x(1-\cos x)-3(x-\sin x)}{x^4}$; $f'(0)=0$ (obě jednostranné derivace jsou $0$).`,
  hint: String.raw`Mimo nulu je $f$ podíl hladkých funkcí. V nule spočtěte $\lim\frac{x-\sin x}{x^3}$ a pak derivaci z definice – limitu $\frac{f(x)-1/6}{x}$.`,
  tags: ['spojitost', 'derivace z definice', "l'Hospitalovo pravidlo", 'Taylorův rozvoj'],
  steps: [
    { t: 'Spojitost mimo nulu', b: String.raw`Na $\mathbb R\setminus\{0\}$ je $f$ podílem spojitých funkcí s nenulovým jmenovatelem, tedy spojitá.` },
    { t: 'Spojitost v nule', b: String.raw`
Limita je typu $\frac00$; podle l'Hospitalova pravidla (čitatel i jmenovatel jsou diferencovatelné, jmenovatel $3x^2\ne0$ na $P(0)$, a limita podílu derivací existuje):
$$\lim_{x\to0}\frac{x-\sin x}{x^3}\overset{\text{l'H}}{=}\lim_{x\to0}\frac{1-\cos x}{3x^2}=\frac13\cdot\frac12=\frac16=f(0).$$
(Poslední limita je známá $\frac{1-\cos x}{x^2}\to\frac12$.) Tedy <b>$f$ je spojitá v $0$, a tedy na celém $\mathbb R$</b>.
Alternativně z Taylorova rozvoje $\sin x=x-\frac{x^3}{6}+\frac{x^5}{120}+o(x^5)$ dostáváme $f(x)=\frac16-\frac{x^2}{120}+o(x^2)$.` },
    { t: 'Derivace pro $x\\ne0$', b: String.raw`Derivace podílu:
$$f'(x)=\frac{(1-\cos x)x^3-(x-\sin x)\,3x^2}{x^6}=\frac{x(1-\cos x)-3(x-\sin x)}{x^4},\qquad x\ne0.$$` },
    { t: 'Derivace v nule z definice', b: String.raw`
$$f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0}\frac{\frac{x-\sin x}{x^3}-\frac16}{x}=\lim_{x\to0}\frac{6x-6\sin x-x^3}{6x^4}.$$
Typ $\frac00$, použijeme opakovaně l'Hospitala (předpoklady jako výše):
$$\overset{\text{l'H}}{=}\lim_{x\to0}\frac{6-6\cos x-3x^2}{24x^3}\overset{\text{l'H}}{=}\lim_{x\to0}\frac{6\sin x-6x}{72x^2}=\frac{6}{72}\lim_{x\to0}\frac{\sin x-x}{x^3}\cdot x=\frac1{12}\cdot\left(-\frac16\right)\cdot0=0.$$
(Ve druhém l'Hospitalovi jsme ověřili, že výsledná limita existuje – je to součin známé limity $\frac{\sin x-x}{x^3}\to-\frac16$ a $x\to0$.)
Z Taylorova rozvoje je to vidět hned: $\frac{f(x)-\frac16}{x}=-\frac{x}{120}+o(x)\to0$.` },
    { t: 'Závěr', b: String.raw`$f$ je spojitá na $\mathbb R$, má vlastní derivaci všude: $f'(x)=\frac{x(1-\cos x)-3(x-\sin x)}{x^4}$ pro $x\ne0$ a $f'(0)=0$ (tedy i $f'_+(0)=f'_-(0)=0$).` },
  ],
  scoring: '4 b spojitost na ℝ, 4 b derivace na ℝ∖{0}, 7 b derivace v 0.',
  graphs: [{
    title: 'Graf $f$ (plně) a $f\'$ (čárkovaně)',
    x: [-10, 10], y: [-0.06, 0.2],
    fns: [
      { f: x => (abs(x) < 1e-3 ? 1 / 6 - x * x / 120 : (x - sin(x)) / x ** 3), label: '$f(x)$', plain: 'f' },
      { f: x => (abs(x) < 1e-2 ? -x / 60 : (x * (1 - cos(x)) - 3 * (x - sin(x))) / x ** 4), label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [{ x: 0, y: 1 / 6, label: 'f(0)=1/6' }, { x: 0, y: 0, label: "f'(0)=0" }],
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\sin x+\frac{1}{6\sin x},\qquad x\in(0,\pi).$$
Nalezněte její lokální i globální extrémy a obor hodnot. Dále nalezněte její intervaly konvexity, konkávity a inflexní body.`,
  answer: String.raw`Ostrá lokální minima v $x_2=\arcsin\frac1{\sqrt6}$ a $x_3=\pi-\arcsin\frac1{\sqrt6}$ s hodnotou $\frac{2}{\sqrt6}$ (jsou to i globální minima), lokální maximum v $\frac\pi2$ s hodnotou $\frac76$ (globální maximum neexistuje). $H_f=\left[\frac2{\sqrt6},\infty\right)$. Konvexní na $(0,\frac\pi4]$ a $[\frac{3\pi}4,\pi)$, konkávní na $[\frac\pi4,\frac{3\pi}4]$, inflexní body $\frac\pi4$, $\frac{3\pi}4$.`,
  hint: String.raw`$f'(x)=\cos x\left(1-\frac{1}{6\sin^2x}\right)$. U druhé derivace substituujte $y=\sin^2x$ a čitatel rozložte.`,
  tags: ['průběh', 'goniometrická funkce', 'extrémy', 'konvexita'],
  steps: [
    { t: '1. Spojitost a limity v krajních bodech', b: String.raw`Na $(0,\pi)$ je $\sin x>0$, tedy $f$ je dobře definovaná a spojitá (součet a podíl spojitých funkcí). Graf je symetrický podle přímky $x=\frac\pi2$, protože $\sin(\pi-x)=\sin x$.
$$\lim_{x\to0^+}f(x)=\lim_{x\to\pi^-}f(x)=0+\frac{1}{0^+}=+\infty.$$
Globální maximum tedy neexistuje a přímky $x=0$, $x=\pi$ jsou svislé asymptoty.` },
    { t: '2. První derivace, monotonie', b: String.raw`
$$f'(x)=\cos x-\frac{\cos x}{6\sin^2x}=\cos x\left(1-\frac{1}{6\sin^2x}\right).$$
$f'(x)=0\iff\cos x=0$ nebo $\sin^2x=\frac16$. Protože $\sin x>0$ na $(0,\pi)$, je $\sin x=\frac1{\sqrt6}$, tj.
$$x_1=\frac\pi2,\qquad x_2=\arcsin\tfrac1{\sqrt6}\approx0{,}42,\qquad x_3=\pi-\arcsin\tfrac1{\sqrt6}\approx2{,}72.$$
Znaménko: závorka je záporná, když $\sin^2x<\frac16$ (tj. na $(0,x_2)$ a $(x_3,\pi)$), a $\cos x$ mění znaménko v $\frac\pi2$:
<table class="sign"><tr><th>interval</th><th>$(0,x_2)$</th><th>$(x_2,\frac\pi2)$</th><th>$(\frac\pi2,x_3)$</th><th>$(x_3,\pi)$</th></tr>
<tr><td>$\cos x$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>závorka</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>` },
    { t: '3. Extrémy a obor hodnot', b: String.raw`
<ul>
<li>V $\frac\pi2$ je ostré lokální maximum: $f(\frac\pi2)=1+\frac16=\frac76$. Není globální (limity v krajních bodech jsou $+\infty$).</li>
<li>V $x_2$ a $x_3$ jsou ostrá lokální minima: $f(x_2)=f(x_3)=\frac1{\sqrt6}+\frac{1}{6\cdot\frac1{\sqrt6}}=\frac{1}{\sqrt6}+\frac{1}{\sqrt6}=\frac{2}{\sqrt6}\approx0{,}816$.</li>
</ul>
Z monotonie: na $(0,\pi)$ je $f\ge\frac2{\sqrt6}$, takže v $x_2,x_3$ jsou <b>globální minima</b>. (Totéž dává AG nerovnost $s+\frac1{6s}\ge2\sqrt{\frac16}$.)
$f$ je spojitá, nabývá hodnoty $\frac2{\sqrt6}$ a u krajů jde k $+\infty$, tedy podle Darbouxovy vlastnosti
$$H_f=\left[\tfrac{2}{\sqrt6},\,+\infty\right).$$` },
    { t: '4. Druhá derivace', b: String.raw`
$$f''(x)=-\sin x-\frac16\cdot\frac{-\sin x\sin^2x-\cos x\cdot2\sin x\cos x}{\sin^4x}=-\sin x+\frac{\sin^2x+2\cos^2x}{6\sin^3x}=\frac{-6\sin^4x+\sin^2x+2\cos^2x}{6\sin^3x}.$$
Dosadíme $\cos^2x=1-\sin^2x$ a označíme $y=\sin^2x$: čitatel je $-6y^2-y+2=-(2y-1)(3y+2)$. Kořeny $y=\frac12$ a $y=-\frac23$ (ten nemá řešení). Tedy
$$f''(x)=\frac{(1-2\sin^2x)(3\sin^2x+2)}{6\sin^3x}=\frac{\cos 2x\,(3\sin^2x+2)}{6\sin^3x}.$$
Na $(0,\pi)$ jsou $3\sin^2x+2$ i $\sin^3x$ kladné, znaménko $f''$ je znaménko $\cos 2x$.` },
    { t: '5. Konvexita, konkávita, inflexe', b: String.raw`
$\cos2x=0$ na $(0,\pi)$ pro $x=\frac\pi4$ a $x=\frac{3\pi}4$ ($\sin^2x=\frac12$).
<table class="sign"><tr><th>interval</th><th>$(0,\frac\pi4)$</th><th>$(\frac\pi4,\frac{3\pi}4)$</th><th>$(\frac{3\pi}4,\pi)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
$f$ je <b>konvexní na $(0,\frac\pi4]$ a na $[\frac{3\pi}4,\pi)$, konkávní na $[\frac\pi4,\frac{3\pi}4]$</b>. Inflexní body jsou $\frac\pi4$ a $\frac{3\pi}4$ (existuje tam tečna a mění se konvexita), $f(\frac\pi4)=f(\frac{3\pi}4)=\frac1{\sqrt2}+\frac{\sqrt2}{6}=\frac{2\sqrt2}{3}\approx0{,}943$.` },
    { t: '6. Graf', b: String.raw`Graf je souměrný podle $x=\frac\pi2$, má tvar „W“ se dvěma minimy a jedním maximem, u krajů intervalu roste nade všechny meze. Viz graf níže.` },
  ],
  scoring: '1 b spojitost; 7 b první derivace (3 + 2 + 2: výpočet, monotonie, extrémy a obor hodnot); 7 b druhá derivace (3 + 2 + 2: výpočet, konvexita, inflexe).',
  graphs: [{
    title: 'Graf $f(x)=\\sin x+\\dfrac{1}{6\\sin x}$ na $(0,\\pi)$',
    x: [0, Math.PI], y: [0, 2.5],
    fns: [{ f: x => (x <= 0 || x >= PI ? NaN : sin(x) + 1 / (6 * sin(x))), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 0 }, { x: Math.PI }],
    points: [
      { x: Math.asin(1 / Math.sqrt(6)), y: 2 / Math.sqrt(6), label: 'min' },
      { x: Math.PI - Math.asin(1 / Math.sqrt(6)), y: 2 / Math.sqrt(6), label: 'min' },
      { x: Math.PI / 2, y: 7 / 6, label: 'lok. max' },
      { x: Math.PI / 4, y: 2 * Math.SQRT2 / 3, label: 'inflexe' },
      { x: 3 * Math.PI / 4, y: 2 * Math.SQRT2 / 3, label: 'inflexe' },
    ],
  }],
},
]);
