addSource({
  id: 'barta1415-C',
  name: 'Bárta – ZS 2014/15, verze C (3. 2. 2015)',
  lecturer: 'Bárta',
  year: '2014/15',
  file: '5_zk_C',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\sqrt[n]{1\cdot2^1+2\cdot2^2+\dots+n\cdot2^n}\cdot\frac{2^n+n^2\sqrt{n+1}}{2^n+2^{n-2}}.$$`,
  answer: String.raw`$\dfrac85$`,
  hint: String.raw`Odmocninu odhadněte dvěma strážníky: součet má $n$ členů, největší je $n\cdot2^n$. Ve zlomku vytkněte $2^n$.`,
  tags: ['dva strážníci', 'n-tá odmocnina', 'podílové kritérium', 'aritmetika limit'],
  steps: [
    { t: 'Rozdělení na dvě limity', b: String.raw`Označme $S_n=1\cdot2^1+2\cdot2^2+\dots+n\cdot2^n$. Spočteme zvlášť $\lim\sqrt[n]{S_n}$ a limitu zlomku; pokud obě vyjdou konečné, výsledek dá aritmetika limit.` },
    { t: 'Odhad n-té odmocniny (dva strážníci)', b: String.raw`Součet $S_n$ má $n$ kladných členů a největší z nich je $n\cdot2^n$. Proto
$$n\cdot2^n\le S_n\le n\cdot n\cdot2^n\quad\Longrightarrow\quad 2\sqrt[n]{n}\le\sqrt[n]{S_n}\le2\left(\sqrt[n]{n}\right)^2.$$
Protože $\sqrt[n]n\to1$ (známá limita), jde dolní odhad k $2$ a horní k $2\cdot1^2=2$. Podle věty o <b>dvou strážnících</b> $\sqrt[n]{S_n}\to2$.` },
    { t: 'Zlomek: vytknutí 2^n', b: String.raw`$$\frac{2^n+n^2\sqrt{n+1}}{2^n+2^{n-2}}=\frac{2^n\left(1+\frac{n^2\sqrt{n+1}}{2^n}\right)}{2^n\left(1+\frac14\right)}=\frac45\left(1+\frac{n^2\sqrt{n+1}}{2^n}\right).$$` },
    { t: 'Limita b_n = n²√(n+1)/2ⁿ', b: String.raw`Podle <b>podílového kritéria</b>:
$$\frac{b_{n+1}}{b_n}=\frac{(n+1)^2\sqrt{n+2}}{2^{n+1}}\cdot\frac{2^n}{n^2\sqrt{n+1}}=\frac12\left(1+\frac1n\right)^2\sqrt{1+\frac1{n+1}}\to\frac12<1,$$
($\sqrt{1+\frac1{n+1}}\to1$ ze spojitosti odmocniny), tedy $b_n\to0$. (Alternativně růstová škála: $n^a\ll q^n$.) Zlomek tedy $\to\frac45$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{n\to\infty}\sqrt[n]{S_n}\cdot\frac{2^n+n^2\sqrt{n+1}}{2^n+2^{n-2}}=2\cdot\frac45=\frac85.$$
<p>Poznámka: konvergence je pomalá – $\sqrt[n]{S_n}$ se chová jako $2\sqrt[n]{2n}$ (přesně $S_n=(n-1)2^{n+1}+2$).</p>` },
  ],
  scoring: 'Dle opravené práce: 7 b n-tá odmocnina (odhady, strážníci, ⁿ√n → 1), 7 b zlomek (2 b vytknutí nejrychleji rostoucího členu, 5 b podílové kritérium), 1 b rozdělení na dvě limity.',
  graphs: [{
    title: 'Členy $a_n$ a limita $8/5$ (pomalá konvergence)',
    x: [0, 201], y: [1.4, 3],
    seq: { a: n => Math.pow((n - 1) * Math.pow(2, n + 1) + 2, 1 / n) * (1 + n * n * Math.sqrt(n + 1) / Math.pow(2, n)) / 1.25, from: 1, to: 200, label: '$a_n$' },
    hlines: [{ y: 1.6, label: 'L = 8/5' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to2}\left(\ln\frac{\sqrt{x+2}}{\sqrt{x-1}+1}\right)\cdot\operatorname{tg}\frac{\pi}{x}.$$`,
  answer: String.raw`$-\dfrac{1}{2\pi}$`,
  hint: String.raw`Typ $0\cdot\infty$. Logaritmus nahraďte pomocí $\frac{\ln u}{u-1}\to1$, v $u-1$ rozšiřte odmocniny a $\cos\frac\pi x$ zapište jako $\sin\left(\frac\pi2-\frac\pi x\right)$.`,
  tags: ['typ 0·∞', 'VOLSF', 'známé limity', 'rozšíření odmocnin'],
  steps: [
    { t: 'Typ limity a substituce', b: String.raw`Označme $u(x)=\dfrac{\sqrt{x+2}}{\sqrt{x-1}+1}$. Ze spojitosti $u(x)\to\frac{2}{2}=1$, tedy $\ln u\to0$, zatímco $\operatorname{tg}\frac\pi x\to\pm\infty$ – typ $0\cdot\infty$.
<p>$u(x)\ne1$ pro $x\ne2$: $\sqrt{x+2}=\sqrt{x-1}+1\iff x+2=x+2\sqrt{x-1}\iff\sqrt{x-1}=1\iff x=2$. Proto můžeme psát
$$\ln u(x)\cdot\operatorname{tg}\frac\pi x=\frac{\ln u(x)}{u(x)-1}\cdot(u(x)-1)\operatorname{tg}\frac\pi x,$$
a $\frac{\ln u}{u-1}\to1$ podle <b>VOLSF</b> (vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, podmínka $u(x)\ne1$ na $P(2)$ ověřena).</p>` },
    { t: 'Úprava u − 1', b: String.raw`$$u-1=\frac{\sqrt{x+2}-(\sqrt{x-1}+1)}{\sqrt{x-1}+1}=\frac{x+2-(\sqrt{x-1}+1)^2}{(\sqrt{x-1}+1)\left(\sqrt{x+2}+\sqrt{x-1}+1\right)}.$$
Čitatel: $x+2-(x-1+2\sqrt{x-1}+1)=2(1-\sqrt{x-1})=\dfrac{2(2-x)}{1+\sqrt{x-1}}$. Celkem
$$u-1=\frac{2(2-x)}{(1+\sqrt{x-1})^2\left(\sqrt{x+2}+\sqrt{x-1}+1\right)}.$$
Jmenovatel je spojitý a v bodě $2$ má hodnotu $2^2\cdot4=16$.` },
    { t: 'Tangens', b: String.raw`$\cos\frac\pi x=\sin\left(\frac\pi2-\frac\pi x\right)=\sin\frac{\pi(x-2)}{2x}$, tedy
$$(2-x)\operatorname{tg}\frac\pi x=-\sin\frac\pi x\cdot\frac{x-2}{\sin\frac{\pi(x-2)}{2x}}=-\sin\frac\pi x\cdot\frac{2x}{\pi}\cdot\frac{\frac{\pi(x-2)}{2x}}{\sin\frac{\pi(x-2)}{2x}}.$$
Poslední zlomek $\to1$ podle VOLSF (vnější $\frac{z}{\sin z}\to1$, vnitřní $z=\frac{\pi(x-2)}{2x}\to0$ a $z\ne0$ pro $x\ne2$). Ze spojitosti $\sin\frac\pi x\to1$, $\frac{2x}\pi\to\frac4\pi$. Tedy $(2-x)\operatorname{tg}\frac\pi x\to-\frac4\pi$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to2}\ln u(x)\cdot\operatorname{tg}\frac\pi x=1\cdot\frac{2}{16}\cdot\left(-\frac4\pi\right)=-\frac1{2\pi}\approx-0{,}159.$$` },
  ],
  scoring: 'Dle opravené práce: výpočet 10,5 b (tg 2,5 b; logaritmus 6 b; vyčíslení a dopočet 2 b), zdůvodnění 4,5 b (VOLSF u logaritmu 2 b, VOLSF u sinu 1 b, spojitosti 1,5 b).',
  graphs: [{
    title: 'Graf $h(x)=\\ln\\frac{\\sqrt{x+2}}{\\sqrt{x-1}+1}\\cdot\\operatorname{tg}\\frac{\\pi}{x}$',
    x: [1, 4], y: [-0.3, 0.05],
    fns: [{ f: x => ln(sqrt(x + 2) / (sqrt(x - 1) + 1)) * tg(PI / x), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: -1 / (2 * Math.PI), label: 'L = −1/(2π)' }],
    points: [{ x: 2, y: -1 / (2 * Math.PI), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\begin{cases}\cos\left(\pi\left(x+\frac{x^2}{2}\right)\right) & \text{pro }x\in(-1,0)\\ 1-x^2 & \text{pro }x\in\mathbb R\setminus(-1,0)\end{cases}$$`,
  answer: String.raw`$g$ je spojitá na $\mathbb R$. $g'(x)=-\pi(1+x)\sin\left(\pi\left(x+\frac{x^2}2\right)\right)$ na $(-1,0)$, $g'(x)=-2x$ na $(-\infty,-1)\cup(0,\infty)$; $g'(0)=0$; $g'_-(-1)=2$, $g'_+(-1)=0$, $g'(-1)$ neexistuje.`,
  hint: String.raw`Problémové jsou jen body napojení $-1$ a $0$. Ověřte spojitost a pak použijte větu o limitě derivace.`,
  tags: ['funkce zadaná po částech', 'věta o limitě derivace', 'jednostranné derivace'],
  steps: [
    { t: 'Spojitost mimo body napojení', b: String.raw`Na $(-1,0)$ je $g$ složením spojitých funkcí, na $(-\infty,-1)$ a $(0,\infty)$ polynom. Problémové jsou body $-1$ a $0$.` },
    { t: 'Spojitost v −1 a 0', b: String.raw`<b>Bod $-1$:</b> $g(-1)=1-1=0$, $\lim_{x\to-1^-}(1-x^2)=0$, $\lim_{x\to-1^+}\cos\left(\pi(x+\frac{x^2}2)\right)=\cos\left(-\frac\pi2\right)=0$ – spojitá.
<p><b>Bod $0$:</b> $g(0)=1$, $\lim_{x\to0^+}(1-x^2)=1$, $\lim_{x\to0^-}\cos\left(\pi(x+\frac{x^2}2)\right)=\cos0=1$ – spojitá.</p>
<b>$g$ je spojitá na celém $\mathbb R$.</b>` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`$$g'(x)=-\sin\left(\pi\left(x+\tfrac{x^2}2\right)\right)\cdot\pi(1+x)\ \text{ na }(-1,0),\qquad g'(x)=-2x\ \text{ na }(-\infty,-1)\cup(0,\infty).$$` },
    { t: 'Derivace v bodě 0', b: String.raw`$g$ je v $0$ spojitá, použijeme <b>větu o limitě derivace</b>:
$$g'_-(0)=\lim_{x\to0^-}\left(-\pi(1+x)\sin\left(\pi(x+\tfrac{x^2}2)\right)\right)=-\pi\cdot1\cdot0=0,\qquad g'_+(0)=\lim_{x\to0^+}(-2x)=0.$$
Tedy $g'(0)=0$.` },
    { t: 'Derivace v bodě −1', b: String.raw`$g$ je v $-1$ spojitá:
$$g'_-(-1)=\lim_{x\to-1^-}(-2x)=2,\qquad g'_+(-1)=\lim_{x\to-1^+}\left(-\pi(1+x)\sin\left(\pi(x+\tfrac{x^2}2)\right)\right)=-\pi\cdot0\cdot\sin\left(-\tfrac\pi2\right)=0.$$
Jednostranné derivace se liší, <b>$g'(-1)$ neexistuje</b> (graf má v $-1$ „zlom“).` },
  ],
  scoring: 'Dle opravené práce: 1 b spojitost mimo −1, 0; 1,5 b spojitost v −1; 1,5 b spojitost v 0; 2 b derivace na intervalech; 2 b derivace v 0; 2 b derivace v −1.',
  graphs: [{
    title: 'Graf $g$ a její derivace $g\'$',
    x: [-2, 1.5], y: [-3, 4],
    fns: [
      { f: x => (x > -1 && x < 0) ? cos(PI * (x + x * x / 2)) : 1 - x * x, label: '$g(x)$', plain: 'g' },
      { f: x => (x > -1 && x < 0) ? -PI * (1 + x) * sin(PI * (x + x * x / 2)) : -2 * x, label: "$g'(x)$", plain: "g'", dash: true },
    ],
    points: [{ x: -1, y: 0, label: 'zlom' }, { x: 0, y: 1, label: "g'(0)=0" }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\arcsin\frac{4x}{1-2x}.$$`,
  answer: String.raw`$D_f=\left[-\frac12,\frac16\right]$, spojitá, není sudá ani lichá. Rostoucí na celém $D_f$, globální minimum $f(-\frac12)=-\frac\pi2$, globální maximum $f(\frac16)=\frac\pi2$; $f'_+(-\frac12)=f'_-(\frac16)=+\infty$. Konkávní na $\left[-\frac12,-\frac1{2\sqrt3}\right]$, konvexní na $\left[-\frac1{2\sqrt3},\frac16\right]$, inflexe v $-\frac1{2\sqrt3}$ (hodnota $\arcsin(1-\sqrt3)\approx-0{,}821$). Asymptoty nejsou, $H_f=\left[-\frac\pi2,\frac\pi2\right]$.`,
  hint: String.raw`Definiční obor: $-1\le\frac{4x}{1-2x}\le1$ (rozlište znaménko $1-2x$). Při derivování se vyplatí upravit $1-\left(\frac{4x}{1-2x}\right)^2=\frac{(1+2x)(1-6x)}{(1-2x)^2}$.`,
  tags: ['průběh', 'arcsin', 'nevlastní derivace', 'omezený definiční obor'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Potřebujeme $x\ne\frac12$ a $-1\le\frac{4x}{1-2x}\le1$.
<ul><li>$x<\frac12$ ($1-2x>0$): $2x-1\le4x\le1-2x\iff x\ge-\frac12\ \wedge\ x\le\frac16$.</li>
<li>$x>\frac12$: nerovnosti se otočí, $2x-1\ge4x\ge1-2x\iff x\le-\frac12\ \wedge\ x\ge\frac16$ – spor.</li></ul>
$D_f=\left[-\frac12,\frac16\right]$, $f$ je zde spojitá (složení spojitých). Není sudá, lichá ani periodická (definiční obor není symetrický). Nulový bod $x=0$.` },
    { t: '2. Hodnoty v krajních bodech', b: String.raw`$D_f$ je uzavřený interval, $f$ je v krajních bodech spojitá:
$$f\left(-\tfrac12\right)=\arcsin\frac{-2}{2}=-\frac\pi2,\qquad f\left(\tfrac16\right)=\arcsin\frac{2/3}{2/3}=\frac\pi2.$$` },
    { t: '3. První derivace, monotonie', b: String.raw`Pro $x\in\left(-\frac12,\frac16\right)$:
$$\left(\frac{4x}{1-2x}\right)'=\frac{4(1-2x)+8x}{(1-2x)^2}=\frac4{(1-2x)^2},\qquad 1-\frac{16x^2}{(1-2x)^2}=\frac{(1-6x)(1+2x)}{(1-2x)^2},$$
$$f'(x)=\frac{1}{\sqrt{\frac{(1-6x)(1+2x)}{(1-2x)^2}}}\cdot\frac4{(1-2x)^2}=\frac{4}{(1-2x)\sqrt{(1-6x)(1+2x)}}>0$$
(pro $x<\frac12$ je $\sqrt{(1-2x)^2}=1-2x$). <b>$f$ je rostoucí na celém $D_f$</b>, lokální extrémy uvnitř nejsou; <b>globální minimum $-\frac\pi2$ v $-\frac12$, globální maximum $\frac\pi2$ v $\frac16$</b>.` },
    { t: '4. Derivace v krajních bodech', b: String.raw`$f$ je v krajních bodech spojitá, jednostranné derivace jsou limity $f'$:
$$f'_+\left(-\tfrac12\right)=\lim_{x\to-\frac12^+}\frac{4}{(1-2x)\sqrt{(1-6x)(1+2x)}}=\frac{4}{2\cdot\sqrt{4\cdot0^+}}=+\infty,$$
$$f'_-\left(\tfrac16\right)=\lim_{x\to\frac16^-}\frac{4}{\frac23\sqrt{0^+\cdot\frac43}}=+\infty.$$
V obou krajních bodech má graf svislou tečnu.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Píšeme $f'(x)=4(1-2x)^{-1}Q^{-1/2}$, kde $Q=(1-6x)(1+2x)=1-4x-12x^2$, $Q'=-4-24x$:
$$f''(x)=4\left[\frac{2}{(1-2x)^2Q^{1/2}}+\frac{(4+24x)}{2(1-2x)Q^{3/2}}\right]=\frac{4\left[2Q+(1-2x)(2+12x)\right]}{(1-2x)^2Q^{3/2}}=\frac{-16\,(12x^2-1)}{(1-2x)^2Q^{3/2}}.$$
(Úprava: $2Q+(1-2x)(2+12x)=2-8x-24x^2+2+8x-24x^2=4-48x^2$.) Jmenovatel je kladný, znaménko určuje $1-12x^2$: kladné pro $|x|<\frac1{2\sqrt3}\approx0{,}289$.
<table class="sign"><tr><th>interval</th><th>$\left(-\frac12,-\frac1{2\sqrt3}\right)$</th><th>$\left(-\frac1{2\sqrt3},\frac16\right)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td></tr></table>
(Bod $\frac1{2\sqrt3}>\frac16$ leží mimo $D_f$.) Inflexní bod $x=-\frac1{2\sqrt3}$, $f=\arcsin\frac{-2/\sqrt3}{1+1/\sqrt3}=\arcsin(1-\sqrt3)\approx-0{,}821$.` },
    { t: '6. Asymptoty', b: String.raw`$D_f$ je omezený uzavřený interval a $f$ je na něm spojitá – žádné asymptoty.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$f$ je spojitá a rostoucí, tedy $H_f=\left[f(-\frac12),f(\frac16)\right]=\left[-\frac\pi2,\frac\pi2\right]$. Graf viz níže.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\arcsin\\dfrac{4x}{1-2x}$',
    x: [-0.6, 0.3], y: [-1.8, 1.8],
    fns: [{ f: x => arcsin(4 * x / (1 - 2 * x)), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -0.5, y: -Math.PI / 2, label: 'min, svislá tečna' },
      { x: 1 / 6, y: Math.PI / 2, label: 'max, svislá tečna' },
      { x: -1 / (2 * Math.sqrt(3)), y: Math.asin(1 - Math.sqrt(3)), label: 'inflexe' },
      { x: 0, y: 0, label: '' },
    ],
  }],
},
]);
