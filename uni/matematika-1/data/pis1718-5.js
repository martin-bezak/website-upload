addSource({
  id: 'pis1718-5',
  name: '2017/18 – zkoušková písemka 5',
  lecturer: 'FSV 2017/18',
  year: '2017/18',
  file: 'Písemky s řešením (2017-2018) – Písemka 5',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 1,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{n\to\infty}(\log n)^{\left(\sqrt{n}^{\,\frac1n}\right)}.$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Přepište $a^b=e^{b\log a}$. Exponent $\sqrt n^{\,1/n}=e^{\frac1n\log\sqrt n}\to1$, zatímco $\log\log n\to\infty$.`,
  tags: ['přepis pomocí exp', 'růstová škála', 'nevlastní limita'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $n\ge2$ je $\log n>0$, takže
$$(\log n)^{\sqrt n^{\,1/n}}=e^{\sqrt n^{\,1/n}\cdot\log\log n},\qquad\text{a}\qquad \sqrt n^{\,1/n}=e^{\frac1n\log\sqrt n}.$$
Celkem $(\log n)^{\sqrt n^{\,1/n}}=\exp\left(e^{\frac1n\log\sqrt n}\cdot\log\log n\right)$.` },
    { t: 'Limita exponentu $\\sqrt n^{\\,1/n}$', b: String.raw`$\frac1n\log\sqrt n=\frac{\log n}{2n}\to0$ podle růstové škály ($\log n\ll n$). Exponenciála je spojitá v $0$, tedy $e^{\frac1n\log\sqrt n}\to e^0=1$.` },
    { t: 'Limita $\\log\\log n$', b: String.raw`$\log n\to\infty$ a $\lim_{y\to\infty}\log y=\infty$, tedy (VOLSF / Heine) $\log\log n\to\infty$.` },
    { t: 'Závěr', b: String.raw`Součin $e^{\frac1n\log\sqrt n}\cdot\log\log n$ je typu $1\cdot\infty=\infty$ (aritmetika limit, kladný konečný činitel krát $+\infty$). Protože $\lim_{y\to\infty}e^y=\infty$, je
$$\lim_{n\to\infty}(\log n)^{\sqrt n^{\,1/n}}=+\infty.$$
Neformálně: exponent se blíží $1$, takže výraz se chová jako $\log n$.` },
  ],
  scoring: '4 b první přepis, 4 b druhý přepis, 4 b limita log n / n, 2 b log(log n), 1 b závěr.',
  graphs: [{
    title: 'Členy $(\\log n)^{\\sqrt n^{1/n}}$ a pro srovnání $\\log n$',
    x: [0, 101], y: [0, 5.5],
    seq: { a: n => Math.pow(ln(n), Math.pow(sqrt(n), 1 / n)), from: 2, to: 100, label: '$a_n$' },
    fns: [{ f: x => (x < 1 ? NaN : ln(x)), label: '$\\log x$', plain: 'log x', dash: true }],
    note: 'Posloupnost roste nade všechny meze, ale velmi pomalu (zhruba jako $\\log n$).',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{x\to\infty}\left(\sqrt{x+2\sqrt x}-\sqrt x\right)^{\sqrt x}.$$`,
  answer: String.raw`$e^{-1/2}=\dfrac{1}{\sqrt e}$`,
  hint: String.raw`Základ $g(x)=\sqrt{x+2\sqrt x}-\sqrt x\to1$ a exponent $\to\infty$: typ $1^\infty$. Napište $\sqrt x\log g=\frac{\log g}{g-1}\cdot\sqrt x\,(g-1)$.`,
  tags: ['typ 1^∞', 'VOLSF', 'rozšíření odmocnin', 'známé limity'],
  steps: [
    { t: 'Přepis a limita základu', b: String.raw`Označme $g(x)=\sqrt{x+2\sqrt x}-\sqrt x$. Rozšířením
$$g(x)=\frac{2\sqrt x}{\sqrt{x+2\sqrt x}+\sqrt x}=\frac{2}{\sqrt{1+\frac{2}{\sqrt x}}+1}\to\frac22=1.$$
Tedy $g(x)>0$ a
$$g(x)^{\sqrt x}=e^{\sqrt x\,\log g(x)}.$$
Jde o typ $1^\infty$, spočteme limitu exponentu.` },
    { t: 'Rozklad exponentu', b: String.raw`Pro $g(x)\ne1$:
$$\sqrt x\log g(x)=\frac{\log g(x)}{g(x)-1}\cdot\sqrt x\,\bigl(g(x)-1\bigr).$$
<b>Ověření $g(x)\ne1$</b> (podmínka VOLSF): $g(x)<1\iff2\sqrt x<\sqrt{x+2\sqrt x}+\sqrt x\iff\sqrt x<\sqrt{x+2\sqrt x}$, což platí pro všechna $x>0$.` },
    { t: 'První činitel', b: String.raw`Podle VOLSF: vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$ (známá limita), vnitřní $g(x)\to1$ a $g(x)\ne1$. Tedy $\frac{\log g(x)}{g(x)-1}\to1$.` },
    { t: 'Druhý činitel', b: String.raw`
$$g(x)-1=\frac{2\sqrt x-\sqrt{x+2\sqrt x}-\sqrt x}{\sqrt{x+2\sqrt x}+\sqrt x}=\frac{\sqrt x-\sqrt{x+2\sqrt x}}{\sqrt{x+2\sqrt x}+\sqrt x}=\frac{-2\sqrt x}{\left(\sqrt{x+2\sqrt x}+\sqrt x\right)^2}$$
(čitatel jsme ještě jednou rozšířili součtem odmocnin). Proto
$$\sqrt x\,(g(x)-1)=\frac{-2x}{\left(\sqrt{x+2\sqrt x}+\sqrt x\right)^2}=\frac{-2}{\left(\sqrt{1+\frac2{\sqrt x}}+1\right)^2}\to\frac{-2}{4}=-\frac12.$$` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot\left(-\frac12\right)=-\frac12$; exponenciála je spojitá, tedy
$$\lim_{x\to\infty}\left(\sqrt{x+2\sqrt x}-\sqrt x\right)^{\sqrt x}=e^{-1/2}=\frac1{\sqrt e}\approx0{,}607.$$` },
  ],
  scoring: '2 b přepis, 3 b úprava g, 3 b limita s logaritmem, 3 b ověření podmínky (P) g ≠ 1, 3 b úprava zlomku, 1 b závěr.',
  graphs: [{
    title: 'Graf $h(x)=(\\sqrt{x+2\\sqrt x}-\\sqrt x)^{\\sqrt x}$',
    x: [0, 500], y: [0.4, 1],
    fns: [{ f: x => Math.pow(2 / (sqrt(1 + 2 / sqrt(x)) + 1), sqrt(x)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.exp(-0.5), label: 'L = e^{-1/2}' }],
    note: 'Základ je počítán v rozšířeném tvaru $\\frac{2}{\\sqrt{1+2/\\sqrt x}+1}$ (stejná funkce, bez ztráty přesnosti).',
  }],
},
{
  n: 3, cat: 'der', points: 15, level: 2,
  task: String.raw`Vyšetřete, ve kterých bodech je funkce
$$f(x)=(x-1)\left(\arcsin\frac{2x}{x^2+1}\right)$$
definovaná a kde je (i jednostranně) diferencovatelná.`,
  answer: String.raw`$D_f=\mathbb R$, $f$ je spojitá. Pro $x\ne\pm1$: $f'(x)=\arcsin\frac{2x}{x^2+1}+\frac{2(x-1)(1-x^2)}{(1+x^2)|x^2-1|}$. $f'(1)=\frac\pi2$. V $-1$: $f'_-(-1)=2-\frac\pi2$, $f'_+(-1)=-2-\frac\pi2$, derivace neexistuje. Diferencovatelná na $\mathbb R\setminus\{-1\}$.`,
  hint: String.raw`Ukažte, že $\left|\frac{2x}{x^2+1}\right|\le1$ (rovnost jen v $\pm1$). Arcsin není diferencovatelný v $\pm1$, takže body $x=\pm1$ vyšetřete zvlášť – funkce je spojitá, použijte větu o limitě derivace.`,
  tags: ['arcsin', 'definiční obor', 'věta o limitě derivace', 'jednostranné derivace'],
  steps: [
    { t: 'Definiční obor', b: String.raw`Označme $g(x)=\frac{2x}{x^2+1}$. Potřebujeme $|g(x)|\le1$, tj. $2|x|\le x^2+1\iff(|x|-1)^2\ge0$, což platí vždy. Tedy <b>$D_f=\mathbb R$</b>, přičemž $g(x)=\pm1$ právě pro $x=\pm1$ ($g(1)=1$, $g(-1)=-1$).
(Vzorové řešení: $g'(x)=\frac{2(1-x^2)}{(1+x^2)^2}$, $g$ má extrémy v $\pm1$ a $\lim_{x\to\pm\infty}g=0$, tedy $H_g=[-1,1]$.)
$f$ je spojitá na $\mathbb R$ (složení a součin spojitých funkcí).` },
    { t: 'Derivace pro $x\\ne\\pm1$', b: String.raw`Arcsin je diferencovatelný na $(-1,1)$, tedy pro $x\ne\pm1$:
$$f'(x)=\arcsin g(x)+(x-1)\frac{g'(x)}{\sqrt{1-g(x)^2}}.$$
Platí $1-g^2=\frac{(x^2+1)^2-4x^2}{(x^2+1)^2}=\frac{(x^2-1)^2}{(x^2+1)^2}$, tedy $\sqrt{1-g^2}=\frac{|x^2-1|}{x^2+1}$ a
$$f'(x)=\arcsin\frac{2x}{x^2+1}+\frac{2(x-1)(1-x^2)}{(1+x^2)\,|x^2-1|},\qquad x\ne\pm1.$$
Výraz $\frac{1-x^2}{|x^2-1|}=-\operatorname{sgn}(x^2-1)$ je omezený.` },
    { t: 'Bod $x=1$', b: String.raw`$f$ je spojitá v $1$, podle věty o limitě derivace
$$f'(1)=\lim_{x\to1}f'(x)=\arcsin1+\lim_{x\to1}\underbrace{\frac{2(x-1)}{1+x^2}}_{\to0}\cdot\underbrace{\frac{1-x^2}{|x^2-1|}}_{\text{omezené}}=\frac\pi2+0=\frac\pi2.$$
(Jednodušeji z definice: $\frac{f(x)-f(1)}{x-1}=\arcsin g(x)\to\arcsin1=\frac\pi2$.) <b>$f$ je v $1$ diferencovatelná</b>, přestože arcsin v bodě $g(1)=1$ derivaci nemá – zachrání to činitel $x-1$.` },
    { t: 'Bod $x=-1$', b: String.raw`$f$ je spojitá v $-1$, podle věty o limitě derivace:
<ul>
<li>$x\to-1^-$: $x^2>1$, $\frac{1-x^2}{|x^2-1|}=-1$, tedy $f'_-(-1)=\arcsin(-1)+\frac{2\cdot(-2)}{2}\cdot(-1)=-\frac\pi2+2$.</li>
<li>$x\to-1^+$: $x^2<1$, $\frac{1-x^2}{|x^2-1|}=1$, tedy $f'_+(-1)=-\frac\pi2+\frac{2\cdot(-2)}{2}=-\frac\pi2-2$.</li>
</ul>
Jednostranné derivace jsou různé, <b>$f'(-1)$ neexistuje</b>.` },
    { t: 'Závěr', b: String.raw`$f$ je definovaná a spojitá na $\mathbb R$, diferencovatelná na $\mathbb R\setminus\{-1\}$ (včetně $f'(1)=\frac\pi2$); v $-1$ má jen jednostranné derivace $2-\frac\pi2$ a $-2-\frac\pi2$.` },
  ],
  scoring: '4 b D_f, 1 b spojitost, 3 b f\' mimo {−1, 1}, 3 b f\'(1), 2 b f\'_-(−1), 2 b f\'_+(−1).',
  graphs: [{
    title: 'Graf $f(x)=(x-1)\\arcsin\\frac{2x}{x^2+1}$ (plně) a $f\'$ (čárkovaně)',
    x: [-5, 5], y: [-4, 3.6],
    fns: [
      { f: x => (x - 1) * arcsin(2 * x / (x * x + 1)), label: '$f(x)$', plain: 'f' },
      { f: x => arcsin(2 * x / (x * x + 1)) - 2 * (x - 1) * sgn(x * x - 1) / (1 + x * x), label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [
      { x: -1, y: Math.PI, label: 'zlom' },
      { x: 1, y: 0, label: "f'(1)=π/2" },
      { x: -1, y: 2 - Math.PI / 2, open: true }, { x: -1, y: -2 - Math.PI / 2, open: true },
    ],
    note: 'Prázdné body jsou jednostranné limity $f\'$ v $-1$. V bodě $1$ je $f\'$ spojitá.',
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\sin x+|\cos x-\sin x|,\qquad x\in\left\langle-\tfrac34\pi,\pi\right\rangle.$$
Vyšetřete (i jednostrannou) derivaci funkce $f$ ve všech bodech definičního oboru. Nalezněte její intervaly monotonie, lokální i globální extrémy a obor hodnot. Dále nalezněte její intervaly konvexity, konkávity a inflexní body. Načrtněte její graf.`,
  answer: String.raw`$f=\cos x$ na $[-\frac{3\pi}4,\frac\pi4]$, $f=2\sin x-\cos x$ na $[\frac\pi4,\pi]$. $f'_+(-\frac{3\pi}4)=\frac1{\sqrt2}$, $f'_-(\frac\pi4)=-\frac1{\sqrt2}$, $f'_+(\frac\pi4)=\frac3{\sqrt2}$, $f'_-(\pi)=-2$. Roste na $[-\frac{3\pi}4,0]$ a $[\frac\pi4,x_2]$, klesá na $[0,\frac\pi4]$ a $[x_2,\pi]$, kde $x_2=\pi-\operatorname{arctg}2$. Lokální maxima: $0$ ($f=1$), $x_2$ ($f=\sqrt5$, globální). Lokální minima: $-\frac{3\pi}4$ ($f=-\frac1{\sqrt2}$, globální), $\frac\pi4$ ($f=\frac1{\sqrt2}$), $\pi$ ($f=1$). $H_f=[-\frac1{\sqrt2},\sqrt5]$. Konvexní na $[-\frac{3\pi}4,-\frac\pi2]$, konkávní na $[-\frac\pi2,\frac\pi4]$ a na $[\frac\pi4,\pi]$; inflexe v $-\frac\pi2$.`,
  hint: String.raw`Zjistěte, kde $\cos x\ge\sin x$ (na daném intervalu je to $[-\frac{3\pi}4,\frac\pi4]$), a odstraňte absolutní hodnotu. Stacionární bod druhé větve: $\operatorname{tg}x=-2$.`,
  tags: ['průběh', 'absolutní hodnota', 'goniometrická funkce', 'jednostranné derivace', 'extrémy na intervalu'],
  steps: [
    { t: '1. Odstranění absolutní hodnoty', b: String.raw`$\cos x-\sin x=\sqrt2\cos\left(x+\frac\pi4\right)\ge0\iff x+\frac\pi4\in[-\frac\pi2,\frac\pi2]\iff x\in[-\frac{3\pi}4,\frac\pi4]$ (v rámci $D_f$). Tedy
$$f(x)=\begin{cases}\sin x+\cos x-\sin x=\cos x,& x\in[-\frac{3\pi}4,\frac\pi4],\\ \sin x-\cos x+\sin x=2\sin x-\cos x,& x\in[\frac\pi4,\pi].\end{cases}$$
$f$ je spojitá na celém $D_f$ (v $\frac\pi4$ oba vzorce dávají $\frac{1}{\sqrt2}$).` },
    { t: '2. První derivace (i jednostranná)', b: String.raw`
$$f'(x)=\begin{cases}-\sin x,& x\in(-\frac{3\pi}4,\frac\pi4),\\ 2\cos x+\sin x,& x\in(\frac\pi4,\pi).\end{cases}$$
V krajních bodech a v $\frac\pi4$ (f je spojitá, věta o limitě derivace):
<ul>
<li>$f'_+(-\frac{3\pi}4)=-\sin(-\frac{3\pi}4)=\frac1{\sqrt2}$,</li>
<li>$f'_-(\frac\pi4)=-\frac1{\sqrt2}$, $\;f'_+(\frac\pi4)=\frac2{\sqrt2}+\frac1{\sqrt2}=\frac3{\sqrt2}$ – různé, <b>$f'(\frac\pi4)$ neexistuje</b>,</li>
<li>$f'_-(\pi)=2\cos\pi+\sin\pi=-2$.</li>
</ul>` },
    { t: '3. Monotonie a extrémy', b: String.raw`
<ul>
<li>Na $(-\frac{3\pi}4,\frac\pi4)$: $-\sin x=0\iff x_1=0$; $f'>0$ pro $x<0$, $f'<0$ pro $x\in(0,\frac\pi4)$.</li>
<li>Na $(\frac\pi4,\pi)$: $2\cos x+\sin x=0\iff\operatorname{tg}x=-2$ (zde $\cos x\ne0$, v $\frac\pi2$ je $f'=1$), tj. $x_2=\pi-\operatorname{arctg}2\approx2{,}03$. Pro $x\in(\frac\pi4,x_2)$ je $f'>0$, pro $x\in(x_2,\pi)$ je $f'<0$.</li>
</ul>
<table class="sign"><tr><th>interval</th><th>$(-\frac{3\pi}4,0)$</th><th>$(0,\frac\pi4)$</th><th>$(\frac\pi4,x_2)$</th><th>$(x_2,\pi)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
Hodnota v $x_2$: z $\operatorname{tg}x_2=-2$ a $x_2\in(\frac\pi2,\pi)$ plyne $\sin x_2=\frac2{\sqrt5}$, $\cos x_2=-\frac1{\sqrt5}$, tedy $f(x_2)=\frac4{\sqrt5}+\frac1{\sqrt5}=\sqrt5$.
<table class="sign"><tr><th>$x$</th><th>$-\frac{3\pi}4$</th><th>$-\frac\pi2$</th><th>$0$</th><th>$\frac\pi4$</th><th>$x_2$</th><th>$\pi$</th></tr>
<tr><td>$f(x)$</td><td>$-\frac1{\sqrt2}$</td><td>$0$</td><td>$1$</td><td>$\frac1{\sqrt2}$</td><td>$\sqrt5$</td><td>$1$</td></tr></table>
Lokální maxima v $0$ a $x_2$, lokální minima v $-\frac{3\pi}4$, $\frac\pi4$, $\pi$ (krajní body jsou lokální extrémy vzhledem k $D_f$). <b>Globální maximum</b> $\sqrt5$ v $x_2$, <b>globální minimum</b> $-\frac1{\sqrt2}$ v $-\frac{3\pi}4$. Ze spojitosti na intervalu $H_f=\left[-\frac1{\sqrt2},\sqrt5\right]$.` },
    { t: '4. Druhá derivace', b: String.raw`
$$f''(x)=\begin{cases}-\cos x,& x\in(-\frac{3\pi}4,\frac\pi4),\\ -2\sin x+\cos x,& x\in(\frac\pi4,\pi).\end{cases}$$
<ul>
<li>Na $(-\frac{3\pi}4,\frac\pi4)$: $-\cos x=0\iff x_3=-\frac\pi2$; $f''>0$ na $(-\frac{3\pi}4,-\frac\pi2)$, $f''<0$ na $(-\frac\pi2,\frac\pi4)$.</li>
<li>Na $(\frac\pi4,\pi)$: $-2\sin x+\cos x=0\iff\operatorname{tg}x=\frac12$, tj. $x=\operatorname{arctg}\frac12<\frac\pi4$, mimo interval. Např. $f''(\frac\pi2)=-2<0$, tedy $f''<0$ na celém $(\frac\pi4,\pi)$.</li>
</ul>` },
    { t: '5. Konvexita, konkávita, inflexe', b: String.raw`
<table class="sign"><tr><th>interval</th><th>$(-\frac{3\pi}4,-\frac\pi2)$</th><th>$(-\frac\pi2,\frac\pi4)$</th><th>$(\frac\pi4,\pi)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konkávní</td></tr></table>
$f$ je konvexní na $[-\frac{3\pi}4,-\frac\pi2]$, konkávní na $[-\frac\pi2,\frac\pi4]$ a na $[\frac\pi4,\pi]$. Na sjednocení $[-\frac\pi2,\pi]$ konkávní není, protože v $\frac\pi4$ je $f'_-=-\frac1{\sqrt2}< f'_+=\frac3{\sqrt2}$ (zlom „dolů“).
<b>Inflexní bod $-\frac\pi2$</b> (tečna existuje, konvexita se mění), $f(-\frac\pi2)=0$.` },
    { t: '6. Graf', b: String.raw`Graf začíná v globálním minimu $(-\frac{3\pi}4,-\frac1{\sqrt2})$, konvexně stoupá do inflexe $(-\frac\pi2,0)$, dál konkávně do maxima $(0,1)$, klesá do zlomu $(\frac\pi4,\frac1{\sqrt2})$, odkud prudce stoupá do globálního maxima $(x_2,\sqrt5)$ a klesá do $(\pi,1)$. Viz graf.` },
  ],
  scoring: '2 b rozdělení na intervaly a spojitost, 2 b f\' ve vnitřních bodech, 2 b jednostranné derivace, 2,5 b monotonie a extrémy, 2 b f\'\', 2,5 b konvexita, 2 b graf.',
  graphs: [{
    title: 'Graf $f(x)=\\sin x+|\\cos x-\\sin x|$ na $[-\\frac{3\\pi}{4},\\pi]$',
    x: [-2.6, 3.4], y: [-1, 2.6],
    fns: [{ f: x => (x < -3 * PI / 4 - 1e-12 || x > PI + 1e-12 ? NaN : sin(x) + abs(cos(x) - sin(x))), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -3 * Math.PI / 4, y: -Math.SQRT1_2, label: 'glob. min' },
      { x: -Math.PI / 2, y: 0, label: 'inflexe' },
      { x: 0, y: 1, label: 'lok. max' },
      { x: Math.PI / 4, y: Math.SQRT1_2, label: 'lok. min (zlom)' },
      { x: Math.PI - Math.atan(2), y: Math.sqrt(5), label: 'glob. max' },
      { x: Math.PI, y: 1, label: 'lok. min' },
    ],
  }],
},
]);
