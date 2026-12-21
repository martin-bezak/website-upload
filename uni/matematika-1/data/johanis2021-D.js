addSource({ id: 'johanis2021-D', name: 'Johanis – ZS 2020/21, písemka D', lecturer: 'Johanis', year: '2020/21', file: 'Johanis 2020-21.rar / 3_pisemkaD.pdf' }, [
{
  n: 1, cat: 'posl', points: 9, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}3^n\left(3^n\cdot\sqrt{n^2+3}-n\cdot\sqrt{9^n+n}\right).$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Rozšiřte rozdíl pomocí $a-b=\frac{a^2-b^2}{a+b}$. V rozdílu čtverců se členy $9^nn^2$ vyruší a zbude $3\cdot9^n-n^3$.`,
  tags: ['rozšíření odmocnin', 'růstová škála', 'aritmetika limit', 'nevlastní limita'],
  steps: [
    { t: 'Typ limity', b: String.raw`Oba členy v závorce rostou jako $3^n n$, jde o typ $\infty-\infty$, a před závorkou je ještě $3^n\to\infty$. Rozdíl odmocnin rozšíříme.` },
    { t: 'Rozšíření', b: String.raw`Pro $a=3^n\sqrt{n^2+3}$, $b=n\sqrt{9^n+n}$:
$$a^2-b^2=9^n(n^2+3)-n^2(9^n+n)=3\cdot9^n-n^3,$$
$$a+b=3^n\sqrt{n^2+3}+n\sqrt{9^n+n}=3^n n\left(\sqrt{1+\tfrac3{n^2}}+\sqrt{1+\tfrac{n}{9^n}}\right).$$` },
    { t: 'Úprava', b: String.raw`$$a_n=3^n\cdot\frac{3\cdot9^n-n^3}{3^n n\left(\sqrt{1+\frac3{n^2}}+\sqrt{1+\frac{n}{9^n}}\right)}=\frac{9^n}{n}\cdot\frac{3-\frac{n^3}{9^n}}{\sqrt{1+\frac3{n^2}}+\sqrt{1+\frac{n}{9^n}}}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\frac{n^3}{9^n}\to0$ a $\frac{n}{9^n}\to0$ (růstová škála), $\frac{3}{n^2}\to0$; ze spojitosti odmocniny a aritmetiky limit je druhý zlomek $\to\frac{3-0}{1+1}=\frac32$.</li>
<li>$\frac{9^n}{n}\to+\infty$ (růstová škála: $n\ll 9^n$).</li></ul>` },
    { t: 'Závěr', b: String.raw`Součin posloupnosti jdoucí do $+\infty$ a posloupnosti jdoucí ke kladnému číslu $\frac32$ jde do $+\infty$:
$$\lim_{n\to\infty}3^n\left(3^n\sqrt{n^2+3}-n\sqrt{9^n+n}\right)=+\infty.$$
(Přesněji $a_n\approx\frac{3\cdot9^n}{2n}$.)` },
  ],
  graphs: [{
    title: 'Členy $a_n$ rostou velmi rychle (jako $\\frac{3\\cdot 9^n}{2n}$)',
    x: [0, 6.5], y: [0, 150000],
    seq: { a: n => (3 * Math.pow(9, n) - n ** 3) / (sqrt(n * n + 3) + n * sqrt(1 + n * Math.pow(9, -n))), from: 1, to: 6, label: '$a_n$' },
    note: 'Limita je $+\\infty$. Hodnoty jsou spočteny z upraveného (algebraicky ekvivalentního) tvaru, aby nedošlo k zaokrouhlovací chybě.',
  }, {
    title: 'Pomocná posloupnost $\\frac{n\\,a_n}{9^n}\\to\\frac32$',
    x: [0, 31], y: [0.8, 1.6],
    seq: { a: n => n * (3 - n ** 3 * Math.pow(9, -n)) / (sqrt(n * n + 3) + n * sqrt(1 + n * Math.pow(9, -n))), from: 1, to: 30, label: '$n a_n / 9^n$' },
    hlines: [{ y: 1.5, label: '3/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 10, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to1^+}\frac{x^3-3x^2+3x-1}{(x-1)\cdot\sqrt{1+\cos(\pi x)}\cdot(3^x-3)}.$$`,
  answer: String.raw`$\dfrac{\sqrt2}{3\pi\log3}$`,
  hint: String.raw`Čitatel je $(x-1)^3$. Substituce $t=x-1\to0^+$: $1+\cos(\pi+\pi t)=1-\cos(\pi t)$, $3^{1+t}-3=3(3^t-1)$. Pozor na $\sqrt{t^2}=|t|=t$ pro $t>0$.`,
  tags: ['substituce', 'VOLSF', 'známé limity', 'jednostranná limita'],
  steps: [
    { t: 'Zjednodušení', b: String.raw`$x^3-3x^2+3x-1=(x-1)^3$, takže pro $x\ne1$ (kde je výraz definován)
$$\frac{(x-1)^3}{(x-1)\sqrt{1+\cos(\pi x)}(3^x-3)}=\frac{(x-1)^2}{\sqrt{1+\cos(\pi x)}\,(3^x-3)}.$$
Typ $\frac00$.` },
    { t: 'Substituce t = x − 1', b: String.raw`Podle VOLSF ($x\mapsto x-1$ je prostá) přejdeme k $t=x-1\to0^+$. Platí $\cos(\pi+\pi t)=-\cos(\pi t)$ a $3^{1+t}-3=3(3^t-1)$:
$$\lim_{t\to0^+}\frac{t^2}{\sqrt{1-\cos(\pi t)}\cdot3(3^t-1)}.$$` },
    { t: 'Rozklad na známé limity', b: String.raw`Pro $t\in(0,1)$ ($1-\cos\pi t>0$, $3^t\ne1$):
$$\frac{t^2}{3\sqrt{1-\cos(\pi t)}(3^t-1)}=\frac13\cdot\frac{t}{3^t-1}\cdot\frac{t}{\sqrt{1-\cos(\pi t)}}=\frac{1}{3\pi}\cdot\frac{t}{3^t-1}\cdot\sqrt{\frac{(\pi t)^2}{1-\cos(\pi t)}},$$
kde jsme využili $t>0$, tedy $\pi t=\sqrt{(\pi t)^2}$.` },
    { t: 'Jednotlivé limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{t\to0}\frac{3^t-1}{t}=\log3$ (známá limita), tedy $\frac{t}{3^t-1}\to\frac1{\log3}$.</li>
<li>$\displaystyle\lim_{t\to0}\frac{1-\cos(\pi t)}{(\pi t)^2}=\frac12$ podle VOLSF (vnější $\frac{1-\cos u}{u^2}\to\frac12$, vnitřní $u=\pi t\ne0$), tedy $\frac{(\pi t)^2}{1-\cos\pi t}\to2$ a ze spojitosti odmocniny v bodě $2$ je $\sqrt{\dots}\to\sqrt2$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{x\to1^+}\frac{x^3-3x^2+3x-1}{(x-1)\sqrt{1+\cos(\pi x)}(3^x-3)}=\frac{1}{3\pi}\cdot\frac{1}{\log3}\cdot\sqrt2=\frac{\sqrt2}{3\pi\log3}\approx0{,}1366.$$
(Zleva by vyšlo $-\frac{\sqrt2}{3\pi\log3}$, protože tam $\sqrt{t^2}=-t$; oboustranná limita neexistuje – proto je v zadání limita zprava.)` },
  ],
  graphs: [{
    title: 'Graf výrazu v okolí bodu $1$',
    x: [0.4, 1.9], y: [-0.4, 0.4],
    fns: [{ f: x => (x ** 3 - 3 * x * x + 3 * x - 1) / ((x - 1) * sqrt(1 + cos(PI * x)) * (Math.pow(3, x) - 3)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: sqrt(2) / (3 * PI * ln(3)), label: 'L = √2/(3π log 3)' }],
    points: [{ x: 1, y: sqrt(2) / (3 * PI * ln(3)), open: true }, { x: 1, y: -sqrt(2) / (3 * PI * ln(3)), open: true }],
    note: 'Zprava se graf blíží k $\\frac{\\sqrt2}{3\\pi\\log 3}$, zleva k opačné hodnotě.',
  }],
},
{
  n: 3, cat: 'der', points: 12, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\operatorname{sgn}\big(\sin(\pi x)\big)\cdot(x^2-1)(x+1)\operatorname{arctg}(\cos x)$$
na intervalu $(-2,2)$.`,
  answer: String.raw`$f$ je spojitá na $(-2,2)\setminus\{0\}$, v $0$ má skok ($f(0^-)=\frac\pi4$, $f(0^+)=-\frac\pi4$, $f(0)=0$). Pro $x\notin\{-1,0,1\}$ je $f'(x)=\operatorname{sgn}(\sin\pi x)\,p'(x)$, kde $p(x)=(x-1)(x+1)^2\operatorname{arctg}(\cos x)$, $p'(x)=(x+1)(3x-1)\operatorname{arctg}(\cos x)-\frac{(x-1)(x+1)^2\sin x}{1+\cos^2x}$. $f'(-1)=0$; $f'_-(1)=4\operatorname{arctg}(\cos1)$, $f'_+(1)=-4\operatorname{arctg}(\cos1)$, takže $f'(1)$ ani $f'(0)$ neexistují.`,
  hint: String.raw`Problémové jsou jen body, kde $\sin(\pi x)=0$, tj. $-1,0,1$. Zapište $(x^2-1)(x+1)=(x-1)(x+1)^2$ a podívejte se, zda tam druhý činitel $p(x)$ (a jeho derivace) vymizí.`,
  tags: ['signum', 'jednostranné derivace', 'skok', 'dvojnásobný kořen'],
  steps: [
    { t: 'Rozbor znaménka', b: String.raw`Označme $p(x)=(x^2-1)(x+1)\operatorname{arctg}(\cos x)=(x-1)(x+1)^2\operatorname{arctg}(\cos x)$, hladká funkce na $\mathbb R$. Na $(-2,2)$:
$$\operatorname{sgn}(\sin\pi x)=\begin{cases}+1,&x\in(-2,-1)\cup(0,1),\\-1,&x\in(-1,0)\cup(1,2),\\0,&x\in\{-1,0,1\}.\end{cases}$$
Na otevřených intervalech je $f=\pm p$, tedy spojitá a diferencovatelná, $f'=\pm p'$. Problémové body: $-1,0,1$.` },
    { t: 'Derivace p', b: String.raw`$$p'(x)=(x+1)^2\operatorname{arctg}(\cos x)+2(x-1)(x+1)\operatorname{arctg}(\cos x)-\frac{(x-1)(x+1)^2\sin x}{1+\cos^2x}$$
$$=(x+1)(3x-1)\operatorname{arctg}(\cos x)-\frac{(x-1)(x+1)^2\sin x}{1+\cos^2x}.$$` },
    { t: 'Bod 0', b: String.raw`$p(0)=(-1)\cdot1\cdot\operatorname{arctg}1=-\frac\pi4\ne0$. Proto
$$\lim_{x\to0^-}f(x)=-p(0)=\frac\pi4,\qquad\lim_{x\to0^+}f(x)=p(0)=-\frac\pi4,\qquad f(0)=0.$$
<b>$f$ není v $0$ spojitá</b> (skok), derivace tam neexistuje.` },
    { t: 'Bod −1', b: String.raw`$p(-1)=0$, a protože $|f(x)|\le|p(x)|$ a $p$ je spojitá, je $\lim_{x\to-1}f(x)=0=f(-1)$: spojitá. Derivace z definice:
$$\frac{f(x)-f(-1)}{x+1}=\operatorname{sgn}(\sin\pi x)\cdot(x-1)(x+1)\operatorname{arctg}(\cos x)\to0,$$
neboť jde o součin omezené funkce ($\operatorname{sgn}$) a funkce jdoucí k $0$. <b>$f'(-1)=0$</b> ($-1$ je dvojnásobný kořen $p$).` },
    { t: 'Bod 1', b: String.raw`$p(1)=0$, stejně jako výše je $f$ v $1$ spojitá. Z definice (na $(0,1]$ je $f=p$, na $[1,2)$ je $f=-p$, včetně bodu $1$, kde $p(1)=0$):
$$f'_-(1)=p'(1)=4\operatorname{arctg}(\cos1),\qquad f'_+(1)=-p'(1)=-4\operatorname{arctg}(\cos1).$$
Protože $\cos1>0$, je $\operatorname{arctg}(\cos1)\approx0{,}495\ne0$ a jednostranné derivace se liší. <b>$f'(1)$ neexistuje</b> (roh).` },
    { t: 'Shrnutí', b: String.raw`Spojitá na $(-2,2)\setminus\{0\}$. Derivace: $f'(x)=\operatorname{sgn}(\sin\pi x)\,p'(x)$ pro $x\in(-2,2)\setminus\{-1,0,1\}$, $f'(-1)=0$, v bodech $0$ a $1$ derivace neexistuje. (Nulové body $\cos x$ v $\pm\frac\pi2$ nejsou problémové – $\operatorname{arctg}(\cos x)$ je hladká.)` },
  ],
  graphs: [{
    title: 'Graf $f$ na $(-2,2)$',
    x: [-2, 2], y: [-1.5, 2.6],
    fns: [{ f: x => sgn(sin(PI * x)) * (x * x - 1) * (x + 1) * arctg(cos(x)), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: 0, y: 0, label: 'f(0)=0' }, { x: 0, y: PI / 4, open: true }, { x: 0, y: -PI / 4, open: true },
      { x: -1, y: 0, label: 'f\'(−1)=0' }, { x: 1, y: 0, label: 'roh' },
    ],
    note: 'Plný bod = funkční hodnota, prázdné body = jednostranné limity v $0$.',
  }],
},
{
  n: 4, cat: 'prub', points: 19, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\left(x+\frac{1}{|x|}\right).$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$; $\lim_{-\infty}f=-\frac\pi2$, $\lim_{0^\pm}f=\frac\pi2$, $\lim_{+\infty}f=\frac\pi2$. Rostoucí na $(-\infty,0)$ a na $[1,\infty)$, klesající na $(0,1]$; lokální minimum $f(1)=\operatorname{arctg}2$; globální extrémy nejsou. $\lim_{x\to0^\pm}f'(x)=\mp1$. Konvexní na $(-\infty,-\sqrt{\sqrt3-1}]$ a $(0,\sqrt{1+\sqrt5}]$, konkávní na $[-\sqrt{\sqrt3-1},0)$ a $[\sqrt{1+\sqrt5},\infty)$; inflexe v $-\sqrt{\sqrt3-1}\approx-0{,}856$ a $\sqrt{1+\sqrt5}\approx1{,}799$. Asymptoty $y=-\frac\pi2$ v $-\infty$, $y=\frac\pi2$ v $+\infty$. $H_f=\left(-\frac\pi2,\frac\pi2\right)$.`,
  hint: String.raw`Vyšetřujte zvlášť $x>0$, kde $f=\operatorname{arctg}(x+\frac1x)$, a $x<0$, kde $f=\operatorname{arctg}(x-\frac1x)$. Výrazy $1+(x\pm\frac1x)^2$ převeďte na společný jmenovatel $x^2$.`,
  tags: ['průběh', 'arctg', 'absolutní hodnota', 'vodorovné asymptoty'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{0\}$, na něm je $f$ spojitá. Není sudá ani lichá (např. $f(1)=\operatorname{arctg}2$, $f(-1)=\operatorname{arctg}0=0$), není periodická.
$$f(x)=\operatorname{arctg}\left(x+\tfrac1x\right)\ \text{pro }x>0,\qquad f(x)=\operatorname{arctg}\left(x-\tfrac1x\right)\ \text{pro }x<0.$$
Nulový bod: $x-\frac1x=0$, $x<0$ $\Rightarrow x=-1$ (pro $x>0$ je $x+\frac1x\ge2$).` },
    { t: '2. Limity v krajních bodech', b: String.raw`Užijeme VOLSF s vnější funkcí $\operatorname{arctg}$ (limity v $\pm\infty$ jsou $\pm\frac\pi2$):
<ul><li>$x\to-\infty$: $x-\frac1x\to-\infty$, $f\to-\frac\pi2$.</li>
<li>$x\to0^-$: $x-\frac1x\to+\infty$, $f\to\frac\pi2$; $x\to0^+$: $x+\frac1x\to+\infty$, $f\to\frac\pi2$.</li>
<li>$x\to+\infty$: $x+\frac1x\to+\infty$, $f\to\frac\pi2$.</li></ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x>0$: $1+\left(x+\frac1x\right)^2=\frac{x^4+3x^2+1}{x^2}$, tedy
$$f'(x)=\frac{1-\frac1{x^2}}{1+\left(x+\frac1x\right)^2}=\frac{x^2-1}{x^4+3x^2+1}.$$
Pro $x<0$: $1+\left(x-\frac1x\right)^2=\frac{x^4-x^2+1}{x^2}$, tedy
$$f'(x)=\frac{1+\frac1{x^2}}{1+\left(x-\frac1x\right)^2}=\frac{x^2+1}{x^4-x^2+1}>0.$$
(Jmenovatelé jsou kladné; $x^4-x^2+1=(x^2-\frac12)^2+\frac34$.)
<b>$f$ je rostoucí na $(-\infty,0)$, klesající na $(0,1]$, rostoucí na $[1,\infty)$.</b> Lokální minimum $f(1)=\operatorname{arctg}2\approx1{,}107$.
Globální extrémy nejsou: supremum $\frac\pi2$ a infimum $-\frac\pi2$ se nenabývají.` },
    { t: '4. Chování derivace u nuly', b: String.raw`$0\notin D_f$, ale
$$\lim_{x\to0^+}f'(x)=\frac{-1}{1}=-1,\qquad\lim_{x\to0^-}f'(x)=\frac{1}{1}=1.$$
Kdybychom dodefinovali $f(0)=\frac\pi2$, byla by $f$ spojitá v $0$ a podle věty o limitě derivace $f'_-(0)=1$, $f'_+(0)=-1$ – graf má u bodu $[0,\frac\pi2]$ „špičku“.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Pro $x>0$:
$$f''(x)=\frac{-2x\left(x^4-2x^2-4\right)}{(x^4+3x^2+1)^2},$$
$x^4-2x^2-4=0\iff x^2=1+\sqrt5$, tj. $x=\sqrt{1+\sqrt5}\approx1{,}799$. Na $(0;1{,}799)$ je $x^4-2x^2-4<0$, tedy $f''>0$.
Pro $x<0$:
$$f''(x)=\frac{-2x\left(x^4+2x^2-2\right)}{(x^4-x^2+1)^2},$$
$x^4+2x^2-2=0\iff x^2=\sqrt3-1$, tj. $x=-\sqrt{\sqrt3-1}\approx-0{,}856$; $-2x>0$.
<table class="sign"><tr><th>interval</th><th>$(-\infty;-0{,}856)$</th><th>$(-0{,}856;0)$</th><th>$(0;1{,}799)$</th><th>$(1{,}799;\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body: $-\sqrt{\sqrt3-1}$ ($f\approx0{,}303$) a $\sqrt{1+\sqrt5}$ ($f\approx1{,}169$).` },
    { t: '6. Asymptoty', b: String.raw`Vodorovné: $y=-\frac\pi2$ v $-\infty$, $y=\frac\pi2$ v $+\infty$. Svislá asymptota není (limity v $0$ jsou konečné).` },
    { t: '7. Obor hodnot', b: String.raw`Na $(-\infty,0)$ je $f$ spojitá a rostoucí s limitami $-\frac\pi2$ a $\frac\pi2$, tedy $f((-\infty,0))=\left(-\frac\pi2,\frac\pi2\right)$. Na $(0,\infty)$ jsou hodnoty v $[\operatorname{arctg}2,\frac\pi2)$, už obsažené. $H_f=\left(-\frac\pi2,\frac\pi2\right)$.` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\left(x+\\frac{1}{|x|}\\right)$',
    x: [-6, 7], y: [-1.8, 1.8],
    fns: [{ f: x => arctg(x + 1 / abs(x)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: -PI / 2 }, { y: PI / 2 }],
    points: [
      { x: 1, y: arctg(2), label: 'lok. min' },
      { x: -1, y: 0, label: 'nulový bod' },
      { x: -sqrt(sqrt(3) - 1), y: arctg(-sqrt(sqrt(3) - 1) + 1 / sqrt(sqrt(3) - 1)), label: 'inflexe' },
      { x: sqrt(1 + sqrt(5)), y: arctg(sqrt(1 + sqrt(5)) + 1 / sqrt(1 + sqrt(5))), label: 'inflexe' },
      { x: 0, y: PI / 2, open: true },
    ],
  }],
},
]);
