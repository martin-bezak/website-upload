addSource({ id: 'ies0809-D', name: 'ZS 2008/09 (IES FSV), verze D', lecturer: 'FSV 2008/09', year: '2008/09', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0809/mi-d.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 3,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{n\sqrt n\cdot\sqrt[n]{(n+1)^n+n^{n+1}}}{\left[\sqrt n\right]+\left[2\sqrt n\right]+\dots+\left[n\sqrt n\right]},$$
kde $[\dots]$ znamená celou část.`,
  answer: String.raw`$2$`,
  hint: String.raw`Pro celou část použijte $x-1<[x]\le x$, pro odmocninu $\left(1+\frac1n\right)^n<3$.`,
  tags: ['celá část', 'n-tá odmocnina', 'dva strážníci'],
  steps: [
    { t: 'Odmocnina', b: String.raw`Protože $(n+1)^n=n^n\left(1+\frac1n\right)^n$ a $0<\left(1+\frac1n\right)^n<3$, platí
$$n\cdot n^n\le(n+1)^n+n^{n+1}\le(n+3)\,n^n\quad\Rightarrow\quad\sqrt[n]n\le\frac{\sqrt[n]{(n+1)^n+n^{n+1}}}n\le\sqrt[n]{n+3}.$$
Krajní výrazy jdou k $1$ ($\sqrt[n]{n+3}\le\sqrt[n]4\cdot\sqrt[n]n$), tedy i prostřední.` },
    { t: 'Součet celých částí', b: String.raw`Označme $S_n$ jmenovatel. Z $x-1<[x]\le x$ sečtením pro $x=k\sqrt n$, $k=1,\dots,n$:
$$\sqrt n\cdot\frac{n(n+1)}2-n\lt S_n\le\sqrt n\cdot\frac{n(n+1)}2.$$
Po vydělení $n^2\sqrt n$:
$$\frac12+\frac1{2n}-\frac1{n\sqrt n}<\frac{S_n}{n^2\sqrt n}\le\frac12+\frac1{2n},$$
takže podle dvou strážníků $\dfrac{S_n}{n^2\sqrt n}\to\dfrac12$.` },
    { t: 'Závěr', b: String.raw`$$\frac{n\sqrt n\cdot\sqrt[n]{(n+1)^n+n^{n+1}}}{S_n}=\frac{\sqrt[n]{(n+1)^n+n^{n+1}}}n\cdot\frac{n^2\sqrt n}{S_n}\to1\cdot2=\mathbf2.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $2$',
    x: [0, 101], y: [0, 4],
    seq: { a: n => { let s = 0; for (let k = 1; k <= n; k++) s += floor(k * sqrt(n) + 1e-9); return n * sqrt(n) * n * pow(pow(1 + 1 / n, n) + n, 1 / n) / s; }, from: 1, to: 100, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{\sqrt{1+\cos x\cdot\log(\cos x)}-\sqrt{1+\log\cos x}}{\sqrt[3]{\operatorname{tg}x}-\sqrt[3]{\sin x}}\cdot\frac{\sqrt[3]x}{\sin^2x}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$\dfrac34$`,
  hint: String.raw`Rozšiřte oba rozdíly odmocnin. V čitateli i ve jmenovateli se objeví $1-\cos x$, které se zkrátí.`,
  tags: ['rozšíření odmocnin', 'známé limity', 'VOLSF'],
  steps: [
    { t: 'Čitatel', b: String.raw`Rozšířením součtem odmocnin
$$\sqrt{1+\cos x\log\cos x}-\sqrt{1+\log\cos x}=\frac{(\cos x-1)\log\cos x}{A(x)},\qquad A(x)\to2.$$` },
    { t: 'Jmenovatel', b: String.raw`Podle $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$ a $\operatorname{tg}x-\sin x=\dfrac{\sin x(1-\cos x)}{\cos x}$:
$$\sqrt[3]{\operatorname{tg}x}-\sqrt[3]{\sin x}=\frac{\sin x\,(1-\cos x)}{\cos x\cdot B(x)},\qquad B(x)=\sqrt[3]{\operatorname{tg}^2x}+\sqrt[3]{\operatorname{tg}x\sin x}+\sqrt[3]{\sin^2x}.$$` },
    { t: 'Zkrácení', b: String.raw`Na $P(0,\delta)$ je $1-\cos x\neq0$ a zkrátí se. Celý výraz je
$$\frac{-\log\cos x}{A(x)}\cdot\frac{\cos x\,B(x)}{\sin x}\cdot\frac{\sqrt[3]x}{\sin^2x}=\frac{\cos x}{A(x)}\cdot\frac{-\log\cos x}{x^2}\cdot\frac{B(x)}{\sqrt[3]{x^2}}\cdot\frac{x^3}{\sin^3x}$$
(mocniny $x$ souhlasí, protože $x^2\cdot\sqrt[3]{x^2}\cdot\sqrt[3]x=x^3$).` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{-\log\cos x}{x^2}=\dfrac{\log\cos x}{\cos x-1}\cdot\dfrac{1-\cos x}{x^2}\to1\cdot\dfrac12$ (první zlomek podle <b>VOLSF</b>, $\cos x\to1$, $\cos x\neq1$).</li>
<li>$\dfrac{B(x)}{\sqrt[3]{x^2}}\to3$, protože $\frac{\operatorname{tg}x}x\to1$ a $\frac{\sin x}x\to1$ a třetí odmocnina je spojitá.</li>
<li>$\dfrac{x^3}{\sin^3x}\to1$, $\dfrac{\cos x}{A(x)}\to\dfrac12$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`$$\frac12\cdot\frac12\cdot3\cdot1=\mathbf{\frac34}.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1, 1], y: [0, 1.6],
    fns: [{ f: x => { if (abs(x) < 0.02) return NaN; const L = ln(cos(x)); return (sqrt(1 + cos(x) * L) - sqrt(1 + L)) / (cbrt(tg(x)) - cbrt(sin(x))) * cbrt(x) / sin(x) ** 2; }, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 0.75, label: 'L = 3/4' }],
    points: [{ x: 0, y: 0.75, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=(x+|x|+1)^{|x-1|}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. $f'(x)=0$ na $(-\infty,0)$; pro $x\in(0,1)\cup(1,\infty)$ je $f'(x)=(2x+1)^{|x-1|}\left(\operatorname{sgn}(x-1)\log(2x+1)+\frac{2|x-1|}{2x+1}\right)$; $f'_-(0)=0$, $f'_+(0)=2$, $f'_-(1)=-\log3$, $f'_+(1)=\log3$.`,
  hint: String.raw`Pro $x\le0$ je základ roven $1$. Pro $x>0$ přepište mocninu jako $e^{|x-1|\log(2x+1)}$.`,
  tags: ['obecná mocnina', 'absolutní hodnota', 'jednostranné derivace'],
  steps: [
    { t: 'Předpis po částech a spojitost', b: String.raw`Základ $x+|x|+1$ je $1$ pro $x\le0$ a $2x+1$ pro $x\ge0$, vždy kladný. Proto $D_f=\mathbb R$ a
$$f(x)=e^{|x-1|\log(x+|x|+1)}=\begin{cases}1,&x\le0,\\e^{|x-1|\log(2x+1)},&x\ge0.\end{cases}$$
$f$ je <b>spojitá na $\mathbb R$</b> jako složení spojitých funkcí.` },
    { t: 'Derivace mimo body 0 a 1', b: String.raw`Na $(-\infty,0)$ je $f'(x)=0$. Na $(0,1)\cup(1,\infty)$
$$f'(x)=(2x+1)^{|x-1|}\left(\operatorname{sgn}(x-1)\cdot\log(2x+1)+\frac{2|x-1|}{2x+1}\right).$$` },
    { t: 'Bod 0', b: String.raw`Ze spojitosti a limity derivace $f'_-(0)=0$ a
$$f'_+(0)=1\cdot\left(-\log1+\frac{2\cdot1}1\right)=2.$$` },
    { t: 'Bod 1', b: String.raw`Podobně $f'_\pm(1)=3^0\cdot(\pm\log3+0)=\pm\log3$. V bodech $0$ a $1$ derivace neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(x+|x|+1)^{|x-1|}$',
    x: [-2, 2.6], y: [0, 6],
    fns: [{ f: x => pow(x + abs(x) + 1, abs(x - 1)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 1, label: 'zlom' }, { x: 1, y: 1, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\frac{x^2}{x^2-6}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{\pm\sqrt6\}$, sudá, $H_f=(-\frac\pi2,0]\cup(\frac\pi4,\frac\pi2)$. Rostoucí na $(-\infty,-\sqrt6)$ a $(-\sqrt6,0]$, klesající na $[0,\sqrt6)$ a $(\sqrt6,\infty)$, lok. maximum $f(0)=0$. S $c=\sqrt{1+\sqrt7}$: konkávní na $[-c,c]$, konvexní na $(-\infty,-\sqrt6)$, $(-\sqrt6,-c]$, $[c,\sqrt6)$ a $(\sqrt6,\infty)$, inflexe $\pm c$. Asymptota $y=\frac\pi4$ v $\pm\infty$.`,
  hint: String.raw`Funkce je sudá, počítejte pro $x\ge0$. Po úpravě $f'(x)=-\dfrac{6x}{x^4-6x^2+18}$.`,
  tags: ['průběh', 'arctg', 'sudá funkce', 'skok', 'vodorovná asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{-\sqrt6,\sqrt6\}$, na něm je $f$ spojitá a <b>sudá</b>. Stačí $[0,\sqrt6)\cup(\sqrt6,\infty)$. $f(x)=0$ jen v $0$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to\sqrt6-}f=-\frac\pi2,\qquad\lim_{x\to\sqrt6+}f=\frac\pi2,\qquad\lim_{x\to+\infty}f=\operatorname{arctg}1=\frac\pi4.$$` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\frac{(x^2-6)^2}{(x^2-6)^2+x^4}\cdot\frac{2x(x^2-6)-2x^3}{(x^2-6)^2}=\frac{-12x}{2x^4-12x^2+36}=-\frac{6x}{x^4-6x^2+18}.$$
Jmenovatel je $(x^2-3)^2+9>0$, proto $f'<0$ pro $x>0$. $f$ je <b>klesající</b> na $[0,\sqrt6)$ a $(\sqrt6,\infty)$, ze sudosti <b>rostoucí</b> na $(-\infty,-\sqrt6)$ a $(-\sqrt6,0]$. V $0$ je <b>lokální maximum</b> $f(0)=0$ ($f'(0)=0$). Není globální, protože na $(\sqrt6,\infty)$ je $f>0$.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=-6\cdot\frac{x^4-6x^2+18-x(4x^3-12x)}{(x^4-6x^2+18)^2}=\frac{18\left(x^4-2x^2-6\right)}{(x^4-6x^2+18)^2}.$$
$x^4-2x^2-6=0\iff x^2=1+\sqrt7$ (druhý kořen $1-\sqrt7$ je záporný). Označme $c=\sqrt{1+\sqrt7}\approx1{,}909<\sqrt6$.
$f$ je <b>konkávní</b> na $[-c,c]$, <b>konvexní</b> na $[c,\sqrt6)$ a $(\sqrt6,\infty)$ a symetricky vlevo. <b>Inflexní body</b> $\pm c$, $f(\pm c)\approx-0{,}997$.` },
    { t: '5. Asymptoty', b: String.raw`Vodorovná asymptota <b>$y=\frac\pi4$</b> v $\pm\infty$. Svislé nejsou, v $\pm\sqrt6$ je skok. Pro graf: $f'(x)\to-\frac{\sqrt6}3$ pro $x\to\sqrt6$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $[0,\sqrt6)$ nabývá $f$ hodnot $(-\frac\pi2,0]$, na $(\sqrt6,\infty)$ hodnot $(\frac\pi4,\frac\pi2)$. Proto $H_f=(-\frac\pi2,0]\cup(\frac\pi4,\frac\pi2)$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac{x^2}{x^2-6}$',
    x: [-8, 8], y: [-2, 2],
    fns: [{ f: x => arctg(x * x / (x * x - 6)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 0, q: PI / 4 }],
    points: [{ x: 0, y: 0, label: 'lok. max' }, { x: sqrt(1 + sqrt(7)), y: arctg((1 + sqrt(7)) / (sqrt(7) - 5)), label: 'inflexe' }, { x: -sqrt(1 + sqrt(7)), y: arctg((1 + sqrt(7)) / (sqrt(7) - 5)) }, { x: sqrt(6), y: PI / 2, open: true }, { x: sqrt(6), y: -PI / 2, open: true }, { x: -sqrt(6), y: PI / 2, open: true }, { x: -sqrt(6), y: -PI / 2, open: true }],
  }],
},
]);
