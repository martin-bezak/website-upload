addSource({ id: 'fsv0405-G', name: 'ZS 2004/05 (IES FSV), verze G', lecturer: 'neuvedeno', year: '2004/05', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0405/mi_g.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\left(\left(25+\frac1n\right)^6-\left(5+\frac1n\right)^{12}\right)\cdot\sqrt[6]{(n+2)^7-(n-1)^7}.$$`,
  answer: String.raw`$-54\cdot5^{10}\cdot\sqrt[6]{21}$`,
  hint: String.raw`Dvakrát binomická věta. V závorce se zruší $25^6=5^{12}$ a rozhodne člen s $\frac1n$, pod odmocninou člen s $n^6$.`,
  tags: ['binomická věta', 'vytknutí', 'aritmetika limit'],
  steps: [
    { t: 'Závorka', b: String.raw`$$\left(25+\tfrac1n\right)^6=25^6+6\cdot25^5\cdot\tfrac1n+\dots,\qquad\left(5+\tfrac1n\right)^{12}=5^{12}+12\cdot5^{11}\cdot\tfrac1n+\dots,$$
další členy obsahují $\frac1{n^2}$ a vyšší mocniny. Protože $25^6=5^{12}$, je rozdíl
$$\frac1n\left(6\cdot5^{10}-60\cdot5^{10}+\alpha_n\right)=\frac1n\left(-54\cdot5^{10}+\alpha_n\right),\qquad\alpha_n\to0.$$` },
    { t: 'Odmocnina', b: String.raw`$$(n+2)^7-(n-1)^7=(n^7+14n^6+\dots)-(n^7-7n^6+\dots)=n^6(21+\beta_n),\qquad\beta_n\to0,$$
tedy odmocnina je $n\sqrt[6]{21+\beta_n}$ a $\sqrt[6]{21+\beta_n}\to\sqrt[6]{21}$ (spojitost odmocniny).` },
    { t: 'Závěr', b: String.raw`Po zkrácení $n$ vyjde $\mathbf{-54\cdot5^{10}\cdot\sqrt[6]{21}}\approx-8{,}76\cdot10^8$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n/10^8$ a její limita',
    x: [0, 41], y: [-14, 0],
    seq: { a: n => ((25 + 1 / n) ** 6 - (5 + 1 / n) ** 12) * pow((n + 2) ** 7 - (n - 1) ** 7, 1 / 6) / 1e8, from: 5, to: 40, label: '$a_n/10^8$' },
    hlines: [{ y: -54 * 5 ** 10 * pow(21, 1 / 6) / 1e8, label: 'L/10⁸ ≈ −8,76' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{3^{\left(2^{x+1}-2\right)}-1}{\sqrt{1-\cos x}}.$$`,
  answer: String.raw`Limita neexistuje: zleva $-2\sqrt2\log2\log3$, zprava $2\sqrt2\log2\log3$.`,
  hint: String.raw`Čitatele i jmenovatele porovnejte s $x$, resp. $|x|$: $\sqrt{1-\cos x}=|x|\sqrt{\frac{1-\cos x}{x^2}}$.`,
  tags: ['jednostranné limity', 'neexistence limity', 'VOLSF', 'exponenciála'],
  steps: [
    { t: 'Čitatel dělený x', b: String.raw`Označme $w(x)=(2^{x+1}-2)\log3=2\log3\,(e^{x\log2}-1)$. Pro $x\neq0$ je $w(x)\neq0$ a
$$\frac{3^{2^{x+1}-2}-1}x=\frac{e^{w(x)}-1}{w(x)}\cdot2\log3\cdot\log2\cdot\frac{e^{x\log2}-1}{x\log2}\to2\log2\log3,$$
oba zlomky podle <b>VOLSF</b> s vnější $\lim_{y\to0}\frac{e^y-1}y=1$.` },
    { t: 'Jmenovatel dělený |x|', b: String.raw`$$\frac{\sqrt{1-\cos x}}{|x|}=\sqrt{\frac{1-\cos x}{x^2}}\to\frac1{\sqrt2}.$$` },
    { t: 'Závěr', b: String.raw`Výraz je $\dfrac{3^{2^{x+1}-2}-1}x\cdot\dfrac{|x|}{\sqrt{1-\cos x}}\cdot\operatorname{sgn}x$, a proto
$$\lim_{x\to0+}=2\sqrt2\log2\log3,\qquad\lim_{x\to0-}=-2\sqrt2\log2\log3$$
(přibližně $\pm2{,}154$). <b>Oboustranná limita neexistuje.</b>` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1, 1], y: [-4, 8],
    fns: [{ f: x => abs(x) < 1e-6 ? NaN : (pow(3, pow(2, x + 1) - 2) - 1) / (Math.SQRT2 * abs(sin(x / 2))), label: '$h(x)$', plain: 'h' }],
    points: [{ x: 0, y: 2 * Math.SQRT2 * Math.LN2 * ln(3), open: true, label: 'zprava' }, { x: 0, y: -2 * Math.SQRT2 * Math.LN2 * ln(3), open: true, label: 'zleva' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\min\{x,\,\sqrt[3]x,\,x^2\}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. $f'(x)=1$ na $(-\infty,-1)$, $f'(x)=\dfrac1{3\sqrt[3]{x^2}}$ na $(-1,0)\cup(1,\infty)$, $f'(x)=2x$ na $(0,1)$; $f'_-(-1)=1$, $f'_+(-1)=\frac13$, $f'_-(0)=+\infty$, $f'_+(0)=0$, $f'_-(1)=2$, $f'_+(1)=\frac13$.`,
  hint: String.raw`Grafy se protínají jen v bodech $-1$, $0$ a $1$. Na každém ze čtyř intervalů určete nejmenší z funkcí.`,
  tags: ['minimum funkcí', 'třetí odmocnina', 'jednostranné derivace', 'nevlastní derivace'],
  steps: [
    { t: 'Předpis po částech', b: String.raw`Průsečíky dvojic funkcí leží v $\{-1,0,1\}$, na intervalech mezi nimi se pořadí nemění:
<ul>
<li>$x<-1$: $x<\sqrt[3]x<0\lt x^2$, minimum $x$.</li>
<li>$x\in(-1,0)$: $\sqrt[3]x\lt x<0\lt x^2$, minimum $\sqrt[3]x$.</li>
<li>$x\in(0,1)$: $x^2\lt x<\sqrt[3]x$, minimum $x^2$.</li>
<li>$x>1$: $\sqrt[3]x\lt x\lt x^2$, minimum $\sqrt[3]x$.</li>
</ul>` },
    { t: 'Spojitost', b: String.raw`Minimum spojitých funkcí je spojité, $f$ je <b>spojitá na $\mathbb R$</b>. $f(-1)=-1$, $f(0)=0$, $f(1)=1$.` },
    { t: 'Derivace uvnitř intervalů', b: String.raw`$$f'(x)=\begin{cases}1,&x\in(-\infty,-1),\\[2pt]\dfrac1{3\sqrt[3]{x^2}},&x\in(-1,0)\cup(1,\infty),\\[6pt]2x,&x\in(0,1).\end{cases}$$` },
    { t: 'Body −1, 0, 1', b: String.raw`Ze spojitosti a věty o limitě derivace:
$$f'_-(-1)=1,\ f'_+(-1)=\tfrac13;\qquad f'_-(0)=+\infty,\ f'_+(0)=0;\qquad f'_-(1)=2,\ f'_+(1)=\tfrac13.$$
V žádném z těchto bodů oboustranná derivace neexistuje.` },
  ],
  note: String.raw`V oficiálních výsledcích je u $f'(x)=1$ uveden interval $(-\infty,1)$, jde o překlep, správně je $(-\infty,-1)$.`,
  graphs: [{
    title: 'Graf $f(x)=\\min\\{x,\\sqrt[3]x,x^2\\}$',
    x: [-2.5, 3], y: [-2.5, 2.5],
    fns: [{ f: x => min(x, cbrt(x), x * x), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: -1, label: 'zlom' }, { x: 0, y: 0, label: 'zlom' }, { x: 1, y: 1, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\frac4x+\frac14\operatorname{arctg}x.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$, lichá, $H_f=(-\frac\pi2,-\frac\pi8)\cup(\frac\pi8,\frac\pi2)$. Klesající na $(-\infty,0)$ a na $(0,\infty)$, bez extrémů. Konkávní na $(-\infty,-2]$ a $(0,2]$, konvexní na $[-2,0)$ a $[2,\infty)$, inflexe $\pm2$. Asymptoty $y=\frac\pi8$ v $+\infty$ a $y=-\frac\pi8$ v $-\infty$; v $0$ skok.`,
  hint: String.raw`Funkce je lichá. Po úpravě $f'(x)=-\dfrac{15x^2}{4(x^2+16)(x^2+1)}$.`,
  tags: ['průběh', 'arctg', 'lichá funkce', 'skok', 'vodorovná asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{0\}$, $f$ je na něm spojitá a <b>lichá</b>. Vyšetříme $(0,\infty)$, kde je $f>0$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to0+}f=\frac\pi2+0=\frac\pi2,\qquad\lim_{x\to+\infty}f=0+\frac14\cdot\frac\pi2=\frac\pi8.$$` },
    { t: '3. První derivace, monotonie', b: String.raw`$$f'(x)=\frac1{1+\frac{16}{x^2}}\cdot\left(-\frac4{x^2}\right)+\frac1{4(1+x^2)}=-\frac4{x^2+16}+\frac1{4(x^2+1)}=-\frac{15x^2}{4(x^2+16)(x^2+1)}<0.$$
$f$ je <b>klesající</b> na $(0,\infty)$ a na $(-\infty,0)$ (ne na celém $D_f$). Extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`S $(x^2+16)(x^2+1)=x^4+17x^2+16$:
$$f''(x)=-\frac{15}4\cdot\frac{2x(x^4+17x^2+16)-x^2(4x^3+34x)}{(x^4+17x^2+16)^2}=\frac{15x(x^4-16)}{2(x^4+17x^2+16)^2}.$$
<b>Konkávní</b> na $(0,2]$, <b>konvexní</b> na $[2,\infty)$; z lichosti konvexní na $[-2,0)$ a konkávní na $(-\infty,-2]$. <b>Inflexní body</b> $\pm2$, $f(2)=\frac54\operatorname{arctg}2\approx1{,}384$, $f'(2)=-\frac3{20}$.` },
    { t: '5. Asymptoty', b: String.raw`Vodorovné $y=\frac\pi8$ v $+\infty$ a $y=-\frac\pi8$ v $-\infty$. Svislá v $0$ není, je tam skok z $-\frac\pi2$ na $\frac\pi2$. Pro graf: $f'(x)\to0$ pro $x\to0$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(0,\infty)$ klesá $f$ spojitě od $\frac\pi2$ k $\frac\pi8$, krajní hodnoty se nenabývají. Z lichosti $H_f=(-\frac\pi2,-\frac\pi8)\cup(\frac\pi8,\frac\pi2)$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac4x+\\frac14\\operatorname{arctg}x$',
    x: [-20, 20], y: [-2, 2],
    fns: [{ f: x => arctg(4 / x) + arctg(x) / 4, label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 0, q: PI / 8 }, { k: 0, q: -PI / 8 }],
    points: [{ x: 2, y: 1.25 * arctg(2), label: 'inflexe' }, { x: -2, y: -1.25 * arctg(2), label: 'inflexe' }, { x: 0, y: PI / 2, open: true }, { x: 0, y: -PI / 2, open: true }],
  }],
},
]);
