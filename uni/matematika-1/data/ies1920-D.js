addSource({ id: 'ies1920-D', name: 'ZS 2019/20 (IES FSV), verze D', lecturer: 'FSV 2019/20', year: '2019/20', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1920/mi-d.pdf' }, [
{
  n: 1, cat: 'posl', points: 12, level: 3,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\left(\sqrt[3]{n^4+\sqrt[3]n}-\sqrt[3]{n^4}\right)\left(\left[\sqrt[3]{n+1}\right]+\left[2\sqrt[3]{n-1}\right]+\dots+\left[n\sqrt[3]{n+(-1)^{n+1}}\right]\right),$$
kde $[\dots]$ znamená celou část.`,
  answer: String.raw`$\dfrac16$`,
  hint: String.raw`První závorku rozšiřte, vyjde řádu $\frac13n^{-7/3}$. Součet celých částí sevřete pomocí $z-1<[z]\le z$ a $\sqrt[3]{n-1}\le\sqrt[3]{n\pm1}\le\sqrt[3]{n+1}$.`,
  tags: ['celá část', 'dva strážníci', 'rozšíření odmocnin', 'součet 1+…+n'],
  steps: [
    { t: 'První závorka', b: String.raw`Podle $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$ s $a=\sqrt[3]{n^4+\sqrt[3]n}=n^{4/3}\sqrt[3]{1+n^{-11/3}}$ a $b=n^{4/3}$:
$$a-b=\frac{n^{1/3}}{n^{8/3}A_n}=\frac{n^{-7/3}}{A_n},\qquad A_n=\sqrt[3]{1+n^{-11/3}}^{\,2}+\sqrt[3]{1+n^{-11/3}}+1\to3.$$
($1\le\sqrt[3]{1+n^{-11/3}}\le1+n^{-11/3}$, dva strážníci.)` },
    { t: 'Odhady součtu', b: String.raw`Označme $S_n=\displaystyle\sum_{k=1}^n\left[k\sqrt[3]{n+(-1)^{k+1}}\right]$. Pro každé $k$ je
$$k\sqrt[3]{n-1}-1\le\left[k\sqrt[3]{n+(-1)^{k+1}}\right]\le k\sqrt[3]{n+1}.$$
Sečteme přes $k=1,\dots,n$ a použijeme $1+2+\dots+n=\frac{n(n+1)}2$:
$$\frac{n(n+1)}2\sqrt[3]{n-1}-n\;\le\;S_n\;\le\;\frac{n(n+1)}2\sqrt[3]{n+1}.$$` },
    { t: 'Dva strážníci', b: String.raw`Vynásobíme kladným číslem $n^{-7/3}=n^{-2}\cdot n^{-1/3}$:
$$\frac{1+\frac1n}2\sqrt[3]{1-\tfrac1n}-n^{-4/3}\;\le\;n^{-7/3}S_n\;\le\;\frac{1+\frac1n}2\sqrt[3]{1+\tfrac1n}.$$
Obě krajní posloupnosti mají limitu $\frac12$, proto $n^{-7/3}S_n\to\frac12$.` },
    { t: 'Závěr', b: String.raw`Zadaný výraz je $\dfrac1{A_n}\cdot n^{-7/3}S_n$, z aritmetiky limit tedy
$$\frac13\cdot\frac12=\mathbf{\frac16}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $1/6$',
    x: [0, 81], y: [0, 0.4],
    seq: { a: n => { let s = 0; for (let k = 1; k <= n; k++) s += floor(k * cbrt(n + (k % 2 ? 1 : -1)) + 1e-9); const t = cbrt(1 + pow(n, -11 / 3)); return s * pow(n, -7 / 3) / (t * t + t + 1); }, from: 1, to: 80, label: '$a_n$' },
    hlines: [{ y: 1 / 6, label: 'L = 1/6' }],
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{\sqrt{\cos x}-\sqrt[3]{1+\sin^2x}}{\log\cos x}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$\dfrac76$`,
  hint: String.raw`V čitateli odečtěte a přičtěte $1$ a každý rozdíl rozšiřte zvlášť. Jmenovatel porovnejte s $\cos x-1$.`,
  tags: ['odečtení a přičtení', 'rozšíření odmocnin', 'známé limity', 'VOLSF'],
  steps: [
    { t: 'Rozdělení čitatele', b: String.raw`$$\frac{\sqrt{\cos x}-\sqrt[3]{1+\sin^2x}}{\log\cos x}=\frac{\sqrt{\cos x}-1}{\log\cos x}-\frac{\sqrt[3]{1+\sin^2x}-1}{\log\cos x}.$$
Počítáme na $P(0,\frac\pi2)$, kde $\cos x\in(0,1)$, takže $\log\cos x\neq0$.` },
    { t: 'Logaritmus', b: String.raw`Podle <b>VOLSF</b> je $\displaystyle\lim_{x\to0}\frac{\log\cos x}{\cos x-1}=1$: vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$, vnitřní $\cos x\to1$ a $\cos x\neq1$ na $P(0,\frac\pi2)$.` },
    { t: 'První zlomek', b: String.raw`$\sqrt{\cos x}-1=\dfrac{\cos x-1}{\sqrt{\cos x}+1}$, proto
$$\frac{\sqrt{\cos x}-1}{\log\cos x}=\frac{\cos x-1}{\log\cos x}\cdot\frac1{\sqrt{\cos x}+1}\to1\cdot\frac12=\frac12.$$` },
    { t: 'Druhý zlomek', b: String.raw`Označme $w=\sqrt[3]{1+\sin^2x}\to1$. Pak $w-1=\dfrac{\sin^2x}{w^2+w+1}$ a
$$\frac{w-1}{\log\cos x}=\frac1{w^2+w+1}\cdot\frac{\sin^2x}{x^2}\cdot\frac{x^2}{\cos x-1}\cdot\frac{\cos x-1}{\log\cos x}\to\frac13\cdot1\cdot(-2)\cdot1=-\frac23.$$
Použili jsme $\frac{\sin x}x\to1$ a $\frac{1-\cos x}{x^2}\to\frac12$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit $\dfrac12-\left(-\dfrac23\right)=\mathbf{\dfrac76}$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.4, 1.4], y: [0, 2],
    fns: [{ f: x => abs(x) < 1e-3 ? NaN : (sqrt(cos(x)) - cbrt(1 + sin(x) ** 2)) / ln(cos(x)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 7 / 6, label: 'L = 7/6' }],
    points: [{ x: 0, y: 7 / 6, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 9, level: 3,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\left(\operatorname{arccotg}x-\frac\pi4\right)\cdot\sqrt[3]{\sin^2\left(\frac\pi4x\right)-\frac12}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. Pro $x$ různé od lichých celých čísel $f'(x)=-\frac1{1+x^2}\sqrt[3]{\sin^2\frac{\pi x}4-\frac12}+\left(\operatorname{arccotg}x-\frac\pi4\right)\frac\pi6\cdot\frac{\sin\frac{\pi x}4\cos\frac{\pi x}4}{\sqrt[3]{\left(\sin^2\frac{\pi x}4-\frac12\right)^2}}$. Pro $x=2k+1$: $f'(1)=0$; $f'=+\infty$ pro $k>0$ liché a $k<0$ sudé; $f'=-\infty$ pro $k>0$ sudé a $k<0$ liché.`,
  hint: String.raw`Třetí odmocnina nemá vlastní derivaci v nule, tedy tam, kde $\sin^2\frac{\pi x}4=\frac12$, což jsou lichá celá čísla. Bod $1$ je výjimečný, protože $\operatorname{arccotg}1=\frac\pi4$.`,
  tags: ['třetí odmocnina', 'nevlastní derivace', 'věta o limitě derivace', 'derivace z definice'],
  steps: [
    { t: 'Spojitost', b: String.raw`$D_f=\mathbb R$ (třetí odmocnina je definovaná všude) a $f$ je složená ze spojitých funkcí, je tedy <b>spojitá na $\mathbb R$</b>.` },
    { t: 'Problémové body', b: String.raw`Označme $s(x)=\sin^2\frac{\pi x}4-\frac12=-\frac12\cos\frac{\pi x}2$. Platí $s(x)=0\iff x=2k+1$, $k\in\mathbb Z$. Všude jinde má odmocnina vlastní derivaci.` },
    { t: 'Derivace mimo lichá čísla', b: String.raw`$s'(x)=\frac\pi2\sin\frac{\pi x}4\cos\frac{\pi x}4$, takže
$$f'(x)=-\frac1{1+x^2}\sqrt[3]{s(x)}+\left(\operatorname{arccotg}x-\frac\pi4\right)\cdot\frac\pi6\cdot\frac{\sin\frac{\pi x}4\cos\frac{\pi x}4}{\sqrt[3]{s(x)^2}}.$$` },
    { t: 'Derivace v bodě 1', b: String.raw`$f(1)=0$ a z definice
$$f'(1)=\lim_{x\to1}\frac{\operatorname{arccotg}x-\operatorname{arccotg}1}{x-1}\cdot\sqrt[3]{s(x)}=(\operatorname{arccotg})'(1)\cdot0=-\frac12\cdot0=0.$$` },
    { t: 'Derivace v ostatních lichých bodech', b: String.raw`Buď $x_k=2k+1$, $k\neq0$. $f$ je v $x_k$ spojitá, použijeme větu o limitě derivace. První sčítanec jde k $0$. Ve druhém jde $\sqrt[3]{s^2}\to0^+$ a
$$\sin\tfrac{\pi x}4\cos\tfrac{\pi x}4=\tfrac12\sin\tfrac{\pi x}2\to\tfrac12\sin\left(k\pi+\tfrac\pi2\right)=\tfrac12(-1)^k.$$
Znaménko závorky: arccotg je klesající a $\operatorname{arccotg}1=\frac\pi4$, takže závorka je kladná pro $k<0$ a záporná pro $k>0$. Proto
<table class="sign"><tr><th></th><th>$k$ sudé</th><th>$k$ liché</th></tr>
<tr><td>$k>0$</td><td>$f'(x_k)=-\infty$</td><td>$f'(x_k)=+\infty$</td></tr>
<tr><td>$k<0$</td><td>$f'(x_k)=+\infty$</td><td>$f'(x_k)=-\infty$</td></tr></table>
Například $f'(3)=+\infty$, $f'(5)=-\infty$, $f'(-1)=-\infty$, $f'(-3)=+\infty$.` },
  ],
  note: String.raw`V oficiálních výsledcích je pod první odmocninou v $f'$ omylem $-1$ místo $-\frac12$.`,
  graphs: [{
    title: 'Graf $f(x)$ se svislými tečnami v lichých bodech',
    x: [-6, 8], y: [-2.5, 2.5],
    fns: [{ f: x => (arccotg(x) - PI / 4) * cbrt(-0.5 * cos(PI * x / 2)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 1, y: 0, label: "f'(1) = 0" }, { x: -5, y: 0 }, { x: -3, y: 0 }, { x: -1, y: 0, label: 'svislá tečna' }, { x: 3, y: 0, label: 'svislá tečna' }, { x: 5, y: 0 }, { x: 7, y: 0 }],
  }],
},
{
  n: 4, cat: 'prub', points: 17, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{\sin x-\frac12}{\sin x+\frac3{\sqrt2}}.$$`,
  answer: String.raw`$D_f=\mathbb R$, $2\pi$-periodická, $H_f=\left[-\frac{3\sqrt2}{2(3-\sqrt2)},\frac{\sqrt2}{2(3+\sqrt2)}\right]$. Na $[0,2\pi]$: rostoucí na $[0,\frac\pi2]$ a $[\frac{3\pi}2,2\pi]$, klesající na $[\frac\pi2,\frac{3\pi}2]$; globální maximum v $\frac\pi2$, globální minimum v $\frac{3\pi}2$. Konvexní na $[\frac{5\pi}4,\frac{7\pi}4]$, jinak konkávní, inflexe $\frac{5\pi}4,\frac{7\pi}4$. Asymptoty nejsou.`,
  hint: String.raw`Funkce je $2\pi$-periodická a jmenovatel je vždy kladný ($\frac3{\sqrt2}>1$). Ve druhé derivaci nahraďte $\cos^2x=1-\sin^2x$ a řešte kvadratickou rovnici pro $\sin x$.`,
  tags: ['průběh', 'periodická funkce', 'goniometrické funkce', 'inflexe'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Označme $c=\frac3{\sqrt2}\approx2{,}121$. Protože $\sin x+c\ge c-1>0$, je $D_f=\mathbb R$ a $f$ je spojitá. Je <b>$2\pi$-periodická</b>, stačí $[0,2\pi]$. Není sudá ani lichá: $f(\frac\pi2)\approx0{,}160$, $f(-\frac\pi2)\approx-1{,}338$. Dále $f(0)=-\frac1{2c}=-\frac{\sqrt2}6$ a $f(x)=0$ v $\frac\pi6$ a $\frac{5\pi}6$.` },
    { t: '2. Limity', b: String.raw`Nekonstantní periodická funkce nemá v $\pm\infty$ limitu.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Zapíšeme $f(x)=1-\dfrac{K}{\sin x+c}$, kde $K=c+\frac12>0$. Pak
$$f'(x)=\frac{K\cos x}{(\sin x+c)^2},$$
znaménko určuje $\cos x$.
<table class="sign"><tr><th>interval</th><th>$(0,\frac\pi2)$</th><th>$(\frac\pi2,\frac{3\pi}2)$</th><th>$(\frac{3\pi}2,2\pi)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
<b>Globální maximum</b> $f(\frac\pi2)=\dfrac{1/2}{1+c}=\dfrac{\sqrt2}{2(3+\sqrt2)}\approx0{,}160$, <b>globální minimum</b> $f(\frac{3\pi}2)=\dfrac{-3/2}{c-1}=-\dfrac{3\sqrt2}{2(3-\sqrt2)}\approx-1{,}338$.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=K\,\frac{-\sin x(\sin x+c)-2\cos^2x}{(\sin x+c)^3}=K\,\frac{\sin^2x-c\sin x-2}{(\sin x+c)^3}.$$
Rovnice $s^2-\frac3{\sqrt2}s-2=0$ má kořeny $s=2\sqrt2$ a $s=-\frac{\sqrt2}2$, takže
$$f''(x)=K\,\frac{(\sin x-2\sqrt2)\left(\sin x+\frac{\sqrt2}2\right)}{(\sin x+c)^3}.$$
První závorka je vždy záporná, proto $f''>0\iff\sin x<-\frac{\sqrt2}2\iff x\in(\frac{5\pi}4,\frac{7\pi}4)$.
<b>Konvexní</b> na $[\frac{5\pi}4,\frac{7\pi}4]$, <b>konkávní</b> na $[0,\frac{5\pi}4]$ a $[\frac{7\pi}4,2\pi]$. <b>Inflexní body</b> $\frac{5\pi}4$ a $\frac{7\pi}4$ s hodnotou $-\frac{2+\sqrt2}4\approx-0{,}854$.` },
    { t: '5. Asymptoty a obor hodnot', b: String.raw`Nekonstantní periodická spojitá funkce nemá asymptoty. Ze spojitosti a globálních extrémů
$$H_f=\left[-\frac{3\sqrt2}{2(3-\sqrt2)},\frac{\sqrt2}{2(3+\sqrt2)}\right].$$` },
    { t: '6. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)$',
    x: [-3.5, 8], y: [-1.8, 0.8],
    fns: [{ f: x => (sin(x) - 0.5) / (sin(x) + 3 / Math.SQRT2), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: PI / 2, y: 0.5 / (1 + 3 / Math.SQRT2), label: 'max' }, { x: 3 * PI / 2, y: -1.5 / (3 / Math.SQRT2 - 1), label: 'min' },
      { x: 5 * PI / 4, y: -(2 + Math.SQRT2) / 4, label: 'inflexe' }, { x: 7 * PI / 4, y: -(2 + Math.SQRT2) / 4 },
    ],
  }],
},
]);
