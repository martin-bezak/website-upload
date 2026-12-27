addSource({ id: 'ies1011-E', name: 'ZS 2010/11 (IES FSV), verze E', lecturer: 'FSV 2010/11', year: '2010/11', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1011/mi-e.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\sqrt{n+1}-\sqrt{n+\cos\frac2n}}{\sqrt[4]{n^2+\sin\frac3n}-\sqrt n}.$$`,
  answer: String.raw`$\dfrac43$`,
  hint: String.raw`Rozšiřte oba rozdíly. V čitateli zbude $1-\cos\frac2n$, ve jmenovateli $\sin\frac3n$ (pište $\sqrt n=\sqrt[4]{n^2}$).`,
  tags: ['rozšíření odmocnin', 'Heineho věta', 'známé limity'],
  steps: [
    { t: 'Rozšíření čitatele', b: String.raw`$$\sqrt{n+1}-\sqrt{n+\cos\tfrac2n}=\frac{1-\cos\frac2n}{\sqrt{n+1}+\sqrt{n+\cos\frac2n}}=\frac{1-\cos\frac2n}{\sqrt n\,A_n},$$
kde $A_n=\sqrt{1+\frac1n}+\sqrt{1+\frac1n\cos\frac2n}\to2$.` },
    { t: 'Rozšíření jmenovatele', b: String.raw`Podle $a-b=\dfrac{a^4-b^4}{(a+b)(a^2+b^2)}$ s $a=\sqrt[4]{n^2+\sin\frac3n}$, $b=\sqrt n$:
$$\sqrt[4]{n^2+\sin\tfrac3n}-\sqrt n=\frac{\sin\frac3n}{n^{3/2}B_n},\qquad B_n=\left(\sqrt[4]{1+\tfrac{\sin(3/n)}{n^2}}+1\right)\left(\sqrt{1+\tfrac{\sin(3/n)}{n^2}}+1\right)\to4.$$` },
    { t: 'Podíl', b: String.raw`$$\frac{1-\cos\frac2n}{\sqrt n\,A_n}\cdot\frac{n^{3/2}B_n}{\sin\frac3n}=\frac{B_n}{A_n}\cdot\frac{n\left(1-\cos\frac2n\right)}{\sin\frac3n}=\frac{B_n}{A_n}\cdot\frac{1-\cos\frac2n}{\left(\frac2n\right)^2}\cdot\frac{\frac3n}{\sin\frac3n}\cdot\frac43.$$
(Mocniny: $n\cdot\frac4{n^2}\cdot\frac n3=\frac43$.)` },
    { t: 'Závěr', b: String.raw`Podle <b>Heineho věty</b> a známých limit je $\dfrac{1-\cos\frac2n}{(2/n)^2}\to\dfrac12$ a $\dfrac{3/n}{\sin(3/n)}\to1$. Celkem
$$\frac42\cdot\frac12\cdot1\cdot\frac43=\mathbf{\frac43}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $4/3$',
    x: [0, 41], y: [0, 2],
    seq: { a: n => { const s = sin(3 / n), A = sqrt(1 + 1 / n) + sqrt(1 + cos(2 / n) / n), B = (pow(1 + s / n / n, 0.25) + 1) * (sqrt(1 + s / n / n) + 1); return B / A * n * 2 * sin(1 / n) ** 2 / s; }, from: 2, to: 40, label: '$a_n$' },
    hlines: [{ y: 4 / 3, label: 'L = 4/3' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\left(\frac2\pi\operatorname{arctg}x\right)^{\frac\pi{x\operatorname{arccotg}^2x}}.$$`,
  answer: String.raw`$\dfrac1{e^2}$`,
  hint: String.raw`Použijte $\operatorname{arctg}x=\frac\pi2-\operatorname{arccotg}x$ a dokažte $x\operatorname{arccotg}x\to1$.`,
  tags: ['typ 1^∞', 'arctg a arccotg', 'VOLSF'],
  steps: [
    { t: 'Úprava základu', b: String.raw`Protože $\operatorname{arctg}x+\operatorname{arccotg}x=\frac\pi2$, je s $c(x)=\operatorname{arccotg}x$
$$\frac2\pi\operatorname{arctg}x=1-\frac2\pi c(x),\qquad c(x)\to0^+\ \text{pro }x\to+\infty.$$` },
    { t: 'Pomocná limita', b: String.raw`Platí $x=\operatorname{cotg}c(x)$, tedy $x\,c(x)=c(x)\operatorname{cotg}c(x)=\cos c(x)\cdot\dfrac{c(x)}{\sin c(x)}$. Podle VOLSF (vnitřní $c(x)\to0$, $c(x)\neq0$)
$$\lim_{x\to+\infty}x\operatorname{arccotg}x=1.$$` },
    { t: 'Exponent', b: String.raw`Zadaná funkce je pro $x>0$ rovna $\exp(E(x))$, kde
$$E(x)=\frac\pi{x\,c(x)^2}\ln\left(1-\tfrac2\pi c(x)\right)=\frac{\ln\left(1-\frac2\pi c(x)\right)}{-\frac2\pi c(x)}\cdot\frac{-2}{x\,c(x)}.$$` },
    { t: 'Závěr', b: String.raw`První zlomek jde k $1$ podle <b>VOLSF</b> (vnější $\lim_{y\to0}\frac{\ln(1+y)}y=1$, vnitřní $-\frac2\pi c(x)\to0$, nenulová). Proto $E(x)\to1\cdot\frac{-2}1=-2$ a ze spojitosti exponenciály je limita $\mathbf{e^{-2}}$.` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $e^{-2}$',
    x: [0, 40], y: [0, 0.4],
    fns: [{ f: x => x > 0 ? exp(PI / (x * Math.atan(1 / x) ** 2) * Math.log1p(-2 / PI * Math.atan(1 / x))) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: exp(-2), label: 'L = e⁻²' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\arccos\left(\min\{2x^2,\,x+1\}\right)$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$D_f=\left[-2,\frac1{\sqrt2}\right]$, $f$ je spojitá na $D_f$. $f'(x)=-\frac1{\sqrt{1-(x+1)^2}}$ na $(-2,-\frac12)$, $f'(x)=-\frac{4x}{\sqrt{1-4x^4}}$ na $(-\frac12,\frac1{\sqrt2})$; $f'_+(-2)=-\infty$, $f'_-(-\frac12)=-\frac2{\sqrt3}$, $f'_+(-\frac12)=\frac4{\sqrt3}$, $f'_-(\frac1{\sqrt2})=-\infty$.`,
  hint: String.raw`Nejdřív určete, kde je která funkce menší ($2x^2=x+1$ v $-\frac12$ a $1$), potom z podmínky $-1\le\min\le1$ definiční obor.`,
  tags: ['minimum funkcí', 'arccos', 'definiční obor', 'jednostranné derivace'],
  steps: [
    { t: 'Minimum', b: String.raw`$2x^2=x+1\iff(2x+1)(x-1)=0\iff x\in\{-\frac12,1\}$. Mezi kořeny je menší $2x^2$, vně $x+1$:
$$m(x)=\min\{2x^2,x+1\}=\begin{cases}x+1,&x\in(-\infty,-\frac12]\cup[1,\infty),\\2x^2,&x\in[-\frac12,1].\end{cases}$$` },
    { t: 'Definiční obor', b: String.raw`Potřebujeme $-1\le m(x)\le1$:
<ul>
<li>$x\le-\frac12$: $x+1\ge-1\iff x\ge-2$, horní nerovnost platí.</li>
<li>$x\in[-\frac12,1]$: $2x^2\le1\iff x\le\frac1{\sqrt2}$.</li>
<li>$x>1$: $x+1>2$, nevyhovuje.</li>
</ul>
$D_f=\left[-2,\frac1{\sqrt2}\right]$. $f$ je na něm <b>spojitá</b> (složení spojitých funkcí, v krajních bodech jednostranně).` },
    { t: 'Derivace uvnitř intervalů', b: String.raw`$$f'(x)=\begin{cases}-\dfrac1{\sqrt{1-(x+1)^2}},&x\in(-2,-\frac12),\\[8pt]-\dfrac{4x}{\sqrt{1-4x^4}},&x\in(-\frac12,\frac1{\sqrt2}).\end{cases}$$` },
    { t: 'Zvláštní body', b: String.raw`Ze spojitosti a věty o limitě derivace:
<ul>
<li>$f'_+(-2)=-\infty$, protože $1-(x+1)^2\to0^+$.</li>
<li>$f'_-(-\frac12)=-\dfrac1{\sqrt{3/4}}=-\dfrac2{\sqrt3}$, $\quad f'_+(-\frac12)=\dfrac2{\sqrt{1-\frac14}}=\dfrac4{\sqrt3}$. Derivace v $-\frac12$ neexistuje.</li>
<li>$f'_-(\frac1{\sqrt2})=-\infty$: čitatel jde k $-\frac4{\sqrt2}$, jmenovatel k $0^+$.</li>
</ul>` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\arccos(\\min\\{2x^2,x+1\\})$',
    x: [-2.4, 1.2], y: [-0.4, 3.6],
    fns: [{ f: x => arccos(min(2 * x * x, x + 1)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -2, y: PI, label: 'svislá tečna' }, { x: -0.5, y: PI / 3, label: 'zlom' }, { x: 1 / sqrt(2), y: 0, label: 'svislá tečna' }, { x: 0, y: PI / 2 }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\frac{8x}{x^2-25}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{\pm5\}$, lichá, $H_f=(-\frac\pi2,\frac\pi2)$. Klesající na $(-\infty,-5)$, $(-5,5)$ a $(5,\infty)$, bez extrémů. Konvexní na $[-\sqrt5,0]$, $[\sqrt5,5)$ a $(5,\infty)$, konkávní na $(-\infty,-5)$, $(-5,-\sqrt5]$ a $[0,\sqrt5]$, inflexe $0,\pm\sqrt5$. Asymptota $y=0$ v $\pm\infty$; v $\pm5$ skok mezi $-\frac\pi2$ a $\frac\pi2$.`,
  hint: String.raw`Funkce je lichá. V bodech $\pm5$ má skok, protože arctg je omezená. Čitatel $f''$ rozložte jako kvadratický trojčlen v $x^2$.`,
  tags: ['průběh', 'arctg', 'lichá funkce', 'skok'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{-5,5\}$, na něm je $f$ spojitá. $f(-x)=-f(x)$, funkce je <b>lichá</b>, stačí $[0,5)\cup(5,\infty)$. $f(x)=0$ jen v $0$; na $(0,5)$ je $f<0$, na $(5,\infty)$ je $f>0$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to+\infty}f=\operatorname{arctg}0=0,\qquad\lim_{x\to5-}f=-\frac\pi2,\qquad\lim_{x\to5+}f=\frac\pi2,$$
protože $\frac{8x}{x^2-25}\to\mp\infty$ pro $x\to5\mp$. V $\pm5$ má funkce skok.` },
    { t: '3. První derivace, monotonie', b: String.raw`$$f'(x)=\frac1{1+\frac{64x^2}{(x^2-25)^2}}\cdot\frac{8(x^2-25)-16x^2}{(x^2-25)^2}=-\frac{8(x^2+25)}{(x^2-25)^2+64x^2}=-\frac{8(x^2+25)}{x^4+14x^2+625}<0.$$
$f$ je <b>klesající</b> na $(-\infty,-5)$, $(-5,5)$ a $(5,\infty)$. <b>Lokální extrémy nejsou.</b>` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\frac{16x\left(x^4+50x^2-275\right)}{(x^4+14x^2+625)^2}=\frac{16x(x^2-5)(x^2+55)}{(x^4+14x^2+625)^2}.$$
Na $(0,\sqrt5)$ je $f''<0$, na $(\sqrt5,5)$ a $(5,\infty)$ je $f''>0$. Tedy <b>konkávní</b> na $[0,\sqrt5]$, <b>konvexní</b> na $[\sqrt5,5)$ a $(5,\infty)$. Z lichosti: konvexní na $[-\sqrt5,0]$, konkávní na $(-5,-\sqrt5]$ a $(-\infty,-5)$.
<b>Inflexní body:</b> $0$ a $\pm\sqrt5$, $f(\sqrt5)=-\operatorname{arctg}\frac2{\sqrt5}\approx-0{,}730$, $f'(0)=-\frac8{25}$.` },
    { t: '5. Asymptoty', b: String.raw`Vodorovná asymptota <b>$y=0$</b> v $\pm\infty$. Svislé nejsou (jednostranné limity v $\pm5$ jsou vlastní). Pro graf: $f'(x)\to-\frac14$ pro $x\to\pm5$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(-5,5)$ klesá $f$ spojitě od $\frac\pi2$ k $-\frac\pi2$ (krajní hodnoty se nenabývají), jinde je $|f|<\frac\pi2$. Proto $H_f=(-\frac\pi2,\frac\pi2)$.` },
  ],
  note: String.raw`V oficiálních výsledcích jsou jako inflexní body uvedeny „$-5$, $0$ a $5$“, má tam být $-\sqrt5$, $0$ a $\sqrt5$ (body $\pm5$ neleží v $D_f$).`,
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac{8x}{x^2-25}$',
    x: [-16, 16], y: [-2, 2],
    fns: [{ f: x => arctg(8 * x / (x * x - 25)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 0, label: 'inflexe' }, { x: sqrt(5), y: -arctg(2 / sqrt(5)), label: 'inflexe' }, { x: -sqrt(5), y: arctg(2 / sqrt(5)) }, { x: 5, y: PI / 2, open: true }, { x: 5, y: -PI / 2, open: true }, { x: -5, y: PI / 2, open: true }, { x: -5, y: -PI / 2, open: true }],
  }],
},
]);
