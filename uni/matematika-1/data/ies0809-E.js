addSource({ id: 'ies0809-E', name: 'ZS 2008/09 (IES FSV), verze E', lecturer: 'FSV 2008/09', year: '2008/09', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0809/mi-e.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\sqrt{n^3+\sin n}-\sqrt{n^3+3n}}{\sqrt[4]{n^2+n}-\sqrt[4]{n^2+\operatorname{arctg}n}}.$$`,
  answer: String.raw`$-6$`,
  hint: String.raw`Rozšiřte čitatele i jmenovatele. Oba mají po úpravě řád $n^{-1/2}$. Funkce $\sin n$ a $\operatorname{arctg}n$ jsou omezené.`,
  tags: ['rozšíření odmocnin', 'omezená krát nulová', 'vytknutí'],
  steps: [
    { t: 'Čitatel', b: String.raw`$$\sqrt{n^3+\sin n}-\sqrt{n^3+3n}=\frac{\sin n-3n}{\sqrt{n^3+\sin n}+\sqrt{n^3+3n}}=\frac n{n^{3/2}}\cdot\frac{\frac{\sin n}n-3}{A_n},$$
kde $A_n=\sqrt{1+\frac{\sin n}{n^3}}+\sqrt{1+\frac3{n^2}}\to2$.` },
    { t: 'Jmenovatel', b: String.raw`Podle $a-b=\dfrac{a^4-b^4}{(a+b)(a^2+b^2)}$:
$$\sqrt[4]{n^2+n}-\sqrt[4]{n^2+\operatorname{arctg}n}=\frac{n-\operatorname{arctg}n}{n^{3/2}B_n}=\frac n{n^{3/2}}\cdot\frac{1-\frac{\operatorname{arctg}n}n}{B_n},$$
kde po vytknutí $n^{1/2}$ z $a+b$ a $n$ z $a^2+b^2$
$$B_n=\left(\sqrt[4]{1+\tfrac1n}+\sqrt[4]{1+\tfrac{\operatorname{arctg}n}{n^2}}\right)\left(\sqrt{1+\tfrac1n}+\sqrt{1+\tfrac{\operatorname{arctg}n}{n^2}}\right)\to2\cdot2=4.$$` },
    { t: 'Omezená krát nulová', b: String.raw`$\sin n$ a $\operatorname{arctg}n$ jsou omezené posloupnosti a $\frac1n\to0$, takže $\frac{\sin n}n\to0$ a $\frac{\operatorname{arctg}n}n\to0$.` },
    { t: 'Závěr', b: String.raw`$$\frac{\frac{\sin n}n-3}{A_n}\cdot\frac{B_n}{1-\frac{\operatorname{arctg}n}n}\to\frac{-3}2\cdot\frac41=\mathbf{-6}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $-6$',
    x: [0, 81], y: [-16, 0],
    seq: { a: n => (sqrt(n ** 3 + sin(n)) - sqrt(n ** 3 + 3 * n)) / (pow(n * n + n, 0.25) - pow(n * n + arctg(n), 0.25)), from: 2, to: 80, label: '$a_n$' },
    hlines: [{ y: -6, label: 'L = −6' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to\frac\pi4}\left(\frac{\operatorname{tg}x+\operatorname{cotg}x}2\right)^{\operatorname{tg}^22x}.$$`,
  answer: String.raw`$\sqrt e$`,
  hint: String.raw`Zjednodušte základ: $\operatorname{tg}x+\operatorname{cotg}x=\dfrac1{\sin x\cos x}=\dfrac2{\sin2x}$.`,
  tags: ['typ 1^∞', 'goniometrické vzorce', 'VOLSF'],
  steps: [
    { t: 'Úprava základu', b: String.raw`$$\frac{\operatorname{tg}x+\operatorname{cotg}x}2=\frac{\sin^2x+\cos^2x}{2\sin x\cos x}=\frac1{\sin2x}.$$
Na $P(\frac\pi4,\frac\pi4)$ je $\sin2x\in(0,1)$, takže výraz je $\exp\left(-\operatorname{tg}^22x\cdot\ln\sin2x\right)$.` },
    { t: 'Exponent', b: String.raw`$\operatorname{tg}^22x=\dfrac{\sin^22x}{1-\sin^22x}=\dfrac{\sin^22x}{(1-\sin2x)(1+\sin2x)}$, tedy
$$-\operatorname{tg}^22x\cdot\ln\sin2x=\frac{\ln\sin2x}{\sin2x-1}\cdot\frac{\sin^22x}{1+\sin2x}.$$` },
    { t: 'Limita a závěr', b: String.raw`První zlomek jde k $1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $\sin2x\to1$ a $\sin2x\neq1$ na $P(\frac\pi4,\frac\pi4)$. Druhý jde k $\frac12$. Exponent má limitu $\frac12$ a výsledek je $e^{1/2}=\mathbf{\sqrt e}$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $\\pi/4$',
    x: [0.05, 1.5], y: [0.8, 2],
    fns: [{ f: x => abs(x - PI / 4) < 1e-4 ? NaN : pow(1 / sin(2 * x), Math.tan(2 * x) ** 2), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: sqrt(Math.E), label: 'L = √e' }],
    points: [{ x: PI / 4, y: sqrt(Math.E), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=(x^2-1)\sqrt{1+\cos\pi x}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. Mimo lichá celá čísla $f'(x)=2x\sqrt{1+\cos\pi x}-\dfrac{\pi(x^2-1)\sin\pi x}{2\sqrt{1+\cos\pi x}}$; $f'(1)=f'(-1)=0$; pro $k\in\mathbb Z\setminus\{-1,0\}$ je $f'_\pm(2k+1)=\pm2\sqrt2\,\pi k(k+1)$.`,
  hint: String.raw`$1+\cos\pi x=2\cos^2\frac{\pi x}2$, takže $f(x)=\sqrt2\,(x^2-1)\left|\cos\frac{\pi x}2\right|$.`,
  tags: ['odmocnina', 'absolutní hodnota', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Spojitost a úprava', b: String.raw`$1+\cos\pi x\ge0$, tedy $D_f=\mathbb R$ a $f$ je <b>spojitá na $\mathbb R$</b>. Navíc je sudá a
$$f(x)=\sqrt2\,(x^2-1)\left|\cos\frac{\pi x}2\right|.$$
Odmocnina je nulová právě v lichých celých číslech.` },
    { t: 'Derivace mimo lichá čísla', b: String.raw`$$f'(x)=2x\sqrt{1+\cos\pi x}-\frac{\pi(x^2-1)\sin\pi x}{2\sqrt{1+\cos\pi x}},\qquad x\neq2k+1.$$` },
    { t: 'Lichá čísla z definice', b: String.raw`Nechť $m=2k+1$. Pak $f(m)=0$ a $\left|\cos\frac{\pi x}2\right|=\left|\sin\frac{\pi(x-m)}2\right|$, takže
$$\frac{f(x)-f(m)}{x-m}=\sqrt2\,(x^2-1)\cdot\frac{\left|\sin\frac{\pi(x-m)}2\right|}{x-m}\to\pm\sqrt2\,(m^2-1)\cdot\frac\pi2\qquad(x\to m\pm).$$` },
    { t: 'Závěr', b: String.raw`$m^2-1=4k(k+1)$, a proto
$$f'_+(2k+1)=2\sqrt2\,\pi k(k+1),\qquad f'_-(2k+1)=-2\sqrt2\,\pi k(k+1).$$
Pro $k=0$ a $k=-1$, tedy v bodech $1$ a $-1$, vyjde obojí nula a $f'(1)=f'(-1)=0$. V ostatních lichých číslech oboustranná derivace neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(x^2-1)\\sqrt{1+\\cos\\pi x}$',
    x: [-4, 4], y: [-3, 16],
    fns: [{ f: x => (x * x - 1) * sqrt(max(0, 1 + cos(PI * x))), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 1, y: 0, label: 'f′ = 0' }, { x: -1, y: 0, label: 'f′ = 0' }, { x: 3, y: 0, label: 'zlom' }, { x: -3, y: 0, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\left(3^{x+2|x|}-9\right)^2.$$`,
  answer: String.raw`$D_f=\mathbb R$, $H_f=[0,\infty)$. Klesající na $(-\infty,-2]$ a $[0,\frac23]$, rostoucí na $[-2,0]$ a $[\frac23,\infty)$; globální minima $f(-2)=f(\frac23)=0$, lok. maximum $f(0)=64$, $f'_-(0)=16\log3$, $f'_+(0)=-48\log3$. S $q=\log_3\frac92$: konvexní na $(-\infty,-q]$ a $[\frac q3,\infty)$, konkávní na $[-q,0]$ a $[0,\frac q3]$, inflexe $-q$ a $\frac q3$. Asymptoty nejsou.`,
  hint: String.raw`Rozdělte podle znaménka $x$: pro $x\ge0$ je exponent $3x$, pro $x\le0$ je $-x$.`,
  tags: ['průběh', 'exponenciála', 'absolutní hodnota', 'zlom'],
  steps: [
    { t: '1. Definiční obor, spojitost, předpis po částech', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá, $f\ge0$ a
$$f(x)=\begin{cases}\left(27^x-9\right)^2,&x\ge0,\\ \left(3^{-x}-9\right)^2,&x\le0.\end{cases}$$
Nulové body: $x=\frac23$ a $x=-2$. $f(0)=64$. Sudá ani lichá není ($f(2)\neq0=f(-2)$), periodická také ne.` },
    { t: '2. Limity', b: String.raw`$\lim_{x\to\pm\infty}f(x)=+\infty$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\begin{cases}6\log3\cdot27^x\left(27^x-9\right),&x>0,\\-2\log3\cdot3^{-x}\left(3^{-x}-9\right),&x<0.\end{cases}$$
V nule (spojitost a limita derivace): $f'_+(0)=-48\log3$, $f'_-(0)=16\log3$, je tam zlom.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2)$</th><th>$(-2,0)$</th><th>$(0,\frac23)$</th><th>$(\frac23,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
<b>Globální minima</b> $f(-2)=f(\frac23)=0$, <b>lokální maximum</b> $f(0)=64$. Globální maximum není.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\begin{cases}18\log^23\cdot27^x\left(2\cdot27^x-9\right),&x>0,\\2\log^23\cdot3^{-x}\left(2\cdot3^{-x}-9\right),&x<0.\end{cases}$$
Nulové body: $27^x=\frac92$, resp. $3^{-x}=\frac92$. S $q=\log_3\frac92\approx1{,}369$ jsou to $\frac q3\approx0{,}456$ a $-q$.
<b>Konvexní</b> na $(-\infty,-q]$ a $[\frac q3,\infty)$, <b>konkávní</b> na $[-q,0]$ a $[0,\frac q3]$. Protože $f'_-(0)>f'_+(0)$, je $f$ konkávní dokonce na celém $[-q,\frac q3]$.
<b>Inflexní body</b> $-q$ a $\frac q3$, v obou je hodnota $\left(\frac92-9\right)^2=\frac{81}4$.` },
    { t: '5. Asymptoty', b: String.raw`$\lim_{x\to\pm\infty}\frac{f(x)}x=\pm\infty$ (škála, exponenciála roste rychleji), asymptoty <b>nejsou</b>.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Minimum je $0$, $f\to+\infty$ a $f$ je spojitá, tedy $H_f=[0,\infty)$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(3^{x+2|x|}-9)^2$',
    x: [-3, 1.2], y: [-10, 100],
    fns: [{ f: x => (pow(3, x + 2 * abs(x)) - 9) ** 2, label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 64, label: 'lok. max' }, { x: -2, y: 0, label: 'min' }, { x: 2 / 3, y: 0, label: 'min' }, { x: -ln(4.5) / ln(3), y: 81 / 4, label: 'inflexe' }, { x: ln(4.5) / ln(27), y: 81 / 4 }],
  }],
},
]);
