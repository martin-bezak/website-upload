addSource({ id: 'ies0809-C', name: 'ZS 2008/09 (IES FSV), verze C', lecturer: 'FSV 2008/09', year: '2008/09', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0809/mi-c.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\sqrt[n]{n^n+n^{n+1}+\dots+n^{2n}}\cdot\left(1-\cos\frac3n\right).$$`,
  answer: String.raw`$\dfrac92$`,
  hint: String.raw`Pod odmocninou je $n+1$ sčítanců a největší je $n^{2n}$. Odmocnina se tedy chová jako $n^2$.`,
  tags: ['n-tá odmocnina', 'dva strážníci', 'Heineho věta'],
  steps: [
    { t: 'Odhad odmocniny', b: String.raw`Součet má $n+1$ sčítanců, největší je $n^{2n}$:
$$n^{2n}\le n^n+n^{n+1}+\dots+n^{2n}\le(n+1)\,n^{2n}\quad\Rightarrow\quad n^2\le\sqrt[n]{n^n+\dots+n^{2n}}\le n^2\sqrt[n]{n+1}.$$` },
    { t: 'Dva strážníci', b: String.raw`Protože $1\le\sqrt[n]{n+1}\le\sqrt[n]{2n}=\sqrt[n]2\cdot\sqrt[n]n\to1$, je
$$\frac{\sqrt[n]{n^n+\dots+n^{2n}}}{n^2}\to1.$$` },
    { t: 'Kosinus', b: String.raw`Podle <b>Heineho věty</b> a známé limity $\lim_{y\to0}\frac{1-\cos y}{y^2}=\frac12$ ($y_n=\frac3n\to0$, $y_n\neq0$):
$$n^2\left(1-\cos\frac3n\right)=9\cdot\frac{1-\cos\frac3n}{\left(\frac3n\right)^2}\to\frac92.$$` },
    { t: 'Závěr', b: String.raw`$$\frac{\sqrt[n]{n^n+\dots+n^{2n}}}{n^2}\cdot n^2\left(1-\cos\frac3n\right)\to1\cdot\frac92=\mathbf{\frac92}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $9/2$',
    x: [0, 61], y: [0, 7],
    seq: { a: n => { let s = 0; for (let k = 0; k <= n; k++) s += pow(n, -k); return n * n * pow(s, 1 / n) * 2 * sin(1.5 / n) ** 2; }, from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 4.5, label: 'L = 9/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to-\frac\pi2}\frac{\operatorname{tg}x\cdot\log\left(\sin^2x\right)}{\sqrt{1+\sin x}}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`Limita neexistuje: zleva $-\sqrt2$, zprava $\sqrt2$.`,
  hint: String.raw`$\sin^2x-1=-\cos^2x$ a $\sqrt{1+\sin x}=\dfrac{|\cos x|}{\sqrt{1-\sin x}}$. Znaménko kosinu se v $-\frac\pi2$ mění.`,
  tags: ['jednostranné limity', 'neexistence limity', 'VOLSF', 'goniometrické funkce'],
  steps: [
    { t: 'Úprava logaritmu', b: String.raw`Na $P(-\frac\pi2,\frac\pi2)$ je $\sin^2x\in(0,1)$ a
$$\log(\sin^2x)=\frac{\log(\sin^2x)}{\sin^2x-1}\cdot(-\cos^2x).$$
První zlomek má limitu $1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$, vnitřní $\sin^2x\to1$ a $\sin^2x\neq1$.` },
    { t: 'Úprava jmenovatele', b: String.raw`$$\sqrt{1+\sin x}=\frac{\sqrt{(1+\sin x)(1-\sin x)}}{\sqrt{1-\sin x}}=\frac{|\cos x|}{\sqrt{1-\sin x}}.$$` },
    { t: 'Dosazení', b: String.raw`Protože $\operatorname{tg}x\cdot(-\cos^2x)=-\sin x\cos x$, je zadaný výraz roven
$$\frac{\log(\sin^2x)}{\sin^2x-1}\cdot(-\sin x)\cdot\sqrt{1-\sin x}\cdot\frac{\cos x}{|\cos x|}.$$
První tři činitele mají limity $1$, $1$ a $\sqrt2$.` },
    { t: 'Jednostranné limity a závěr', b: String.raw`Vpravo od $-\frac\pi2$ je $\cos x>0$, vlevo $\cos x<0$. Proto
$$\lim_{x\to-\frac\pi2+}=\sqrt2,\qquad\lim_{x\to-\frac\pi2-}=-\sqrt2,$$
a <b>oboustranná limita neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $-\\pi/2$',
    x: [-3, -0.1], y: [-3, 3],
    fns: [{ f: x => abs(x + PI / 2) < 1e-5 ? NaN : tg(x) * ln(sin(x) ** 2) / sqrt(1 + sin(x)), label: '$h(x)$', plain: 'h' }],
    points: [{ x: -PI / 2, y: Math.SQRT2, open: true, label: 'zprava √2' }, { x: -PI / 2, y: -Math.SQRT2, open: true, label: 'zleva −√2' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=|\cos2x|\cdot(\operatorname{tg}x-1)$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$D_f=\mathbb R\setminus\{\frac\pi2+k\pi\}$, $f$ je na $D_f$ spojitá. Pro $x\in D_f$, $x\neq\pm\frac\pi4+k\pi$: $f'(x)=-2\sin2x\cdot\operatorname{sgn}(\cos2x)(\operatorname{tg}x-1)+\frac{|\cos2x|}{\cos^2x}$. $f'(\frac\pi4+k\pi)=0$, $f'_-(-\frac\pi4+k\pi)=4$, $f'_+(-\frac\pi4+k\pi)=-4$ ($k\in\mathbb Z$).`,
  hint: String.raw`$\cos2x=0$ v bodech $\pm\frac\pi4+k\pi$. V jedné skupině z nich je nulový i druhý činitel.`,
  tags: ['absolutní hodnota', 'tangens', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Definiční obor a spojitost', b: String.raw`Kvůli tangens $D_f=\mathbb R\setminus\{\frac\pi2+k\pi:k\in\mathbb Z\}$. Na $D_f$ je $f$ <b>spojitá</b> (součin spojitých funkcí). Funkce má periodu $\pi$, stačí tedy vyšetřit $(-\frac\pi2,\frac\pi2)$.` },
    { t: 'Obecný vzorec', b: String.raw`Absolutní hodnota je nulová v $\pm\frac\pi4$. Jinde na $(-\frac\pi2,\frac\pi2)$
$$f'(x)=-2\sin2x\cdot\operatorname{sgn}(\cos2x)\cdot(\operatorname{tg}x-1)+\frac{|\cos2x|}{\cos^2x}.$$` },
    { t: 'Bod π/4', b: String.raw`$f(\frac\pi4)=0$ a z definice
$$f'\left(\tfrac\pi4\right)=\lim_{x\to\frac\pi4}|\cos2x|\cdot\frac{\operatorname{tg}x-1}{x-\frac\pi4}=0\cdot(\operatorname{tg})'\left(\tfrac\pi4\right)=0\cdot2=0.$$` },
    { t: 'Bod −π/4', b: String.raw`$f$ je spojitá, použijeme větu o limitě derivace. Pro $x\to-\frac\pi4$ je $\sin2x\to-1$, $\operatorname{tg}x-1\to-2$, $\cos2x\to0$, takže $f'(x)$ se blíží k $2\cdot(-2)\operatorname{sgn}(\cos2x)$. Vpravo od $-\frac\pi4$ je $\cos2x>0$, vlevo $\cos2x<0$:
$$f'_+\left(-\tfrac\pi4\right)=-4,\qquad f'_-\left(-\tfrac\pi4\right)=4.$$
Díky periodě platí totéž v bodech posunutých o $k\pi$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=|\\cos2x|(\\operatorname{tg}x-1)$',
    x: [-1.57, 4.71], y: [-6, 6],
    fns: [{ f: x => abs(cos(2 * x)) * (tg(x) - 1), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -PI / 4, y: 0, label: 'zlom' }, { x: PI / 4, y: 0, label: "f′ = 0" }, { x: 3 * PI / 4, y: 0, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt[3]{4-3\sqrt[3]{x-1}}.$$`,
  answer: String.raw`$D_f=H_f=\mathbb R$, klesající na $\mathbb R$, bez extrémů; $f'(1)=f'(\frac{91}{27})=-\infty$. Konkávní na $(-\infty,1]$ a $[2,\frac{91}{27}]$, konvexní na $[1,2]$ a $[\frac{91}{27},\infty)$, inflexní bod $2$ ($f(2)=1$, $f'(2)=-\frac13$). Asymptoty nejsou.`,
  hint: String.raw`Označte $u=\sqrt[3]{x-1}$ a $v=4-3u$. Pak $f'=-\dfrac1{3u^2\sqrt[3]{v^2}}$.`,
  tags: ['průběh', 'třetí odmocnina', 'svislá tečna', 'bez asymptot'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá. Označme $u=\sqrt[3]{x-1}$, $v=4-3u$. Nulový bod: $u=\frac43$, tedy $x=1+\frac{64}{27}=\frac{91}{27}\approx3{,}37$. $f(0)=\sqrt[3]7$, $f(1)=\sqrt[3]4$. Není sudá, lichá ani periodická (je ryze monotónní a $f(0)\neq0$).` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to-\infty}f=+\infty,\qquad\lim_{x\to+\infty}f=-\infty.$$` },
    { t: '3. První derivace, monotonie', b: String.raw`Pro $x\neq1,\frac{91}{27}$ je
$$f'(x)=\frac1{3\sqrt[3]{v^2}}\cdot(-3)\cdot\frac1{3u^2}=-\frac1{3u^2\sqrt[3]{v^2}}<0.$$
V bodech $1$ ($u=0$) a $\frac{91}{27}$ ($v=0$) je $f$ spojitá a jmenovatel jde k $0^+$, proto
$$f'(1)=f'\left(\tfrac{91}{27}\right)=-\infty.$$
$f$ je <b>klesající na celém $\mathbb R$</b>, extrémy nemá.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`S $\frac{du}{dx}=\frac1{3u^2}$ a $\frac{dv}{du}=-3$ vyjde
$$f''(x)=-\frac{8(u-1)}{9\,u^5\,\sqrt[3]{v^5}}.$$
<table class="sign"><tr><th>interval pro $x$</th><th>$(-\infty,1)$</th><th>$(1,2)$</th><th>$(2,\frac{91}{27})$</th><th>$(\frac{91}{27},\infty)$</th></tr>
<tr><td>$u-1$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$u$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$v$</td><td>$+$</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
<b>Inflexní bod</b> $2$: $f(2)=1$, $f'(2)=-\frac13$. V $1$ a $\frac{91}{27}$ se konvexita také mění, ale derivace je nevlastní, mezi inflexní body se proto nepočítají.` },
    { t: '5. Asymptoty', b: String.raw`$$\lim_{x\to\pm\infty}\frac{f(x)}x=0,$$
ale $f(x)\to\mp\infty$, asymptoty tedy <b>neexistují</b>. Svislé také ne (spojitost na $\mathbb R$).` },
    { t: '6. Obor hodnot a graf', b: String.raw`Ze spojitosti a limit $\pm\infty$ plyne $H_f=\mathbb R$.` },
  ],
  note: String.raw`V oficiálních výsledcích je uvedeno $f'(1)=f'(\frac{91}{27})=+\infty$. Funkce je ale klesající, správně je $-\infty$ (odpovídá tomu i jejich graf).`,
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{4-3\\sqrt[3]{x-1}}$',
    x: [-3, 6], y: [-2, 3],
    fns: [{ f: x => cbrt(4 - 3 * cbrt(x - 1)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 1, y: cbrt(4), label: 'svislá tečna' }, { x: 2, y: 1, label: 'inflexe' }, { x: 91 / 27, y: 0, label: 'svislá tečna' }],
  }],
},
]);
