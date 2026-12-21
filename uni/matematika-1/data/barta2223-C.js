addSource({
  id: 'barta2223-C',
  name: 'Bárta – ZS 2022/23, verze C (25. 1. 2023)',
  lecturer: 'Bárta',
  year: '2022/23',
  file: 'zk_pisemky2223.pdf (verze C) + 2_Barta_2022_2023_pisemky_reseni_pisC.pdf',
}, [
{
  n: 1, cat: 'posl', points: 10, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\sqrt[n]{\frac{\frac{3^n+1}{2^n+1}-1}{\frac{2^n-1}{3^n-1}+1}}.$$`,
  answer: String.raw`$\dfrac32$`,
  hint: String.raw`V čitateli vytkněte $\frac{3^n}{2^n}$, jmenovatel jde k $1$. Pak $\sqrt[n]{(3/2)^n}=\frac32$ a zbylou $n$-tou odmocninu z výrazu s limitou $1$ odhadněte dvěma strážníky.`,
  tags: ['n-tá odmocnina', 'vytýkání', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'Vytknutí nejrychleji rostoucích členů', b: String.raw`V čitateli: $\dfrac{3^n+1}{2^n+1}=\dfrac{3^n}{2^n}\cdot\dfrac{1+3^{-n}}{1+2^{-n}}$ a $1=\dfrac{3^n}{2^n}\left(\dfrac23\right)^n$, tedy
$$\frac{3^n+1}{2^n+1}-1=\frac{3^n}{2^n}\left(\frac{1+3^{-n}}{1+2^{-n}}-\left(\frac23\right)^n\right).$$
Ve jmenovateli: $\dfrac{2^n-1}{3^n-1}=\left(\dfrac23\right)^n\dfrac{1-2^{-n}}{1-3^{-n}}$.` },
    { t: 'Vytknutí z odmocniny', b: String.raw`Protože $\sqrt[n]{(3/2)^n}=\frac32$:
$$a_n=\frac32\sqrt[n]{b_n},\qquad b_n=\frac{\frac{1+3^{-n}}{1+2^{-n}}-\left(\frac23\right)^n}{1+\left(\frac23\right)^n\frac{1-2^{-n}}{1-3^{-n}}}.$$` },
    { t: 'Limita výrazu pod odmocninou', b: String.raw`Geometrické posloupnosti $3^{-n},2^{-n},(2/3)^n$ jdou k $0$ (kvocient v $(0,1)$). Z aritmetiky limit
$$\lim_{n\to\infty}b_n=\frac{\frac{1+0}{1+0}-0}{1+0\cdot\frac{1-0}{1-0}}=1.$$` },
    { t: 'Dva strážníci pro $n$-tou odmocninu', b: String.raw`Protože $b_n\to1$, existuje $n_0$ tak, že pro $n\ge n_0$ je $\frac12\le b_n\le2$. Pak
$$\sqrt[n]{\tfrac12}\le\sqrt[n]{b_n}\le\sqrt[n]2.$$
Známá limita $\sqrt[n]{a}\to1$ pro $a>0$, takže obě meze jdou k $1$ a podle <b>věty o dvou strážnících</b> $\sqrt[n]{b_n}\to1$.
(Pozor: nestačí „$b_n\to1$, tedy $\sqrt[n]{b_n}\to1^{1/n}$“ – exponent $\frac1n$ se mění s $n$, proto strážníci.)` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=\frac32\cdot1=\frac32.$$` },
  ],
  scoring: '2 b vytknutí v čitateli, 2 b úprava jmenovatele, 1 b aritmetika limit, 3 b odhad strážníky, 1 b věta o dvou strážnících, 1 b výsledek.',
  graphs: [{
    title: 'Členy posloupnosti a limita $3/2$',
    x: [0, 61], y: [0, 1.7],
    seq: { a: n => Math.pow(((Math.pow(3, n) + 1) / (Math.pow(2, n) + 1) - 1) / ((Math.pow(2, n) - 1) / (Math.pow(3, n) - 1) + 1), 1 / n), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 1.5, label: 'L = 3/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}\ln\left(x2^x+x\sin\sqrt x\right)\cdot\operatorname{tg}\frac{x}{x^2+1}.$$`,
  answer: String.raw`$\ln 2$`,
  hint: String.raw`$\operatorname{tg}\frac{x}{x^2+1}\approx\frac1x$ a $\ln(x2^x+\dots)\approx x\ln2$. Tangens rozepište přes $\frac{\sin t}{t}$, z logaritmu vytkněte $x\,2^x$.`,
  tags: ['VOLSF', 'známé limity', 'logaritmus', 'typ 0·∞'],
  steps: [
    { t: 'Úprava tangenty', b: String.raw`Pro velká $x$ je $t=\frac{x}{x^2+1}\in(0,1)$, a tedy $\operatorname{tg}t=\frac{\sin t}{\cos t}$:
$$\operatorname{tg}\frac{x}{x^2+1}=\frac{\sin\frac{x}{x^2+1}}{\frac{x}{x^2+1}}\cdot\frac{x}{x^2+1}\cdot\frac1{\cos\frac{x}{x^2+1}}=\frac{\sin\frac{x}{x^2+1}}{\frac{x}{x^2+1}}\cdot\frac{1}{x\left(1+\frac1{x^2}\right)\cos\frac{x}{x^2+1}}.$$` },
    { t: 'Úprava logaritmu', b: String.raw`Vytkneme $x2^x$ (pro $x>0$ je $1+\frac{\sin\sqrt x}{2^x}>0$):
$$\ln\left(x2^x+x\sin\sqrt x\right)=\ln\left(x2^x\left(1+\frac{\sin\sqrt x}{2^x}\right)\right)=x\ln2+\ln x+\ln\left(1+\frac{\sin\sqrt x}{2^x}\right)$$
$$=x\left(\ln2+\frac{\ln x}{x}+\frac{\ln\left(1+\frac{\sin\sqrt x}{2^x}\right)}{x}\right).$$` },
    { t: 'Složení', b: String.raw`Po zkrácení $x$:
$$\ln(\dots)\cdot\operatorname{tg}(\dots)=\frac{\sin\frac{x}{x^2+1}}{\frac{x}{x^2+1}}\cdot\frac{\ln2+\frac{\ln x}{x}+\frac1x\ln\left(1+\frac{\sin\sqrt x}{2^x}\right)}{\left(1+\frac1{x^2}\right)\cos\frac{x}{x^2+1}}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\sin t}{t}$ s $t=\frac{x}{x^2+1}$: limita $1$ podle <b>VOLSF (P)</b> – vnější $\lim_{t\to0}\frac{\sin t}t=1$, vnitřní $\frac x{x^2+1}\to0$ a $\frac x{x^2+1}\neq0$ na $P(+\infty)$.</li>
<li>$\dfrac{\ln x}{x}\to0$ (růstová škála).</li>
<li>$\dfrac{\sin\sqrt x}{2^x}\to0$ (omezená krát nulová), tedy $1+\frac{\sin\sqrt x}{2^x}\to1$ a ze <b>spojitosti logaritmu v bodě 1</b> $\ln(\dots)\to0$; navíc $\frac1x\to0$.</li>
<li>$\cos\frac{x}{x^2+1}\to\cos0=1$ – <b>VOLSF (S)</b>, spojitost kosinu v $0$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Jmenovatel má limitu $1\cdot1=1\ne0$, z aritmetiky limit
$$\lim_{x\to+\infty}\ln\left(x2^x+x\sin\sqrt x\right)\operatorname{tg}\frac{x}{x^2+1}=1\cdot\frac{\ln2+0+0\cdot0}{1\cdot1}=\ln2.$$` },
  ],
  scoring: '2 b rozklad tangenty, 1 b úprava, 4 b úprava logaritmu, 2 b VOLSF (P) pro sin t/t, 3 b ln(1+sin√x/2ˣ) → 0 (omezená krát nulová + spojitost ln), 2 b VOLSF (S) spojitost cos, 1 b výsledek.',
  graphs: [{
    title: 'Graf funkce pro velká $x$',
    x: [1, 80], y: [0, 1.2],
    fns: [{ f: x => ln(x * Math.pow(2, x) + x * sin(Math.sqrt(x))) * tg(x / (x * x + 1)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.LN2, label: 'L = ln 2' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\left|x^3\operatorname{arctg}(x+x^2)\right|.$$`,
  answer: String.raw`$g$ je spojitá na $\mathbb R$. $g(x)=x^3\operatorname{arctg}(x+x^2)$ na $[-1,\infty)$, $g(x)=-x^3\operatorname{arctg}(x+x^2)$ na $(-\infty,-1)$. $g'(x)=\pm\left(3x^2\operatorname{arctg}(x+x^2)+\frac{x^3(2x+1)}{1+(x+x^2)^2}\right)$ (znaménko $+$ pro $x>-1$, $-$ pro $x<-1$); $g'(0)=0$; $g'_-(-1)=-1$, $g'_+(-1)=1$, $g'(-1)$ neexistuje.`,
  hint: String.raw`Zjistěte znaménko $x^3\operatorname{arctg}(x(1+x))$: nulové body jsou $0$ a $-1$. V $0$ výraz znaménko nemění (oba činitele mění znaménko současně!), v $-1$ ano.`,
  tags: ['absolutní hodnota', 'věta o limitě derivace', 'jednostranné derivace'],
  steps: [
    { t: 'Spojitost', b: String.raw`$D_g=\mathbb R$ a $g$ je spojitá na $\mathbb R$ jako složení spojitých funkcí ($|\cdot|$, polynom, arctg).` },
    { t: 'Znaménko výrazu v absolutní hodnotě', b: String.raw`$\operatorname{arctg}(x+x^2)$ má znaménko $x(1+x)$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$x^3$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$\operatorname{arctg}(x+x^2)$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>součin</td><td>$-$</td><td>$+$</td><td>$+$</td></tr></table>
$$g(x)=\begin{cases}x^3\operatorname{arctg}(x+x^2),&x\in[-1,\infty),\\-x^3\operatorname{arctg}(x+x^2),&x\in(-\infty,-1).\end{cases}$$` },
    { t: 'Derivace mimo bod −1', b: String.raw`Na otevřených intervalech $(-1,\infty)$ a $(-\infty,-1)$ je $g$ součin diferencovatelných funkcí:
$$g'(x)=3x^2\operatorname{arctg}(x+x^2)+\frac{x^3(2x+1)}{1+(x+x^2)^2},\quad x\in(-1,\infty),$$
$$g'(x)=-3x^2\operatorname{arctg}(x+x^2)-\frac{x^3(2x+1)}{1+(x+x^2)^2},\quad x\in(-\infty,-1).$$
<b>Bod $0$ není problémový:</b> na celém okolí $(-1,\infty)$ bodu $0$ je $g(x)=x^3\operatorname{arctg}(x+x^2)$ (absolutní hodnota tu nic nemění), proto vzorec platí i v $0$: $g'(0)=0$. (Z definice: $\frac{g(h)-g(0)}{h}=h^2\operatorname{arctg}(h+h^2)\to0$.)` },
    { t: 'Jednostranné derivace v −1', b: String.raw`$g$ je spojitá v $-1$, podle věty o limitě derivace a spojitosti výrazů ($\operatorname{arctg}0=0$, $(-1)^3\cdot(-1)=1$):
$$g'_+(-1)=\lim_{x\to-1^+}g'(x)=0+\frac{(-1)\cdot(-1)}{1+0}=1,\qquad g'_-(-1)=\lim_{x\to-1^-}g'(x)=-1.$$
Jednostranné derivace se liší, <b>$g'(-1)$ neexistuje</b>.` },
  ],
  scoring: '1 b D_g, 1 b spojitost, 1+1 b derivace na intervalech, 1+1 b jednostranné derivace v −1, 1 b neexistence g′(−1), 3 b zdůvodnění g′(0).',
  graphs: [{
    title: 'Graf $g(x)=|x^3\\operatorname{arctg}(x+x^2)|$',
    x: [-1.8, 0.9], y: [-0.1, 0.8],
    fns: [{ f: x => abs(x ** 3 * arctg(x + x * x)), label: '$g(x)$', plain: 'g' }],
    points: [{ x: -1, y: 0, label: 'hrot, $g\'(-1)$ neex.' }, { x: 0, y: 0, label: '$g\'(0)=0$' }],
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{x^2}{\sqrt[3]{x-4}}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{4\}$. Rostoucí na $(-\infty,0]$ a $[\frac{24}5,\infty)$, klesající na $[0,4)$ a $(4,\frac{24}5]$; lok. maximum $f(0)=0$, lok. minimum $f(\frac{24}5)=\frac{576}{25\sqrt[3]{4/5}}\approx24{,}82$. Konkávní na $(-\infty,4)$, konvexní na $(4,\infty)$, bez inflexe. Svislá asymptota $x=4$, jiné asymptoty nejsou. $H_f=(-\infty,0]\cup[f(\frac{24}5),\infty)$.`,
  hint: String.raw`Derivujte jako součin $x^2(x-4)^{-1/3}$ a vytkněte $(x-4)^{-4/3}$. U druhé derivace je kvadratický trojčlen v čitateli bez reálných kořenů.`,
  tags: ['průběh', 'třetí odmocnina', 'svislá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Třetí odmocnina je definována všude, jmenovatel je nulový jen pro $x=4$: $D_f=\mathbb R\setminus\{4\}$, $f$ je na $D_f$ spojitá. Není sudá, lichá ani periodická. Znaménko: $f<0$ pro $x<4$, $x\ne0$; $f(0)=0$; $f>0$ pro $x>4$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to+\infty}f(x)=+\infty,\quad\lim_{x\to-\infty}f(x)=-\infty\quad\left(\text{čitatel} \sim x^2,\ \text{jmenovatel}\sim\sqrt[3]{x}\right),$$
$$\lim_{x\to4^-}f(x)=\frac{16}{0^-}=-\infty,\qquad\lim_{x\to4^+}f(x)=\frac{16}{0^+}=+\infty.$$` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\ne4$:
$$f'(x)=\frac{2x}{\sqrt[3]{x-4}}-\frac13x^2(x-4)^{-4/3}=\frac{6x(x-4)-x^2}{3\sqrt[3]{(x-4)^4}}=\frac{x(5x-24)}{3\sqrt[3]{(x-4)^4}}.$$
Jmenovatel je kladný, znaménko určuje $x(5x-24)$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,4)$</th><th>$(4,\frac{24}5)$</th><th>$(\frac{24}5,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
Lokální maximum $f(0)=0$, lokální minimum $f\!\left(\frac{24}5\right)=\dfrac{(24/5)^2}{\sqrt[3]{4/5}}\approx24{,}82$. Globální extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`Derivováním $f'(x)=\frac13(5x^2-24x)(x-4)^{-4/3}$:
$$f''(x)=\frac13\left[(10x-24)(x-4)^{-4/3}-\frac43(5x^2-24x)(x-4)^{-7/3}\right]=\frac{3(10x-24)(x-4)-4(5x^2-24x)}{9(x-4)^{7/3}}=\frac{2\,(5x^2-48x+144)}{9\sqrt[3]{(x-4)^7}}.$$
Trojčlen $5x^2-48x+144$ má diskriminant $48^2-4\cdot5\cdot144=2304-2880<0$, je tedy vždy kladný. Znaménko $f''$ je znaménko $x-4$:
<b>konkávní na $(-\infty,4)$, konvexní na $(4,\infty)$</b>, inflexní body nejsou.` },
    { t: '5. Asymptoty', b: String.raw`$x=4$ je svislá asymptota (jednostranné limity $\pm\infty$).
$$\lim_{x\to\pm\infty}\frac{f(x)}x=\lim_{x\to\pm\infty}\frac{x}{\sqrt[3]{x-4}}=\lim\frac{\sqrt[3]{x^2}}{\sqrt[3]{1-\frac4x}}=+\infty,$$
proto asymptoty v $\pm\infty$ neexistují.` },
    { t: '6. Obor hodnot', b: String.raw`Na $(-\infty,4)$: roste z $-\infty$ do $0$, pak klesá do $-\infty$: hodnoty $(-\infty,0]$. Na $(4,\infty)$: klesá z $+\infty$ do $f(\frac{24}5)$, pak roste do $+\infty$: hodnoty $[f(\frac{24}5),\infty)$.
$$H_f=(-\infty,0]\cup\left[\tfrac{576}{25\sqrt[3]{4/5}},\infty\right).$$` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  scoring: '1 b D_f a symetrie, 2 b limity, 1 b f′, 2 b monotonie, 1 b extrémy, 1 b H_f, 1 b f″, 2 b konvexita, 1 b asymptoty, 3 b graf.',
  note: 'Oficiální řešení uvádí $H_f=(-\\infty,0)\\cup\\langle f(24/5),+\\infty)$; protože $f(0)=0$, správně je $(-\\infty,0]\\cup[f(24/5),\\infty)$.',
  graphs: [{
    title: 'Graf $f(x)=x^2/\\sqrt[3]{x-4}$',
    x: [-8, 12], y: [-40, 70],
    fns: [{ f: x => x * x / cbrt(x - 4), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 4 }],
    points: [
      { x: 0, y: 0, label: 'lok. max' },
      { x: 4.8, y: 4.8 * 4.8 / cbrt(0.8), label: 'lok. min' },
    ],
  }],
},
]);
