addSource({
  id: 'barta2223-E',
  name: 'Bárta – ZS 2022/23, verze E (6. 2. 2023)',
  lecturer: 'Bárta',
  year: '2022/23',
  file: '2_Barta_2022_2023_pisemky_reseni_pisE.jpg (zadání; oficiální řešení není k dispozici)',
}, [
{
  n: 1, cat: 'posl', points: 10, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{n^{1+\frac1n}-n}{\ln(n^2)+\frac1n}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`$n^{1+\frac1n}-n=n\left(e^{\frac{\ln n}{n}}-1\right)$. Použijte známou limitu $\frac{e^y-1}{y}\to1$ s $y=\frac{\ln n}{n}\to0$ a $\ln(n^2)=2\ln n$.`,
  tags: ['známé limity', 'Heineho věta', 'růstová škála', 'aritmetika limit'],
  steps: [
    { t: 'Úprava čitatele', b: String.raw`$n^{1+\frac1n}=n\cdot n^{\frac1n}=n\,e^{\frac{\ln n}n}$, tedy
$$n^{1+\frac1n}-n=n\left(e^{\frac{\ln n}{n}}-1\right)=\ln n\cdot\frac{e^{\frac{\ln n}{n}}-1}{\frac{\ln n}{n}}\qquad(n\ge2,\ \text{kdy }\ln n\neq0).$$
Čitatel je typu „$\infty\cdot0$“ – $n^{1/n}\to1$ – proto ho přepisujeme na známou limitu.` },
    { t: 'Úprava jmenovatele', b: String.raw`$\ln(n^2)+\frac1n=2\ln n+\frac1n=\ln n\left(2+\frac{1}{n\ln n}\right)$. Po zkrácení $\ln n$:
$$a_n=\frac{e^{y_n}-1}{y_n}\cdot\frac{1}{2+\frac1{n\ln n}},\qquad y_n=\frac{\ln n}{n}.$$` },
    { t: 'Známá limita přes Heineho větu', b: String.raw`$y_n=\frac{\ln n}{n}\to0$ (růstová škála: $\ln n\ll n$) a $y_n\neq0$ pro $n\ge2$. Protože $\lim_{y\to0}\frac{e^y-1}{y}=1$, podle <b>Heineho věty</b> je
$$\lim_{n\to\infty}\frac{e^{y_n}-1}{y_n}=1.$$` },
    { t: 'Závěr', b: String.raw`$\frac{1}{n\ln n}\to0$, z aritmetiky limit
$$\lim_{n\to\infty}a_n=1\cdot\frac{1}{2+0}=\frac12.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1/2$ (konvergence je pomalá)',
    x: [0, 501], y: [0.4, 0.75],
    seq: { a: n => n * Math.expm1(Math.log(n) / n) / (2 * Math.log(n) + 1 / n), from: 2, to: 500, label: '$a_n$' },
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to1}\frac{\sqrt[3]{x-1}-\sqrt[3]{x^2-1}}{\sin\sqrt[3]{\ln x}}.$$`,
  answer: String.raw`$1-\sqrt[3]2$`,
  hint: String.raw`V čitateli vytkněte $\sqrt[3]{x-1}$ (neboť $\sqrt[3]{x^2-1}=\sqrt[3]{x-1}\sqrt[3]{x+1}$). Jmenovatel rozšiřte na $\frac{\sin t}{t}$ s $t=\sqrt[3]{\ln x}$ a použijte $\frac{\ln x}{x-1}\to1$.`,
  tags: ['VOLSF', 'známé limity', 'třetí odmocnina', 'sin t/t'],
  steps: [
    { t: 'Úprava čitatele', b: String.raw`Třetí odmocnina je definována i pro záporná čísla a je multiplikativní, $\sqrt[3]{x^2-1}=\sqrt[3]{x-1}\sqrt[3]{x+1}$:
$$\sqrt[3]{x-1}-\sqrt[3]{x^2-1}=\sqrt[3]{x-1}\left(1-\sqrt[3]{x+1}\right).$$` },
    { t: 'Rozklad na známé limity', b: String.raw`Na prstencovém okolí $P(1,\frac12)$ je $\ln x\neq0$, tedy $t=\sqrt[3]{\ln x}\neq0$ a $\sin t\neq0$ ($|t|<1$). Můžeme psát
$$\frac{\sqrt[3]{x-1}\left(1-\sqrt[3]{x+1}\right)}{\sin\sqrt[3]{\ln x}}=\sqrt[3]{\frac{x-1}{\ln x}}\cdot\frac{\sqrt[3]{\ln x}}{\sin\sqrt[3]{\ln x}}\cdot\left(1-\sqrt[3]{x+1}\right).$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}=1$ – známá limita ($\lim_{y\to0}\frac{\ln(1+y)}{y}=1$ s $y=x-1$). Tedy $\frac{x-1}{\ln x}\to1$ a díky <b>spojitosti třetí odmocniny</b> v bodě $1$ (VOLSF (S)) $\sqrt[3]{\frac{x-1}{\ln x}}\to1$.</li>
<li>$\displaystyle\lim_{x\to1}\frac{\sqrt[3]{\ln x}}{\sin\sqrt[3]{\ln x}}=1$ podle <b>VOLSF (P)</b>: vnější $\lim_{t\to0}\frac{t}{\sin t}=1$, vnitřní $t=\sqrt[3]{\ln x}\to\sqrt[3]0=0$ (spojitost) a $t\ne0$ na $P(1)$.</li>
<li>$1-\sqrt[3]{x+1}\to1-\sqrt[3]2$ ze spojitosti.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{x\to1}\frac{\sqrt[3]{x-1}-\sqrt[3]{x^2-1}}{\sin\sqrt[3]{\ln x}}=1\cdot1\cdot\left(1-\sqrt[3]2\right)=1-\sqrt[3]2\approx-0{,}260.$$
(Limita je oboustranná – pro $x<1$ jsou $\sqrt[3]{x-1}$ i $\sqrt[3]{\ln x}$ záporné, ale vše funguje stejně.)` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu 1',
    x: [0.3, 2.2], y: [-0.5, 0],
    fns: [{ f: x => x > 0 ? (cbrt(x - 1) - cbrt(x * x - 1)) / sin(cbrt(ln(x))) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 1 - cbrt(2), label: 'L = 1 − ∛2' }],
    points: [{ x: 1, y: 1 - cbrt(2), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\begin{cases}\operatorname{arctg}(x^2+1)&x>0,\\0&x=0,\\\ln(x^2+1)&x<0.\end{cases}$$`,
  answer: String.raw`$g$ je spojitá na $\mathbb R\setminus\{0\}$, v $0$ jen zleva ($\lim_{x\to0^+}g=\frac\pi4\ne0$). $g'(x)=\frac{2x}{1+(x^2+1)^2}$ pro $x>0$, $g'(x)=\frac{2x}{x^2+1}$ pro $x<0$; $g'_-(0)=0$, $g'_+(0)=+\infty$, $g'(0)$ neexistuje.`,
  hint: String.raw`Porovnejte $g(0)=0$ s jednostrannými limitami. Kde je funkce spojitá, použijte větu o limitě derivace, jinde definici.`,
  tags: ['funkce po částech', 'nespojitost', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Spojitost', b: String.raw`Na $(0,\infty)$ a $(-\infty,0)$ je $g$ spojitá (složení spojitých funkcí). V bodě $0$:
$$\lim_{x\to0^-}g(x)=\ln1=0=g(0),\qquad\lim_{x\to0^+}g(x)=\operatorname{arctg}1=\frac\pi4\neq g(0).$$
<b>$g$ je v $0$ spojitá zleva, ale ne zprava</b>, tedy v $0$ není spojitá.` },
    { t: 'Derivace mimo nulu', b: String.raw`$$g'(x)=\frac{2x}{1+(x^2+1)^2}\quad(x>0),\qquad g'(x)=\frac{2x}{x^2+1}\quad(x<0).$$` },
    { t: 'Derivace zleva v 0', b: String.raw`$g$ je v $0$ spojitá zleva, podle věty o limitě derivace
$$g'_-(0)=\lim_{x\to0^-}\frac{2x}{x^2+1}=0.$$` },
    { t: 'Derivace zprava v 0', b: String.raw`Zprava $g$ spojitá není, počítáme z definice:
$$g'_+(0)=\lim_{h\to0^+}\frac{\operatorname{arctg}(h^2+1)-0}{h}=\frac{\pi/4}{0^+}=+\infty.$$
(Pozor: limita $g'(x)$ zprava je $0$, ale VLD tu nelze použít, protože chybí spojitost!)` },
    { t: 'Závěr', b: String.raw`$g'_-(0)=0\neq+\infty=g'_+(0)$, <b>$g'(0)$ neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce $g$',
    x: [-2, 2], y: [-0.2, 1.8],
    fns: [{ f: x => x > 0 ? arctg(x * x + 1) : (x < 0 ? ln(x * x + 1) : 0), label: '$g(x)$', plain: 'g' }],
    points: [{ x: 0, y: 0, label: 'g(0)=0' }, { x: 0, y: PI / 4, open: true }],
    note: 'Plný bod = $g(0)$, prázdný bod = limita zprava $\\pi/4$.',
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\arcsin\left(\frac{3x^2}{1+x^2}\right)$$
a vypočtěte derivace v krajních bodech definičního oboru.`,
  answer: String.raw`$D_f=\left[-\frac1{\sqrt2},\frac1{\sqrt2}\right]$, sudá, spojitá. $f'(x)=\frac{6x}{(1+x^2)\sqrt{(1-2x^2)(1+4x^2)}}$: klesající na $\left[-\frac1{\sqrt2},0\right]$, rostoucí na $\left[0,\frac1{\sqrt2}\right]$; globální minimum $f(0)=0$, globální maximum $f(\pm\frac1{\sqrt2})=\frac\pi2$. $f'_+\!\left(-\frac1{\sqrt2}\right)=-\infty$, $f'_-\!\left(\frac1{\sqrt2}\right)=+\infty$. Konvexní na celém $D_f$, bez inflexe, bez asymptot. $H_f=\left[0,\frac\pi2\right]$.`,
  hint: String.raw`Arcsin je definován jen na $[-1,1]$: řešte $\frac{3x^2}{1+x^2}\le1$. Při derivování si všimněte rozkladu $(1+x^2)^2-9x^4=(1-2x^2)(1+4x^2)$.`,
  tags: ['průběh', 'arcsin', 'jednostranné derivace', 'omezený definiční obor'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Potřebujeme $-1\le\frac{3x^2}{1+x^2}\le1$. Levá nerovnost platí vždy (výraz je $\ge0$), pravá: $3x^2\le1+x^2\iff x^2\le\frac12$. Tedy
$$D_f=\left[-\tfrac1{\sqrt2},\tfrac1{\sqrt2}\right].$$
$f$ je na $D_f$ spojitá (složení spojitých funkcí), <b>sudá</b> ($f(-x)=f(x)$), není periodická. Nulový bod: $f(x)=0\iff x=0$; v krajních bodech $f\left(\pm\frac1{\sqrt2}\right)=\arcsin1=\frac\pi2$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$D_f$ je uzavřený omezený interval a $f$ je spojitá, takže „limity v krajních bodech“ jsou funkční hodnoty $\frac\pi2$. Limity v $\pm\infty$ nemají smysl, asymptoty neexistují.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\in\left(-\frac1{\sqrt2},\frac1{\sqrt2}\right)$, s $u=\frac{3x^2}{1+x^2}$, $u'=\frac{6x(1+x^2)-3x^2\cdot2x}{(1+x^2)^2}=\frac{6x}{(1+x^2)^2}$:
$$1-u^2=\frac{(1+x^2)^2-9x^4}{(1+x^2)^2}=\frac{(1+x^2-3x^2)(1+x^2+3x^2)}{(1+x^2)^2}=\frac{(1-2x^2)(1+4x^2)}{(1+x^2)^2},$$
$$f'(x)=\frac{u'}{\sqrt{1-u^2}}=\frac{6x}{(1+x^2)\sqrt{(1-2x^2)(1+4x^2)}}.$$
Znaménko určuje $x$: <b>klesající na $\left[-\frac1{\sqrt2},0\right]$, rostoucí na $\left[0,\frac1{\sqrt2}\right]$</b>.
Globální minimum $f(0)=0$, globální maximum $f\left(\pm\frac1{\sqrt2}\right)=\frac\pi2$ (v krajních bodech).` },
    { t: '4. Derivace v krajních bodech', b: String.raw`$f$ je spojitá na $D_f$, takže podle věty o limitě derivace:
$$f'_-\!\left(\tfrac1{\sqrt2}\right)=\lim_{x\to\frac1{\sqrt2}^-}\frac{6x}{(1+x^2)\sqrt{(1-2x^2)(1+4x^2)}}=\frac{6/\sqrt2}{\frac32\cdot\sqrt{0^+\cdot3}}=+\infty,$$
a ze sudosti $f'_+\!\left(-\frac1{\sqrt2}\right)=-\infty$. Graf má v krajních bodech svislé tečny.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Zapišme $f'(x)=6x(1+x^2)^{-1}(1-2x^2)^{-1/2}(1+4x^2)^{-1/2}$ a derivujme součin (logaritmická derivace):
$$f''(x)=\frac{6}{(1+x^2)\sqrt{(1-2x^2)(1+4x^2)}}\left[1-\frac{2x^2}{1+x^2}+\frac{2x^2}{1-2x^2}-\frac{4x^2}{1+4x^2}\right].$$
Po převedení na společný jmenovatel:
$$f''(x)=\frac{6\,(24x^6+4x^4-x^2+1)}{(1+x^2)^2\,(1-2x^2)^{3/2}\,(1+4x^2)^{3/2}}.$$
Pro $t=x^2\in[0,\frac12)$ je $24t^3+4t^2+(1-t)>0$, jmenovatel je kladný. Tedy $f''>0$: <b>$f$ je konvexní na celém $D_f$</b>, inflexní body nejsou.` },
    { t: '6. Asymptoty a obor hodnot', b: String.raw`Asymptoty neexistují ($D_f$ je omezený a $f$ omezená). Spojitá funkce na intervalu s minimem $0$ a maximem $\frac\pi2$ nabývá všech hodnot mezi nimi:
$$H_f=\left[0,\tfrac\pi2\right].$$` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\arcsin\\frac{3x^2}{1+x^2}$',
    x: [-0.85, 0.85], y: [-0.2, 1.8],
    fns: [{ f: x => arcsin(3 * x * x / (1 + x * x)), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: 0, y: 0, label: 'min' },
      { x: Math.SQRT1_2, y: PI / 2, label: 'max, svislá tečna' },
      { x: -Math.SQRT1_2, y: PI / 2, label: 'max, svislá tečna' },
    ],
  }],
},
]);
