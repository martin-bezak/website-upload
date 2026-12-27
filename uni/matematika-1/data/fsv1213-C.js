addSource({ id: 'fsv1213-C', name: 'Bárta – ZS 2012/13, verze C (29. 1. 2013)', lecturer: 'Bárta', year: '2012/13', file: 'Písemky_KubaCermak.pdf, s. 151–153' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\left(1+\frac{\operatorname{arctg} n}{n}\right)^{\left(\sqrt{n+1}-\sqrt[3]{n+2}\right)\ln^2 n}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Přepište mocninu jako $\exp(\dots)$. V exponentu nahraďte $\ln\!\left(1+\frac{\operatorname{arctg} n}{n}\right)$ pomocí známé limity $\frac{\ln(1+y)}{y}\to1$ (Heine) a porovnejte $\sqrt n\ln^2 n$ s $n$.`,
  tags: ['typ 1^∞', 'Heineho věta', 'známé limity', 'růstová škála', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Základ je kladný, proto
$$a_n=\exp\big(b_n\big),\qquad b_n=\left(\sqrt{n+1}-\sqrt[3]{n+2}\right)\ln^2 n\cdot\ln\!\left(1+\frac{\operatorname{arctg} n}{n}\right).$$
Základ $\to1$ (protože $\operatorname{arctg} n\to\frac\pi2$ je omezené a $\frac1n\to0$) a exponent $\to\infty$ – typ $1^\infty$. Stačí spočítat $\lim b_n$.` },
    { t: 'Logaritmus – Heineho věta', b: String.raw`Označme $y_n=\dfrac{\operatorname{arctg} n}{n}$. Platí $y_n\to0$ a $y_n\neq0$ (neboť $\operatorname{arctg} n>0$ pro $n\ge1$). Ze známé limity $\lim_{y\to0}\frac{\ln(1+y)}{y}=1$ a <b>Heineho věty</b> plyne
$$\lim_{n\to\infty}\frac{\ln(1+y_n)}{y_n}=1.$$
Proto přepíšeme
$$b_n=\frac{\ln(1+y_n)}{y_n}\cdot\operatorname{arctg} n\cdot\frac{\sqrt{n+1}-\sqrt[3]{n+2}}{\sqrt n}\cdot\frac{\ln^2 n}{\sqrt n}.$$
(Použili jsme $\frac1n=\frac{1}{\sqrt n}\cdot\frac{1}{\sqrt n}$.)` },
    { t: 'Rozdíl odmocnin', b: String.raw`Vytkneme $\sqrt n$:
$$\frac{\sqrt{n+1}-\sqrt[3]{n+2}}{\sqrt n}=\sqrt{1+\tfrac1n}-\frac{\sqrt[3]{n+2}}{\sqrt n}=\sqrt{1+\tfrac1n}-n^{-1/6}\sqrt[3]{1+\tfrac2n}\;\longrightarrow\;1-0\cdot1=1,$$
neboť $n^{-1/6}\to0$ a odmocniny jsou spojité v bodě $1$.` },
    { t: 'Růstová škála', b: String.raw`Podle růstové škály ($\ln^a n\ll n^b$ pro $a,b>0$) je $\displaystyle\lim_{n\to\infty}\frac{\ln^2 n}{\sqrt n}=0$. Dále $\operatorname{arctg} n\to\frac\pi2$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (všechny limity jsou vlastní):
$$\lim b_n=1\cdot\frac\pi2\cdot1\cdot0=0.$$
Funkce $\exp$ je spojitá v bodě $0$, proto
$$\lim_{n\to\infty}a_n=e^0=1.$$
Pozn.: konvergence je velmi pomalá (např. $a_{10^8}\approx1{,}05$), protože $\frac{\ln^2 n}{\sqrt n}$ klesá k nule pomalu.` },
  ],
  graphs: [{
    title: 'Členy $a_n$ (pomalá konvergence k 1)',
    x: [0, 1001], y: [0, 7],
    seq: { a: n => Math.pow(1 + arctg(n) / n, (Math.sqrt(n + 1) - cbrt(n + 2)) * Math.pow(Math.log(n), 2)), from: 1, to: 1000, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }, {
    title: '$a_n$ v závislosti na $t=\\log_{10} n$',
    x: [0, 16], y: [0, 7],
    fns: [{ f: t => { const n = Math.pow(10, t); return Math.exp((Math.sqrt(n + 1) - cbrt(n + 2)) * Math.pow(Math.log(n), 2) * Math.log1p(arctg(n) / n)); }, label: '$a_{10^t}$', plain: 'a(10^t)' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    note: 'Logaritmická osa n: posloupnost nejprve roste (maximum ≈ 6,17 kolem n ≈ 200), pak pomalu klesá k 1.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to1}\left[\operatorname{tg}\left(\frac{\pi x}{2}\right)\right]\cdot\ln\left(\frac{\sqrt{x+3}+1}{5-x-\sqrt x}\right)$$
($[z]$ značí celou část $z$)`,
  answer: String.raw`$-\dfrac{7}{6\pi}$`,
  hint: String.raw`Celou část odhadněte $t-1<[t]\le t$; rozdíl $[t]-t$ je omezený a násobí se něčím, co jde k nule. Pak spočtěte $\lim\operatorname{tg}\frac{\pi x}2\cdot\ln(\dots)$ pomocí $\cos\frac{\pi x}{2}=\sin\frac{\pi(1-x)}{2}$ a známých limit.`,
  tags: ['celá část', 'VOLSF', 'známé limity', 'omezená krát nulová', 'rozšíření odmocnin'],
  steps: [
    { t: 'Rozbor', b: String.raw`Označme $t(x)=\operatorname{tg}\frac{\pi x}{2}$ a $L(x)=\ln g(x)$, kde $g(x)=\dfrac{\sqrt{x+3}+1}{5-x-\sqrt x}$. Pro $x\to1$ je $g(x)\to\frac{2+1}{5-1-1}=1$, tedy $L(x)\to0$, zatímco $t(x)\to+\infty$ zleva a $t(x)\to-\infty$ zprava. Jde o typ „$0\cdot\infty$“.
Nejprve se zbavíme celé části: $[t]=t+([t]-t)$, kde $-1<[t]-t\le0$. Tedy
$$[t(x)]\,L(x)=t(x)\,L(x)+\big([t(x)]-t(x)\big)L(x).$$
Druhý sčítanec je součin omezené funkce a funkce s limitou $0$, má tedy limitu $0$. Stačí spočítat $\lim_{x\to1}t(x)L(x)$.` },
    { t: 'Úprava tangenty', b: String.raw`Protože $\cos\frac{\pi x}{2}=\sin\left(\frac\pi2-\frac{\pi x}2\right)=\sin\frac{\pi(1-x)}{2}$, je pro $x\neq1$ blízko $1$
$$t(x)\,L(x)=\sin\frac{\pi x}{2}\cdot\frac{\frac{\pi(1-x)}{2}}{\sin\frac{\pi(1-x)}{2}}\cdot\frac{2}{\pi}\cdot\frac{L(x)}{1-x}.$$
<ul><li>$\sin\frac{\pi x}{2}\to\sin\frac\pi2=1$ (spojitost).</li>
<li>$\frac{\frac{\pi(1-x)}{2}}{\sin\frac{\pi(1-x)}{2}}\to1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{y}{\sin y}=1$, vnitřní $y=\frac{\pi(1-x)}2\to0$ a $y\neq0$ pro $x\neq1$.</li></ul>` },
    { t: 'Výraz $g(x)-1$', b: String.raw`$$g(x)-1=\frac{\sqrt{x+3}+1-5+x+\sqrt x}{5-x-\sqrt x}=\frac{(\sqrt{x+3}-2)+(x-1)+(\sqrt x-1)}{5-x-\sqrt x}.$$
Rozšířením $\sqrt{x+3}-2=\frac{x-1}{\sqrt{x+3}+2}$ a $\sqrt x-1=\frac{x-1}{\sqrt x+1}$ dostaneme
$$g(x)-1=(x-1)\cdot\underbrace{\frac{\frac{1}{\sqrt{x+3}+2}+1+\frac{1}{\sqrt x+1}}{5-x-\sqrt x}}_{=:K(x)},\qquad K(x)\to\frac{\frac14+1+\frac12}{3}=\frac{7}{12}.$$
Zejména $K(x)>0$ blízko $1$, takže $g(x)\neq1$ pro $x\neq1$ blízko $1$.` },
    { t: 'Logaritmus – VOLSF', b: String.raw`$$\frac{L(x)}{1-x}=-\frac{\ln g(x)}{g(x)-1}\cdot\frac{g(x)-1}{x-1}=-\frac{\ln g(x)}{g(x)-1}\cdot K(x).$$
Podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $g(x)\to1$ a $g(x)\neq1$ na prstencovém okolí bodu $1$ (krok 3). Tedy $\frac{\ln g(x)}{g(x)-1}\to1$ a $\frac{L(x)}{1-x}\to-\frac7{12}$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{x\to1}t(x)L(x)=1\cdot1\cdot\frac2\pi\cdot\left(-\frac7{12}\right)=-\frac{7}{6\pi},$$
a podle kroku 1
$$\lim_{x\to1}\left[\operatorname{tg}\frac{\pi x}{2}\right]\ln g(x)=-\frac{7}{6\pi}+0=-\frac{7}{6\pi}\approx-0{,}371.$$
Obě jednostranné limity vyšly stejně (výpočet nerozlišoval stranu), proto limita existuje.` },
  ],
  note: 'Ručně psané řešení ve zdroji dospívá ke stejnému výsledku $-\\frac{7}{6\\pi}$ (přes dva strážníky a l\'Hospitala).',
  graphs: [{
    title: 'Graf $h(x)=[\\operatorname{tg}(\\pi x/2)]\\ln g(x)$ u bodu 1',
    x: [0.85, 1.15], y: [-0.6, -0.15],
    fns: [{ f: x => floor(tg(PI * x / 2)) * ln((sqrt(x + 3) + 1) / (5 - x - sqrt(x))), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: -7 / (6 * PI), label: 'L = −7/(6π)' }],
    points: [{ x: 1, y: -7 / (6 * PI), open: true }],
    note: 'Celá část způsobuje skoky, které se u bodu 1 zhušťují, ale jejich velikost jde k nule.',
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\begin{cases}4\sin(x^2) & \text{pro } x\in(-2,0)\\[2pt] \dfrac{x^2}{x+1} & \text{pro } x\in\mathbb R\setminus(-2,0)\end{cases}$$`,
  answer: String.raw`$D_g=\mathbb R$. $g$ je spojitá na $\mathbb R\setminus\{-2\}$; v $-2$ je spojitá jen zleva ($g(-2)=-4$, $\lim_{x\to-2^+}g=4\sin4$). $g'(x)=8x\cos(x^2)$ na $(-2,0)$, $g'(x)=\frac{x(x+2)}{(x+1)^2}$ na $(-\infty,-2)\cup(0,\infty)$, $g'(0)=0$, $g'_-(-2)=0$, $g'_+(-2)=+\infty$, $g'(-2)$ neexistuje.`,
  hint: String.raw`Bod $-1$ (kde by byl jmenovatel nulový) leží v $(-2,0)$, tam se lomená funkce nepoužívá. Problémové jsou jen body $-2$ a $0$ – porovnejte jednostranné limity a spočtěte jednostranné derivace.`,
  tags: ['po částech zadaná funkce', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Definiční obor a spojitost mimo body napojení', b: String.raw`Výraz $\frac{x^2}{x+1}$ není definován jen pro $x=-1$, ale $-1\in(-2,0)$, kde platí první předpis. Tedy $D_g=\mathbb R$.
Na otevřených intervalech $(-\infty,-2)$, $(-2,0)$, $(0,\infty)$ je $g$ dána elementární funkcí, která je tam spojitá a diferencovatelná.` },
    { t: 'Spojitost v bodech $0$ a $-2$', b: String.raw`<b>Bod 0:</b> $g(0)=\frac{0}{1}=0$, $\lim_{x\to0^-}4\sin(x^2)=0$, $\lim_{x\to0^+}\frac{x^2}{x+1}=0$. $g$ je spojitá v $0$.<br>
<b>Bod −2:</b> $g(-2)=\frac{4}{-1}=-4=\lim_{x\to-2^-}\frac{x^2}{x+1}$, ale $\lim_{x\to-2^+}4\sin(x^2)=4\sin4\approx-3{,}03\neq-4$ (je $\sin 4>-1$). $g$ je v $-2$ spojitá zleva, ale <b>není spojitá</b>.` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`$$g'(x)=8x\cos(x^2)\quad\text{pro }x\in(-2,0),\qquad g'(x)=\frac{2x(x+1)-x^2}{(x+1)^2}=\frac{x(x+2)}{(x+1)^2}\quad\text{pro }x<-2\text{ nebo }x>0.$$` },
    { t: 'Derivace v bodě 0', b: String.raw`Z definice:
$$g'_-(0)=\lim_{h\to0^-}\frac{4\sin(h^2)-0}{h}=\lim_{h\to0^-}4h\cdot\frac{\sin(h^2)}{h^2}=0\cdot1=0,$$
(známá limita $\frac{\sin y}{y}\to1$ a VOLSF, $h^2\neq0$),
$$g'_+(0)=\lim_{h\to0^+}\frac{\frac{h^2}{h+1}}{h}=\lim_{h\to0^+}\frac{h}{h+1}=0.$$
Tedy $g'(0)=0$.` },
    { t: 'Derivace v bodě −2', b: String.raw`Zleva platí v okolí $(-\infty,-2]$ předpis $\frac{x^2}{x+1}$ včetně bodu $-2$, proto
$$g'_-(-2)=\frac{(-2)\cdot0}{(-1)^2}=0.$$
Zprava (funkce není zprava spojitá):
$$g'_+(-2)=\lim_{h\to0^+}\frac{4\sin\big((-2+h)^2\big)-(-4)}{h}=\frac{4\sin4+4}{0^+}=+\infty,$$
neboť čitatel $\to4(\sin4+1)\approx0{,}97>0$. Derivace $g'(-2)$ tedy neexistuje (už proto, že $g$ není v $-2$ spojitá).` },
    { t: 'Závěr', b: String.raw`$g$ je spojitá na $\mathbb R\setminus\{-2\}$, v $-2$ jen zleva. $g'$ existuje všude kromě $-2$: $g'(x)=8x\cos(x^2)$ na $(-2,0)$, $g'(x)=\frac{x(x+2)}{(x+1)^2}$ na $(-\infty,-2)\cup(0,\infty)$, $g'(0)=0$. V $-2$: $g'_-(-2)=0$, $g'_+(-2)=+\infty$.` },
  ],
  graphs: [{
    title: 'Graf funkce $g$',
    x: [-4.5, 2.5], y: [-7, 3],
    fns: [{ f: x => (x > -2 && x < 0) ? 4 * sin(x * x) : x * x / (x + 1), label: '$g(x)$', plain: 'g' }],
    points: [
      { x: -2, y: -4, label: 'g(−2) = −4' }, { x: -2, y: 4 * sin(4), open: true },
      { x: 0, y: 0, label: "g'(0)=0" },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = limita zprava $4\\sin 4$.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=|x|\cdot\frac{x^2-1}{x^2+1}.$$`,
  answer: String.raw`$D_f=\mathbb R$, sudá, nulové body $0,\pm1$. Pro $x_0=\sqrt{\sqrt5-2}\approx0{,}486$: klesající na $(-\infty,-x_0]$ a $[0,x_0]$, rostoucí na $[-x_0,0]$ a $[x_0,\infty)$. Globální minima v $\pm x_0$ s hodnotou $\frac{1-\sqrt5}{2}\sqrt{\sqrt5-2}\approx-0{,}300$, ostré lokální maximum v $0$ ($f'_\pm(0)=\mp1$, hrot). Konvexní na $[-\sqrt3,0]$ a $[0,\sqrt3]$, konkávní na $(-\infty,-\sqrt3]$ a $[\sqrt3,\infty)$, inflexe $\pm\sqrt3$ ($f=\frac{\sqrt3}{2}$). Asymptoty $y=x$ v $+\infty$, $y=-x$ v $-\infty$. $H_f=\left[\frac{1-\sqrt5}{2}\sqrt{\sqrt5-2},\infty\right)$.`,
  hint: String.raw`Funkce je sudá – stačí vyšetřit $x\ge0$, kde $f(x)=\frac{x^3-x}{x^2+1}=x-\frac{2x}{x^2+1}$. V nule spočtěte jednostranné derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'sudá funkce', 'šikmá asymptota', 'hrot'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R$ (jmenovatel $x^2+1>0$), $f$ je spojitá. $f(-x)=f(x)$, funkce je <b>sudá</b> – vyšetříme $x\ge0$ a výsledky zrcadlíme. Pro $x\ge0$:
$$f(x)=\frac{x(x^2-1)}{x^2+1}=x-\frac{2x}{x^2+1}.$$
Nulové body: $0,\pm1$; $f<0$ na $(-1,0)\cup(0,1)$, $f>0$ pro $|x|>1$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$$\lim_{x\to+\infty}f(x)=\lim_{x\to+\infty}x\cdot\frac{1-\frac1{x^2}}{1+\frac1{x^2}}=+\infty,$$
ze sudosti také $\lim_{x\to-\infty}f(x)=+\infty$. Globální maximum neexistuje.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x>0$:
$$f'(x)=\frac{(3x^2-1)(x^2+1)-(x^3-x)\,2x}{(x^2+1)^2}=\frac{x^4+4x^2-1}{(x^2+1)^2}.$$
$x^4+4x^2-1=0\iff x^2=-2+\sqrt5$ (druhý kořen záporný), tj. $x_0=\sqrt{\sqrt5-2}\approx0{,}486$. Pro $0< x< x_0$ je $f'<0$, pro $x>x_0$ je $f'>0$.
Ze sudosti ($f'(-x)=-f'(x)$):
<table class="sign"><tr><th>interval</th><th>$(-\infty,-x_0)$</th><th>$(-x_0,0)$</th><th>$(0,x_0)$</th><th>$(x_0,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
Lokální (a globální) minima v $\pm x_0$: protože $x_0^2-1=\sqrt5-3$, $x_0^2+1=\sqrt5-1$,
$$f(\pm x_0)=x_0\cdot\frac{\sqrt5-3}{\sqrt5-1}=\frac{1-\sqrt5}{2}\sqrt{\sqrt5-2}\approx-0{,}300.$$
V bodě $0$ je ostré lokální maximum $f(0)=0$.` },
    { t: '4. Derivace v bodě 0', b: String.raw`Z definice:
$$f'_+(0)=\lim_{h\to0^+}\frac{h\frac{h^2-1}{h^2+1}}{h}=-1,\qquad f'_-(0)=\lim_{h\to0^-}\frac{-h\frac{h^2-1}{h^2+1}}{h}=+1.$$
$f'(0)$ neexistuje, graf má v počátku hrot (úhel).` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Pro $x>0$:
$$f''(x)=\frac{-4x(x^2-3)}{(x^2+1)^3},$$
tedy $f''>0$ na $(0,\sqrt3)$ a $f''<0$ na $(\sqrt3,\infty)$. Ze sudosti $f''(-x)=f''(x)$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-\sqrt3)$</th><th>$(-\sqrt3,0)$</th><th>$(0,\sqrt3)$</th><th>$(\sqrt3,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konvexní</td><td>konkávní</td></tr></table>
Na celém $[-\sqrt3,\sqrt3]$ konvexní není (v $0$ je hrot s lokálním maximem), konvexní je na $[-\sqrt3,0]$ a na $[0,\sqrt3]$ zvlášť. Inflexní body $\pm\sqrt3$, $f(\pm\sqrt3)=\sqrt3\cdot\frac{2}{4}=\frac{\sqrt3}{2}$.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou ($f$ spojitá na $\mathbb R$). Pro $x\to+\infty$: $\frac{f(x)}{x}\to1$ a $f(x)-x=-\frac{2x}{x^2+1}\to0$, tedy asymptota $y=x$. Ze sudosti v $-\infty$ asymptota $y=-x$. (Graf leží pod asymptotou, protože $-\frac{2x}{x^2+1}<0$ pro $x>0$.)` },
    { t: '7. Obor hodnot', b: String.raw`$f$ je spojitá, minimum je $f(\pm x_0)$ a $f\to+\infty$, proto
$$H_f=\left[\tfrac{1-\sqrt5}{2}\sqrt{\sqrt5-2},\;+\infty\right)\approx[-0{,}300;\infty).$$` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=|x|\\frac{x^2-1}{x^2+1}$',
    x: [-3, 3], y: [-0.8, 2.6],
    fns: [{ f: x => abs(x) * (x * x - 1) / (x * x + 1), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 1, q: 0 }, { k: -1, q: 0 }],
    points: [
      { x: Math.sqrt(Math.sqrt(5) - 2), y: (1 - Math.sqrt(5)) / 2 * Math.sqrt(Math.sqrt(5) - 2), label: 'min' },
      { x: -Math.sqrt(Math.sqrt(5) - 2), y: (1 - Math.sqrt(5)) / 2 * Math.sqrt(Math.sqrt(5) - 2), label: 'min' },
      { x: 0, y: 0, label: 'hrot, lok. max' },
      { x: Math.sqrt(3), y: Math.sqrt(3) / 2, label: 'inflexe' },
      { x: -Math.sqrt(3), y: Math.sqrt(3) / 2, label: 'inflexe' },
      { x: 1, y: 0 }, { x: -1, y: 0 },
    ],
  }],
},
]);
