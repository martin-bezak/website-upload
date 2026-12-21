addSource({
  id: 'fsv0506-A',
  name: 'Písemná zkouška FSV – ZS 2005/06, varianta A (24. 1. 2006)',
  lecturer: 'FSV 2005/06',
  year: '2005/06',
  file: 'm1_05_06_2.pdf',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti
$$\lim_{n\to\infty}\sqrt[n]{\frac{4^n+3^n\sin(2^n)}{5^n+4^n\cos(n!)}}.$$`,
  answer: String.raw`$\dfrac45$`,
  hint: String.raw`Vytkněte pod odmocninou nejrychleji rostoucí členy $4^n$ a $5^n$. Zbylý zlomek je omezený mezi dvěma kladnými konstantami a jeho $n$-tá odmocnina jde k $1$ (dva strážníci).`,
  tags: ['n-tá odmocnina', 'vytknutí dominantního členu', 'dva strážníci', 'omezená posloupnost'],
  steps: [
    { t: 'Smysl výrazu', b: String.raw`Členy $\sin(2^n)$ a $\cos(n!)$ nemají limitu, jsou ale omezené: $|\sin(2^n)|\le1$, $|\cos(n!)|\le1$.
Proto čitatel $\ge 4^n-3^n>0$ a jmenovatel $\ge5^n-4^n>0$; zlomek pod odmocninou je kladný a odmocnina má smysl pro každé $n$.` },
    { t: 'Vytknutí dominantních členů', b: String.raw`Podle růstové škály je v čitateli nejrychlejší $4^n$, ve jmenovateli $5^n$:
$$\sqrt[n]{\frac{4^n+3^n\sin(2^n)}{5^n+4^n\cos(n!)}}=\frac{4}{5}\cdot\sqrt[n]{b_n},\qquad b_n=\frac{1+\left(\frac34\right)^n\sin(2^n)}{1+\left(\frac45\right)^n\cos(n!)}.$$
Pozor: na $b_n$ nelze přímo použít aritmetiku limit pro odmocninu „$\sqrt[n]{\ }$“ – index odmocniny se mění s $n$. Proto $b_n$ odhadneme.` },
    { t: 'Odhad zlomku $b_n$', b: String.raw`Pro $n\ge4$ je $\left(\frac34\right)^n\le\frac12$ i $\left(\frac45\right)^n\le\left(\frac45\right)^4<\frac12$. Díky omezenosti sinu a kosinu
$$\frac{1-\frac12}{1+\frac12}\le b_n\le\frac{1+\frac12}{1-\frac12},\qquad\text{tj.}\qquad \frac13\le b_n\le 3\quad(n\ge4).$$
Odmocnina je rostoucí funkce, tedy $\sqrt[n]{1/3}\le\sqrt[n]{b_n}\le\sqrt[n]{3}$.` },
    { t: 'Dva strážníci', b: String.raw`Známá limita: $\lim\limits_{n\to\infty}\sqrt[n]{a}=1$ pro každé $a>0$. Obě meze tedy jdou k $1$ a podle <b>věty o dvou strážnících</b> je $\lim\sqrt[n]{b_n}=1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{n\to\infty}\sqrt[n]{\frac{4^n+3^n\sin(2^n)}{5^n+4^n\cos(n!)}}=\frac45\cdot1=\frac45.$$` },
  ],
  graphs: [{
    title: 'Členy $a_n$ (n ≤ 18) a odhady $\\frac45\\sqrt[n]{1/3}$, $\\frac45\\sqrt[n]{3}$',
    x: [0, 61], y: [0.5, 1.1],
    seq: { a: n => Math.pow((Math.pow(4, n) + Math.pow(3, n) * sin(Math.pow(2, n))) / (Math.pow(5, n) + Math.pow(4, n) * cos(fact(n))), 1 / n), from: 1, to: 18, label: '$a_n$' },
    fns: [
      { f: x => 0.8 * Math.pow(3, 1 / x), label: '$\\frac45\\sqrt[n]{3}$', plain: 'horní odhad', dash: true, color: 1, domain: [4, 61] },
      { f: x => 0.8 * Math.pow(3, -1 / x), label: '$\\frac45\\sqrt[n]{1/3}$', plain: 'dolní odhad', dash: true, color: 2, domain: [4, 61] },
    ],
    hlines: [{ y: 0.8, label: 'L = 4/5' }],
    note: 'Členy jsou vykresleny jen do $n=18$ – pro větší $n$ už nelze $\\cos(n!)$ v dvojnásobné přesnosti spočítat přesně. Čárkovaně strážníci platní pro $n\\ge4$.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu funkce
$$\lim_{x\to0}\frac{\sqrt[3]{1+\operatorname{arctg}3x}-\sqrt[3]{1-\arcsin 2x}}{\sqrt[4]{1-\arcsin 4x}-\sqrt[4]{1+\operatorname{arctg}5x}}.$$`,
  answer: String.raw`$-\dfrac{20}{27}$`,
  hint: String.raw`Odečtěte a přičtěte $1$ v čitateli i jmenovateli, vydělte vše $x$ a použijte známou limitu $\lim_{y\to0}\frac{(1+y)^\alpha-1}{y}=\alpha$ spolu s $\frac{\operatorname{arctg}y}{y}\to1$, $\frac{\arcsin y}{y}\to1$.`,
  tags: ['známé limity', 'VOLSF', 'aritmetika limit', '(1+y)^α'],
  steps: [
    { t: 'Typ limity a plán', b: String.raw`Pro $x\to0$ jdou obě odmocniny v čitateli i ve jmenovateli k $1$, jde o typ $\frac00$.
Rozdíly rozdělíme na „odmocnina minus jedna“ a každý člen vydělíme $x$:
$$\frac{\left(\sqrt[3]{1+\operatorname{arctg}3x}-1\right)-\left(\sqrt[3]{1-\arcsin 2x}-1\right)}{\left(\sqrt[4]{1-\arcsin 4x}-1\right)-\left(\sqrt[4]{1+\operatorname{arctg}5x}-1\right)}=\frac{\frac{\sqrt[3]{1+\operatorname{arctg}3x}-1}{x}-\frac{\sqrt[3]{1-\arcsin 2x}-1}{x}}{\frac{\sqrt[4]{1-\arcsin 4x}-1}{x}-\frac{\sqrt[4]{1+\operatorname{arctg}5x}-1}{x}}.$$` },
    { t: 'Pomocná známá limita', b: String.raw`$$\lim_{y\to0}\frac{(1+y)^\alpha-1}{y}=\alpha\qquad(\alpha\in\mathbb R).$$
(Plyne např. z $(1+y)^\alpha-1=e^{\alpha\ln(1+y)}-1$ a známých limit $\frac{e^z-1}{z}\to1$, $\frac{\ln(1+y)}{y}\to1$.)` },
    { t: 'První člen čitatele (VOLSF)', b: String.raw`Pro $x\ne0$ je $u=\operatorname{arctg}3x\ne0$ (arctg je prostá a $\operatorname{arctg}0=0$), takže lze psát
$$\frac{\sqrt[3]{1+\operatorname{arctg}3x}-1}{x}=\frac{(1+u)^{1/3}-1}{u}\cdot\frac{\operatorname{arctg}3x}{3x}\cdot3\;\xrightarrow{x\to0}\;\frac13\cdot1\cdot3=1.$$
Použili jsme <b>VOLSF</b>: vnitřní funkce $u(x)\to0$ a na prstencovém okolí nuly nenabývá hodnoty $0$; vnější limita je $\frac13$.` },
    { t: 'Ostatní členy stejným postupem', b: String.raw`<ul>
<li>$\dfrac{\sqrt[3]{1-\arcsin2x}-1}{x}=\dfrac{(1+v)^{1/3}-1}{v}\cdot\dfrac{\arcsin2x}{2x}\cdot(-2)\to\frac13\cdot1\cdot(-2)=-\frac23$, kde $v=-\arcsin2x\ne0$ pro $x\ne0$.</li>
<li>$\dfrac{\sqrt[4]{1-\arcsin4x}-1}{x}\to\frac14\cdot(-4)=-1$.</li>
<li>$\dfrac{\sqrt[4]{1+\operatorname{arctg}5x}-1}{x}\to\frac14\cdot5=\frac54$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Čitatel (po vydělení $x$) $\to 1-\left(-\frac23\right)=\frac53$, jmenovatel $\to -1-\frac54=-\frac94\neq0$. Z aritmetiky limit
$$\lim_{x\to0}\frac{\sqrt[3]{1+\operatorname{arctg}3x}-\sqrt[3]{1-\arcsin 2x}}{\sqrt[4]{1-\arcsin 4x}-\sqrt[4]{1+\operatorname{arctg}5x}}=\frac{5/3}{-9/4}=-\frac{20}{27}.$$` },
  ],
  graphs: [{
    title: 'Graf zlomku v okolí nuly',
    x: [-0.25, 0.21], y: [-1.2, -0.4],
    fns: [{ f: x => (cbrt(1 + arctg(3 * x)) - cbrt(1 - arcsin(2 * x))) / (Math.pow(1 - arcsin(4 * x), 0.25) - Math.pow(1 + arctg(5 * x), 0.25)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: -20 / 27, label: 'L = −20/27' }],
    points: [{ x: 0, y: -20 / 27, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\sin x+\cos x+|\sin x-\cos x|$$
ve všech bodech, kde existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. $f'(x)=2\cos x$ pro $x\in\left(\frac\pi4,\frac{5\pi}4\right)+2k\pi$, $f'(x)=-2\sin x$ pro $x\in\left(\frac{5\pi}4,\frac{9\pi}4\right)+2k\pi$. V bodech $\frac\pi4+2k\pi$: $f'_+=\sqrt2$, $f'_-=-\sqrt2$; v bodech $\frac{5\pi}4+2k\pi$: $f'_-=-\sqrt2$, $f'_+=\sqrt2$ ($k\in\mathbb Z$). Oboustranná derivace v bodech $\frac\pi4+k\pi$ neexistuje.`,
  hint: String.raw`Platí $a+b+|a-b|=2\max\{a,b\}$. Zjistěte, kde $\sin x\ge\cos x$, a v bodech $\sin x=\cos x$ spočtěte jednostranné derivace.`,
  tags: ['absolutní hodnota', 'jednostranné derivace', 'věta o limitě derivace', 'goniometrické funkce'],
  steps: [
    { t: 'Odstranění absolutní hodnoty', b: String.raw`Pro reálná $a,b$ platí $a+b+|a-b|=2\max\{a,b\}$, tedy $f(x)=2\max\{\sin x,\cos x\}$.
Rovnost $\sin x=\cos x$ nastává právě pro $x=\frac\pi4+k\pi$. Na intervalu $\left[\frac\pi4,\frac{5\pi}4\right]$ je $\sin x\ge\cos x$, na $\left[\frac{5\pi}4,\frac{9\pi}4\right]$ je $\cos x\ge\sin x$ (a vše je $2\pi$-periodické):
$$f(x)=\begin{cases}2\sin x, & x\in\left[\frac\pi4,\frac{5\pi}4\right]+2k\pi,\\ 2\cos x, & x\in\left[\frac{5\pi}4,\frac{9\pi}4\right]+2k\pi.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`$f$ je součtem a složením spojitých funkcí ($\sin$, $\cos$, $|\cdot|$), proto je <b>spojitá na celém $\mathbb R$</b> (tedy i jednostranně spojitá v každém bodě).` },
    { t: 'Derivace mimo body $\\frac\\pi4+k\\pi$', b: String.raw`Na otevřených intervalech je $f$ rovna jediné hladké funkci:
$$f'(x)=\begin{cases}2\cos x, & x\in\left(\frac\pi4,\frac{5\pi}4\right)+2k\pi,\\ -2\sin x, & x\in\left(\frac{5\pi}4,\frac{9\pi}4\right)+2k\pi.\end{cases}$$` },
    { t: 'Jednostranné derivace v bodech $\\frac\\pi4+k\\pi$', b: String.raw`$f$ je v těchto bodech spojitá a $f'$ má jednostranné limity, proto podle <b>věty o limitě derivace</b> je jednostranná derivace rovna jednostranné limitě $f'$:
<ul>
<li>$x_0=\frac\pi4+2k\pi$: $f'_+(x_0)=\lim\limits_{x\to x_0^+}2\cos x=2\cdot\frac{\sqrt2}2=\sqrt2$, $\;f'_-(x_0)=\lim\limits_{x\to x_0^-}(-2\sin x)=-\sqrt2$.</li>
<li>$x_0=\frac{5\pi}4+2k\pi$: $f'_-(x_0)=\lim\limits_{x\to x_0^-}2\cos x=-\sqrt2$, $\;f'_+(x_0)=\lim\limits_{x\to x_0^+}(-2\sin x)=\sqrt2$.</li>
</ul>
Jednostranné derivace se liší, tedy oboustranná derivace v bodech $\frac\pi4+k\pi$ <b>neexistuje</b> (graf tam má „zlom“).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=2\\max\\{\\sin x,\\cos x\\}$ a $f\'$',
    x: [-3.5, 7], y: [-2.5, 2.5],
    fns: [
      { f: x => sin(x) + cos(x) + abs(sin(x) - cos(x)), label: '$f(x)$', plain: 'f' },
      { f: x => (sin(x) >= cos(x) ? 2 * cos(x) : -2 * sin(x)), label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [
      { x: -3 * PI / 4, y: -Math.SQRT2, label: '−3π/4' },
      { x: PI / 4, y: Math.SQRT2, label: 'π/4' },
      { x: 5 * PI / 4, y: -Math.SQRT2, label: '5π/4' },
      { x: 9 * PI / 4, y: Math.SQRT2, label: '9π/4' },
    ],
    note: 'V bodech $\\frac\\pi4+k\\pi$ má $f$ zlom a $f\'$ skok ($\\pm\\sqrt2$).',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$h(x)=\begin{cases}x\exp\left(-\left|\frac{x+1}{x}\right|\right), & x\in\mathbb R\setminus\{0\},\\ 0, & x=0.\end{cases}$$`,
  answer: String.raw`$D_h=\mathbb R$, $h$ spojitá, ani sudá ani lichá, $h(x)=0\iff x=0$. Ryze rostoucí na $\mathbb R$, bez extrémů, $H_h=\mathbb R$. $h'(0)=0$, v $-1$: $h'_-(-1)=0$, $h'_+(-1)=2$ (zlom). Konkávní na $(-\infty,-1]$ a na $[-1,0]$, konvexní na $[0,\infty)$, inflexe v $0$. Asymptota $y=\frac{x-1}{e}$ v $+\infty$ i v $-\infty$.`,
  hint: String.raw`Rozdělte $\mathbb R$ podle znaménka $\frac{x+1}{x}$: na $(-\infty,-1]\cup(0,\infty)$ je $h=xe^{-1-1/x}$, na $(-1,0)$ je $h=xe^{1+1/x}$. V bodech $-1$ a $0$ počítejte jednostranné derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'exponenciála', 'jednostranné derivace', 'šikmá asymptota'],
  steps: [
    { t: '1. Definiční obor, rozepsání, spojitost', b: String.raw`$D_h=\mathbb R$. Výraz $\frac{x+1}{x}$ je nezáporný pro $x\in(-\infty,-1]\cup(0,\infty)$ a záporný na $(-1,0)$, proto
$$h(x)=\begin{cases}x\,e^{-1-\frac1x}, & x\in(-\infty,-1]\cup(0,\infty),\\ x\,e^{1+\frac1x}, & x\in(-1,0),\\ 0, & x=0.\end{cases}$$
Pro $x\ne0$ je $h$ spojitá (složení spojitých funkcí; v $-1$ dávají oba předpisy $-1$). V nule: pro $x\to0^+$ je $-1-\frac1x\to-\infty$, tedy $e^{-1-1/x}\to0$ (VOLSF, $\lim_{y\to-\infty}e^y=0$), a $h(x)\to0$; pro $x\to0^-$ je $1+\frac1x\to-\infty$ a opět $h(x)\to0=h(0)$. <b>$h$ je spojitá na $\mathbb R$.</b>
$h$ má znaménko $x$, jediný nulový bod je $0$. $h(1)=e^{-2}$, $h(-1)=-1$, takže $h$ není sudá ani lichá; periodická také není.` },
    { t: '2. Limity v krajních bodech', b: String.raw`Pro $|x|>1$ platí první předpis a $-1-\frac1x\to-1$, proto
$$\lim_{x\to\pm\infty}h(x)=\lim_{x\to\pm\infty}x\cdot e^{-1-\frac1x}=\pm\infty\cdot e^{-1}=\pm\infty.$$` },
    { t: '3. První derivace a monotonie', b: String.raw`<ul>
<li>$x\in(-\infty,-1)\cup(0,\infty)$: $\;h'(x)=e^{-1-\frac1x}\left(1+x\cdot\frac1{x^2}\right)=e^{-1-\frac1x}\cdot\dfrac{x+1}{x}>0$, protože $\frac{x+1}x>0$.</li>
<li>$x\in(-1,0)$: $\;h'(x)=e^{1+\frac1x}\left(1-\frac1x\right)=e^{1+\frac1x}\cdot\dfrac{x-1}{x}>0$, protože $x-1<0$ i $x<0$.</li>
</ul>
Tedy $h'>0$ na $\mathbb R\setminus\{-1,0\}$ a $h$ je spojitá, proto je <b>$h$ ryze rostoucí na celém $\mathbb R$</b>. Lokální ani globální extrémy neexistují.` },
    { t: '4. Derivace v bodech $-1$ a $0$', b: String.raw`$h$ je spojitá, takže jednostranné derivace jsou limitami $h'$ (věta o limitě derivace):
$$h'_-(-1)=\lim_{x\to-1^-}e^{-1-\frac1x}\frac{x+1}{x}=e^0\cdot\frac{0}{-1}=0,\qquad h'_+(-1)=\lim_{x\to-1^+}e^{1+\frac1x}\frac{x-1}{x}=e^0\cdot\frac{-2}{-1}=2.$$
V $-1$ derivace neexistuje (zlom). V nule z definice:
$$h'_+(0)=\lim_{x\to0^+}\frac{h(x)}{x}=\lim_{x\to0^+}e^{-1-\frac1x}=0,\qquad h'_-(0)=\lim_{x\to0^-}e^{1+\frac1x}=0,$$
tedy $h'(0)=0$ – graf má v počátku vodorovnou tečnu, přestože $h$ je rostoucí.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Derivováním dostaneme
$$h''(x)=\frac{e^{-1-\frac1x}}{x^3}\ \text{ na }(-\infty,-1)\cup(0,\infty),\qquad h''(x)=\frac{e^{1+\frac1x}}{x^3}\ \text{ na }(-1,0).$$
(Např. $\left(e^{-1-\frac1x}(1+\tfrac1x)\right)'=e^{-1-\frac1x}\tfrac1{x^2}(1+\tfrac1x)-e^{-1-\frac1x}\tfrac1{x^2}=\tfrac{e^{-1-1/x}}{x^3}$.) Znaménko $h''$ je znaménko $x$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$h''$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$h$</td><td>konkávní</td><td>konkávní</td><td>konvexní</td></tr></table>
$h$ je konkávní na $(-\infty,-1]$ a na $[-1,0]$ (ne však na celém $(-\infty,0]$ – v $-1$ derivace „skočí nahoru“ z $0$ na $2$). V bodě $0$ existuje $h'(0)=0$ a mění se konkávnost na konvexitu: <b>inflexní bod $0$</b>.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou ($h$ je spojitá na $\mathbb R$). Pro $x\to\pm\infty$:
$$k=\lim\frac{h(x)}{x}=\lim e^{-1-\frac1x}=e^{-1},\qquad q=\lim\left(h(x)-\frac xe\right)=\frac1e\lim_{x\to\pm\infty}\frac{e^{-1/x}-1}{1/x}=\frac1e\cdot(-1)=-\frac1e,$$
kde jsme použili známou limitu $\frac{e^y-1}{y}\to1$ s $y=-\frac1x\to0$ (VOLSF, $y\neq0$). Asymptota v $+\infty$ i v $-\infty$: $\;y=\dfrac{x-1}{e}$.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$h$ je spojitá a ryze rostoucí s limitami $-\infty$ a $+\infty$, proto $H_h=\mathbb R$. Graf viz níže (druhý graf zvětšuje okolí bodů $-1$ a $0$).` },
  ],
  graphs: [
    {
      title: 'Graf $h(x)=x\\,e^{-|(x+1)/x|}$',
      x: [-7, 7], y: [-3, 2.5],
      fns: [{ f: x => (x === 0 ? 0 : x * Math.exp(-Math.abs((x + 1) / x))), label: '$h(x)$', plain: 'h' }],
      asymptotes: [{ k: 1 / E, q: -1 / E }],
      points: [{ x: -1, y: -1, label: 'zlom' }, { x: 0, y: 0, label: 'inflexe' }],
    },
    {
      title: 'Detail okolí bodů $-1$ a $0$',
      x: [-1.6, 1.2], y: [-1.3, 0.3],
      fns: [{ f: x => (x === 0 ? 0 : x * Math.exp(-Math.abs((x + 1) / x))), label: '$h(x)$', plain: 'h' }],
      points: [{ x: -1, y: -1, label: "h'₋=0, h'₊=2" }, { x: 0, y: 0, label: "h'(0)=0" }],
    },
  ],
},
]);
