addSource({
  id: 'barta1415-B',
  name: 'Bárta – ZS 2014/15, verze B (27. 1. 2015)',
  lecturer: 'Bárta',
  year: '2014/15',
  file: '5_zk_B',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{\sin n-\sin\left(n+\frac1n\right)}{\sqrt[3]{n+\sqrt n}-\sqrt[3]{n}}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Čitatel převeďte vzorcem pro rozdíl sinů na součin $-2\cos(\dots)\sin\frac1{2n}$, jmenovatel rozšiřte pomocí $a-b=\frac{a^3-b^3}{a^2+ab+b^2}$. Vyjde „omezená krát nulová“.`,
  tags: ['součtové vzorce', 'rozšíření odmocnin', 'omezená krát nulová', 'Heineho věta'],
  steps: [
    { t: 'Čitatel: rozdíl sinů', b: String.raw`
Ze vzorce $\sin a-\sin b=2\cos\frac{a+b}2\sin\frac{a-b}2$:
$$\sin n-\sin\left(n+\tfrac1n\right)=2\cos\left(n+\tfrac1{2n}\right)\sin\left(-\tfrac1{2n}\right)=-2\cos\left(n+\tfrac1{2n}\right)\sin\tfrac1{2n}.$$` },
    { t: 'Jmenovatel: rozdíl třetích odmocnin', b: String.raw`
Pro $a=\sqrt[3]{n+\sqrt n}$, $b=\sqrt[3]n$ je $a^3-b^3=\sqrt n$, tedy
$$\sqrt[3]{n+\sqrt n}-\sqrt[3]n=\frac{\sqrt n}{a^2+ab+b^2}=\frac{\sqrt n}{n^{2/3}A_n},\qquad A_n=\sqrt[3]{1+\tfrac1{\sqrt n}}^{\,2}+\sqrt[3]{1+\tfrac1{\sqrt n}}+1,$$
kde jsme z každého členu vytkli $n^{2/3}$.` },
    { t: 'Složení', b: String.raw`
$$a_n=-2\cos\left(n+\tfrac1{2n}\right)\sin\tfrac1{2n}\cdot\frac{n^{2/3}A_n}{\sqrt n}
=-\cos\left(n+\tfrac1{2n}\right)\cdot\frac{\sin\frac1{2n}}{\frac1{2n}}\cdot A_n\cdot\frac{n^{2/3}}{n\sqrt n}.$$
Poslední zlomek je $n^{2/3-3/2}=n^{-5/6}$.` },
    { t: 'Dílčí limity', b: String.raw`
<ul>
<li>$\dfrac{\sin\frac1{2n}}{\frac1{2n}}\to1$ – <b>Heineho věta</b> se známou limitou $\frac{\sin x}x\to1$ ($x_n=\frac1{2n}\to0$, $x_n\ne0$).</li>
<li>$A_n\to1+1+1=3$: $\frac1{\sqrt n}\to0$ a funkce $t\mapsto\sqrt[3]{1+t}^{\,2}+\sqrt[3]{1+t}+1$ je spojitá v $0$ (Heine).</li>
<li>$n^{-5/6}\to0$.</li>
<li>$\left|\cos\left(n+\frac1{2n}\right)\right|\le1$ – posloupnost je <b>omezená</b>, ale nemá limitu.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`$\frac{\sin\frac1{2n}}{\frac1{2n}}\cdot A_n\cdot n^{-5/6}\to1\cdot3\cdot0=0$ (aritmetika limit) a $-\cos(\dots)$ je omezená. Součin omezené a nulové posloupnosti je nulová posloupnost, proto
$$\lim_{n\to\infty}\frac{\sin n-\sin\left(n+\frac1n\right)}{\sqrt[3]{n+\sqrt n}-\sqrt[3]{n}}=0.$$
<p>Pozor: aritmetiku limit nelze použít na $\cos(n+\dots)$ – ta limitu nemá; proto věta „omezená krát nulová“.</p>` },
  ],
  graphs: [{
    title: 'Členy $a_n$ – oscilují, ale s amplitudou $\\approx 3n^{-5/6}\\to0$',
    x: [0, 81], y: [-0.8, 0.8],
    seq: { a: n => (sin(n) - sin(n + 1 / n)) / (cbrt(n + sqrt(n)) - cbrt(n)), from: 1, to: 80, label: '$a_n$' },
    fns: [{ f: x => x >= 1 ? 3 * Math.pow(x, -5 / 6) : NaN, label: '$\\pm 3n^{-5/6}$', plain: '3n^(-5/6)', dash: true },
          { f: x => x >= 1 ? -3 * Math.pow(x, -5 / 6) : NaN, label: '', plain: '-3n^(-5/6)', dash: true }],
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0}\left(\frac{1+2x+4^{\sin x}}{2}\right)^{\operatorname{cotg}x}.$$`,
  answer: String.raw`$2e$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp\left(\operatorname{cotg}x\cdot\ln\frac{1+2x+4^{\sin x}}2\right)$ a exponent rozložte pomocí $\frac{\ln y}{y-1}\to1$ a $\frac{e^z-1}z\to1$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Označme $u(x)=\dfrac{1+2x+4^{\sin x}}2$. Pro $x\to0$ je $u(x)\to\frac{1+0+1}2=1$ (spojitost), tedy $u>0$ blízko $0$ a
$$u(x)^{\operatorname{cotg}x}=\exp\left(\operatorname{cotg}x\cdot\ln u(x)\right).$$
$\operatorname{cotg}x\to\pm\infty$, jde o typ $1^\infty$.` },
    { t: 'Rozklad exponentu', b: String.raw`$u(x)-1=\dfrac{2x+4^{\sin x}-1}{2}$. Pro $x\in(0,\frac\pi2)$ jsou oba členy $2x$ a $4^{\sin x}-1$ kladné, pro $x\in(-\frac\pi2,0)$ záporné, tedy $u(x)\ne1$ na $P(0,\frac\pi2)$. Proto
$$\operatorname{cotg}x\cdot\ln u(x)=\frac{\ln u(x)}{u(x)-1}\cdot\cos x\cdot\frac{u(x)-1}{\sin x},$$
$$\frac{u(x)-1}{\sin x}=\frac{x}{\sin x}+\frac12\cdot\frac{e^{\sin x\ln4}-1}{\sin x\ln4}\cdot\ln4.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\ln u(x)}{u(x)-1}\to1$ – <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $u(x)\to1$, $u(x)\ne1$ na $P(0,\frac\pi2)$ (ověřeno výše).</li>
<li>$\cos x\to1$ (spojitost).</li>
<li>$\dfrac{x}{\sin x}\to1$ (známá limita).</li>
<li>$\dfrac{e^{\sin x\ln4}-1}{\sin x\ln4}\to1$ – VOLSF: vnější $\frac{e^z-1}z\to1$, vnitřní $z=\sin x\ln4\to0$ a $\sin x\ne0$ na $P(0,\pi)$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit je limita exponentu $1\cdot1\cdot\left(1+\frac12\ln4\right)=1+\ln2$. Funkce $\exp$ je spojitá v bodě $1+\ln2$, tedy (VOLSF, varianta se spojitostí)
$$\lim_{x\to0}\left(\frac{1+2x+4^{\sin x}}{2}\right)^{\operatorname{cotg}x}=e^{1+\ln2}=2e\approx5{,}437.$$
Limita je oboustranná – výpočet platil pro $x\to0^+$ i $x\to0^-$.` },
  ],
  graphs: [{
    title: 'Graf $h(x)=\\left(\\frac{1+2x+4^{\\sin x}}{2}\\right)^{\\operatorname{cotg}x}$',
    x: [-0.4, 1.2], y: [0, 8],
    fns: [{ f: x => Math.pow((1 + 2 * x + Math.pow(4, sin(x))) / 2, cos(x) / sin(x)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 2 * Math.E, label: 'L = 2e' }],
    points: [{ x: 0, y: 2 * Math.E, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=[x-1]\cdot\left(\ln(5x-2x^2)-\ln3\right),$$
$[x-1]$ je celá část čísla $x-1$.`,
  answer: String.raw`$D_g=(0,\frac52)$. $g$ je spojitá na $D_g\setminus\{2\}$, v bodě $2$ je spojitá jen zprava ($\lim_{x\to2^-}g=0\ne g(2)=\ln\frac23$). $g'(x)=-\frac{5-4x}{5x-2x^2}$ na $(0,1)$, $g'=0$ na $(1,2)$, $g'(x)=\frac{5-4x}{5x-2x^2}$ na $(2,\frac52)$; $g'_-(1)=-\frac13$, $g'_+(1)=0$; $g'_-(2)=-\infty$, $g'_+(2)=-\frac32$. V bodech $1$ a $2$ derivace neexistuje.`,
  hint: String.raw`Na $D_g$ nabývá $[x-1]$ jen hodnot $-1,0,1$. Všimněte si, že $\ln(5x-2x^2)-\ln3$ je v bodě $1$ nulový.`,
  tags: ['celá část', 'jednostranné derivace', 'věta o limitě derivace', 'derivace z definice'],
  steps: [
    { t: 'Definiční obor a rozepsání', b: String.raw`$5x-2x^2=x(5-2x)>0\iff x\in(0,\frac52)$. Označme $h(x)=\ln(5x-2x^2)-\ln3=\ln\frac{5x-2x^2}{3}$. Na $D_g$:
$$g(x)=\begin{cases}-h(x), & x\in(0,1),\\ 0, & x\in[1,2),\\ h(x), & x\in[2,\frac52).\end{cases}$$
Přitom $h(1)=\ln\frac33=0$ a $h(2)=\ln\frac23$. Na otevřených intervalech je $g$ spojitá (složení spojitých funkcí); problémové body jsou $1$ a $2$.` },
    { t: 'Spojitost v bodech 1 a 2', b: String.raw`<b>Bod 1:</b> $\lim_{x\to1^-}g(x)=-h(1)=0$, $\lim_{x\to1^+}g(x)=0$, $g(1)=0$ – spojitá.
<p><b>Bod 2:</b> $\lim_{x\to2^-}g(x)=0$, ale $g(2)=\lim_{x\to2^+}g(x)=h(2)=\ln\frac23\ne0$ – <b>spojitá jen zprava</b>.</p>` },
    { t: 'Derivace na intervalech', b: String.raw`$h'(x)=\dfrac{5-4x}{5x-2x^2}$, tedy
$$g'(x)=-\frac{5-4x}{5x-2x^2}\ \text{na }(0,1),\qquad g'(x)=0\ \text{na }(1,2),\qquad g'(x)=\frac{5-4x}{5x-2x^2}\ \text{na }(2,\tfrac52).$$` },
    { t: 'Derivace v bodě 1', b: String.raw`$g$ je v $1$ spojitá, použijeme <b>větu o limitě derivace</b>:
$$g'_-(1)=\lim_{x\to1^-}\left(-\frac{5-4x}{5x-2x^2}\right)=-\frac13,\qquad g'_+(1)=0.$$
Liší se, $g'(1)$ neexistuje.` },
    { t: 'Derivace v bodě 2', b: String.raw`Zprava je $g$ spojitá, tedy $g'_+(2)=\lim_{x\to2^+}\frac{5-4x}{5x-2x^2}=\frac{-3}{2}=-\frac32$.
<p>Zleva spojitá není, počítáme z definice:
$$g'_-(2)=\lim_{x\to2^-}\frac{g(x)-g(2)}{x-2}=\lim_{x\to2^-}\frac{0-\ln\frac23}{x-2}=\frac{\ln\frac32}{0^-}=-\infty.$$
$g'(2)$ neexistuje.</p>` },
  ],
  graphs: [{
    title: 'Graf $g(x)=[x-1]\\left(\\ln(5x-2x^2)-\\ln 3\\right)$',
    x: [0, 2.6], y: [-3, 3],
    fns: [{ f: x => floor(x - 1) * (ln(5 * x - 2 * x * x) - ln(3)), label: '$g(x)$', plain: 'g' }],
    asymptotes: [{ x: 0 }, { x: 2.5 }],
    points: [{ x: 1, y: 0, label: 'zlom' }, { x: 2, y: Math.log(2 / 3), label: 'g(2)' }, { x: 2, y: 0, open: true }],
    note: 'Plný bod = funkční hodnota, prázdný = limita zleva.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sin x\,(1-2\cos(2x))$$
(intervaly monotonie a konvexity stačí na $(0,\pi)$, extrémy a inflexní body na celém definičním oboru).`,
  answer: String.raw`$D_f=\mathbb R$, lichá, $2\pi$-periodická. Označme $\alpha=\arcsin\frac1{2\sqrt3}\approx0{,}293$, $\beta=\arcsin\frac56\approx0{,}985$. Na $(0,\pi)$: klesající na $(0,\alpha]$ a $[\frac\pi2,\pi-\alpha]$, rostoucí na $[\alpha,\frac\pi2]$ a $[\pi-\alpha,\pi)$; konvexní na $(0,\beta]$ a $[\pi-\beta,\pi)$, konkávní na $[\beta,\pi-\beta]$. Lokální maxima: $\frac\pi2+2k\pi$ (hodnota $3$, globální), $-\alpha+2k\pi$ a $\pi+\alpha+2k\pi$ (hodnota $\frac{\sqrt3}9$); lokální minima: $-\frac\pi2+2k\pi$ ($-3$, globální), $\alpha+2k\pi$ a $\pi-\alpha+2k\pi$ ($-\frac{\sqrt3}9$). Inflexní body: $k\pi$, $\pm\beta+k\pi$. Asymptoty nejsou, $H_f=[-3,3]$.`,
  hint: String.raw`Přepište $1-2\cos2x=4\sin^2x-1$, takže $f=4\sin^3x-\sin x$. Pak $f'=\cos x\,(12\sin^2x-1)$ a $f''=\sin x\,(25-36\sin^2x)$.`,
  tags: ['průběh', 'goniometrická funkce', 'periodicita', 'lichá funkce'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá. Protože $\cos2x=1-2\sin^2x$:
$$f(x)=\sin x\,(4\sin^2x-1)=4\sin^3x-\sin x.$$
$f$ je <b>lichá</b> a <b>$2\pi$-periodická</b>; navíc $f(\pi-x)=f(x)$ (souměrnost podle $x=\frac\pi2$) a $f(x+\pi)=-f(x)$. Stačí proto vyšetřit $[0,\pi]$ a zbytek dostat symetrií.
<p>Nulové body: $\sin x=0$ nebo $\sin^2x=\frac14$, tj. $x=k\pi$ a $x=\pm\frac\pi6+k\pi$.</p>` },
    { t: '2. Limity v krajních bodech', b: String.raw`$\lim_{x\to\pm\infty}f(x)$ neexistuje – $f$ je periodická a nekonstantní (např. $f(\frac\pi2+2k\pi)=3$, $f(2k\pi)=0$).` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=12\sin^2x\cos x-\cos x=\cos x\,(12\sin^2x-1).$$
Na $(0,\pi)$: $\cos x=0$ pro $x=\frac\pi2$; $\sin x=\frac1{\sqrt{12}}=\frac1{2\sqrt3}$ pro $x=\alpha$ a $x=\pi-\alpha$, kde $\alpha=\arcsin\frac1{2\sqrt3}\approx0{,}293$.
<table class="sign"><tr><th>interval</th><th>$(0,\alpha)$</th><th>$(\alpha,\frac\pi2)$</th><th>$(\frac\pi2,\pi-\alpha)$</th><th>$(\pi-\alpha,\pi)$</th></tr>
<tr><td>$\cos x$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$12\sin^2x-1$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
Hodnoty: $f(\frac\pi2)=3$, $f(\alpha)=f(\pi-\alpha)=\frac1{2\sqrt3}\left(\frac4{12}-1\right)=-\frac{1}{3\sqrt3}=-\frac{\sqrt3}9\approx-0{,}192$.
<p>Na celém $\mathbb R$ (lichost, periodicita): <b>lokální maxima</b> v $\frac\pi2+2k\pi$ (hodnota $3$), $-\alpha+2k\pi$ a $\pi+\alpha+2k\pi$ (hodnota $\frac{\sqrt3}9$); <b>lokální minima</b> v $-\frac\pi2+2k\pi$ (hodnota $-3$), $\alpha+2k\pi$ a $\pi-\alpha+2k\pi$ (hodnota $-\frac{\sqrt3}9$).
Spojitá periodická funkce nabývá na periodě $[0,2\pi]$ maxima i minima (Weierstrass), a to v kritických bodech; porovnáním hodnot $3,-3,\pm\frac{\sqrt3}9$: <b>globální maximum $3$</b>, <b>globální minimum $-3$</b>.</p>` },
    { t: '4. Problémové body', b: String.raw`$f$ má derivace všech řádů na $\mathbb R$; žádné body s jednostrannými derivacemi neřešíme.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`$$f''(x)=-\sin x\,(12\sin^2x-1)+\cos x\cdot24\sin x\cos x=\sin x\left(1-12\sin^2x+24-24\sin^2x\right)=\sin x\,(25-36\sin^2x).$$
Na $(0,\pi)$ je $\sin x>0$, znaménko určuje $25-36\sin^2x$, nulové pro $\sin x=\frac56$, tj. $x=\beta=\arcsin\frac56\approx0{,}985$ a $x=\pi-\beta$.
<table class="sign"><tr><th>interval</th><th>$(0,\beta)$</th><th>$(\beta,\pi-\beta)$</th><th>$(\pi-\beta,\pi)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní body na $\mathbb R$: $x=k\pi$ (mění se znaménko $\sin x$, druhý činitel je tam $25>0$) a $x=\pm\beta+k\pi$. Hodnoty $f(k\pi)=0$, $f(\beta)=\frac56\left(4\cdot\frac{25}{36}-1\right)=\frac{40}{27}$.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou (spojitost na $\mathbb R$). Šikmé: $\lim\frac{f(x)}x=0$ (omezená lomeno $x$), ale $\lim f(x)$ neexistuje, takže asymptoty v $\pm\infty$ nejsou.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$f$ je spojitá a nabývá globálního minima $-3$ a maxima $3$, tedy $H_f=[-3,3]$. Graf viz níže.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sin x\\,(1-2\\cos 2x)$',
    x: [-6.5, 6.5], y: [-3.4, 3.4],
    fns: [{ f: x => sin(x) * (1 - 2 * cos(2 * x)), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: PI / 2, y: 3, label: 'max 3' }, { x: -PI / 2, y: -3, label: 'min −3' },
      { x: arcsin(1 / (2 * Math.sqrt(3))), y: -Math.sqrt(3) / 9, label: 'min' },
      { x: PI - arcsin(1 / (2 * Math.sqrt(3))), y: -Math.sqrt(3) / 9, label: 'min' },
      { x: -arcsin(1 / (2 * Math.sqrt(3))), y: Math.sqrt(3) / 9, label: 'max' },
      { x: -PI + arcsin(1 / (2 * Math.sqrt(3))), y: Math.sqrt(3) / 9, label: 'max' },
      { x: arcsin(5 / 6), y: 40 / 27, label: 'inflexe' }, { x: PI - arcsin(5 / 6), y: 40 / 27, label: 'inflexe' },
      { x: 0, y: 0, label: 'inflexe' },
    ],
  }],
},
]);
