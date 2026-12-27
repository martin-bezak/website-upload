addSource({ id: 'ies1920-B', name: 'ZS 2019/20 (IES FSV), verze B', lecturer: 'FSV 2019/20', year: '2019/20', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1920/mi-b.pdf' }, [
{
  n: 1, cat: 'posl', points: 12, level: 1,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}n\cdot\frac{\sqrt[n]{n^{2n}+(2n)^n}}{\sqrt[n]{n^{3n}+(3n)^n}}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Z první odmocniny vytkněte $n^2$, ze druhé $n^3$. Zbylé odmocniny sevřete mezi $1$ a $\sqrt[n]2$.`,
  tags: ['n-tá odmocnina', 'dva strážníci', 'vytknutí'],
  steps: [
    { t: 'Vytknutí největších členů', b: String.raw`$$\sqrt[n]{n^{2n}+(2n)^n}=n^2\sqrt[n]{1+\left(\tfrac{2n}{n^2}\right)^n}=n^2\sqrt[n]{1+\left(\tfrac2n\right)^n},$$
$$\sqrt[n]{n^{3n}+(3n)^n}=n^3\sqrt[n]{1+\left(\tfrac{3n}{n^3}\right)^n}=n^3\sqrt[n]{1+\left(\tfrac3{n^2}\right)^n}.$$` },
    { t: 'Zkrácení', b: String.raw`$n\cdot\dfrac{n^2}{n^3}=1$, zbývá tedy
$$\lim_{n\to\infty}\frac{\sqrt[n]{1+\left(\frac2n\right)^n}}{\sqrt[n]{1+\left(\frac3{n^2}\right)^n}}.$$` },
    { t: 'Dva strážníci', b: String.raw`Pro $n\ge2$ je $0<\frac2n\le1$ a $0<\frac3{n^2}\le1$, takže obě $n$-té mocniny leží v $(0,1]$ a
$$1\le\sqrt[n]{1+\left(\tfrac2n\right)^n}\le\sqrt[n]2,\qquad 1\le\sqrt[n]{1+\left(\tfrac3{n^2}\right)^n}\le\sqrt[n]2.$$
Protože $\sqrt[n]2\to1$ (známá limita), mají obě odmocniny limitu $1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit je výsledek $\dfrac11=\mathbf1$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $1$',
    x: [0, 21], y: [0.6, 1.3],
    seq: { a: n => pow(1 + pow(2 / n, n), 1 / n) / pow(1 + pow(3 / (n * n), n), 1 / n), from: 1, to: 20, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to\frac\pi4}\left(2\sin^2x\right)^{\frac1{\sin x-\cos x}}.$$`,
  answer: String.raw`$e^{\sqrt2}$`,
  hint: String.raw`Typ $1^\infty$. Po přepisu na exponenciálu využijte $2\sin^2x-1=\sin^2x-\cos^2x$.`,
  tags: ['typ 1^∞', 'VOLSF', 'goniometrické vzorce'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`$2\sin^2\frac\pi4=1$ a $\sin\frac\pi4-\cos\frac\pi4=0$, jde o typ $1^\infty$. Blízko $\frac\pi4$ je základ kladný:
$$(2\sin^2x)^{\frac1{\sin x-\cos x}}=\exp\left(\frac{\ln(2\sin^2x)}{\sin x-\cos x}\right).$$` },
    { t: 'Rozklad exponentu', b: String.raw`$$\frac{\ln(2\sin^2x)}{\sin x-\cos x}=\frac{\ln(2\sin^2x)}{2\sin^2x-1}\cdot\frac{2\sin^2x-1}{\sin x-\cos x}.$$
Protože $1=\sin^2x+\cos^2x$, je
$$2\sin^2x-1=\sin^2x-\cos^2x=(\sin x-\cos x)(\sin x+\cos x),$$
takže druhý zlomek je $\sin x+\cos x$.` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\ln(2\sin^2x)}{2\sin^2x-1}\to1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $y=2\sin^2x\to1$. Na $(0,\frac\pi2)$ je $\sin$ prostý a $2\sin^2x=1$ jen pro $x=\frac\pi4$, proto na prstencovém okolí $P(\frac\pi4,\frac\pi4)$ je $y\neq1$.</li>
<li>$\sin x+\cos x\to\frac{\sqrt2}2+\frac{\sqrt2}2=\sqrt2$ (spojitost).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent má limitu $1\cdot\sqrt2$, exponenciála je spojitá, výsledek je $\mathbf{e^{\sqrt2}}\approx4{,}11$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $\\pi/4$',
    x: [0.2, 1.4], y: [0, 8],
    fns: [{ f: x => abs(x - PI / 4) < 1e-4 ? NaN : pow(2 * sin(x) ** 2, 1 / (sin(x) - cos(x))), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.exp(Math.SQRT2), label: 'L = e^√2' }],
    points: [{ x: PI / 4, y: Math.exp(Math.SQRT2), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 9, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\operatorname{arctg}(x-1)\cdot\left|\operatorname{arctg}^2x-\frac{\pi^2}{16}\right|$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. Pro $x\neq\pm1$: $f'(x)=\frac{\left|\operatorname{arctg}^2x-\frac{\pi^2}{16}\right|}{1+(x-1)^2}+\operatorname{arctg}(x-1)\operatorname{sgn}\left(\operatorname{arctg}^2x-\frac{\pi^2}{16}\right)\frac{2\operatorname{arctg}x}{1+x^2}$; $f'_-(-1)=\frac\pi4\operatorname{arctg}2$, $f'_+(-1)=-\frac\pi4\operatorname{arctg}2$, $f'(1)=0$.`,
  hint: String.raw`Absolutní hodnota je nulová pro $\operatorname{arctg}x=\pm\frac\pi4$, tedy v $x=\pm1$. V bodě $1$ je nulový i první činitel.`,
  tags: ['absolutní hodnota', 'arctg', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Spojitost', b: String.raw`$D_f=\mathbb R$ a $f$ je součin a složení spojitých funkcí, je tedy <b>spojitá na $\mathbb R$</b>.` },
    { t: 'Kde je problém s derivací', b: String.raw`Označme $\varphi(x)=\operatorname{arctg}^2x-\frac{\pi^2}{16}$. Absolutní hodnota nemá derivaci v $0$ a $\varphi(x)=0\iff\operatorname{arctg}x=\pm\frac\pi4\iff x=\pm1$. Přitom $\varphi<0$ na $(-1,1)$ a $\varphi>0$ na $(-\infty,-1)\cup(1,\infty)$.` },
    { t: 'Derivace mimo body ±1', b: String.raw`Podle vět o derivaci součinu a složené funkce
$$f'(x)=\frac{|\varphi(x)|}{1+(x-1)^2}+\operatorname{arctg}(x-1)\cdot\operatorname{sgn}(\varphi(x))\cdot\frac{2\operatorname{arctg}x}{1+x^2}.$$` },
    { t: 'Derivace v bodě −1', b: String.raw`$f$ je v $-1$ spojitá, použijeme větu o limitě derivace. První sčítanec jde k $0$, ve druhém je $\operatorname{arctg}(-2)=-\operatorname{arctg}2$ a $\frac{2\operatorname{arctg}(-1)}{2}=-\frac\pi4$:
$$f'_-(-1)=(-\operatorname{arctg}2)\cdot(+1)\cdot\left(-\tfrac\pi4\right)=\frac\pi4\operatorname{arctg}2,$$
$$f'_+(-1)=(-\operatorname{arctg}2)\cdot(-1)\cdot\left(-\tfrac\pi4\right)=-\frac\pi4\operatorname{arctg}2.$$
Derivace v $-1$ neexistuje.` },
    { t: 'Derivace v bodě 1', b: String.raw`$f(1)=0$, z definice
$$f'(1)=\lim_{x\to1}\frac{f(x)}{x-1}=\lim_{x\to1}\frac{\operatorname{arctg}(x-1)}{x-1}\cdot|\varphi(x)|=1\cdot0=0.$$
(První limita je známá limita $\frac{\operatorname{arctg}y}y\to1$ s $y=x-1$.) Oba činitelé jsou v bodě $1$ nulové, zlom absolutní hodnoty se proto vyhladí.` },
  ],
  graphs: [{
    title: 'Graf $f(x)$',
    x: [-5, 5], y: [-2.5, 2.5],
    fns: [{ f: x => arctg(x - 1) * abs(arctg(x) ** 2 - PI * PI / 16), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: 0, label: 'zlom' }, { x: 1, y: 0, label: "f'(1) = 0" }],
  }],
},
{
  n: 4, cat: 'prub', points: 17, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=x\cdot\exp\left(\frac1{x^2-2}\right).$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{\pm\sqrt2\}$, lichá. S $a=\sqrt{3-\sqrt5}$, $b=\sqrt{3+\sqrt5}$, $c=\sqrt{\sqrt{21}-3}$: rostoucí na $[-a,a]$ a $[b,\infty)$, klesající na $[a,\sqrt2)$ a $(\sqrt2,b]$; na záporné poloose je monotonie symetrická (stejná); lok. maxima v $a$ a $-b$, lok. minima v $b$ a $-a$. Konkávní na $[0,c]$, konvexní na $[c,\sqrt2)$ a $(\sqrt2,\infty)$, na záporné poloose opačně, inflexe $0,\pm c$. Asymptoty $y=x$ v $\pm\infty$, svislé $x=\pm\sqrt2$ (jednostranně). $H_f=(-\infty,-f(b)]\cup[-f(a),f(a)]\cup[f(b),\infty)$.`,
  hint: String.raw`Funkce je lichá. Zleva v $\sqrt2$ jde exponent k $-\infty$, zprava k $+\infty$. Čitatel $f'$ je bikvadratický.`,
  tags: ['průběh', 'exponenciála', 'lichá funkce', 'šikmá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{-\sqrt2,\sqrt2\}$, na něm je $f$ spojitá. $f(-x)=-f(x)$, funkce je <b>lichá</b>, stačí vyšetřit $[0,\sqrt2)\cup(\sqrt2,\infty)$. $f(x)=0$ jen pro $x=0$.` },
    { t: '2. Limity', b: String.raw`<ul>
<li>$x\to\sqrt2-$: $\frac1{x^2-2}\to-\infty$, tedy $f(x)\to\sqrt2\cdot0=0$.</li>
<li>$x\to\sqrt2+$: $\frac1{x^2-2}\to+\infty$, tedy $f(x)\to+\infty$.</li>
<li>$x\to+\infty$: $\exp(\dots)\to e^0=1$, tedy $f(x)\to+\infty$.</li>
</ul>` },
    { t: '3. První derivace, monotonie', b: String.raw`$$f'(x)=e^{\frac1{x^2-2}}\left(1-\frac{2x^2}{(x^2-2)^2}\right)=e^{\frac1{x^2-2}}\cdot\frac{x^4-6x^2+4}{(x^2-2)^2}.$$
Kořeny: $x^2=3\pm\sqrt5$. Označme $a=\sqrt{3-\sqrt5}\approx0{,}874$ a $b=\sqrt{3+\sqrt5}\approx2{,}288$; platí $a\lt\sqrt2\lt b$.
<table class="sign"><tr><th>interval</th><th>$(0,a)$</th><th>$(a,\sqrt2)$</th><th>$(\sqrt2,b)$</th><th>$(b,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>` },
    { t: '4. Extrémy', b: String.raw`V $a$ je <b>lokální maximum</b>, v $b$ <b>lokální minimum</b>:
$$f(a)=a\,e^{\frac1{1-\sqrt5}}\approx0{,}389,\qquad f(b)=b\,e^{\frac1{1+\sqrt5}}\approx3{,}117.$$
Z lichosti je v $-a$ lokální minimum a v $-b$ lokální maximum. Globální extrémy nejsou.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Po derivování a převodu na společného jmenovatele
$$f''(x)=e^{\frac1{x^2-2}}\cdot\frac{2x\left(x^4+6x^2-12\right)}{(x^2-2)^4}.$$
Závorka je nulová pro $x^2=-3+\sqrt{21}$ (druhý kořen je záporný), tedy pro $c=\sqrt{\sqrt{21}-3}\approx1{,}258<\sqrt2$. Na $(0,c)$ je $f''<0$, na $(c,\sqrt2)$ a $(\sqrt2,\infty)$ je $f''>0$.
<b>Konkávní</b> na $[0,c]$, <b>konvexní</b> na $[c,\sqrt2)$ a $(\sqrt2,\infty)$; na záporné poloose z lichosti opačně. <b>Inflexní body:</b> $0$, $c$, $-c$.` },
    { t: '6. Asymptoty', b: String.raw`$\lim_{x\to\infty}\frac{f(x)}x=1$ a s $y=\frac1{x^2-2}\to0$
$$f(x)-x=x\left(e^{y}-1\right)=\frac{e^y-1}{y}\cdot\frac{x}{x^2-2}\to1\cdot0=0.$$
Asymptota v $\pm\infty$ je <b>$y=x$</b>. Svislé asymptoty: $x=\sqrt2$ (jen zprava) a $x=-\sqrt2$ (jen zleva).` },
    { t: '7. Obor hodnot a graf', b: String.raw`Na $(\sqrt2,\infty)$ nabývá $f$ hodnot $[f(b),\infty)$, na $(-\sqrt2,\sqrt2)$ hodnot $[-f(a),f(a)]$. Celkem
$$H_f=(-\infty,-f(b)]\cup[-f(a),f(a)]\cup[f(b),\infty).$$
K bodu $[\sqrt2,0]$ zleva přichází graf s vodorovnou tečnou: $f'(x)\to0$ pro $x\to\sqrt2-$, protože exponenciála přebije $(x^2-2)^{-2}$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=x\\,e^{1/(x^2-2)}$',
    x: [-6, 6], y: [-6, 6],
    fns: [{ f: x => x * exp(1 / (x * x - 2)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 1, q: 0 }],
    points: [
      { x: sqrt(3 - sqrt(5)), y: sqrt(3 - sqrt(5)) * exp(1 / (1 - sqrt(5))), label: 'lok. max' },
      { x: sqrt(3 + sqrt(5)), y: sqrt(3 + sqrt(5)) * exp(1 / (1 + sqrt(5))), label: 'lok. min' },
      { x: -sqrt(3 - sqrt(5)), y: -sqrt(3 - sqrt(5)) * exp(1 / (1 - sqrt(5))) }, { x: -sqrt(3 + sqrt(5)), y: -sqrt(3 + sqrt(5)) * exp(1 / (1 + sqrt(5))) },
      { x: sqrt(2), y: 0, open: true }, { x: -sqrt(2), y: 0, open: true },
    ],
  }],
},
]);
