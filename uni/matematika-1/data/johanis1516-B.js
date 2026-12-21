addSource({
  id: 'johanis1516-B',
  name: 'Johanis – ZS 2015/16, písemka B',
  lecturer: 'Johanis',
  year: '2015/16',
  file: '1_2015_2016_Johanis_zkouskove_pisemky_pisemkaB.pdf',
}, [
{
  n: 1, cat: 'posl', points: 14, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\sqrt[n]{\sqrt{4^n+n}-\sqrt{4^n-n}}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Nejprve rozšiřte rozdíl odmocnin – výraz pod $n$-tou odmocninou se chová jako $\frac{n}{2^n}$. Pak použijte $\sqrt[n]{n}\to1$ a dva strážníky pro zbylý omezený činitel.`,
  tags: ['rozšíření odmocnin', 'n-tá odmocnina', 'dva strážníci'],
  steps: [
    { t: 'Rozšíření rozdílu odmocnin', b: String.raw`
$$\sqrt{4^n+n}-\sqrt{4^n-n}=\frac{(4^n+n)-(4^n-n)}{\sqrt{4^n+n}+\sqrt{4^n-n}}=\frac{2n}{2^n\left(\sqrt{1+\frac{n}{4^n}}+\sqrt{1-\frac{n}{4^n}}\right)}=\frac{n}{2^n}\,c_n,$$
kde $c_n=\dfrac{2}{\sqrt{1+n4^{-n}}+\sqrt{1-n4^{-n}}}$. (Bez rozšíření bychom měli pod odmocninou neurčitý výraz „$\infty-\infty$“.)` },
    { t: 'Rozdělení odmocniny', b: String.raw`
$$\sqrt[n]{\frac{n}{2^n}\,c_n}=\frac{\sqrt[n]n}{2}\cdot\sqrt[n]{c_n}.$$
Víme $\sqrt[n]n\to1$ (známá limita).` },
    { t: 'Odhad $c_n$ a dva strážníci', b: String.raw`Protože $0<\frac{n}{4^n}\le1$, platí $1\le\sqrt{1+n4^{-n}}+\sqrt{1-n4^{-n}}\le2\sqrt2$, tedy $\frac1{\sqrt2}\le c_n\le2$. Odtud
$$\sqrt[n]{1/\sqrt2}\le\sqrt[n]{c_n}\le\sqrt[n]2,$$
a protože $\sqrt[n]a\to1$ pro každé $a>0$, je podle <b>věty o dvou strážnících</b> $\sqrt[n]{c_n}\to1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{n\to\infty}\sqrt[n]{\sqrt{4^n+n}-\sqrt{4^n-n}}=\frac{1}{2}\cdot1=\frac12.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $1/2$',
    x: [0, 201], y: [0.4, 1.1],
    seq: { a: n => Math.pow(n / Math.pow(2, n) * 2 / (Math.sqrt(1 + n * Math.pow(4, -n)) + Math.sqrt(1 - n * Math.pow(4, -n))), 1 / n), from: 1, to: 200, label: '$a_n$' },
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 14, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}\frac{\sin\big(\log(x^2+1)\big)-\sin\big(\log(x^2)\big)}{2^{\frac1x}-1}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rozdíl sinů převeďte na součin $2\cos\frac{u+v}2\sin\frac{u-v}2$; kosinus je omezený a zbytek pomocí známých limit jde k nule. ($\log$ = přirozený logaritmus.)`,
  tags: ['součtové vzorce', 'omezená krát nulová', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Rozdíl sinů na součin', b: String.raw`Označme $u=\log(x^2+1)$, $v=\log(x^2)$. Platí $\sin u-\sin v=2\cos\frac{u+v}2\,\sin\frac{u-v}2$ a
$$w(x):=u-v=\log\frac{x^2+1}{x^2}=\log\left(1+\frac1{x^2}\right)>0,\qquad w(x)\to0.$$
Samotné $\sin u$, $\sin v$ limitu nemají (oscilují), proto je nutné je spojit.` },
    { t: 'Rozklad na součin', b: String.raw`Pro $x>0$:
$$\frac{\sin u-\sin v}{2^{1/x}-1}=2\cos\tfrac{u+v}2\cdot\frac{\sin\frac w2}{\frac w2}\cdot\frac12\cdot\frac{\log\left(1+\frac1{x^2}\right)}{\frac1{x^2}}\cdot\frac{\frac1x}{2^{1/x}-1}\cdot\frac1x.$$` },
    { t: 'Limity jednotlivých činitelů', b: String.raw`
<ul>
<li>$\dfrac{\sin(w/2)}{w/2}\to1$: VOLSF, vnější $\lim_{t\to0}\frac{\sin t}t=1$, vnitřní $t=\frac w2\to0$ a $t\neq0$ pro $x>0$.</li>
<li>$\dfrac{\log(1+1/x^2)}{1/x^2}\to1$: VOLSF, vnější $\lim_{y\to0}\frac{\log(1+y)}y=1$, $y=\frac1{x^2}\neq0$.</li>
<li>$\dfrac{1/x}{2^{1/x}-1}\to\dfrac1{\log2}$: VOLSF, vnější $\lim_{z\to0}\frac{2^z-1}z=\log2$, $z=\frac1x\neq0$.</li>
<li>$\frac1x\to0$.</li>
</ul>
Součin posledních pěti činitelů má tedy limitu $1\cdot\frac12\cdot1\cdot\frac1{\log 2}\cdot0=0$.` },
    { t: 'Omezená krát nulová', b: String.raw`$\left|2\cos\frac{u+v}2\right|\le2$ je omezená funkce (vlastní limitu nemá). Součin omezené funkce a funkce s limitou $0$ má limitu $0$, tedy
$$\lim_{x\to+\infty}\frac{\sin\big(\log(x^2+1)\big)-\sin\big(\log(x^2)\big)}{2^{1/x}-1}=0.$$` },
  ],
  graphs: [{
    title: 'Graf funkce z úlohy pro $x\\in(1;40)$',
    x: [1, 40], y: [-0.6, 0.6],
    fns: [{ f: x => (sin(ln(x * x + 1)) - sin(ln(x * x))) / (Math.pow(2, 1 / x) - 1), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  n: 3, cat: 'der', points: 12, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\operatorname{sgn}(x^3-x)\cdot\left(e^{\sin(x^3+x^2)}-1\right).$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R\setminus\{1\}$.
$$f'(x)=\begin{cases}-e^{\sin(x^3+x^2)}\cos(x^3+x^2)(3x^2+2x), & x\in(-\infty,-1)\cup(0,1),\\ e^{\sin(x^3+x^2)}\cos(x^3+x^2)(3x^2+2x), & x\in(-1,0)\cup(1,\infty);\end{cases}$$
$f'_-(-1)=-1$, $f'_+(-1)=1$, $f'(0)=0$, $f'(1)=+\infty$.`,
  hint: String.raw`$x^3-x=x(x-1)(x+1)$ mění znaménko v $-1,0,1$. Zjistěte, kde je druhý činitel $g(x)=e^{\sin(x^3+x^2)}-1$ nulový – tam skok signa nevadí.`,
  tags: ['signum', 'jednostranné derivace', 'derivace z definice', 'nevlastní derivace'],
  steps: [
    { t: 'Rozepsání signa', b: String.raw`$x^3-x=x(x-1)(x+1)$, tedy
$$\operatorname{sgn}(x^3-x)=\begin{cases}-1,& x\in(-\infty,-1)\cup(0,1),\\ 0,& x\in\{-1,0,1\},\\ 1,& x\in(-1,0)\cup(1,\infty).\end{cases}$$
Označme $g(x)=e^{\sin(x^3+x^2)}-1$ (spojitá a diferencovatelná na $\mathbb R$), $g'(x)=e^{\sin(x^3+x^2)}\cos(x^3+x^2)(3x^2+2x)$. Na otevřených intervalech je $f=\pm g$, odtud vzorec pro $f'$.` },
    { t: 'Spojitost', b: String.raw`Mimo $\{-1,0,1\}$ je $f$ spojitá. Problémové body:
<ul>
<li>$x=-1$: $x^3+x^2=0$, tedy $g(-1)=e^0-1=0$. Pro $x\to-1$ je $|f(x)|\le|g(x)|\to0=f(-1)$, tedy $f$ je spojitá v $-1$.</li>
<li>$x=0$: stejně $g(0)=0$, $f$ je spojitá v $0$.</li>
<li>$x=1$: $g(1)=e^{\sin2}-1>0$ (protože $\sin2>0$), takže $\lim_{x\to1-}f(x)=-(e^{\sin2}-1)$, $\lim_{x\to1+}f(x)=e^{\sin2}-1$, ale $f(1)=0$. <b>$f$ není spojitá v $1$</b> (ani zleva, ani zprava).</li>
</ul>` },
    { t: 'Derivace v −1 a v 0', b: String.raw`V bodě $-1$: $f(-1)=0=g(-1)$, takže
$$\frac{f(x)-f(-1)}{x+1}=\operatorname{sgn}(x^3-x)\cdot\frac{g(x)-g(-1)}{x+1},\qquad\frac{g(x)-g(-1)}{x+1}\to g'(-1)=e^0\cos0\cdot(3-2)=1.$$
Zleva je $\operatorname{sgn}=-1$, zprava $+1$: $f'_-(-1)=-1$, $f'_+(-1)=1$, derivace neexistuje.<br>
V bodě $0$: $\left|\frac{f(x)-f(0)}{x}\right|=\left|\frac{g(x)-g(0)}{x}\right|\to|g'(0)|=0$, tedy $f'(0)=0$.` },
    { t: 'Derivace v bodě 1', b: String.raw`$f$ není v $1$ spojitá, proto větu o limitě derivace použít nelze; počítáme z definice, $f(1)=0$:
$$f'_-(1)=\lim_{x\to1-}\frac{f(x)}{x-1}=\frac{-(e^{\sin2}-1)}{0^-}=+\infty,\qquad f'_+(1)=\lim_{x\to1+}\frac{f(x)}{x-1}=\frac{e^{\sin2}-1}{0^+}=+\infty.$$
Tedy $f'(1)=+\infty$ (nevlastní derivace existuje, přestože funkce v $1$ není spojitá).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{sgn}(x^3-x)(e^{\\sin(x^3+x^2)}-1)$',
    x: [-1.6, 1.6], y: [-2, 2],
    fns: [{ f: x => sgn(x ** 3 - x) * (exp(sin(x ** 3 + x * x)) - 1), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0, label: 'f(1)=0' },
      { x: 1, y: -(Math.exp(Math.sin(2)) - 1), open: true }, { x: 1, y: Math.exp(Math.sin(2)) - 1, open: true },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = jednostranná limita.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=x\left(1+\log\frac{|1+x|}{1+x^2}\right)+\log|1+x|-2\operatorname{arctg}x.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{-1\}$, $f$ spojitá na $D_f$, $\lim_{x\to-\infty}f=+\infty$, $\lim_{x\to+\infty}f=-\infty$, $\lim_{x\to-1}f=\log2+\frac\pi2-1$. $f'(x)=\log\frac{|1+x|}{1+x^2}$. Klesající na $(-\infty,-1)$, $(-1,0]$ a $[1,\infty)$, rostoucí na $[0,1]$; lokální minimum $f(0)=0$, lokální maximum $f(1)=1+\log2-\frac\pi2$, globální extrémy neexistují. $H_f=\mathbb R\setminus\{\log2+\frac\pi2-1\}$. Ryze konvexní na $(-\infty,-1-\sqrt2)$ a $(-1,-1+\sqrt2)$, ryze konkávní na $(-1-\sqrt2,-1)$ a $(-1+\sqrt2,\infty)$, inflexní body $-1\pm\sqrt2$. Asymptoty v $\pm\infty$ neexistují.`,
  hint: String.raw`Derivace vyjde překvapivě jednoduše: $f'(x)=\log\frac{|1+x|}{1+x^2}$. Monotonie se pak řeší nerovnicí $|1+x|$ vs. $1+x^2$. U limity v $-1$ využijte $t\log|t|\to0$.`,
  tags: ['průběh', 'logaritmus', 'arctg', 'obor hodnot'],
  steps: [
    { t: '1. Definiční obor, spojitost', b: String.raw`Logaritmus vyžaduje $|1+x|>0$, tedy $D_f=\mathbb R\setminus\{-1\}$; na $D_f$ je $f$ spojitá. Není sudá, lichá ani periodická. Pro výpočty se hodí tvar
$$f(x)=x+(x+1)\log|1+x|-x\log(1+x^2)-2\operatorname{arctg}x.$$` },
    { t: '2. Limity v krajních bodech', b: String.raw`
<b>V bodě $-1$:</b> $(x+1)\log|x+1|\to0$ (známá limita $t\log|t|\to0$ pro $t\to0$), proto
$$\lim_{x\to-1}f(x)=-1+0+\log2-2\operatorname{arctg}(-1)=\log2+\frac\pi2-1\approx1{,}264.$$
Svislá asymptota v $-1$ tedy není.<br>
<b>V $\pm\infty$:</b> $f(x)=x\left[1+\log\frac{|1+x|}{1+x^2}+\frac{\log|1+x|}{x}\right]-2\operatorname{arctg}x$. Zde $\frac{|1+x|}{1+x^2}\to0$, takže $\log\frac{|1+x|}{1+x^2}\to-\infty$, a $\frac{\log|1+x|}x\to0$ (růstová škála). Hranatá závorka $\to-\infty$, arctg je omezený, tedy
$$\lim_{x\to+\infty}f(x)=-\infty,\qquad\lim_{x\to-\infty}f(x)=+\infty.$$` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\neq-1$ (platí $(\log|1+x|)'=\frac1{1+x}$):
$$f'(x)=1+\log|1+x|+\frac{x+1}{x+1}-\log(1+x^2)-\frac{2x^2}{1+x^2}-\frac2{1+x^2}=\log\frac{|1+x|}{1+x^2}.$$
$f'(x)>0\iff|1+x|>1+x^2$.
<ul><li>$x<-1$: $-1-x>1+x^2\iff x^2+x+2<0$ – nikdy (diskriminant $<0$). Tedy $f'<0$.</li>
<li>$x>-1$: $1+x>1+x^2\iff x(1-x)>0\iff x\in(0,1)$.</li></ul>
<b>$f$ je klesající na $(-\infty,-1)$, na $(-1,0]$ a na $[1,\infty)$, rostoucí na $[0,1]$.</b>
Lokální minimum $f(0)=0$, lokální maximum $f(1)=1+\log2-\frac\pi2\approx0{,}122$. Globální extrémy neexistují (limity $\pm\infty$).` },
    { t: '4. Chování derivace u bodu −1', b: String.raw`$\lim_{x\to-1}f'(x)=\lim\log\frac{|1+x|}{1+x^2}=-\infty$. Bod $-1$ do $D_f$ nepatří, ale graf se k bodu $\left(-1,\log2+\frac\pi2-1\right)$ blíží se svislou tečnou.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`
$$f''(x)=\frac1{1+x}-\frac{2x}{1+x^2}=\frac{1-2x-x^2}{(1+x)(1+x^2)}=-\frac{x^2+2x-1}{(x+1)(x^2+1)}.$$
Kořeny čitatele: $-1\pm\sqrt2\approx-2{,}414;\ 0{,}414$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1-\sqrt2)$</th><th>$(-1-\sqrt2,-1)$</th><th>$(-1,-1+\sqrt2)$</th><th>$(-1+\sqrt2,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body: $-1-\sqrt2$ a $-1+\sqrt2$.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou (limita v $-1$ je vlastní). V $\pm\infty$: $\frac{f(x)}x=1+\log\frac{|1+x|}{1+x^2}+\frac{\log|1+x|}x-\frac{2\operatorname{arctg}x}x\to-\infty$, takže asymptoty neexistují.` },
    { t: '7. Obor hodnot', b: String.raw`Označme $L=\log2+\frac\pi2-1$. Na $(-\infty,-1)$ $f$ spojitě klesá od $+\infty$ k $L$ (nenabývá): obraz $(L,\infty)$.
Na $(-1,\infty)$: klesá z $L$ (nenabývá) do $0$, roste do $f(1)\approx0{,}122< L$ a pak klesá do $-\infty$: obraz $(-\infty,L)$. Celkem
$$H_f=\mathbb R\setminus\left\{\log2+\tfrac\pi2-1\right\}.$$` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=x(1+\\log\\frac{|1+x|}{1+x^2})+\\log|1+x|-2\\operatorname{arctg}x$',
    x: [-6, 4], y: [-4, 8],
    fns: [{ f: x => x * (1 + ln(abs(1 + x) / (1 + x * x))) + ln(abs(1 + x)) - 2 * arctg(x), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -1, y: Math.log(2) + Math.PI / 2 - 1, open: true, label: 'x=−1 ∉ D_f' },
      { x: 0, y: 0, label: 'lok. min' },
      { x: 1, y: 1 + Math.log(2) - Math.PI / 2, label: 'lok. max' },
      { x: -1 - Math.SQRT2, y: 4.08978390942772, label: 'inflexe' },
      { x: -1 + Math.SQRT2, y: 0.0533549196079355, label: 'inflexe' },
    ],
  }],
},
]);
