addSource({
  id: 'fsv0506-C',
  name: 'Písemná zkouška FSV – ZS 2005/06, varianta C (6. 2. 2006)',
  lecturer: 'FSV 2005/06',
  year: '2005/06',
  file: 'm1_05_06_2.pdf',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti
$$\lim_{n\to\infty}\frac{\sqrt[3]{4^n+2^n}-\sqrt[3]{4^n-2^n}}{\sqrt[3]{4^{n+1}+2^{n+1}}-\sqrt[3]{4^{n+1}-2^{n+1}}}.$$`,
  answer: String.raw`$\sqrt[3]2$`,
  hint: String.raw`Čitatel i jmenovatel rozšiřte podle vzorce $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$ a ze jmenovatelů vytkněte $4^{2n/3}$, resp. $4^{2(n+1)/3}$.`,
  tags: ['rozšíření odmocnin', 'a³−b³', 'vytknutí dominantního členu', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření čitatele', b: String.raw`Čitatel je typu $\infty-\infty$. Pro $a=\sqrt[3]{4^n+2^n}$, $b=\sqrt[3]{4^n-2^n}$ je $a^3-b^3=2\cdot2^n$, a tedy
$$a-b=\frac{2\cdot 2^n}{a^2+ab+b^2}=\frac{2\cdot2^n}{4^{2n/3}\,S_n},\qquad S_n=\sqrt[3]{1+2^{-n}}^{\,2}+\sqrt[3]{1+2^{-n}}\sqrt[3]{1-2^{-n}}+\sqrt[3]{1-2^{-n}}^{\,2},$$
kde jsme z každé odmocniny vytkli $\sqrt[3]{4^n}=4^{n/3}$ (protože $\frac{2^n}{4^n}=2^{-n}$).` },
    { t: 'Rozšíření jmenovatele', b: String.raw`Zcela stejně (s $n+1$ místo $n$):
$$\sqrt[3]{4^{n+1}+2^{n+1}}-\sqrt[3]{4^{n+1}-2^{n+1}}=\frac{2\cdot2^{n+1}}{4^{2(n+1)/3}\,T_n},$$
kde $T_n$ je výraz $S_n$ s $2^{-(n+1)}$ místo $2^{-n}$.` },
    { t: 'Podíl', b: String.raw`$$\frac{\text{čitatel}}{\text{jmenovatel}}=\frac{2^n}{2^{n+1}}\cdot\frac{4^{2(n+1)/3}}{4^{2n/3}}\cdot\frac{T_n}{S_n}=\frac12\cdot4^{2/3}\cdot\frac{T_n}{S_n}=2^{1/3}\cdot\frac{T_n}{S_n}.$$` },
    { t: 'Limity $S_n$, $T_n$', b: String.raw`$2^{-n}\to0$ a třetí odmocnina je spojitá, takže $\sqrt[3]{1\pm2^{-n}}\to1$ (lze i dvěma strážníky: $1-2^{-n}\le\sqrt[3]{1-2^{-n}}\le1\le\sqrt[3]{1+2^{-n}}\le1+2^{-n}$). Z aritmetiky limit $S_n\to3$ a $T_n\to3$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\frac{\sqrt[3]{4^n+2^n}-\sqrt[3]{4^n-2^n}}{\sqrt[3]{4^{n+1}+2^{n+1}}-\sqrt[3]{4^{n+1}-2^{n+1}}}=2^{1/3}\cdot\frac33=\sqrt[3]2.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $\\sqrt[3]{2}$',
    x: [0, 31], y: [1.24, 1.33],
    seq: { a: n => { const S = k => cbrt(1 + Math.pow(2, -k)) ** 2 + cbrt(1 + Math.pow(2, -k)) * cbrt(1 - Math.pow(2, -k)) + cbrt(1 - Math.pow(2, -k)) ** 2; return cbrt(2) * S(n + 1) / S(n); }, from: 1, to: 30, label: '$a_n$' },
    hlines: [{ y: cbrt(2), label: 'L = ∛2' }],
    note: 'Členy počítány z upraveného (ekvivalentního) tvaru $\\sqrt[3]2\\,T_n/S_n$, aby nedocházelo ke ztrátě přesnosti při odčítání.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu funkce
$$\lim_{x\to0}\frac{\sqrt{e^x-\sin x}-\sqrt{1+\frac12x^2}}{\arcsin x-\sin x}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Rozšiřte čitatel součtem odmocnin a pak použijte Taylorovy rozvoje do řádu $x^3$: $e^x$, $\sin x$, $\arcsin x$.`,
  tags: ['Taylorův polynom', 'rozšíření odmocnin', 'o-notace'],
  steps: [
    { t: 'Rozšíření čitatele', b: String.raw`Typ $\frac00$. Pro $x$ blízko $0$ je $e^x-\sin x>0$, takže
$$\sqrt{e^x-\sin x}-\sqrt{1+\tfrac12x^2}=\frac{e^x-\sin x-1-\frac12x^2}{\sqrt{e^x-\sin x}+\sqrt{1+\frac12x^2}}.$$
Jmenovatel tohoto zlomku jde (spojitost) k $1+1=2$.` },
    { t: 'Taylorovy rozvoje', b: String.raw`Pro $x\to0$:
$$e^x=1+x+\tfrac{x^2}2+\tfrac{x^3}6+o(x^3),\quad \sin x=x-\tfrac{x^3}6+o(x^3),\quad \arcsin x=x+\tfrac{x^3}6+o(x^3).$$
Proto
$$e^x-\sin x-1-\tfrac12x^2=\tfrac{x^3}6+\tfrac{x^3}6+o(x^3)=\tfrac{x^3}3+o(x^3),\qquad \arcsin x-\sin x=\tfrac{x^3}3+o(x^3).$$` },
    { t: 'Závěr', b: String.raw`$$\frac{\sqrt{e^x-\sin x}-\sqrt{1+\frac12x^2}}{\arcsin x-\sin x}=\frac{1}{\sqrt{e^x-\sin x}+\sqrt{1+\frac12x^2}}\cdot\frac{\frac13+\frac{o(x^3)}{x^3}}{\frac13+\frac{o(x^3)}{x^3}}\;\to\;\frac12\cdot1=\frac12.$$
(Vydělili jsme čitatel i jmenovatel $x^3$; $\frac{o(x^3)}{x^3}\to0$.)` },
  ],
  graphs: [{
    title: 'Graf zlomku na $[-1,1]$',
    x: [-1, 1], y: [0, 0.7],
    fns: [{ f: x => (sqrt(exp(x) - sin(x)) - sqrt(1 + x * x / 2)) / (arcsin(x) - sin(x)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
    points: [{ x: 0, y: 0.5, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Nalezněte všechna $\alpha,\beta,\gamma\in\mathbb R$ taková, že funkce
$$f(x)=\begin{cases}\alpha x^2+\beta x+\gamma, & x\le0;\\ \sin(\beta x), & x>0\end{cases}$$
má v každém bodě $\mathbb R$ vlastní druhou derivaci.`,
  answer: String.raw`$\alpha=\gamma=0$, $\beta\in\mathbb R$ libovolné.`,
  hint: String.raw`Mimo nulu je vše v pořádku. V nule postupně požadujte spojitost (to dá $\gamma$), existenci $f'(0)$ a pak existenci $f''(0)$ – porovnejte jednostranné derivace.`,
  tags: ['parametry', 'druhá derivace', 'jednostranné derivace', 'spojitost'],
  steps: [
    { t: 'Body mimo nulu', b: String.raw`Na $(-\infty,0)$ je $f$ polynom a na $(0,\infty)$ je $f=\sin(\beta x)$; obě funkce mají vlastní derivace všech řádů. Stačí tedy vyšetřit bod $0$, kde $f(0)=\gamma$.` },
    { t: 'Spojitost v nule', b: String.raw`Má-li $f$ v $0$ derivaci, musí tam být spojitá: $\lim_{x\to0^+}\sin(\beta x)=0$, tedy nutně $\gamma=f(0)=0$.` },
    { t: 'První derivace v nule', b: String.raw`Při $\gamma=0$ z definice:
$$f'_-(0)=\lim_{h\to0^-}\frac{\alpha h^2+\beta h}{h}=\beta,\qquad f'_+(0)=\lim_{h\to0^+}\frac{\sin(\beta h)}{h}=\beta$$
(pro $\beta\neq0$ známá limita $\frac{\sin y}{y}\to1$, pro $\beta=0$ triviálně). Tedy $f'(0)=\beta$ pro všechna $\alpha,\beta$ a
$$f'(x)=\begin{cases}2\alpha x+\beta, & x\le0,\\ \beta\cos(\beta x), & x>0.\end{cases}$$` },
    { t: 'Druhá derivace v nule', b: String.raw`$$f''_-(0)=\lim_{h\to0^-}\frac{2\alpha h+\beta-\beta}{h}=2\alpha,\qquad f''_+(0)=\lim_{h\to0^+}\frac{\beta\cos(\beta h)-\beta}{h}=\lim_{h\to0^+}\beta^3h\cdot\frac{\cos(\beta h)-1}{(\beta h)^2}=0$$
(pro $\beta\ne0$ známá limita $\frac{\cos y-1}{y^2}\to-\frac12$, pro $\beta=0$ triviálně). $f''(0)$ existuje právě když $2\alpha=0$.` },
    { t: 'Závěr', b: String.raw`$f$ má v každém bodě vlastní druhou derivaci právě tehdy, když $\alpha=\gamma=0$ a $\beta\in\mathbb R$ je libovolné. Pak $f(x)=\beta x$ pro $x\le0$ a $f(x)=\sin(\beta x)$ pro $x>0$; $f''(0)=0$.` },
  ],
  graphs: [{
    title: 'Příklad $\\beta=2$: $f$ a $f\'\'$ (spojitě navazují v nule)',
    x: [-2, 3], y: [-4.5, 4.5],
    fns: [
      { f: x => (x <= 0 ? 2 * x : sin(2 * x)), label: '$f(x)$', plain: 'f' },
      { f: x => (x <= 0 ? 0 : -4 * sin(2 * x)), label: "$f''(x)$", plain: "f''", dash: true },
    ],
    points: [{ x: 0, y: 0, label: "f''(0)=0" }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce definované předpisem
$$h(x)=\begin{cases}x\log(x^2)-x(\log|x|)^2+x, & x\neq0;\\ 0, & x=0.\end{cases}$$`,
  answer: String.raw`$D_h=\mathbb R$, spojitá, lichá; nulové body $0,\pm e^{1-\sqrt2},\pm e^{1+\sqrt2}$. $h'(x)=3-\log^2|x|$ ($x\ne0$), $h'(0)=-\infty$. Klesá na $(-\infty,-e^{\sqrt3}]$, $[-e^{-\sqrt3},e^{-\sqrt3}]$, $[e^{\sqrt3},\infty)$, roste na $[-e^{\sqrt3},-e^{-\sqrt3}]$ a $[e^{-\sqrt3},e^{\sqrt3}]$. Lok. minima: $e^{-\sqrt3}$ ($-(2+2\sqrt3)e^{-\sqrt3}\approx-0{,}967$), $-e^{\sqrt3}$ ($-(2\sqrt3-2)e^{\sqrt3}\approx-8{,}275$); lok. maxima v $-e^{-\sqrt3}$ a $e^{\sqrt3}$ (opačné hodnoty). Konvexní na $(-\infty,-1]$ a $[0,1]$, konkávní na $[-1,0]$ a $[1,\infty)$, inflexe $\pm1$ (v $0$ změna konvexity se svislou tečnou). Asymptoty nemá, $H_h=\mathbb R$.`,
  hint: String.raw`Využijte lichost a vyšetřete $x>0$, kde $h(x)=x(1+2\log x-\log^2x)$. Derivace vyjde velmi jednoduše: $h'(x)=3-\log^2x$.`,
  tags: ['průběh', 'logaritmus', 'lichá funkce', 'svislá tečna'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_h=\mathbb R$. Protože $\log(x^2)=2\log|x|$, je pro $x\ne0$
$$h(x)=x\left(1+2\log|x|-\log^2|x|\right).$$
$h(-x)=-h(x)$, funkce je <b>lichá</b> – stačí vyšetřit $x>0$. Spojitost v $0$: $\lim_{x\to0}x\log|x|=0$ a $\lim_{x\to0}x\log^2|x|=0$ (růstová škála: $|x|^a|\log|x||^b\to0$ pro $a>0$), tedy $\lim_{x\to0}h(x)=0=h(0)$. Na $\mathbb R\setminus\{0\}$ je $h$ spojitá jako složení spojitých funkcí.
Nulové body: $x=0$ nebo $1+2t-t^2=0$ pro $t=\log|x|$, tj. $t=1\pm\sqrt2$: $\;x=\pm e^{1-\sqrt2}\approx\pm0{,}661$, $x=\pm e^{1+\sqrt2}\approx\pm11{,}18$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`Pro $x\to+\infty$ je $t=\log x\to\infty$ a $1+2t-t^2\to-\infty$, tedy $\lim_{x\to+\infty}h(x)=-\infty$. Z lichosti $\lim_{x\to-\infty}h(x)=+\infty$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x>0$: $\;h'(x)=(2\log x+2)-(\log^2x+2\log x)+1=3-\log^2x.$ Derivace liché funkce je sudá, proto $h'(x)=3-\log^2|x|$ pro všechna $x\ne0$.
$h'(x)>0\iff|\log|x||<\sqrt3\iff e^{-\sqrt3}<|x|< e^{\sqrt3}$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-e^{\sqrt3})$</th><th>$(-e^{\sqrt3},-e^{-\sqrt3})$</th><th>$(-e^{-\sqrt3},e^{-\sqrt3})$</th><th>$(e^{-\sqrt3},e^{\sqrt3})$</th><th>$(e^{\sqrt3},\infty)$</th></tr>
<tr><td>$h'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$h$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
(Na prostředním intervalu klesá i přes bod $0$, protože $h$ je v $0$ spojitá.) Hodnoty: $h(e^a)=e^a(1+2a-a^2)$, tedy
lokální minimum $h(e^{-\sqrt3})=-(2+2\sqrt3)e^{-\sqrt3}\approx-0{,}967$, lokální maximum $h(e^{\sqrt3})=(2\sqrt3-2)e^{\sqrt3}\approx8{,}275$; z lichosti lokální maximum v $-e^{-\sqrt3}$ ($\approx0{,}967$) a lokální minimum v $-e^{\sqrt3}$ ($\approx-8{,}275$). Globální extrémy neexistují (limity $\pm\infty$).` },
    { t: '4. Derivace v nule', b: String.raw`Z definice:
$$h'(0)=\lim_{x\to0}\frac{h(x)-0}{x}=\lim_{x\to0}\left(1+2\log|x|-\log^2|x|\right)=-\infty,$$
neboť $t=\log|x|\to-\infty$ a $1+2t-t^2\to-\infty$. Graf má v počátku <b>svislou tečnu</b>.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Pro $x\neq0$: $\;h''(x)=-\dfrac{2\log|x|}{x}$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$\log|x|$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$h''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$h$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body $\pm1$, $h(1)=1$, $h(-1)=-1$. V bodě $0$ se konkávnost mění v konvexitu a graf má svislou tečnu ($h'(0)=-\infty$); připouští-li definice inflexe nevlastní derivaci, je i $0$ inflexním bodem.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou ($h$ spojitá na $\mathbb R$). V $\pm\infty$: $\frac{h(x)}{x}=1+2\log|x|-\log^2|x|\to-\infty$, šikmá (ani vodorovná) asymptota neexistuje.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$h$ je spojitá na $\mathbb R$ s limitami $+\infty$ v $-\infty$ a $-\infty$ v $+\infty$, tedy $H_h=\mathbb R$. Graf viz níže (druhý graf zvětšuje okolí nuly).` },
  ],
  graphs: [
    {
      title: 'Graf $h(x)=x\\log x^2-x\\log^2|x|+x$',
      x: [-14, 14], y: [-12, 12],
      fns: [{ f: x => (x === 0 ? 0 : x * (1 + 2 * Math.log(Math.abs(x)) - Math.log(Math.abs(x)) ** 2)), label: '$h(x)$', plain: 'h' }],
      points: [
        { x: Math.exp(Math.sqrt(3)), y: (2 * Math.sqrt(3) - 2) * Math.exp(Math.sqrt(3)), label: 'max' },
        { x: -Math.exp(Math.sqrt(3)), y: -(2 * Math.sqrt(3) - 2) * Math.exp(Math.sqrt(3)), label: 'min' },
        { x: Math.exp(1 + Math.SQRT2), y: 0 }, { x: -Math.exp(1 + Math.SQRT2), y: 0 },
      ],
    },
    {
      title: 'Detail okolí nuly',
      x: [-1.6, 1.6], y: [-1.5, 1.5],
      fns: [{ f: x => (x === 0 ? 0 : x * (1 + 2 * Math.log(Math.abs(x)) - Math.log(Math.abs(x)) ** 2)), label: '$h(x)$', plain: 'h' }],
      points: [
        { x: Math.exp(-Math.sqrt(3)), y: -(2 + 2 * Math.sqrt(3)) * Math.exp(-Math.sqrt(3)), label: 'min' },
        { x: -Math.exp(-Math.sqrt(3)), y: (2 + 2 * Math.sqrt(3)) * Math.exp(-Math.sqrt(3)), label: 'max' },
        { x: 1, y: 1, label: 'inflexe' }, { x: -1, y: -1, label: 'inflexe' },
        { x: 0, y: 0, label: 'svislá tečna' },
        { x: Math.exp(1 - Math.SQRT2), y: 0 }, { x: -Math.exp(1 - Math.SQRT2), y: 0 },
      ],
    },
  ],
},
]);
