addSource({ id: 'fsv1213-B', name: 'Bárta – ZS 2012/13, verze B (22. 1. 2013)', lecturer: 'Bárta', year: '2012/13', file: 'Písemky_KubaCermak.pdf, s. 149–150' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{(n+\sin n)^7-(n+\sqrt n)^7}{n^2\sqrt{n^7}+7}\cdot\operatorname{arctg}\frac1n.$$`,
  answer: String.raw`$-7$`,
  hint: String.raw`Rozdíl sedmých mocnin rozložte vzorcem $a^7-b^7=(a-b)(a^6+a^5b+\dots+b^6)$; v $a-b=\sin n-\sqrt n$ rozhoduje $\sqrt n$. Na $\operatorname{arctg}\frac1n$ použijte Heineho větu.`,
  tags: ['rozdíl mocnin', 'Heineho věta', 'známé limity', 'omezená krát nulová', 'aritmetika limit'],
  steps: [
    { t: 'Rozklad rozdílu sedmých mocnin', b: String.raw`Označme $a_n=n+\sin n$, $b_n=n+\sqrt n$. Čitatel je typu „$\infty-\infty$“. Použijeme
$$a^7-b^7=(a-b)\,S,\qquad S=\sum_{k=0}^{6}a^k b^{6-k},$$
kde $a_n-b_n=\sin n-\sqrt n$.` },
    { t: 'Vytknutí nejrychleji rostoucích členů', b: String.raw`Každý sčítanec $S$ vydělíme $n^6$:
$$\frac{S_n}{n^6}=\sum_{k=0}^{6}\left(1+\frac{\sin n}{n}\right)^{k}\left(1+\frac{1}{\sqrt n}\right)^{6-k}.$$
Dále $\sin n-\sqrt n=\sqrt n\left(\dfrac{\sin n}{\sqrt n}-1\right)$ a jmenovatel $n^2\sqrt{n^7}+7=n^{11/2}\left(1+7n^{-11/2}\right)$. Celkem
$$x_n=\left(\frac{\sin n}{\sqrt n}-1\right)\cdot\frac{S_n}{n^6}\cdot\frac{1}{1+7n^{-11/2}}\cdot\frac{n^{1/2}\,n^{6}}{n^{11/2}}\operatorname{arctg}\frac1n,$$
přičemž $\dfrac{n^{13/2}}{n^{11/2}}=n$.` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\sin n}{\sqrt n}\to0$ a $\dfrac{\sin n}{n}\to0$: omezená posloupnost ($|\sin n|\le1$) krát posloupnost jdoucí k nule.</li>
<li>Proto každý sčítanec v $\frac{S_n}{n^6}$ jde k $1^k\cdot1^{6-k}=1$ a $\frac{S_n}{n^6}\to7$ (aritmetika limit, 7 sčítanců).</li>
<li>$n\operatorname{arctg}\frac1n=\dfrac{\operatorname{arctg}\frac1n}{\frac1n}\to1$: podle <b>Heineho věty</b> ze známé limity $\lim_{y\to0}\frac{\operatorname{arctg}y}{y}=1$, neboť $y_n=\frac1n\to0$ a $y_n\ne0$.</li>
<li>$7n^{-11/2}\to0$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{n\to\infty}x_n=(0-1)\cdot7\cdot\frac{1}{1+0}\cdot1=-7.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $-7$',
    x: [0, 401], y: [-9, -5],
    seq: { a: n => { const a = 1 + Math.sin(n) / n, b = 1 + 1 / Math.sqrt(n); let S = 0; for (let k = 0; k <= 6; k++) S += Math.pow(a, k) * Math.pow(b, 6 - k); return (Math.sin(n) - Math.sqrt(n)) * S * Math.pow(n, 6) / (n * n * Math.sqrt(Math.pow(n, 7)) + 7) * arctg(1 / n); }, from: 1, to: 400, label: '$x_n$' },
    hlines: [{ y: -7, label: 'L = −7' }],
    note: 'Členy jsou počítány v rozloženém tvaru $(a-b)\\sum a^k b^{6-k}$, aby se neodečítala dvě obrovská čísla. Konvergence je pomalá (odchylka řádu $1/\\sqrt n$).',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0}\left(\frac{1+x^3}{1+x^2}\right)^{\frac{1}{\sqrt{x^2+1}-\cos^2x}}.$$`,
  answer: String.raw`$e^{-2/3}=\dfrac{1}{\sqrt[3]{e^2}}$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp(\dots)$. Logaritmus převeďte na $\frac{\ln y}{y-1}$, jmenovatel $\sqrt{x^2+1}-\cos^2x$ rozšiřte $\sqrt{x^2+1}+\cos^2x$ a využijte $1-\cos x\sim\frac{x^2}2$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'rozšíření odmocnin', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x$ blízko $0$ je základ kladný a $\sqrt{x^2+1}-\cos^2x>0$ pro $x\neq0$ (neboť $\sqrt{x^2+1}>1\ge\cos^2x$). Tedy
$$\left(\frac{1+x^3}{1+x^2}\right)^{\frac{1}{\sqrt{x^2+1}-\cos^2x}}=\exp\left(\frac{\ln\frac{1+x^3}{1+x^2}}{\sqrt{x^2+1}-\cos^2x}\right).$$
Základ $\to1$, exponent $\to+\infty$: typ $1^\infty$. Počítáme limitu exponentu.` },
    { t: 'Rozklad exponentu', b: String.raw`Označme $y(x)=\frac{1+x^3}{1+x^2}$. Platí $y-1=\frac{x^3-x^2}{1+x^2}=\frac{x^2(x-1)}{1+x^2}$. Jmenovatel rozšíříme:
$$\sqrt{x^2+1}-\cos^2x=\frac{x^2+1-\cos^4x}{\sqrt{x^2+1}+\cos^2x}=\frac{x^2+(1-\cos^2x)(1+\cos^2x)}{\sqrt{x^2+1}+\cos^2x}.$$
Celkem (pro $0<|x|<1$)
$$\frac{\ln y}{\sqrt{x^2+1}-\cos^2x}=\frac{\ln y}{y-1}\cdot\frac{x-1}{1+x^2}\cdot\frac{\sqrt{x^2+1}+\cos^2x}{1+\frac{\sin^2x}{x^2}\left(1+\cos^2x\right)}.$$
(Vydělili jsme čitatel i jmenovatel $x^2$ a použili $1-\cos^2x=\sin^2x$.)` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to0}\frac{\ln y(x)}{y(x)-1}=1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $y(x)\to1$ a $y(x)\ne1$ na $P(0,1)$, protože $x^2(x-1)\ne0$ pro $0<|x|<1$.</li>
<li>$\dfrac{x-1}{1+x^2}\to-1$ (spojitost).</li>
<li>$\sqrt{x^2+1}+\cos^2x\to2$ (spojitost).</li>
<li>$\dfrac{\sin^2x}{x^2}=\left(\dfrac{\sin x}{x}\right)^2\to1$ (známá limita), $1+\cos^2x\to2$, tedy jmenovatel $\to1+2=3$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit exponent $\to1\cdot(-1)\cdot\frac{2}{3}=-\frac23$. Funkce $\exp$ je spojitá v $-\frac23$, proto
$$\lim_{x\to0}\left(\frac{1+x^3}{1+x^2}\right)^{\frac{1}{\sqrt{x^2+1}-\cos^2x}}=e^{-2/3}\approx0{,}513.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.5, 1.5], y: [0, 1.2],
    fns: [{ f: x => Math.pow((1 + x ** 3) / (1 + x * x), 1 / (Math.sqrt(x * x + 1) - cos(x) ** 2)), label: '$\\left(\\frac{1+x^3}{1+x^2}\\right)^{1/(\\sqrt{x^2+1}-\\cos^2x)}$', plain: 'f' }],
    hlines: [{ y: Math.exp(-2 / 3), label: 'L = e^(−2/3)' }],
    points: [{ x: 0, y: Math.exp(-2 / 3), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Najděte hodnoty $a,b\in\mathbb R$, aby funkce
$$g(x)=\begin{cases}\ln\left(\frac{x+1}{x+2}\right) & \text{pro } x\ge1,\\ x^2+ax+b & \text{pro } x<1\end{cases}$$
byla spojitá a měla vlastní derivaci na celém $\mathbb R$. Pro tyto hodnoty $a,b$ vypočtěte derivaci funkce $g$.`,
  answer: String.raw`$a=-\frac{11}{6}$, $b=\ln\frac23+\frac56$. Pak $g'(x)=2x-\frac{11}6$ pro $x<1$ a $g'(x)=\dfrac{1}{(x+1)(x+2)}$ pro $x\ge1$ (tj. $g'(1)=\frac16$).`,
  hint: String.raw`Mimo bod $1$ je vše v pořádku. Spojitost v $1$ dá jednu rovnici, rovnost jednostranných derivací (věta o limitě derivace) druhou.`,
  tags: ['parametry', 'spojitost', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Mimo bod 1', b: String.raw`Pro $x>1$ je $\frac{x+1}{x+2}>0$, logaritmus je definován a $g$ má derivaci
$$g'(x)=\frac{1}{x+1}-\frac{1}{x+2}=\frac{1}{(x+1)(x+2)}.$$
Pro $x<1$ je $g$ polynom, $g'(x)=2x+a$. Problémový je jen bod $x=1$.` },
    { t: 'Spojitost v bodě 1', b: String.raw`$g(1)=\ln\frac23=\lim_{x\to1^+}g(x)$ a $\lim_{x\to1^-}g(x)=1+a+b$. Spojitost v $1$ nastane právě když
$$1+a+b=\ln\tfrac23.$$
(Spojitost je nutná podmínka existence vlastní derivace.)` },
    { t: 'Derivace v bodě 1', b: String.raw`Je-li $g$ spojitá v $1$, můžeme použít <b>větu o limitě derivace</b> pro jednostranné derivace:
$$g'_+(1)=\lim_{x\to1^+}\frac{1}{(x+1)(x+2)}=\frac16,\qquad g'_-(1)=\lim_{x\to1^-}(2x+a)=2+a.$$
Vlastní derivace existuje, právě když $2+a=\frac16$, tj. $a=-\frac{11}6$.` },
    { t: 'Dopočtení b', b: String.raw`Z podmínky spojitosti: $b=\ln\frac23-1-a=\ln\frac23-1+\frac{11}6=\ln\frac23+\frac56\approx0{,}428$.` },
    { t: 'Derivace g', b: String.raw`Pro $a=-\frac{11}6$, $b=\ln\frac23+\frac56$:
$$g'(x)=\begin{cases}\dfrac{1}{(x+1)(x+2)}, & x\ge1,\\[2mm] 2x-\dfrac{11}{6}, & x<1,\end{cases}$$
v bodě $1$ je $g'(1)=\frac16$ (obě jednostranné derivace jsou rovny $\frac16$). Pro jiné hodnoty $a,b$ by $g$ buď nebyla v $1$ spojitá, nebo by měla hrot.` },
  ],
  graphs: [{
    title: 'Graf $g$ pro $a=-11/6$, $b=\\ln(2/3)+5/6$ a jeho derivace',
    x: [-1, 4], y: [-1, 1.5],
    fns: [
      { f: x => x >= 1 ? Math.log((x + 1) / (x + 2)) : x * x - 11 / 6 * x + Math.log(2 / 3) + 5 / 6, label: '$g(x)$', plain: 'g' },
      { f: x => x >= 1 ? 1 / ((x + 1) * (x + 2)) : 2 * x - 11 / 6, label: "$g'(x)$", plain: "g'", dash: true },
    ],
    points: [{ x: 1, y: Math.log(2 / 3), label: 'napojení v 1' }, { x: 1, y: 1 / 6, label: "g'(1)=1/6" }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\arcsin\left(\frac12+\frac12\cos x\right).$$`,
  answer: String.raw`$D_f=\mathbb R$, $f$ je spojitá, sudá, $2\pi$-periodická, $H_f=[0,\frac\pi2]$. Klesající na $[2k\pi,(2k+1)\pi]$, rostoucí na $[(2k-1)\pi,2k\pi]$; maxima $\frac\pi2$ v bodech $2k\pi$ (hroty, $f'_\pm(2k\pi)=\mp\frac{\sqrt2}2$), minima $0$ v bodech $(2k+1)\pi$ (hladká, $f'=0$). Konvexní na každém $[2k\pi,2(k+1)\pi]$, inflexní body nemá. Asymptoty nemá.`,
  hint: String.raw`Využijte periodicitu a sudost – stačí vyšetřit $[0,\pi]$. Problémové jsou body $2k\pi$, kde je argument arcsinu roven $1$. Pomůže $\sin^2x=(1-\cos x)(1+\cos x)$.`,
  tags: ['průběh', 'arcsin', 'periodická funkce', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: '1. Definiční obor, symetrie, periodicita', b: String.raw`Argument $u=\frac{1+\cos x}{2}$ leží vždy v $[0,1]\subset[-1,1]$, tedy $D_f=\mathbb R$ a $f$ je spojitá. Protože $\cos$ je sudý a $2\pi$-periodický, je $f$ <b>sudá a $2\pi$-periodická</b>; stačí vyšetřit $[0,\pi]$ a výsledek zrcadlit/posouvat.
Hodnoty: $f(0)=\arcsin1=\frac\pi2$, $f(\pi)=\arcsin0=0$. Nulové body: $\cos x=-1$, tj. $x=(2k+1)\pi$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`Limity $\lim_{x\to\pm\infty}f(x)$ neexistují – nekonstantní periodická funkce (např. $f(2k\pi)=\frac\pi2$, $f((2k+1)\pi)=0$, Heineho věta).` },
    { t: '3. První derivace, monotonie', b: String.raw`Pro $u\ne1$, tj. $x\ne2k\pi$:
$$f'(x)=\frac{-\frac12\sin x}{\sqrt{1-\frac{(1+\cos x)^2}{4}}}=\frac{-\sin x}{\sqrt{(1-\cos x)(3+\cos x)}}.$$
(Použili jsme $4-(1+\cos x)^2=(1-\cos x)(3+\cos x)$.) Protože $\sin^2x=(1-\cos x)(1+\cos x)$, je $\frac{|\sin x|}{\sqrt{1-\cos x}}=\sqrt{1+\cos x}$, tedy na $(0,\pi]$
$$f'(x)=-\sqrt{\frac{1+\cos x}{3+\cos x}}\le0,$$
s rovností jen v $\pi$. <b>$f$ je klesající na $[0,\pi]$</b>, ze sudosti rostoucí na $[-\pi,0]$; periodicky dál. Maxima $\frac\pi2$ v $2k\pi$, minima $0$ v $(2k+1)\pi$ – jsou to zároveň globální extrémy.` },
    { t: '4. Derivace v bodech 2kπ', b: String.raw`$f$ je spojitá, použijeme větu o limitě derivace:
$$f'_+(0)=\lim_{x\to0^+}\left(-\sqrt{\frac{1+\cos x}{3+\cos x}}\right)=-\sqrt{\frac24}=-\frac{\sqrt2}{2},\qquad f'_-(0)=\frac{\sqrt2}{2}\ \text{(sudost)}.$$
V bodech $2k\pi$ derivace neexistuje, graf má hroty. V bodech $(2k+1)\pi$ je $f'=0$ (z obou stran), minima jsou „hladká“.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Na $(0,\pi)$ je $f'=-\sqrt{v}$, $v=\frac{1+\cos x}{3+\cos x}$, $v'=\frac{-\sin x(3+\cos x)+\sin x(1+\cos x)}{(3+\cos x)^2}=\frac{-2\sin x}{(3+\cos x)^2}$. Tedy
$$f''(x)=-\frac{v'}{2\sqrt v}=\frac{\sin x}{(3+\cos x)^{3/2}\sqrt{1+\cos x}}>0\quad\text{na }(0,\pi).$$
Ze sudosti ($f''$ je sudá) je $f''>0$ i na $(-\pi,0)$, a v okolí $\pi$ platí $\lim_{x\to\pi}f''(x)=\frac12>0$ (protože $\frac{\sin x}{\sqrt{1+\cos x}}\to\sqrt2$). <b>$f$ je konvexní na každém intervalu $[2k\pi,2(k+1)\pi]$</b>. Inflexní body nejsou; v $2k\pi$ se konvexita „nepřepíná“, je tam hrot (maximum).` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou ($f$ spojitá na $\mathbb R$). V $\pm\infty$: $\frac{f(x)}{x}\to0$ (omezená krát $\frac1x$), ale $\lim f(x)$ neexistuje, tedy asymptoty nejsou.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$H_f=[0,\frac\pi2]$. Graf je periodická řada „oblouků“ konvexních mezi sousedními vrcholy $2k\pi$, kde jsou ostré hroty s hodnotou $\frac\pi2$, a hladkými minimy $0$ v lichých násobcích $\pi$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\arcsin(\\frac12+\\frac12\\cos x)$',
    x: [-7, 13], y: [-0.5, 2],
    fns: [{ f: x => arcsin(0.5 + 0.5 * cos(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.PI / 2, label: 'π/2' }],
    points: [
      { x: 0, y: Math.PI / 2, label: 'max (hrot)' }, { x: 2 * Math.PI, y: Math.PI / 2, label: 'max (hrot)' },
      { x: -Math.PI, y: 0, label: 'min' }, { x: Math.PI, y: 0, label: 'min' }, { x: 3 * Math.PI, y: 0, label: 'min' },
    ],
  }],
},
]);
