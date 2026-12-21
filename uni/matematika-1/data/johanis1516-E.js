addSource({
  id: 'johanis1516-E',
  name: 'Johanis – ZS 2015/16, písemka E',
  lecturer: 'Johanis',
  year: '2015/16',
  file: '1_2015_2016_Johanis_zkouskove_pisemky_PisemkaE.jpg',
}, [
{
  n: 1, cat: 'posl', points: 14, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{\sqrt[2n]{4^n+3^n}\,(n+\sin n)}{\sqrt[n]{n+n^2+\dots+n^n}}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Obě odmocniny odhadněte dvěma strážníky: $4^n\le4^n+3^n\le2\cdot4^n$ a $n^n\le n+n^2+\dots+n^n\le n\cdot n^n$. Jmenovatel se chová jako $n$.`,
  tags: ['dva strážníci', 'n-tá odmocnina', 'omezená krát nulová'],
  steps: [
    { t: 'Úprava na součin', b: String.raw`
$$a_n=\sqrt[2n]{4^n+3^n}\cdot\frac{n+\sin n}{n}\cdot\frac{n}{\sqrt[n]{n+n^2+\dots+n^n}}.$$
Spočteme limity jednotlivých činitelů.` },
    { t: 'První činitel', b: String.raw`$4^n\le4^n+3^n\le2\cdot4^n$, tedy
$$2=\sqrt[2n]{4^n}\le\sqrt[2n]{4^n+3^n}\le\sqrt[2n]2\cdot2.$$
Protože $\sqrt[2n]2\to1$, podle <b>dvou strážníků</b> $\sqrt[2n]{4^n+3^n}\to2$.` },
    { t: 'Druhý činitel', b: String.raw`$\frac{n+\sin n}{n}=1+\frac{\sin n}{n}$ a $\left|\frac{\sin n}n\right|\le\frac1n\to0$ (omezená krát nulová posloupnost). Tedy $\frac{n+\sin n}n\to1$.` },
    { t: 'Třetí činitel', b: String.raw`Součet $n+n^2+\dots+n^n$ má $n$ sčítanců, největší je $n^n$:
$$n^n\le n+n^2+\dots+n^n\le n\cdot n^n\ \Longrightarrow\ n\le\sqrt[n]{n+\dots+n^n}\le n\sqrt[n]n.$$
Po vydělení $n$: $\frac{1}{\sqrt[n]n}\le\frac{n}{\sqrt[n]{n+\dots+n^n}}\le1$, a protože $\sqrt[n]n\to1$, je podle dvou strážníků limita třetího činitele $1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit $\lim a_n=2\cdot1\cdot1=2$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $2$',
    x: [0, 101], y: [1.5, 3],
    seq: { a: n => { let s = 0; for (let j = 0; j < n; j++) s += Math.pow(n, -j);
      return 2 * Math.pow(1 + Math.pow(0.75, n), 1 / (2 * n)) * (n + sin(n)) / (n * Math.pow(s, 1 / n)); }, from: 1, to: 100, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 16, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}\log\left(2^x+x^2\right)\cdot\log\left(2^{\frac1{x^2}}+\frac1x\right).$$`,
  answer: String.raw`$\log2$`,
  hint: String.raw`Typ $\infty\cdot0$. První logaritmus se chová jako $x\log2$, druhý jako $\frac1x$: zapište $\log(1+y)$ s $y=2^{1/x^2}-1+\frac1x$ a spočtěte $\lim xy$.`,
  tags: ['typ ∞·0', 'VOLSF', 'známé limity', 'růstová škála'],
  steps: [
    { t: 'První logaritmus', b: String.raw`Vytkneme $2^x$:
$$\log(2^x+x^2)=x\log2+\log\left(1+\frac{x^2}{2^x}\right)=x\left(\log2+\frac{\log(1+x^22^{-x})}{x}\right).$$
Podle růstové škály $\frac{x^2}{2^x}\to0$, tedy $\log(1+x^22^{-x})\to0$ a závorka $\to\log2$.` },
    { t: 'Druhý logaritmus', b: String.raw`Označme $y(x)=2^{1/x^2}-1+\frac1x$. Pro $x>0$ je $y>0$ a $y\to0$. Pak
$$\log\left(2^{1/x^2}+\tfrac1x\right)=\log(1+y)=\frac{\log(1+y)}{y}\cdot y,$$
přičemž $\frac{\log(1+y)}y\to1$ podle <b>VOLSF</b> (vnější $\lim_{y\to0}\frac{\log(1+y)}y=1$, vnitřní $y(x)\neq0$).` },
    { t: 'Limita $x\\cdot y(x)$', b: String.raw`
$$x\,y(x)=x\left(2^{1/x^2}-1\right)+1=\frac{2^{1/x^2}-1}{1/x^2}\cdot\frac1x+1\to\log2\cdot0+1=1,$$
kde $\frac{2^{z}-1}{z}\to\log2$ pro $z=\frac1{x^2}\to0$, $z\neq0$ (VOLSF a známá limita $\frac{a^z-1}z\to\log a$).` },
    { t: 'Závěr', b: String.raw`Celý výraz je
$$\left(\log2+\frac{\log(1+x^22^{-x})}{x}\right)\cdot\frac{\log(1+y)}{y}\cdot x\,y(x)\to\log2\cdot1\cdot1=\log2.$$` },
  ],
  graphs: [{
    title: 'Graf funkce z úlohy pro $x\\in(1;40)$',
    x: [1, 40], y: [0.5, 1.6],
    fns: [{ f: x => ln(Math.pow(2, x) + x * x) * ln(Math.pow(2, 1 / (x * x)) + 1 / x), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.LN2, label: 'L = log 2' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\operatorname{sgn}(x^2+x-2)\cdot\arcsin\left(\frac2{1+x^2}-1\right).$$`,
  answer: String.raw`$D_f=\mathbb R$, $f$ je spojitá na $\mathbb R\setminus\{-2\}$ (v $-2$ skok: limity $\mp\arcsin\frac35$, $f(-2)=0$).
$$f'(x)=\begin{cases}\frac{2}{1+x^2}, & x\in(-\infty,-2)\cup(0,1),\\ -\frac{2}{1+x^2}, & x\in(-2,0)\cup(1,\infty);\end{cases}$$
$f'(-2)=+\infty$, $f'_-(0)=-2$, $f'_+(0)=2$, $f'_-(1)=1$, $f'_+(1)=-1$.`,
  hint: String.raw`$x^2+x-2=(x+2)(x-1)$. Funkce $g(x)=\arcsin\frac{1-x^2}{1+x^2}$ je spojitá, $g(1)=0$, $g(-2)=-\arcsin\frac35\neq0$. Pozor na $x=0$: tam je argument arcsinu roven $1$ a arcsin tam nemá vlastní derivaci.`,
  tags: ['signum', 'arcsin', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání', b: String.raw`$\frac2{1+x^2}-1=\frac{1-x^2}{1+x^2}\in(-1,1]$, takže $D_f=\mathbb R$. Označme $g(x)=\arcsin\frac{1-x^2}{1+x^2}$ (spojitá na $\mathbb R$). Dále $x^2+x-2=(x+2)(x-1)$:
$$\operatorname{sgn}(x^2+x-2)=\begin{cases}1,& x\in(-\infty,-2)\cup(1,\infty),\\0,&x\in\{-2,1\},\\-1,&x\in(-2,1).\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Mimo $-2$ a $1$ je $f=\pm g$ spojitá.
<ul><li>$x=1$: $g(1)=\arcsin0=0$, tedy $|f(x)|\le|g(x)|\to0=f(1)$; spojitá.</li>
<li>$x=-2$: $g(-2)=\arcsin\left(-\frac35\right)=-\arcsin\frac35\neq0$. Zleva $f\to-\arcsin\frac35$, zprava $f\to\arcsin\frac35$, ale $f(-2)=0$. <b>Nespojitá</b> (ani zleva, ani zprava).</li></ul>` },
    { t: 'Derivace $g$', b: String.raw`Pro $u=\frac{1-x^2}{1+x^2}$ je $u'=\frac{-4x}{(1+x^2)^2}$ a $1-u^2=\frac{4x^2}{(1+x^2)^2}$. Pro $x\neq0$ (tam $|u|<1$):
$$g'(x)=\frac{u'}{\sqrt{1-u^2}}=\frac{-4x}{(1+x^2)^2}\cdot\frac{1+x^2}{2|x|}=-\frac{2\operatorname{sgn}x}{1+x^2}.$$
Odtud vzorce pro $f'=\pm g'$ na intervalech $(-\infty,-2)$, $(-2,0)$, $(0,1)$, $(1,\infty)$.` },
    { t: 'Derivace v 0 a v 1', b: String.raw`V obou bodech je $f$ spojitá, použijeme <b>větu o limitě derivace</b>.
<ul><li>$x=0$ (zde $f=-g$): $f'_-(0)=\lim_{x\to0-}\frac{-2}{1+x^2}=-2$, $f'_+(0)=\lim_{x\to0+}\frac{2}{1+x^2}=2$. Derivace neexistuje (graf má zlom; v $0$ je argument arcsinu roven $1$).</li>
<li>$x=1$: $f'_-(1)=\frac{2}{2}=1$, $f'_+(1)=-\frac22=-1$. Derivace neexistuje.</li></ul>` },
    { t: 'Derivace v −2 (z definice)', b: String.raw`$f$ není v $-2$ spojitá, $f(-2)=0$:
$$f'_-(-2)=\lim_{x\to-2-}\frac{f(x)}{x+2}=\frac{-\arcsin\frac35}{0^-}=+\infty,\qquad f'_+(-2)=\lim_{x\to-2+}\frac{f(x)}{x+2}=\frac{\arcsin\frac35}{0^+}=+\infty.$$
Tedy $f'(-2)=+\infty$ (nevlastní derivace existuje, i když funkce není spojitá).` },
  ],
  note: 'Ke zdroji (fotografie zadání) nejsou výsledky – řešení je vlastní, ověřené v sympy.',
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{sgn}(x^2+x-2)\\arcsin(\\frac2{1+x^2}-1)$',
    x: [-5, 4], y: [-2, 2],
    fns: [{ f: x => sgn(x * x + x - 2) * arcsin(2 / (1 + x * x) - 1), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -2, y: 0, label: 'f(−2)=0' }, { x: -2, y: -Math.asin(0.6), open: true }, { x: -2, y: Math.asin(0.6), open: true },
      { x: 0, y: -Math.PI / 2, label: 'zlom' }, { x: 1, y: 0, label: 'zlom' },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = jednostranná limita.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\log\left|e^{2x}-2e^x-\tfrac12\right|.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{x_0\}$, $x_0=\log\left(1+\sqrt{3/2}\right)\approx0{,}800$. $\lim_{x\to-\infty}f=-\log2$, $\lim_{x\to x_0}f=-\infty$, $\lim_{x\to+\infty}f=+\infty$. Rostoucí na $(-\infty,0]$ a $(x_0,\infty)$, klesající na $[0,x_0)$; lokální maximum $f(0)=\log\frac32$, globální extrémy neexistují. Ryze konvexní na $\left(-\infty,\log\frac{\sqrt3-1}2\right)$, ryze konkávní na $\left(\log\frac{\sqrt3-1}2,x_0\right)$ a $(x_0,\infty)$; inflexní bod $\log\frac{\sqrt3-1}2\approx-1{,}005$. Asymptoty: $x=x_0$, $y=-\log2$ v $-\infty$, $y=2x$ v $+\infty$. $H_f=\mathbb R$.`,
  hint: String.raw`Substituce $t=e^x>0$: výraz v absolutní hodnotě je $t^2-2t-\frac12$, jediný kladný kořen $t=1+\sqrt{3/2}$. Derivace $\log|g|$ je $\frac{g'}{g}$.`,
  tags: ['průběh', 'logaritmus', 'absolutní hodnota', 'šikmá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost', b: String.raw`Označme $g(x)=e^{2x}-2e^x-\frac12=t^2-2t-\frac12$, $t=e^x$. Kořeny v $t$: $1\pm\sqrt{3/2}$, kladný je jen $1+\sqrt{3/2}$. Tedy $g(x)=0\iff x=x_0:=\log\left(1+\sqrt{3/2}\right)\approx0{,}800$, přičemž $g<0$ pro $x< x_0$ a $g>0$ pro $x>x_0$.
$D_f=\mathbb R\setminus\{x_0\}$, na $D_f$ je $f$ spojitá. Není sudá, lichá ani periodická.` },
    { t: '2. Limity v krajních bodech', b: String.raw`
<ul><li>$x\to-\infty$: $e^x\to0$, $g\to-\frac12$, tedy $f\to\log\frac12=-\log2$.</li>
<li>$x\to x_0$: $|g|\to0^+$, tedy $f\to-\infty$ (oboustranně).</li>
<li>$x\to+\infty$: $f(x)=\log\left(e^{2x}\left(1-2e^{-x}-\tfrac12e^{-2x}\right)\right)=2x+\log\left(1-2e^{-x}-\tfrac12e^{-2x}\right)\to+\infty$.</li></ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\neq x_0$ je $(\log|g|)'=\frac{g'}{g}$:
$$f'(x)=\frac{2e^{2x}-2e^x}{e^{2x}-2e^x-\frac12}=\frac{4e^x(e^x-1)}{2e^{2x}-4e^x-1}.$$
Čitatel má znaménko $x$ (protože $e^x-1\gtrless0\iff x\gtrless0$), jmenovatel znaménko $g$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,x_0)$</th><th>$(x_0,\infty)$</th></tr>
<tr><td>čitatel</td><td>$-$</td><td>$+$</td><td>$+$</td></tr><tr><td>jmenovatel</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
Lokální maximum v $0$: $f(0)=\log\left|1-2-\frac12\right|=\log\frac32$. Globální extrémy nejsou ($f$ je shora i zdola neomezená).` },
    { t: '4. Druhá derivace, konvexita, inflexe', b: String.raw`Derivováním $f'$ (s $t=e^x$) dostaneme
$$f''(x)=-\frac{4e^x\left(2e^{2x}+2e^x-1\right)}{\left(2e^{2x}-4e^x-1\right)^2}.$$
Znaménko určuje $-(2t^2+2t-1)$; kladný kořen $t=\frac{\sqrt3-1}2$, tj. $x_1=\log\frac{\sqrt3-1}2\approx-1{,}005$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,x_1)$</th><th>$(x_1,x_0)$</th><th>$(x_0,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konkávní</td></tr></table>
Inflexní bod $x_1$, $f(x_1)=\log\frac{3(\sqrt3-1)}2\approx0{,}093$.` },
    { t: '5. Asymptoty', b: String.raw`<ul><li>$x=x_0$: svislá asymptota (limity $-\infty$).</li>
<li>$-\infty$: vodorovná asymptota $y=-\log2$.</li>
<li>$+\infty$: $\frac{f(x)}x=2+\frac{\log(1-2e^{-x}-\frac12e^{-2x})}{x}\to2$ a $f(x)-2x=\log\left(1-2e^{-x}-\tfrac12e^{-2x}\right)\to\log1=0$. Šikmá asymptota $y=2x$.</li></ul>` },
    { t: '6. Obor hodnot', b: String.raw`Na $(x_0,\infty)$ je $f$ spojitá s limitami $-\infty$ a $+\infty$, tedy už tam nabývá všech reálných hodnot: $H_f=\mathbb R$.` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  note: 'Ke zdroji (fotografie zadání) nejsou výsledky – řešení je vlastní, ověřené v sympy.',
  graphs: [{
    title: 'Graf $f(x)=\\log|e^{2x}-2e^x-\\frac12|$',
    x: [-5, 3], y: [-4, 6],
    fns: [{ f: x => ln(abs(exp(2 * x) - 2 * exp(x) - 0.5)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: Math.log(1 + Math.sqrt(1.5)) }, { y: -Math.LN2 }, { k: 2, q: 0 }],
    points: [
      { x: 0, y: Math.log(1.5), label: 'lok. max' },
      { x: Math.log((Math.sqrt(3) - 1) / 2), y: Math.log(3 * (Math.sqrt(3) - 1) / 2), label: 'inflexe' },
    ],
  }],
},
]);
