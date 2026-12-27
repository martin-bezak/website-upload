addSource({ id: 'ies0809-A', name: 'ZS 2008/09 (IES FSV), verze A', lecturer: 'FSV 2008/09', year: '2008/09', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0809/mi-a.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\left(\left(n^{10}+n^3\right)^7-\left(n^7+1\right)^{10}\right)\cdot\left(\sqrt[3]{\left(1+\frac1{n^9}\right)^7}-1\right)^7.$$`,
  answer: String.raw`$-\dfrac{7^7}{3^6}$`,
  hint: String.raw`V první závorce binomická věta (zruší se $n^{70}$, rozhodne $n^{63}$), druhou rozšiřte vzorcem pro $a^3-1$.`,
  tags: ['binomická věta', 'rozšíření odmocnin', 'aritmetika limit'],
  steps: [
    { t: 'První závorka', b: String.raw`Podle binomické věty
$$(n^{10}+n^3)^7=n^{70}+7n^{63}+P(n),\qquad(n^7+1)^{10}=n^{70}+10n^{63}+Q(n),$$
kde $P,Q$ jsou polynomy stupně $56$. Rozdíl je $n^{63}(-3+\alpha_n)$, $\alpha_n\to0$.` },
    { t: 'Druhá závorka', b: String.raw`Označme $c_n=\left(1+\frac1{n^9}\right)^7\to1$. Podle $a-1=\dfrac{a^3-1}{a^2+a+1}$ je
$$\sqrt[3]{c_n}-1=\frac{c_n-1}{\sqrt[3]{c_n}^{\,2}+\sqrt[3]{c_n}+1}.$$
Binomická věta dává $c_n-1=\frac1{n^9}(7+\beta_n)$, $\beta_n\to0$. Jmenovatel jde k $3$, protože $1\le\sqrt[3]{c_n}\le c_n\to1$ (dva strážníci).` },
    { t: 'Součin a závěr', b: String.raw`Sedmá mocnina druhé závorky obsahuje $n^{-63}$, které se zkrátí s $n^{63}$:
$$(-3+\alpha_n)\cdot\left(\frac{7+\beta_n}{\sqrt[3]{c_n}^{\,2}+\sqrt[3]{c_n}+1}\right)^7\to-3\cdot\left(\frac73\right)^7=\mathbf{-\frac{7^7}{3^6}}\approx-1129{,}7.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $-7^7/3^6$',
    x: [0, 16], y: [-1400, 200],
    seq: { a: n => { const B = [1, 7, 21, 35, 35, 21, 7, 1], C = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1]; let s = 0; for (let k = 1; k <= 10; k++) s += ((B[k] || 0) - C[k]) * n ** (7 - 7 * k); return s * (Math.expm1(7 / 3 * Math.log1p(n ** -9)) * n ** 9) ** 7; }, from: 2, to: 15, label: '$a_n$' },
    hlines: [{ y: -(7 ** 7) / 3 ** 6, label: 'L' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\frac{(1+\cos x)^x+1}2\right)^{\frac1x}.$$`,
  answer: String.raw`$\sqrt2$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna je $\frac12\left((1+\cos x)^x-1\right)$, mocninu uvnitř přepište přes exponenciálu.`,
  tags: ['typ 1^∞', 'VOLSF', 'obecná mocnina'],
  steps: [
    { t: 'Přepis', b: String.raw`Označme $z(x)=\dfrac{(1+\cos x)^x+1}2>0$. Pro $x\to0$ je $(1+\cos x)^x=e^{x\ln(1+\cos x)}\to e^0=1$, tedy $z(x)\to1$, a zadaný výraz je $\exp\left(\dfrac{\ln z(x)}x\right)$.` },
    { t: 'Rozklad exponentu', b: String.raw`Na $P(0,\frac\pi2)$ je $1+\cos x>1$, takže $x\ln(1+\cos x)\neq0$ a také $z(x)\neq1$. Proto
$$\frac{\ln z(x)}x=\frac{\ln z(x)}{z(x)-1}\cdot\frac12\cdot\frac{e^{x\ln(1+\cos x)}-1}{x\ln(1+\cos x)}\cdot\ln(1+\cos x).$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\ln z(x)}{z(x)-1}\to1$ podle <b>VOLSF</b> s vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$.</li>
<li>$\dfrac{e^{x\ln(1+\cos x)}-1}{x\ln(1+\cos x)}\to1$ podle VOLSF s vnější $\lim_{y\to0}\frac{e^y-1}y=1$.</li>
<li>$\ln(1+\cos x)\to\ln2$ (spojitost).</li>
</ul>
Podmínky VOLSF jsou splněny díky nenulovosti ověřené výše.` },
    { t: 'Závěr', b: String.raw`Exponent má limitu $\frac12\ln2$ a výsledek je $e^{\frac12\ln2}=\mathbf{\sqrt2}$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.5, 1.5], y: [0.8, 2],
    fns: [{ f: x => abs(x) < 1e-6 ? NaN : pow((pow(1 + cos(x), x) + 1) / 2, 1 / x), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.SQRT2, label: 'L = √2' }],
    points: [{ x: 0, y: Math.SQRT2, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\max\{5x-4,\,x^2\}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. $f'(x)=5$ na $(1,4)$, $f'(x)=2x$ na $(-\infty,1)\cup(4,\infty)$; $f'_-(1)=2$, $f'_+(1)=5$, $f'_-(4)=5$, $f'_+(4)=8$.`,
  hint: String.raw`Porovnejte obě funkce: $x^2-5x+4=(x-1)(x-4)$.`,
  tags: ['maximum funkcí', 'jednostranné derivace'],
  steps: [
    { t: 'Předpis po částech', b: String.raw`$x^2-(5x-4)=(x-1)(x-4)$, takže $5x-4>x^2$ právě pro $x\in(1,4)$ a
$$f(x)=\begin{cases}5x-4,&x\in[1,4],\\x^2,&x\in(-\infty,1]\cup[4,\infty).\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Uvnitř intervalů jde o polynomy, v bodech $1$ a $4$ se předpisy shodují (hodnoty $1$ a $16$). $f$ je <b>spojitá na $\mathbb R$</b>.` },
    { t: 'Derivace', b: String.raw`$$f'(x)=\begin{cases}5,&x\in(1,4),\\2x,&x\in(-\infty,1)\cup(4,\infty).\end{cases}$$
Ze spojitosti a věty o limitě derivace
$$f'_-(1)=2,\quad f'_+(1)=5,\quad f'_-(4)=5,\quad f'_+(4)=8.$$
V bodech $1$ a $4$ se jednostranné derivace liší, $f'$ tam neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\max\\{5x-4,x^2\\}$',
    x: [-3, 6], y: [-6, 30],
    fns: [{ f: x => max(5 * x - 4, x * x), label: '$f(x)$', plain: 'f' }, { f: x => 5 * x - 4, label: '$5x-4$', plain: '5x−4', dash: true }, { f: x => x * x, label: '$x^2$', plain: 'x²', dash: true }],
    points: [{ x: 1, y: 1, label: 'zlom' }, { x: 4, y: 16, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\log\left(4x^2+\frac1x\right).$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$D_f=\left(-\infty,-\frac1{\sqrt[3]4}\right)\cup(0,\infty)$, $H_f=\mathbb R$. Klesající na $\left(-\infty,-\frac1{\sqrt[3]4}\right)$ a $(0,\frac12]$, rostoucí na $[\frac12,\infty)$; lok. minimum $f(\frac12)=\log3$. S $c=\sqrt[3]{\frac12+\frac38\sqrt2}$: konkávní na $\left(-\infty,-\frac1{\sqrt[3]4}\right)$ a $[c,\infty)$, konvexní na $(0,c]$, inflexe $c$. Svislé asymptoty $x=0$ (zprava) a $x=-\frac1{\sqrt[3]4}$ (zleva), v $\pm\infty$ asymptoty nejsou.`,
  hint: String.raw`Přepište argument na $\frac{4x^3+1}x$. Čitatel $f''$ je kvadratický v proměnné $x^3$.`,
  tags: ['průběh', 'logaritmus', 'definiční obor', 'svislá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Potřebujeme $4x^2+\frac1x=\dfrac{4x^3+1}x>0$. To platí pro $x>0$, nebo když $x<0$ a $4x^3+1<0$:
$$D_f=\left(-\infty,-\tfrac1{\sqrt[3]4}\right)\cup(0,\infty),\qquad-\tfrac1{\sqrt[3]4}\approx-0{,}630.$$
Na $D_f$ je $f$ spojitá. Sudá, lichá ani periodická není (tvar $D_f$).` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to\pm\infty}f=+\infty,\qquad\lim_{x\to0+}f=+\infty,\qquad\lim_{x\to-\frac1{\sqrt[3]4}-}f=-\infty$$
(v posledním případě jde argument logaritmu k $0^+$).` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\frac{8x-\frac1{x^2}}{4x^2+\frac1x}=\frac{8x^3-1}{x(4x^3+1)}.$$
Jmenovatel je na celém $D_f$ kladný (má stejné znaménko jako $\frac{4x^3+1}x$), znaménko určuje $8x^3-1$.
<table class="sign"><tr><th>interval</th><th>$\left(-\infty,-\frac1{\sqrt[3]4}\right)$</th><th>$(0,\frac12)$</th><th>$(\frac12,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
<b>Lokální minimum</b> $f(\frac12)=\log(1+2)=\log3\approx1{,}099$. Globální extrémy nejsou (limity $\pm\infty$).` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`Z $f'(x)=\dfrac{12x^2}{4x^3+1}-\dfrac1x$ dostaneme
$$f''(x)=\frac{24x-48x^4}{(4x^3+1)^2}+\frac1{x^2}=\frac{-32x^6+32x^3+1}{x^2(4x^3+1)^2}.$$
Pro $w=x^3$ má $-32w^2+32w+1=0$ kořeny $w=\frac12\pm\frac38\sqrt2$, přibližně $1{,}030$ a $-0{,}030$. Druhý neleží v $D_f$ (tam je pro záporná $x$ $w<-\frac14$).
S $c=\sqrt[3]{\frac12+\frac38\sqrt2}\approx1{,}010$: $f''>0$ na $(0,c)$, jinde $f''<0$. Tedy <b>konvexní</b> na $(0,c]$, <b>konkávní</b> na $\left(-\infty,-\frac1{\sqrt[3]4}\right)$ a $[c,\infty)$. <b>Inflexní bod</b> $c$, $f(c)\approx1{,}623$.` },
    { t: '5. Asymptoty', b: String.raw`Svislé: $x=0$ (zprava) a $x=-\frac1{\sqrt[3]4}$ (zleva). V nekonečnu $\frac{f(x)}x\to0$ (škála), ale $f(x)\to\infty$, takže asymptota v $\pm\infty$ <b>neexistuje</b>.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $\left(-\infty,-\frac1{\sqrt[3]4}\right)$ klesá $f$ spojitě od $+\infty$ k $-\infty$, takže už tam nabývá všech hodnot: $H_f=\mathbb R$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\log(4x^2+\\frac1x)$',
    x: [-4, 4], y: [-2, 5],
    asymptotes: [{ x: -1 / cbrt(4) }],
    fns: [{ f: x => { const v = 4 * x * x + 1 / x; return v > 0 ? ln(v) : NaN; }, label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0.5, y: ln(3), label: 'lok. min' }, { x: cbrt(0.5 + 0.375 * sqrt(2)), y: ln(4 * cbrt(0.5 + 0.375 * sqrt(2)) ** 2 + 1 / cbrt(0.5 + 0.375 * sqrt(2))), label: 'inflexe' }],
  }],
},
]);
