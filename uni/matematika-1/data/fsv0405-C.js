addSource({ id: 'fsv0405-C', name: 'ZS 2004/05 (IES FSV), verze C', lecturer: 'neuvedeno', year: '2004/05', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0405/mi_c.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\left[\sqrt[3]{n^3-1}\right]+\left[\sqrt[3]{n^3+1}\right]}{\sqrt[n]{1+2^n+\dots+n^n}},$$
kde $[\dots]$ znamená celou část.`,
  answer: String.raw`$2$`,
  hint: String.raw`Obě celé části lze určit přesně. Pozor, první z nich není $n$.`,
  tags: ['celá část', 'n-tá odmocnina', 'dva strážníci'],
  steps: [
    { t: 'Celé části', b: String.raw`Pro $n\in\mathbb N$ je $(n-1)^3\le n^3-1\lt n^3$, tedy $\left[\sqrt[3]{n^3-1}\right]=n-1$.
Podobně $n^3\lt n^3+1<(n+1)^3$, tedy $\left[\sqrt[3]{n^3+1}\right]=n$. Čitatel je $2n-1$.` },
    { t: 'Odhad jmenovatele', b: String.raw`Součet má $n$ sčítanců, největší je $n^n$:
$$n^n\le1+2^n+\dots+n^n\le n\cdot n^n\quad\Rightarrow\quad n\le\sqrt[n]{1+2^n+\dots+n^n}\le n\sqrt[n]n.$$` },
    { t: 'Dva strážníci', b: String.raw`$$\frac{2n-1}{n\sqrt[n]n}\le a_n\le\frac{2n-1}n.$$
Protože $\frac{2n-1}n\to2$ a $\sqrt[n]n\to1$, mají obě strany limitu $2$, takže i $a_n\to\mathbf2$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $2$',
    x: [0, 61], y: [0, 2.4],
    seq: { a: n => { let s = 0; for (let k = 1; k <= n; k++) s += pow(k / n, n); return (2 * n - 1) / (n * pow(s, 1 / n)); }, from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\left(\frac{(x^2)^x+x^{(x^2)}}2\right)^{\frac1{x\log x}}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$e$`,
  hint: String.raw`Použijte $x\log x\to0$ pro $x\to0+$. Obě mocniny v základu zapište pomocí exponenciály.`,
  tags: ['typ 1^∞', 'obecná mocnina', 'VOLSF', 'x log x'],
  steps: [
    { t: 'Základ', b: String.raw`Označme $z(x)=\frac12\left(e^{2x\log x}+e^{x^2\log x}\right)$. Protože $x\log x\to0$ i $x^2\log x\to0$ pro $x\to0+$, je $z(x)\to1$. Zadaný výraz je $\exp\left(\dfrac{\log z(x)}{x\log x}\right)$. Na $(0,1)$ jsou obě exponenciály menší než $1$, takže $z(x)\neq1$.` },
    { t: 'Rozklad exponentu', b: String.raw`$$\frac{\log z(x)}{x\log x}=\frac{\log z(x)}{z(x)-1}\cdot\frac12\left(\frac{e^{2x\log x}-1}{x\log x}+\frac{e^{x^2\log x}-1}{x\log x}\right).$$` },
    { t: 'Dílčí limity', b: String.raw`Podle <b>VOLSF</b> (vnější $\frac{\log y}{y-1}\to1$ pro $y\to1$ a $\frac{e^y-1}y\to1$ pro $y\to0$, vnitřní funkce na $(0,1)$ příslušné hodnoty nenabývají):
$$\frac{\log z(x)}{z(x)-1}\to1,\qquad2\cdot\frac{e^{2x\log x}-1}{2x\log x}\to2,\qquad x\cdot\frac{e^{x^2\log x}-1}{x^2\log x}\to0\cdot1=0.$$` },
    { t: 'Závěr', b: String.raw`Exponent má limitu $1\cdot\frac12(2+0)=1$, výsledek je $e^1=\mathbf e$.` },
  ],
  graphs: [{
    title: 'Graf funkce vpravo od nuly',
    x: [0, 0.8], y: [0, 4],
    fns: [{ f: x => x > 0 && x < 1 ? pow((pow(x * x, x) + pow(x, x * x)) / 2, 1 / (x * ln(x))) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.E, label: 'L = e' }],
    points: [{ x: 0, y: Math.E, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\cos x\cdot[\sin x],\qquad[\dots]\text{ znamená celou část,}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`Spojitá v $\mathbb R\setminus\{k\pi\}$, v $2k\pi$ jen zprava, v $(2k+1)\pi$ jen zleva. $f'(x)=0$ na $(2k\pi,(2k+1)\pi)$, $f'(x)=\sin x$ na $((2k-1)\pi,2k\pi)$; $f'_+(2k\pi)=f'_-((2k+1)\pi)=0$, $f'_-(2k\pi)=f'_+((2k+1)\pi)=+\infty$ ($k\in\mathbb Z$).`,
  hint: String.raw`$[\sin x]$ nabývá jen hodnot $-1$, $0$, $1$. Hodnota $1$ nastává jen tam, kde je $\cos x=0$.`,
  tags: ['celá část', 'goniometrické funkce', 'nevlastní derivace', 'derivace z definice'],
  steps: [
    { t: 'Předpis po částech', b: String.raw`$[\sin x]=-1$ pro $\sin x<0$, $0$ pro $0\le\sin x<1$ a $1$ pro $\sin x=1$. V posledním případě je $\cos x=0$, takže i $f=0$. Proto
$$f(x)=\begin{cases}0,&x\in[2k\pi,(2k+1)\pi],\\-\cos x,&x\in((2k-1)\pi,2k\pi).\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Uvnitř intervalů je $f$ spojitá. V krajních bodech je $f=0$, ale
$$\lim_{x\to2k\pi-}(-\cos x)=-1,\qquad\lim_{x\to(2k+1)\pi+}(-\cos x)=1.$$
V $2k\pi$ je tedy spojitá <b>jen zprava</b>, v $(2k+1)\pi$ <b>jen zleva</b>.` },
    { t: 'Derivace uvnitř intervalů', b: String.raw`$$f'(x)=\begin{cases}0,&x\in(2k\pi,(2k+1)\pi),\\\sin x,&x\in((2k-1)\pi,2k\pi).\end{cases}$$` },
    { t: 'Derivace v bodech kπ', b: String.raw`Na straně, kde je $f$ nulová, je $f'_+(2k\pi)=f'_-((2k+1)\pi)=0$. Na druhé straně z definice:
$$f'_-(2k\pi)=\lim_{x\to2k\pi-}\frac{-\cos x-0}{x-2k\pi}=+\infty\quad\left(\tfrac{-1}{0^-}\right),\qquad f'_+((2k+1)\pi)=\lim_{x\to(2k+1)\pi+}\frac{-\cos x-0}{x-(2k+1)\pi}=+\infty\quad\left(\tfrac1{0^+}\right).$$` },
  ],
  note: String.raw`V oficiálních výsledcích je na $((2k-1)\pi,2k\pi)$ uvedeno $f'(x)=-\cos x$, to je ale hodnota funkce $f$. Derivace je $\sin x$.`,
  graphs: [{
    title: 'Graf $f(x)=\\cos x\\cdot[\\sin x]$',
    x: [-3.6, 9.6], y: [-1.6, 1.6],
    fns: [{ f: x => cos(x) * floor(sin(x)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 0 }, { x: 0, y: -1, open: true }, { x: PI, y: 0 }, { x: PI, y: 1, open: true }, { x: 2 * PI, y: 0 }, { x: 2 * PI, y: -1, open: true }, { x: 3 * PI, y: 0 }, { x: 3 * PI, y: 1, open: true }, { x: -PI, y: 0 }, { x: -PI, y: 1, open: true }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac1{2x}+\operatorname{arctg}x.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$, lichá, $H_f=(-\infty,-\frac12-\frac\pi4]\cup[\frac12+\frac\pi4,\infty)$. Klesající na $[-1,0)$ a $(0,1]$, rostoucí na $(-\infty,-1]$ a $[1,\infty)$; lok. minimum v $1$, lok. maximum v $-1$. S $c=\sqrt{1+\sqrt2}$: konvexní na $(-\infty,-c]$ a $(0,c]$, konkávní na $[-c,0)$ a $[c,\infty)$, inflexe $\pm c$. Asymptoty $x=0$, $y=\frac\pi2$ v $+\infty$, $y=-\frac\pi2$ v $-\infty$.`,
  hint: String.raw`Funkce je lichá, stačí $x>0$. Čitatel druhé derivace je kvadratický v $x^2$.`,
  tags: ['průběh', 'arctg', 'lichá funkce', 'vodorovná asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{0\}$, $f$ je na něm spojitá a <b>lichá</b>. Vyšetříme $(0,\infty)$, kde je $f>0$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to0+}f=+\infty,\qquad\lim_{x\to+\infty}f=\frac\pi2.$$` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=-\frac1{2x^2}+\frac1{1+x^2}=\frac{x^2-1}{2x^2(1+x^2)}.$$
<table class="sign"><tr><th>interval</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td></tr></table>
<b>Lokální minimum</b> $f(1)=\frac12+\frac\pi4\approx1{,}285$, z lichosti <b>lokální maximum</b> $f(-1)=-\frac12-\frac\pi4$. Globální extrémy nejsou ($f\to\pm\infty$ v $0\pm$).` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\frac1{x^3}-\frac{2x}{(1+x^2)^2}=\frac{(1+x^2)^2-2x^4}{x^3(1+x^2)^2}=\frac{1+2x^2-x^4}{x^3(1+x^2)^2}.$$
$x^4-2x^2-1=0\iff x^2=1+\sqrt2$. S $c=\sqrt{1+\sqrt2}\approx1{,}554$ je $f$ <b>konvexní</b> na $(0,c]$ a <b>konkávní</b> na $[c,\infty)$; z lichosti konkávní na $[-c,0)$ a konvexní na $(-\infty,-c]$. <b>Inflexní body</b> $\pm c$, $f(c)\approx1{,}321$.` },
    { t: '5. Asymptoty', b: String.raw`Svislá $x=0$, vodorovné $y=\frac\pi2$ v $+\infty$ a $y=-\frac\pi2$ v $-\infty$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(0,1]$ klesá $f$ spojitě od $+\infty$ k $\frac12+\frac\pi4$, což je minimum na $(0,\infty)$. Z lichosti
$$H_f=\left(-\infty,-\tfrac12-\tfrac\pi4\right]\cup\left[\tfrac12+\tfrac\pi4,\infty\right).$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac1{2x}+\\operatorname{arctg}x$',
    x: [-6, 6], y: [-4, 4],
    fns: [{ f: x => 1 / (2 * x) + arctg(x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 0, q: PI / 2 }, { k: 0, q: -PI / 2 }],
    points: [{ x: 1, y: 0.5 + PI / 4, label: 'lok. min' }, { x: -1, y: -0.5 - PI / 4, label: 'lok. max' }, { x: sqrt(1 + Math.SQRT2), y: 1 / (2 * sqrt(1 + Math.SQRT2)) + arctg(sqrt(1 + Math.SQRT2)) }, { x: -sqrt(1 + Math.SQRT2), y: -1 / (2 * sqrt(1 + Math.SQRT2)) - arctg(sqrt(1 + Math.SQRT2)) }],
  }],
},
]);
