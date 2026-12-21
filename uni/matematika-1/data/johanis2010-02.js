addSource({
  id: 'johanis2010-02',
  name: 'Johanis – písemka, únor 2010',
  lecturer: 'Johanis',
  year: '2009/10',
  file: 'pisemka_2010_02_Johanis.pdf',
}, [
{
  n: 1, cat: 'posl', points: 14, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\left(\sqrt[3]{n+1}-\sqrt[3]{n-1}\right)\log\left(2^n+3^n+n\right).$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Rozdíl odmocnin se chová jako $\frac23n^{-2/3}$ (rozšiřte vzorcem pro $a^3-b^3$), logaritmus jako $n\log3$ (vytkněte $3^n$). Součin roste jako $n^{1/3}$.`,
  tags: ['rozšíření odmocnin', 'vytknutí nejrychleji rostoucího členu', 'růstová škála', 'aritmetika limit'],
  steps: [
    { t: 'Typ limity', b: String.raw`$\sqrt[3]{n+1}-\sqrt[3]{n-1}$ je typu „$\infty-\infty$“ (ukáže se, že $\to0$) a $\log(2^n+3^n+n)\to\infty$. Celkově typ „$0\cdot\infty$“ – je nutné zjistit rychlosti.` },
    { t: 'Rozdíl třetích odmocnin', b: String.raw`S $A=\sqrt[3]{n+1}$, $B=\sqrt[3]{n-1}$ a $A-B=\frac{A^3-B^3}{A^2+AB+B^2}$:
$$\sqrt[3]{n+1}-\sqrt[3]{n-1}=\frac{2}{\sqrt[3]{(n+1)^2}+\sqrt[3]{(n+1)(n-1)}+\sqrt[3]{(n-1)^2}}=\frac{2}{n^{2/3}\,D_n},$$
kde $D_n=\sqrt[3]{(1+\frac1n)^2}+\sqrt[3]{1-\frac1{n^2}}+\sqrt[3]{(1-\frac1n)^2}\to3$ (spojitost třetí odmocniny, aritmetika limit).` },
    { t: 'Logaritmus', b: String.raw`Vytkneme nejrychleji rostoucí člen $3^n$ (růstová škála: $n\ll2^n\ll3^n$):
$$\log(2^n+3^n+n)=\log\Big(3^n\big(1+(\tfrac23)^n+\tfrac{n}{3^n}\big)\Big)=n\log3+\log\Big(1+(\tfrac23)^n+\tfrac n{3^n}\Big).$$
Zde $(\frac23)^n\to0$ a $\frac{n}{3^n}\to0$, takže druhý sčítanec $\to\log1=0$ (spojitost $\log$). Tedy
$$\log(2^n+3^n+n)=n\,E_n,\qquad E_n=\log3+\frac1n\log\Big(1+(\tfrac23)^n+\tfrac n{3^n}\Big)\to\log3.$$` },
    { t: 'Spojení', b: String.raw`
$$a_n=\frac{2}{n^{2/3}D_n}\cdot n\,E_n=n^{1/3}\cdot\frac{2E_n}{D_n}.$$
Z aritmetiky limit $\frac{2E_n}{D_n}\to\frac{2\log3}{3}>0$ a $n^{1/3}\to+\infty$.` },
    { t: 'Závěr', b: String.raw`Součin posloupnosti jdoucí k $+\infty$ a posloupnosti s kladnou limitou jde k $+\infty$:
$$\lim_{n\to\infty}\left(\sqrt[3]{n+1}-\sqrt[3]{n-1}\right)\log\left(2^n+3^n+n\right)=+\infty.$$` },
  ],
  graphs: [{
    title: 'Členy $a_n$ rostou jako $\\frac{2\\log 3}{3}\\sqrt[3]{n}$',
    x: [0, 301], y: [0, 5.5],
    seq: { a: n => (cbrt(n + 1) - cbrt(n - 1)) * (n * Math.log(3) + Math.log(1 + Math.pow(2 / 3, n) + n * Math.pow(3, -n))), from: 1, to: 300, label: '$a_n$' },
    fns: [{ f: x => 2 * Math.log(3) / 3 * cbrt(x), label: '$\\frac{2\\log3}{3}\\sqrt[3]{n}$', plain: '(2 log3 / 3)·n^(1/3)', dash: true, color: 1 }],
  }],
},
{
  n: 2, cat: 'fce', points: 16, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0}\left(2^{1+\sin x}-1\right)^{\frac{1}{2^x-1}}.$$`,
  answer: String.raw`$e^2$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp\Big(\frac{\log(2^{1+\sin x}-1)}{2^x-1}\Big)$. Argument logaritmu je $1+u$ s $u=2(2^{\sin x}-1)$; pak známé limity $\frac{\log(1+u)}u$, $\frac{2^y-1}{y}$, $\frac{\sin x}{x}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x$ blízko $0$ je $2^{1+\sin x}-1>0$ a pro $x\ne0$ je $2^x-1\ne0$, tedy
$$\left(2^{1+\sin x}-1\right)^{\frac1{2^x-1}}=\exp\left(\frac{\log\left(2^{1+\sin x}-1\right)}{2^x-1}\right).$$
Základ $\to2-1=1$, exponent $\frac1{2^x-1}\to\pm\infty$: typ $1^\infty$. Spočteme limitu exponentu.` },
    { t: 'Rozklad exponentu', b: String.raw`Označme $u(x)=2^{1+\sin x}-2=2\left(2^{\sin x}-1\right)$. Pro $x\in P(0,\pi)$ je $\sin x\ne0$, tedy $u(x)\ne0$, a můžeme psát
$$\frac{\log(1+u)}{2^x-1}=\frac{\log(1+u)}{u}\cdot2\cdot\frac{2^{\sin x}-1}{\sin x}\cdot\frac{\sin x}{x}\cdot\frac{x}{2^x-1}.$$` },
    { t: 'Jednotlivé limity', b: String.raw`<ul>
<li>$\frac{\log(1+u(x))}{u(x)}\to1$ podle <b>VOLSF</b>: vnější $\lim_{u\to0}\frac{\log(1+u)}u=1$, vnitřní $u(x)\to0$ a $u(x)\ne0$ na $P(0,\pi)$.</li>
<li>$\frac{2^{\sin x}-1}{\sin x}\to\log2$ podle VOLSF: vnější $\lim_{y\to0}\frac{2^y-1}{y}=\log2$ (známá limita, $2^y=e^{y\log2}$), vnitřní $y=\sin x\to0$, $\sin x\ne0$ na $P(0,\pi)$.</li>
<li>$\frac{\sin x}{x}\to1$ – známá limita.</li>
<li>$\frac{x}{2^x-1}\to\frac1{\log2}$ – převrácená hodnota známé limity.</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit exponent $\to1\cdot2\cdot\log2\cdot1\cdot\frac1{\log2}=2$. Ze spojitosti $\exp$ v bodě $2$:
$$\lim_{x\to0}\left(2^{1+\sin x}-1\right)^{\frac1{2^x-1}}=e^2.$$` },
  ],
  graphs: [{
    title: 'Graf $g(x)=(2^{1+\\sin x}-1)^{1/(2^x-1)}$',
    x: [-0.4, 1.5], y: [0, 14],
    fns: [{ f: x => Math.pow(Math.pow(2, 1 + sin(x)) - 1, 1 / (Math.pow(2, x) - 1)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.exp(2), label: 'L = e² ≈ 7,39' }],
    points: [{ x: 0, y: Math.exp(2), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 12, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\begin{cases}\dfrac{|\sin x|}{x} & \text{pro } x\ne0,\\[2mm] 0 & \text{pro } x=0.\end{cases}$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R\setminus\{0\}$, v $0$ je nespojitá ($\lim_{x\to0^\pm}f=\pm1$). Pro $x\ne k\pi$: $f'(x)=\operatorname{sgn}(\sin x)\dfrac{x\cos x-\sin x}{x^2}$. V $k\pi$, $k\ne0$: $f'_+(k\pi)=\frac1{k\pi}$, $f'_-(k\pi)=-\frac1{k\pi}$, derivace neexistuje. V $0$ derivace neexistuje, $f'_+(0)=f'_-(0)=+\infty$.`,
  hint: String.raw`Problémové jsou nula (definice „zvlášť“) a body $k\pi$, kde $|\sin x|$ má „zlom“. Spočtěte jednostranné limity v $0$ a jednostranné derivace v $k\pi$ (věta o limitě derivace).`,
  tags: ['absolutní hodnota', 'spojitost', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Spojitost', b: String.raw`Pro $x\ne0$ je $f$ podíl spojitých funkcí, tedy spojitá. V nule:
$$\lim_{x\to0^+}\frac{|\sin x|}{x}=\lim_{x\to0^+}\frac{\sin x}{x}=1,\qquad\lim_{x\to0^-}\frac{|\sin x|}{x}=\lim_{x\to0^-}\frac{-\sin x}{x}=-1$$
(na $(-\pi,0)$ je $\sin x<0$). Jednostranné limity se liší a ani jedna není rovna $f(0)=0$: <b>$f$ je v $0$ nespojitá</b> (ani zprava, ani zleva).` },
    { t: 'Derivace mimo body $k\\pi$', b: String.raw`Na intervalech, kde $\sin x\ne0$, je $|\sin x|=\operatorname{sgn}(\sin x)\sin x$ s konstantním znaménkem, tedy
$$f'(x)=\operatorname{sgn}(\sin x)\,\frac{x\cos x-\sin x}{x^2},\qquad x\ne k\pi,\ k\in\mathbb Z.$$` },
    { t: 'Body $k\\pi$, $k\\ne0$', b: String.raw`$f$ je v $k\pi$ spojitá ($f(k\pi)=0$), použijeme <b>větu o limitě derivace</b>. Pro $x\to k\pi$ je $\frac{x\cos x-\sin x}{x^2}\to\frac{k\pi(-1)^k}{(k\pi)^2}=\frac{(-1)^k}{k\pi}$.
Napravo od $k\pi$ má $\sin x$ znaménko $(-1)^k$, nalevo $-(-1)^k$. Tedy
$$f'_+(k\pi)=(-1)^k\cdot\frac{(-1)^k}{k\pi}=\frac1{k\pi},\qquad f'_-(k\pi)=-\frac1{k\pi}.$$
Jednostranné derivace se liší, <b>$f'(k\pi)$ neexistuje</b> (zlom grafu).` },
    { t: 'Bod 0', b: String.raw`$f$ není v $0$ spojitá, proto $f'(0)$ (vlastní) neexistuje. Jednostranné derivace z definice:
$$f'_+(0)=\lim_{h\to0^+}\frac{\frac{\sin h}{h}-0}{h}=\Big[\frac{1}{0^+}\Big]=+\infty,\qquad f'_-(0)=\lim_{h\to0^-}\frac{\frac{-\sin h}{h}}{h}=\Big[\frac{-1}{0^-}\Big]=+\infty.$$` },
    { t: 'Shrnutí', b: String.raw`Spojitá na $\mathbb R\setminus\{0\}$; diferencovatelná na $\mathbb R\setminus\{k\pi:k\in\mathbb Z\}$ s $f'(x)=\operatorname{sgn}(\sin x)\frac{x\cos x-\sin x}{x^2}$; v $k\pi$ ($k\ne0$) jen jednostranné derivace $\pm\frac1{k\pi}$, v $0$ nevlastní jednostranné derivace $+\infty$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac{|\\sin x|}{x}$',
    x: [-10, 10], y: [-1.3, 1.3],
    fns: [{ f: x => (x === 0 ? 0 : abs(sin(x)) / x), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: 0, y: 0, label: 'f(0)=0' }, { x: 0, y: 1, open: true }, { x: 0, y: -1, open: true },
      { x: PI, y: 0, label: 'zlom' }, { x: -PI, y: 0 }, { x: 2 * PI, y: 0 }, { x: -2 * PI, y: 0 }, { x: 3 * PI, y: 0 }, { x: -3 * PI, y: 0 },
    ],
    note: 'Plný bod = funkční hodnota, prázdné body = jednostranné limity v nule.',
  }],
},
{
  n: 4, cat: 'prub', points: 18, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\left(\frac{1}{1+x}\right)-\log\left(x^2+2x+2\right).$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{-1\}$, $\lim_{x\to-1^\pm}f=\pm\frac\pi2$, $\lim_{x\to\pm\infty}f=-\infty$. Rostoucí na $(-\infty,-\frac32]$, klesající na $[-\frac32,-1)$ a $(-1,\infty)$; lokální maximum v $-\frac32$ ($f=-\operatorname{arctg}2-\log\frac54\approx-1{,}330$). Konvexní na $(-\infty,\frac{-3-\sqrt5}2]$ a $[\frac{-3+\sqrt5}2,\infty)$, konkávní na $[\frac{-3-\sqrt5}2,-1)$ a $(-1,\frac{-3+\sqrt5}2]$; inflexní body $\frac{-3\pm\sqrt5}2$. Asymptoty nejsou. $H_f=(-\infty,\frac\pi2)$.`,
  hint: String.raw`Substituce $t=x+1$: $f=\operatorname{arctg}\frac1t-\log(t^2+1)$. Derivace se zjednoduší na $f'(x)=-\frac{2x+3}{x^2+2x+2}$.`,
  tags: ['průběh', 'arctg', 'logaritmus', 'inflexe'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$x^2+2x+2=(x+1)^2+1>0$ vždy, problém je jen zlomek: $D_f=\mathbb R\setminus\{-1\}$. Na $D_f$ je $f$ spojitá. Není sudá, lichá ani periodická (graf je ale „posunutý“: s $t=x+1$ je $f=\operatorname{arctg}\frac1t-\log(1+t^2)$).` },
    { t: '2. Limity v krajních bodech', b: String.raw`
$$\lim_{x\to-1^\pm}f(x)=\lim_{x\to-1^\pm}\operatorname{arctg}\frac1{1+x}-\log1=\pm\frac\pi2,$$
(vnitřní $\frac1{1+x}\to\pm\infty$, $\operatorname{arctg}(\pm\infty)=\pm\frac\pi2$). V $-1$ má $f$ skok, ale bod $-1$ do $D_f$ nepatří.
$$\lim_{x\to\pm\infty}f(x)=\operatorname{arctg}0-\infty=-\infty.$$` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\ne-1$:
$$f'(x)=\frac{1}{1+\frac1{(1+x)^2}}\cdot\frac{-1}{(1+x)^2}-\frac{2x+2}{x^2+2x+2}=\frac{-1}{x^2+2x+2}-\frac{2x+2}{x^2+2x+2}=-\frac{2x+3}{x^2+2x+2}.$$
$f'>0$ pro $x<-\frac32$, $f'<0$ pro $x\in(-\frac32,-1)\cup(-1,\infty)$.
<b>$f$ roste na $(-\infty,-\frac32]$, klesá na $[-\frac32,-1)$ a na $(-1,\infty)$.</b>
Lokální maximum v $-\frac32$: $f(-\frac32)=\operatorname{arctg}(-2)-\log\frac54\approx-1{,}330$. Globální extrémy nejsou ($\sup f=\frac\pi2$ se nenabývá, $\inf=-\infty$).` },
    { t: '4. Problémový bod −1', b: String.raw`$-1\notin D_f$, derivace ani jednostranné derivace tam nemají smysl. Pro představu o grafu: $\lim_{x\to-1^\pm}f'(x)=-\frac{1}{1}=-1$, obě větve se k bodům $(-1,\pm\frac\pi2)$ blíží se směrnicí $-1$.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`
$$f''(x)=-\frac{2(x^2+2x+2)-(2x+3)(2x+2)}{(x^2+2x+2)^2}=\frac{2(x^2+3x+1)}{(x^2+2x+2)^2}.$$
Kořeny $x^2+3x+1=0$: $x_{1,2}=\frac{-3\pm\sqrt5}{2}\approx-2{,}618;\ -0{,}382$.
<table class="sign"><tr><th>interval</th><th>$(-\infty;-2{,}62)$</th><th>$(-2{,}62;-1)$</th><th>$(-1;-0{,}38)$</th><th>$(-0{,}38;\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní body: $\frac{-3-\sqrt5}2$ ($f\approx-1{,}840$) a $\frac{-3+\sqrt5}2$ ($f\approx0{,}694$).` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou (v $-1$ jsou jednostranné limity konečné).
V $\pm\infty$: $\lim\frac{f(x)}{x}=\lim\left(\frac{\operatorname{arctg}\frac1{1+x}}{x}-\frac{\log(x^2+2x+2)}{x}\right)=0$ (růstová škála: $\log$ roste pomaleji než $x$), ale $\lim f(x)=-\infty$, takže asymptoty v $\pm\infty$ neexistují.` },
    { t: '7. Obor hodnot', b: String.raw`Na $(-1,\infty)$ je $f$ spojitá, klesající, s limitami $\frac\pi2$ (v $-1^+$) a $-\infty$ (v $+\infty$), tedy $f((-1,\infty))=(-\infty,\frac\pi2)$. Na $(-\infty,-1)$ je $f\le f(-\frac32)<0$, tyto hodnoty jsou už obsaženy. Proto
$$H_f=\left(-\infty,\frac\pi2\right).$$
(Jediný nulový bod leží na $(-1,\infty)$, numericky $x\approx0{,}062$; $f(0)=\frac\pi4-\log2>0$.)` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  note: 'Oficiální výsledek „nespojitá v $-1$, $f(-1)=\\pm\\frac{\\pi}{2}$“ je třeba chápat jako jednostranné limity: bod $-1$ do $D_f$ nepatří, takže na $D_f$ je $f$ spojitá.',
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac{1}{1+x}-\\log(x^2+2x+2)$',
    x: [-8, 6.5], y: [-4.5, 2.2],
    fns: [{ f: x => arctg(1 / (1 + x)) - ln(x * x + 2 * x + 2), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -1.5, y: -arctg(2) - ln(1.25), label: 'max' },
      { x: (-3 - Math.sqrt(5)) / 2, y: arctg(1 / (1 + (-3 - Math.sqrt(5)) / 2)) - ln(Math.pow((-1 - Math.sqrt(5)) / 2, 2) + 1), label: 'inflexe' },
      { x: (-3 + Math.sqrt(5)) / 2, y: arctg(1 / (1 + (-3 + Math.sqrt(5)) / 2)) - ln(Math.pow((-1 + Math.sqrt(5)) / 2, 2) + 1), label: 'inflexe' },
      { x: -1, y: PI / 2, open: true }, { x: -1, y: -PI / 2, open: true },
    ],
  }],
},
]);
