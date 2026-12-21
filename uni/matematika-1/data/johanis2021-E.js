addSource({ id: 'johanis2021-E', name: 'Johanis – ZS 2020/21, písemka E', lecturer: 'Johanis', year: '2020/21', file: 'Johanis 2020-21.rar / 3_pisemkaE.pdf' }, [
{
  n: 1, cat: 'posl', points: 11, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{(n+2)^{20}-(n^2+4n)^{10}}{\sqrt[n]{n^{20n}+n^2}}\sqrt{4+n^4}.$$`,
  answer: String.raw`$40$`,
  hint: String.raw`$(n+2)^{20}=(n^2+4n+4)^{10}$. Rozdíl desátých mocnin rozložte vzorcem $a^{10}-b^{10}=(a-b)\sum_{j=0}^{9}a^{9-j}b^j$ s $a-b=4$. Z $n$-té odmocniny vytkněte $n^{20}$.`,
  tags: ['rozdíl mocnin', 'n-tá odmocnina', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'Úprava čitatele', b: String.raw`Označme $A_n=n^2+4n$. Pak $(n+2)^{20}=\left((n+2)^2\right)^{10}=(A_n+4)^{10}$ a
$$(A_n+4)^{10}-A_n^{10}=4\sum_{j=0}^{9}(A_n+4)^{9-j}A_n^{\,j}$$
(vzorec $a^{10}-b^{10}=(a-b)(a^9+a^8b+\dots+b^9)$). Každý z deseti členů má „stupeň“ $n^{18}$, vydělíme jím:
$$\frac{(A_n+4)^{10}-A_n^{10}}{n^{18}}=4\sum_{j=0}^{9}\left(\frac{A_n+4}{n^2}\right)^{9-j}\left(\frac{A_n}{n^2}\right)^{j}.$$
Protože $\frac{A_n}{n^2}=1+\frac4n\to1$ a $\frac{A_n+4}{n^2}\to1$, je podle aritmetiky limit (konečný součet) limita rovna $4\cdot10=40$.` },
    { t: 'n-tá odmocnina ve jmenovateli', b: String.raw`$$\sqrt[n]{n^{20n}+n^2}=n^{20}\sqrt[n]{1+n^{2-20n}}.$$
Platí $1\le\sqrt[n]{1+n^{2-20n}}\le1+n^{2-20n}\le1+\frac1n\to1$ (pro $n\ge1$ je $n^{2-20n}\le n^{-18}\le\frac1n$), tedy podle <b>dvou strážníků</b> $\sqrt[n]{1+n^{2-20n}}\to1$.` },
    { t: 'Odmocnina √(4+n⁴)', b: String.raw`$\sqrt{4+n^4}=n^2\sqrt{1+\frac4{n^4}}$ a $\sqrt{1+\frac4{n^4}}\to1$ (spojitost odmocniny).` },
    { t: 'Složení a závěr', b: String.raw`$$a_n=\frac{(A_n+4)^{10}-A_n^{10}}{n^{18}}\cdot\frac{\sqrt{1+\frac4{n^4}}}{\sqrt[n]{1+n^{2-20n}}}\cdot\frac{n^{18}\cdot n^2}{n^{20}}\to40\cdot\frac11\cdot1=40.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $40$',
    x: [25, 605], y: [35, 130],
    seq: { a: n => { let s = 0; for (let k = 1; k <= 10; k++) s += binom(10, k) * Math.pow(4, k) * Math.pow(1 + 4 / n, 10 - k) * Math.pow(n, 2 - 2 * k); return s * sqrt(4 / Math.pow(n, 4) + 1) / Math.pow(1 + Math.pow(n, 2 - 20 * n), 1 / n); }, from: 30, to: 600, label: '$a_n$' },
    hlines: [{ y: 40, label: 'L = 40' }],
    note: 'Hodnoty jsou počítány z binomického rozvoje $(A_n+4)^{10}-A_n^{10}$, aby se předešlo ztrátě přesnosti při odečítání velkých čísel.',
  }],
},
{
  n: 2, cat: 'fce', points: 11, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}\log\left(\sqrt{x}+e^{\sqrt{x}}\right)\cdot\sin\left(\sqrt{x+1}-\sqrt{x-1}\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Rozdíl odmocnin je $\frac{2}{\sqrt{x+1}+\sqrt{x-1}}\approx\frac1{\sqrt x}\to0$, takže $\sin u\approx u$. Logaritmus se chová jako $\sqrt x$ (vytkněte $e^{\sqrt x}$).`,
  tags: ['typ ∞·0', 'rozšíření odmocnin', 'VOLSF', 'známé limity', 'růstová škála'],
  steps: [
    { t: 'Typ limity', b: String.raw`$\log(\sqrt x+e^{\sqrt x})\to+\infty$, argument sinu je rozdíl $\infty-\infty$, který (uvidíme) jde k $0$. Jde o typ $\infty\cdot0$.` },
    { t: 'Rozdíl odmocnin', b: String.raw`$$u(x):=\sqrt{x+1}-\sqrt{x-1}=\frac{(x+1)-(x-1)}{\sqrt{x+1}+\sqrt{x-1}}=\frac{2}{\sqrt{x+1}+\sqrt{x-1}}.$$
Tedy $u(x)>0$, $u(x)\to0$ a
$$\sqrt x\,u(x)=\frac{2}{\sqrt{1+\frac1x}+\sqrt{1-\frac1x}}\to\frac22=1.$$` },
    { t: 'Sinus', b: String.raw`Podle VOLSF (vnější $\lim_{u\to0}\frac{\sin u}{u}=1$, vnitřní $u(x)\to0$ a $u(x)\ne0$) je $\dfrac{\sin u(x)}{u(x)}\to1$.` },
    { t: 'Logaritmus', b: String.raw`$$\log\left(\sqrt x+e^{\sqrt x}\right)=\log\left(e^{\sqrt x}\left(1+\sqrt x\,e^{-\sqrt x}\right)\right)=\sqrt x+\log\left(1+\sqrt x\,e^{-\sqrt x}\right).$$
$\sqrt x\,e^{-\sqrt x}\to0$: podle VOLSF s $y=\sqrt x\to\infty$ a růstové škály $\frac{y}{e^y}\to0$. Ze spojitosti logaritmu v $1$ je $\log(1+\dots)\to0$, proto
$$\frac{\log(\sqrt x+e^{\sqrt x})}{\sqrt x}=1+\frac{\log(1+\sqrt x e^{-\sqrt x})}{\sqrt x}\to1.$$` },
    { t: 'Závěr', b: String.raw`$$\log\left(\sqrt{x}+e^{\sqrt{x}}\right)\sin u(x)=\frac{\log(\sqrt x+e^{\sqrt x})}{\sqrt x}\cdot\sqrt x\,u(x)\cdot\frac{\sin u(x)}{u(x)}\to1\cdot1\cdot1=1.$$` },
  ],
  graphs: [{
    title: 'Graf výrazu pro $x\\ge1$',
    x: [1, 200], y: [0.9, 1.35],
    fns: [{ f: x => ln(sqrt(x) + exp(sqrt(x))) * sin(sqrt(x + 1) - sqrt(x - 1)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=(1+x^2)^{\max\{-1,x,x^3\}}.$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. $f(x)=(1+x^2)^{-1}$ pro $x\le-1$, $(1+x^2)^{x^3}$ pro $x\in[-1,0]\cup[1,\infty)$, $(1+x^2)^{x}$ pro $x\in[0,1]$. $f'_-(-1)=\frac12$, $f'_+(-1)=\frac{1+3\log2}{2}$; $f'(0)=0$; $f'_-(1)=2+2\log2$, $f'_+(1)=2+6\log2$. V bodech $\pm1$ derivace neexistuje.`,
  hint: String.raw`Nejprve určete, která z funkcí $-1$, $x$, $x^3$ je největší na intervalech $(-\infty,-1]$, $[-1,0]$, $[0,1]$, $[1,\infty)$. Pak pište $f=e^{m(x)\log(1+x^2)}$.`,
  tags: ['maximum', 'jednostranné derivace', 'věta o limitě derivace', 'f^g'],
  steps: [
    { t: 'Rozepsání maxima', b: String.raw`Porovnáme $-1$, $x$, $x^3$:
<ul><li>$x\le-1$: $x^3\le x\le-1$, max $=-1$.</li>
<li>$-1\le x\le0$: $|x|^3\le|x|$, tedy $x^3\ge x$ a $x^3\ge-1$; max $=x^3$.</li>
<li>$0\le x\le1$: $x^3\le x$, max $=x$.</li>
<li>$x\ge1$: max $=x^3$.</li></ul>
Označme $m(x)=\max\{-1,x,x^3\}$ a pišme $f(x)=e^{m(x)\log(1+x^2)}$.` },
    { t: 'Spojitost', b: String.raw`$m$ je maximum spojitých funkcí, tedy spojitá; $f$ je složení spojitých funkcí, <b>spojitá na $\mathbb R$</b>. Problémové body pro derivaci jsou zlomy $m$: $-1$, $0$, $1$.` },
    { t: 'Derivace mimo zlomy', b: String.raw`Na otevřených intervalech je $m$ polynom a $f'=f\cdot\left(m'\log(1+x^2)+m\frac{2x}{1+x^2}\right)$:
<ul><li>$x<-1$: $f'(x)=-\dfrac{2x}{(1+x^2)^2}$,</li>
<li>$x\in(-1,0)\cup(1,\infty)$: $f'(x)=(1+x^2)^{x^3}\left(3x^2\log(1+x^2)+\dfrac{2x^4}{1+x^2}\right)$,</li>
<li>$x\in(0,1)$: $f'(x)=(1+x^2)^{x}\left(\log(1+x^2)+\dfrac{2x^2}{1+x^2}\right)$.</li></ul>` },
    { t: 'Jednostranné derivace (věta o limitě derivace)', b: String.raw`$f$ je ve všech třech bodech spojitá, takže jednostranné derivace jsou rovny jednostranným limitám $f'$ (výrazy výše jsou spojité až do krajních bodů):
<ul>
<li>$x=-1$, $f(-1)=\frac12$: $f'_-(-1)=-\frac{-2}{4}=\frac12$; $\;f'_+(-1)=\frac12\left(3\log2+\frac{2}{2}\right)=\frac{1+3\log2}{2}$. <b>Různé, $f'(-1)$ neexistuje.</b></li>
<li>$x=0$, $f(0)=1$: $f'_-(0)=1\cdot(0+0)=0$, $f'_+(0)=1\cdot(\log1+0)=0$. <b>$f'(0)=0$.</b></li>
<li>$x=1$, $f(1)=2$: $f'_-(1)=2\left(\log2+1\right)$; $\;f'_+(1)=2\left(3\log2+1\right)$. <b>Různé, $f'(1)$ neexistuje.</b></li>
</ul>` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(1+x^2)^{\\max\\{-1,x,x^3\\}}$',
    x: [-2.5, 1.35], y: [0, 9],
    fns: [{ f: x => Math.pow(1 + x * x, max(-1, x, x ** 3)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: 0.5, label: 'roh' }, { x: 0, y: 1, label: 'hladce' }, { x: 1, y: 2, label: 'roh' }],
  }],
},
{
  n: 4, cat: 'prub', points: 17, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=(x-2)e^{-\frac{1}{x}}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$; $\lim_{0^+}f=0$, $\lim_{0^-}f=-\infty$, $\lim_{\pm\infty}f=\pm\infty$. $f'(x)=\frac{(x+2)(x-1)}{x^2}e^{-1/x}$: rostoucí na $(-\infty,-2]$ a $[1,\infty)$, klesající na $[-2,0)$ a $(0,1]$; lokální maximum $f(-2)=-4\sqrt e$, lokální minimum $f(1)=-\frac1e$; globální extrémy nejsou. $f''(x)=\frac{5x-2}{x^4}e^{-1/x}$: konkávní na $(-\infty,0)$ a $(0,\frac25]$, konvexní na $[\frac25,\infty)$, inflexe v $\frac25$. Asymptoty: $x=0$ (zleva), $y=x-3$ v $\pm\infty$. $H_f=(-\infty,-4\sqrt e]\cup[-\frac1e,\infty)$.`,
  hint: String.raw`Rozlišujte $x\to0^+$ ($e^{-1/x}\to0$) a $x\to0^-$ ($e^{-1/x}\to\infty$). Pro šikmou asymptotu použijte známou limitu $\frac{e^y-1}{y}\to1$ s $y=-\frac1x$.`,
  tags: ['průběh', 'exponenciála', 'šikmá asymptota', 'jednostranné limity'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{0\}$, na něm je $f$ spojitá. Není sudá, lichá ani periodická. Nulový bod $x=2$; $f<0$ pro $x<2$ ($x\ne0$), $f>0$ pro $x>2$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`<ul>
<li>$x\to0^+$: $-\frac1x\to-\infty$, tedy $e^{-1/x}\to0$ (VOLSF), a $x-2\to-2$: $f\to0$.</li>
<li>$x\to0^-$: $-\frac1x\to+\infty$, $e^{-1/x}\to+\infty$, $f\to-2\cdot(+\infty)=-\infty$.</li>
<li>$x\to\pm\infty$: $e^{-1/x}\to e^0=1$, $f\to\pm\infty$.</li></ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=e^{-1/x}+(x-2)e^{-1/x}\cdot\frac1{x^2}=e^{-1/x}\,\frac{x^2+x-2}{x^2}=e^{-1/x}\,\frac{(x+2)(x-1)}{x^2}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2)$</th><th>$(-2,0)$</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
Lokální maximum $f(-2)=-4e^{1/2}=-4\sqrt e\approx-6{,}595$, lokální minimum $f(1)=-e^{-1}\approx-0{,}368$. Globální extrémy nejsou (limity $\pm\infty$).` },
    { t: '4. Chování u nuly zprava', b: String.raw`$\lim_{x\to0^+}f'(x)=\lim_{y\to+\infty}y^2e^{-y}\cdot(-2)=0$ (substituce $y=\frac1x$, růstová škála). Graf se k bodu $[0,0]$ blíží zprava s vodorovnou tečnou.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Píšeme $f'(x)=e^{-1/x}h(x)$ s $h(x)=1+\frac1x-\frac2{x^2}$:
$$f''(x)=e^{-1/x}\left(\frac{h(x)}{x^2}+h'(x)\right)=e^{-1/x}\left(\frac1{x^2}+\frac1{x^3}-\frac2{x^4}-\frac1{x^2}+\frac4{x^3}\right)=e^{-1/x}\,\frac{5x-2}{x^4}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,\frac25)$</th><th>$(\frac25,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní bod $x=\frac25$, $f(\frac25)=-\frac85e^{-5/2}\approx-0{,}131$.` },
    { t: '6. Asymptoty', b: String.raw`Svislá: $x=0$ (zleva $f\to-\infty$; zprava je limita $0$).
V $\pm\infty$: $k=\lim\frac{f(x)}{x}=\lim\left(1-\frac2x\right)e^{-1/x}=1$,
$$q=\lim\big(f(x)-x\big)=\lim\left(x\left(e^{-1/x}-1\right)-2e^{-1/x}\right)=\lim\left(-\frac{e^{y}-1}{y}\right)-2=-1-2=-3,$$
kde $y=-\frac1x\to0$, $y\ne0$ (VOLSF, známá limita). Šikmá asymptota $y=x-3$ v $+\infty$ i $-\infty$.` },
    { t: '7. Obor hodnot', b: String.raw`Na $(-\infty,0)$: roste z $-\infty$ k $-4\sqrt e$ a klesá k $-\infty$, tedy $f((-\infty,0))=(-\infty,-4\sqrt e]$. Na $(0,\infty)$: klesá z limity $0$ k $-\frac1e$ a roste do $\infty$, tedy $[-\frac1e,\infty)$.
$$H_f=(-\infty,-4\sqrt e\,]\cup\left[-\tfrac1e,\infty\right).$$` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=(x-2)e^{-1/x}$',
    x: [-9, 8], y: [-14, 7],
    fns: [{ f: x => (x - 2) * exp(-1 / x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 0 }, { k: 1, q: -3 }],
    points: [
      { x: -2, y: -4 * sqrt(E), label: 'lok. max' },
      { x: 1, y: -1 / E, label: 'lok. min' },
      { x: 0.4, y: -1.6 * exp(-2.5), label: 'inflexe' },
      { x: 2, y: 0, label: 'nulový bod' },
      { x: 0, y: 0, open: true },
    ],
  }],
},
]);
