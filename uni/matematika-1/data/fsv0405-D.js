addSource({ id: 'fsv0405-D', name: 'ZS 2004/05 (IES FSV), verze D', lecturer: 'neuvedeno', year: '2004/05', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0405/mi_d.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{(n+7)^{50}-(n^2+1)^{25}}{\sqrt{n^{100}+n^{99}-1}-\sqrt{n^{100}+2n^{99}+1}}.$$`,
  answer: String.raw`$-700$`,
  hint: String.raw`V čitateli binomická věta (rozhodne člen s $n^{49}$), jmenovatele rozšiřte součtem odmocnin.`,
  tags: ['binomická věta', 'rozšíření odmocnin', 'vytknutí'],
  steps: [
    { t: 'Čitatel', b: String.raw`Podle binomické věty $(n+7)^{50}=n^{50}+350n^{49}+P(n)$ a $(n^2+1)^{25}=n^{50}+Q(n)$, kde $P,Q$ jsou polynomy stupně $48$. Čitatel je
$$n^{49}(350+\alpha_n),\qquad\alpha_n\to0.$$` },
    { t: 'Jmenovatel', b: String.raw`$$\frac{(n^{100}+n^{99}-1)-(n^{100}+2n^{99}+1)}{\sqrt{n^{100}+n^{99}-1}+\sqrt{n^{100}+2n^{99}+1}}=\frac{-n^{99}-2}{n^{50}A_n}=-n^{49}\cdot\frac{1+\frac2{n^{99}}}{A_n},$$
kde $A_n=\sqrt{1+\frac1n-\frac1{n^{100}}}+\sqrt{1+\frac2n+\frac1{n^{100}}}\to2$.` },
    { t: 'Závěr', b: String.raw`Po zkrácení $n^{49}$
$$-\frac{(350+\alpha_n)A_n}{1+\frac2{n^{99}}}\to-350\cdot2=\mathbf{-700}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $-700$',
    x: [0, 42], y: [-1200, 0],
    seq: { a: k => { const n = 50 * k; return -n * (Math.expm1(50 * Math.log1p(7 / n)) - Math.expm1(25 * Math.log1p(1 / (n * n)))) * (sqrt(1 + 1 / n) + sqrt(1 + 2 / n)); }, from: 7, to: 41, label: '$a_{50k}$' },
    hlines: [{ y: -700, label: 'L = −700' }],
    note: 'Konvergence je pomalá, vykreslen je každý padesátý člen: $a_{350},a_{400},\\dots$',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\frac{\log\left(1+2^x+3^x+4^x\right)\cdot\log(1+x^2)}{x\log x}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$4\log2$`,
  hint: String.raw`Rozdělte na součin $\dfrac{\log(1+2^x+3^x+4^x)}x\cdot\dfrac{\log(1+x^2)}{\log x}$ a v logaritmech vytkněte.`,
  tags: ['logaritmus', 'vytknutí', 'růstová škála'],
  steps: [
    { t: 'První činitel', b: String.raw`Vytkneme $4^x$:
$$\frac{\log(1+2^x+3^x+4^x)}x=\log4+\frac{\log\left(4^{-x}+2^{-x}+\left(\frac34\right)^x+1\right)}x\to\log4,$$
protože čitatel posledního zlomku jde k $\log1=0$ a jmenovatel k $\infty$.` },
    { t: 'Druhý činitel', b: String.raw`Vytkneme $x^2$ (pro $x>1$):
$$\frac{\log(1+x^2)}{\log x}=2+\frac{\log\left(1+\frac1{x^2}\right)}{\log x}\to2.$$` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit $2\log4=\mathbf{4\log2}\approx2{,}773$.` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $4\\log2$',
    x: [1.2, 50], y: [0, 6],
    fns: [{ f: x => x > 1 ? ln(1 + pow(2, x) + pow(3, x) + pow(4, x)) * ln(1 + x * x) / (x * ln(x)) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 4 * Math.LN2, label: 'L = 4 log 2' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=(x-[x])\cdot x,\qquad[\dots]\text{ znamená celou část,}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`Spojitá v $\mathbb R\setminus(\mathbb Z\setminus\{0\})$, v $\mathbb Z\setminus\{0\}$ jen zprava. $f'(x)=2x-[x]$ pro $x\notin\mathbb Z$; $f'_+(k)=k$ pro $k\in\mathbb Z$; $f'_-(0)=1$, $f'_-(k)=-\infty$ pro $k>0$ a $+\infty$ pro $k<0$.`,
  hint: String.raw`Na $[k,k+1)$ je $f(x)=(x-k)x$. Bod $0$ je výjimečný, protože činitel $x$ tam skok celé části zruší.`,
  tags: ['celá část', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Spojitost', b: String.raw`Na $[k,k+1)$ je $f(x)=(x-k)x$, tedy $f$ je spojitá uvnitř a v $k$ zprava s $f(k)=0$. Zleva
$$\lim_{x\to k-}f(x)=\lim_{x\to k-}(x-k+1)x=k.$$
To se rovná $f(k)=0$ jen pro $k=0$. V nenulových celých číslech je $f$ spojitá <b>jen zprava</b>, jinde spojitá.` },
    { t: 'Derivace mimo celá čísla', b: String.raw`$f(x)=x^2-kx$ na $(k,k+1)$, proto
$$f'(x)=2x-[x],\qquad x\notin\mathbb Z.$$` },
    { t: 'Derivace zprava', b: String.raw`$$f'_+(k)=\lim_{x\to k+}\frac{(x-k)x-0}{x-k}=k.$$` },
    { t: 'Derivace zleva', b: String.raw`Pro $k=0$: $f'_-(0)=\lim_{x\to0-}\dfrac{(x+1)x}x=1$ (a $f'_+(0)=0$, derivace v $0$ neexistuje).
Pro $k\neq0$: $f'_-(k)=\lim_{x\to k-}\dfrac{(x-k+1)x}{x-k}$, čitatel jde ke $k$, jmenovatel k $0^-$:
$$f'_-(k)=\begin{cases}-\infty,&k>0,\\+\infty,&k<0.\end{cases}$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(x-[x])\\,x$',
    x: [-3, 4], y: [-3, 4.5],
    fns: [{ f: x => (x - floor(x)) * x, label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 0, label: 'zlom' }, { x: 1, y: 0 }, { x: 1, y: 1, open: true }, { x: 2, y: 0 }, { x: 2, y: 2, open: true }, { x: 3, y: 0 }, { x: 3, y: 3, open: true }, { x: -1, y: 0 }, { x: -1, y: -1, open: true }, { x: -2, y: 0 }, { x: -2, y: -2, open: true }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac12x+\log(x^2+1).$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$D_f=H_f=\mathbb R$. Rostoucí na $(-\infty,-2-\sqrt3]$ a $[-2+\sqrt3,\infty)$, klesající na $[-2-\sqrt3,-2+\sqrt3]$; lok. maximum v $-2-\sqrt3$, lok. minimum v $-2+\sqrt3$. Konkávní na $(-\infty,-1]$ a $[1,\infty)$, konvexní na $[-1,1]$, inflexe $\pm1$. Asymptoty nejsou.`,
  hint: String.raw`$f'(x)=\dfrac{x^2+4x+1}{2(x^2+1)}$. U asymptot si dejte pozor: $\frac{f(x)}x\to\frac12$ ještě nestačí.`,
  tags: ['průběh', 'logaritmus', 'bez asymptot'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$x^2+1>0$ všude, tedy $D_f=\mathbb R$ a $f$ je spojitá. $f(1)=\frac12+\log2$, $f(-1)=-\frac12+\log2$, není sudá ani lichá, ani periodická. $f(0)=0$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to+\infty}f=+\infty,\qquad\lim_{x\to-\infty}x\left(\frac12+\frac{\log(x^2+1)}x\right)=-\infty,$$
protože podle škály $\frac{\log(x^2+1)}x\to0$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\frac12+\frac{2x}{x^2+1}=\frac{x^2+4x+1}{2(x^2+1)},\qquad\text{kořeny }x=-2\pm\sqrt3.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2-\sqrt3)$</th><th>$(-2-\sqrt3,-2+\sqrt3)$</th><th>$(-2+\sqrt3,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
<b>Lokální maximum</b> v $-2-\sqrt3\approx-3{,}73$ (hodnota asi $0{,}837$), <b>lokální minimum</b> v $-2+\sqrt3\approx-0{,}27$ (hodnota asi $-0{,}065$). Globální extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\frac{2(x^2+1)-4x^2}{(x^2+1)^2}=\frac{2(1-x^2)}{(x^2+1)^2}.$$
<b>Konvexní</b> na $[-1,1]$, <b>konkávní</b> na $(-\infty,-1]$ a $[1,\infty)$. <b>Inflexní body</b> $\pm1$, $f(\pm1)=\pm\frac12+\log2$, $f'(1)=\frac32$, $f'(-1)=-\frac12$.` },
    { t: '5. Asymptoty', b: String.raw`$\lim_{x\to\pm\infty}\frac{f(x)}x=\frac12$, ale $f(x)-\frac12x=\log(x^2+1)\to+\infty$. Asymptoty <b>neexistují</b>.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Ze spojitosti a limit $\pm\infty$ je $H_f=\mathbb R$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac12x+\\log(x^2+1)$',
    x: [-10, 5], y: [-2, 5],
    fns: [{ f: x => x / 2 + ln(x * x + 1), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -2 - sqrt(3), y: (-2 - sqrt(3)) / 2 + ln((2 + sqrt(3)) ** 2 + 1), label: 'lok. max' }, { x: -2 + sqrt(3), y: (-2 + sqrt(3)) / 2 + ln((2 - sqrt(3)) ** 2 + 1), label: 'lok. min' }, { x: 1, y: 0.5 + Math.LN2, label: 'inflexe' }, { x: -1, y: -0.5 + Math.LN2 }],
  }],
},
]);
