addSource({
  id: 'john0607-C',
  name: 'John – 2006/07, varianta C (17. 1. 2007)',
  lecturer: 'John',
  year: '2006/07',
  file: 'priklady_2006_2007_John.pdf',
}, [
{
  n: 1, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu posloupnosti
$$\lim_{n\to\infty}\left[(n+1)\arctan n-n\arctan(n+1)\right]$$
($[\,\cdot\,]$ neznačí celou část, jen závorky).`,
  answer: String.raw`$\dfrac\pi2$`,
  hint: String.raw`Přeskupte na $\arctan n-n\left(\arctan(n+1)-\arctan n\right)$ a rozdíl arkustangent vyjádřete vzorcem $\arctan a-\arctan b=\arctan\frac{a-b}{1+ab}$.`,
  tags: ['arctan', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'Přeskupení', b: String.raw`Výraz je typu $\infty\cdot\frac\pi2-\infty\cdot\frac\pi2$. Přeskupíme:
$$(n+1)\arctan n-n\arctan(n+1)=\arctan n-n\left(\arctan(n+1)-\arctan n\right).$$
První člen $\to\frac\pi2$.` },
    { t: 'Rozdíl arkustangent', b: String.raw`Pro $a,b>0$ platí $\arctan a-\arctan b=\arctan\frac{a-b}{1+ab}$, tedy
$$\arctan(n+1)-\arctan n=\arctan\frac{1}{1+n(n+1)}.$$
(Alternativně z Lagrangeovy věty: rozdíl je $\frac{1}{1+\xi_n^2}$ pro nějaké $\xi_n\in(n,n+1)$.)` },
    { t: 'Dva strážníci', b: String.raw`Pro $y\ge0$ je $0\le\arctan y\le y$, proto
$$0\le n\arctan\frac{1}{n^2+n+1}\le\frac{n}{n^2+n+1}\to0.$$
Podle věty o dvou strážnících $n\left(\arctan(n+1)-\arctan n\right)\to0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left[(n+1)\arctan n-n\arctan(n+1)\right]=\frac\pi2-0=\frac\pi2.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $\\pi/2$',
    x: [0, 61], y: [0.4, 1.7],
    seq: { a: n => (n + 1) * arctan(n) - n * arctan(n + 1), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: PI / 2, label: 'L = π/2' }],
  }],
},
{
  n: 3, cat: 'der', level: 2,
  task: String.raw`Určete definiční obor a vypočtěte derivace (respektive jednostranné derivace) funkce
$$f(x)=\sqrt{x|\cos x|}$$
ve všech bodech množiny $D_f\cap\langle0,2\pi\rangle$.`,
  answer: String.raw`$D_f=[0,\infty)\cup\{\frac\pi2+k\pi:k\in\mathbb Z,\ k\le-1\}$, $D_f\cap\langle0,2\pi\rangle=\langle0,2\pi\rangle$. Na $(0,\frac\pi2)\cup(\frac{3\pi}2,2\pi]$: $f'(x)=\frac{\cos x-x\sin x}{2\sqrt{x\cos x}}$; na $(\frac\pi2,\frac{3\pi}2)$: $f'(x)=\frac{x\sin x-\cos x}{2\sqrt{-x\cos x}}$. $f'_+(0)=+\infty$; $f'_-(\frac\pi2)=f'_-(\frac{3\pi}2)=-\infty$, $f'_+(\frac\pi2)=f'_+(\frac{3\pi}2)=+\infty$; $f'(2\pi)=\frac1{2\sqrt{2\pi}}$.`,
  hint: String.raw`Mimo nulové body $\cos x$ odstraňte absolutní hodnotu. V bodech $0$, $\frac\pi2$, $\frac{3\pi}2$ (kde je výraz pod odmocninou nulový) počítejte z definice.`,
  tags: ['odmocnina', 'absolutní hodnota', 'nevlastní derivace', 'derivace z definice'],
  steps: [
    { t: 'Definiční obor', b: String.raw`Musí být $x|\cos x|\ge0$, tj. $x\ge0$, nebo $\cos x=0$. Proto
$$D_f=[0,\infty)\cup\left\{\tfrac\pi2+k\pi:\ k\in\mathbb Z,\ k\le-1\right\}.$$
Body $-\frac\pi2,-\frac{3\pi}2,\dots$ jsou izolované body $D_f$ (derivace v nich nemá smysl). $D_f\cap\langle0,2\pi\rangle=\langle0,2\pi\rangle$.` },
    { t: 'Derivace v bodech, kde $x\\cos x\\neq0$', b: String.raw`<ul>
<li>$x\in(0,\frac\pi2)\cup(\frac{3\pi}2,2\pi]$ ($\cos x>0$): $f(x)=\sqrt{x\cos x}$, $\;f'(x)=\dfrac{\cos x-x\sin x}{2\sqrt{x\cos x}}$.</li>
<li>$x\in(\frac\pi2,\frac{3\pi}2)$ ($\cos x<0$): $f(x)=\sqrt{-x\cos x}$, $\;f'(x)=\dfrac{x\sin x-\cos x}{2\sqrt{-x\cos x}}$.</li>
</ul>
Speciálně v $2\pi$ (vnitřní bod $D_f$, $\cos2\pi=1$): $f'(2\pi)=\frac{1-0}{2\sqrt{2\pi}}=\frac1{2\sqrt{2\pi}}$.` },
    { t: 'Bod $0$ (jen zprava)', b: String.raw`$0$ je krajní bod $D_f$ (vlevo od $0$ jsou jen izolované body), počítáme derivaci zprava:
$$f'_+(0)=\lim_{h\to0^+}\frac{\sqrt{h\cos h}}{h}=\lim_{h\to0^+}\sqrt{\frac{\cos h}{h}}=+\infty.$$` },
    { t: 'Body $\\frac\\pi2$ a $\\frac{3\\pi}2$', b: String.raw`$f(\frac\pi2)=0$ a $|\cos(\frac\pi2+h)|=|\sin h|$:
$$\frac{f(\frac\pi2+h)-f(\frac\pi2)}{h}=\frac{\sqrt{(\frac\pi2+h)|\sin h|}}{h}=\frac{1}{h}\sqrt{|h|}\sqrt{\left(\tfrac\pi2+h\right)\frac{|\sin h|}{|h|}}.$$
Druhá odmocnina $\to\sqrt{\pi/2}>0$ a $\frac{\sqrt{|h|}}{h}\to\pm\infty$ pro $h\to0^\pm$. Tedy
$$f'_+\left(\tfrac\pi2\right)=+\infty,\qquad f'_-\left(\tfrac\pi2\right)=-\infty.$$
Stejně v $\frac{3\pi}2$ (tam $|\cos(\frac{3\pi}2+h)|=|\sin h|$): $f'_+(\frac{3\pi}2)=+\infty$, $f'_-(\frac{3\pi}2)=-\infty$. Graf má v těchto bodech „hrot“ se svislou tečnou.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt{x|\\cos x|}$ na $\\langle0,2\\pi\\rangle$',
    x: [-0.2, 6.6], y: [0, 2.8],
    fns: [{ f: x => (x < 0 || x > 2 * PI ? NaN : Math.sqrt(x * abs(cos(x)))), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 0, label: "f'₊(0)=+∞" }, { x: PI / 2, y: 0, label: 'hrot' }, { x: 3 * PI / 2, y: 0, label: 'hrot' }, { x: 2 * PI, y: Math.sqrt(2 * PI) }],
  }],
},
{
  n: 4, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to\frac\pi2+}\frac{\exp(\cos x)-\sin^2x}{\log(\sin x)}.$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Substituujte $t=x-\frac\pi2\to0^+$: $\cos x=-\sin t$, $\sin x=\cos t$. Čitatel se chová jako $-t$, jmenovatel jako $-\frac{t^2}2$.`,
  tags: ['substituce', 'známé limity', 'VOLSF', 'nevlastní limita'],
  steps: [
    { t: 'Substituce', b: String.raw`Položme $t=x-\frac\pi2$; $x\to\frac\pi2^+$ odpovídá $t\to0^+$ (VOLSF s prostou vnitřní funkcí). Pak $\cos x=-\sin t$, $\sin x=\cos t$ a
$$\frac{e^{-\sin t}-\cos^2t}{\log(\cos t)}=\frac{\left(e^{-\sin t}-1\right)+\sin^2t}{\log(\cos t)}.$$
Čitatel i jmenovatel $\to0$: typ $\frac00$.` },
    { t: 'Čitatel', b: String.raw`$$\frac{e^{-\sin t}-1+\sin^2t}{t}=\frac{e^{-\sin t}-1}{-\sin t}\cdot\frac{-\sin t}{t}+\sin t\cdot\frac{\sin t}{t}\to1\cdot(-1)+0\cdot1=-1,$$
podle VOLSF ($\frac{e^y-1}y\to1$, vnitřní $y=-\sin t\neq0$ pro $t\in(0,\pi)$).` },
    { t: 'Jmenovatel', b: String.raw`$$\frac{\log(\cos t)}{t^2}=\frac{\log\left(1+(\cos t-1)\right)}{\cos t-1}\cdot\frac{\cos t-1}{t^2}\to1\cdot\left(-\frac12\right)=-\frac12,$$
podle VOLSF ($\frac{\log(1+y)}{y}\to1$, $\cos t-1\neq0$ pro $t\in(0,2\pi)$) a známé limity $\frac{1-\cos t}{t^2}\to\frac12$.` },
    { t: 'Závěr', b: String.raw`$$\frac{e^{-\sin t}-\cos^2t}{\log(\cos t)}=\frac{\frac{\text{čitatel}}{t}}{\frac{\text{jmenovatel}}{t^2}}\cdot\frac1t,\qquad\frac{\frac{\text{čitatel}}{t}}{\frac{\text{jmenovatel}}{t^2}}\to\frac{-1}{-1/2}=2>0,\quad\frac1t\to+\infty.$$
Součin kladné vlastní limity a $+\infty$ je $+\infty$:
$$\lim_{x\to\frac\pi2^+}\frac{\exp(\cos x)-\sin^2x}{\log(\sin x)}=+\infty.$$` },
  ],
  graphs: [{
    title: 'Graf zlomku vpravo od $\\pi/2$ a srovnání s $2/(x-\\pi/2)$',
    x: [1.4, 2.9], y: [-2, 40],
    fns: [
      { f: x => (x <= PI / 2 ? NaN : (exp(cos(x)) - sin(x) ** 2) / Math.log(sin(x))), label: '$g(x)$', plain: 'g' },
      { f: x => (x <= PI / 2 ? NaN : 2 / (x - PI / 2)), label: '$\\frac{2}{x-\\pi/2}$', plain: '2/(x−π/2)', dash: true },
    ],
    asymptotes: [{ x: PI / 2 }],
  }],
},
{
  n: 5, cat: 'prub', level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\arcsin\frac{x-1}{2x-1}.$$`,
  answer: String.raw`$D_f=(-\infty,0]\cup[\frac23,\infty)$, spojitá, nulový bod $1$. Roste na $(-\infty,0]$ i na $[\frac23,\infty)$; $f'(x)=\frac{1}{|2x-1|\sqrt{x(3x-2)}}$, $f'_-(0)=f'_+(\frac23)=+\infty$. Globální maximum $f(0)=\frac\pi2$, globální minimum $f(\frac23)=-\frac\pi2$. Konvexní na $(-\infty,0]$, konkávní na $[\frac23,\infty)$, inflexe nemá. Asymptota $y=\frac\pi6$ v $\pm\infty$. $H_f=[-\frac\pi2,\frac\pi6)\cup(\frac\pi6,\frac\pi2]$.`,
  hint: String.raw`Podmínka $\left|\frac{x-1}{2x-1}\right|\le1$ je ekvivalentní s $(x-1)^2\le(2x-1)^2$, tj. $x(3x-2)\ge0$.`,
  tags: ['průběh', 'arcsin', 'nevlastní derivace', 'vodorovná asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost', b: String.raw`Potřebujeme $x\ne\frac12$ a $\left|\frac{x-1}{2x-1}\right|\le1\iff(x-1)^2\le(2x-1)^2\iff0\le3x^2-2x=x(3x-2)$. Tedy
$$D_f=(-\infty,0]\cup\left[\tfrac23,\infty\right).$$
$f$ je na $D_f$ spojitá. $f(0)=\arcsin1=\frac\pi2$, $f(\frac23)=\arcsin(-1)=-\frac\pi2$, nulový bod $x=1$. Funkce není sudá, lichá ani periodická.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$\frac{x-1}{2x-1}\to\frac12$ pro $x\to\pm\infty$ a $\arcsin$ je spojitý, tedy $\lim_{x\to\pm\infty}f(x)=\arcsin\frac12=\frac\pi6$. Přitom pro $x<0$ je $\frac{x-1}{2x-1}>\frac12$ a pro $x>\frac23$ je $<\frac12$ (protože $\frac{x-1}{2x-1}-\frac12=\frac{-1}{2(2x-1)}$).` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $u=\frac{x-1}{2x-1}$ je $u'=\frac{(2x-1)-2(x-1)}{(2x-1)^2}=\frac1{(2x-1)^2}$ a $1-u^2=\frac{x(3x-2)}{(2x-1)^2}$. Pro $x\in(-\infty,0)\cup(\frac23,\infty)$:
$$f'(x)=\frac{u'}{\sqrt{1-u^2}}=\frac{1}{(2x-1)^2}\cdot\frac{|2x-1|}{\sqrt{x(3x-2)}}=\frac{1}{|2x-1|\sqrt{x(3x-2)}}>0.$$
$f$ <b>roste</b> na $(-\infty,0]$ i na $[\frac23,\infty)$. Na $(-\infty,0]$ nabývá hodnot $(\frac\pi6,\frac\pi2]$, na $[\frac23,\infty)$ hodnot $[-\frac\pi2,\frac\pi6)$. Globální maximum $\frac\pi2$ v $0$, globální minimum $-\frac\pi2$ v $\frac23$ (krajní body $D_f$).` },
    { t: '4. Jednostranné derivace v $0$ a $\\frac23$', b: String.raw`$f$ je spojitá, podle věty o limitě derivace
$$f'_-(0)=\lim_{x\to0^-}\frac{1}{|2x-1|\sqrt{x(3x-2)}}=\frac{1}{1\cdot0^+}=+\infty,\qquad f'_+\left(\tfrac23\right)=\frac{1}{\frac13\cdot0^+}=+\infty.$$
Graf má v obou krajních bodech svislou tečnu.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Derivováním $f'=\pm(2x-1)^{-1}(3x^2-2x)^{-1/2}$ (znaménko $+$ pro $x>\frac23$, $-$ pro $x<0$) dostaneme
$$f''(x)=\mp\frac{12x^2-9x+1}{(2x-1)^2\left(x(3x-2)\right)^{3/2}}.$$
Kořeny $12x^2-9x+1$ jsou $\frac{9\pm\sqrt{33}}{24}\approx0{,}136;\ 0{,}614$, oba leží v $(0,\frac23)$ mimo $D_f$, takže na $D_f$ je $12x^2-9x+1>0$.
<b>$f''>0$ na $(-\infty,0)$ – konvexní; $f''<0$ na $(\frac23,\infty)$ – konkávní.</b> Inflexní body nejsou.` },
    { t: '6. Asymptoty', b: String.raw`Vodorovná asymptota $y=\frac\pi6$ v $+\infty$ i v $-\infty$. Svislé nejsou ($f$ je omezená).` },
    { t: '7. Obor hodnot a graf', b: String.raw`$H_f=\left[-\frac\pi2,\frac\pi6\right)\cup\left(\frac\pi6,\frac\pi2\right]$ – hodnota $\frac\pi6$ se nenabývá ($u=\frac12$ nemá řešení).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\arcsin\\frac{x-1}{2x-1}$',
    x: [-8, 8], y: [-1.8, 1.8],
    fns: [{ f: x => arcsin((x - 1) / (2 * x - 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: PI / 6 }],
    points: [{ x: 0, y: PI / 2, label: 'max' }, { x: 2 / 3, y: -PI / 2, label: 'min' }, { x: 1, y: 0 }],
  }],
},
]);
