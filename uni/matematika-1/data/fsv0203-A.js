addSource({ id: 'fsv0203-A', name: 'ZS 2002/03, verze A (23. 1. 2003)', lecturer: 'neuvedeno', year: '2002/03', file: 'Písemky_KubaCermak.pdf, s. 4–6' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti
$$\lim_{n\to\infty}\sqrt[n]{\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}}.$$`,
  answer: String.raw`$\dfrac{2}{\sqrt3}$`,
  hint: String.raw`Rozdíl odmocnin rozšiřte součtem odmocnin (typ $\infty-\infty$), pak z odmocniny vytkněte $\left(\frac{2}{\sqrt3}\right)^n$ a zbytek odhadněte dvěma strážníky.`,
  tags: ['rozšíření odmocnin', 'n-tá odmocnina', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření rozdílu odmocnin', b: String.raw`Pod $n$-tou odmocninou je rozdíl dvou výrazů, které oba rostou jako $3^{n/2}$ (typ $\infty-\infty$). Rozšíříme součtem odmocnin, $\sqrt a-\sqrt b=\dfrac{a-b}{\sqrt a+\sqrt b}$:
$$\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}=\frac{(3^n+2\cdot 2^n)-(3^n+2^n)}{\sqrt{3^n+2\cdot2^n}+\sqrt{3^n+2^n}}=\frac{2^n}{\sqrt{3^n+2\cdot2^n}+\sqrt{3^n+2^n}}.$$
Výraz je tedy kladný a $n$-tá odmocnina má smysl.` },
    { t: 'Vytknutí dominantních členů', b: String.raw`Ve jmenovateli vytkneme $\sqrt{3^n}=(\sqrt3)^n$:
$$\frac{2^n}{(\sqrt3)^n\left(\sqrt{1+2\left(\frac23\right)^n}+\sqrt{1+\left(\frac23\right)^n}\right)}=\left(\frac{2}{\sqrt3}\right)^{n}\cdot\frac{1}{B_n},\qquad B_n=\sqrt{1+2\left(\tfrac23\right)^n}+\sqrt{1+\left(\tfrac23\right)^n}.$$
Po odmocnění:
$$a_n=\frac{2}{\sqrt3}\cdot\sqrt[n]{\frac1{B_n}}.$$` },
    { t: 'Limita $\\sqrt[n]{1/B_n}$ – dva strážníci', b: String.raw`Protože $0<\left(\frac23\right)^n\le 1$, je $2\le B_n\le\sqrt3+\sqrt2<4$, tedy
$$\sqrt[n]{\tfrac14}\le\sqrt[n]{\frac1{B_n}}\le\sqrt[n]{\tfrac12}.$$
Známá limita $\lim\sqrt[n]{c}=1$ pro $c>0$ dává, že oba strážníci jdou k $1$, a podle <b>věty o dvou strážnících</b> $\sqrt[n]{1/B_n}\to1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{n\to\infty}a_n=\frac2{\sqrt3}\cdot1=\frac{2}{\sqrt3}=\frac{2\sqrt3}{3}\approx1{,}1547.$$
<p>Pozor: kdybychom rovnou psali „$\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}\approx0$“, dostali bychom nesmysl – rozdíl je sice malý vzhledem k $3^{n/2}$, ale pořád exponenciálně velký ($\approx 2^n/(2\cdot3^{n/2})$), a právě jeho základ $2/\sqrt3$ určuje limitu.</p>` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2/\\sqrt3$',
    x: [0, 61], y: [0.6, 1.25],
    seq: { a: n => 2 / Math.sqrt(3) * Math.pow(1 / (Math.sqrt(1 + 2 * Math.pow(2 / 3, n)) + Math.sqrt(1 + Math.pow(2 / 3, n))), 1 / n), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 2 / Math.sqrt(3), label: 'L = 2/√3' }],
    note: 'Konvergence je pomalá: $\\sqrt[n]{1/B_n}\\approx 2^{-1/n}$.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu funkce
$$\lim_{x\to1}\frac{x^{2x}-1}{\log(x^3)+(x-1)^2}.$$`,
  answer: String.raw`$\dfrac23$`,
  hint: String.raw`Napište $x^{2x}=e^{2x\log x}$ a použijte známé limity $\frac{e^y-1}{y}\to1$ a $\frac{\log x}{x-1}\to1$; čitatel i jmenovatel vydělte $x-1$.`,
  tags: ['známé limity', 'VOLSF', 'aritmetika limit', 'typ 0/0'],
  steps: [
    { t: 'Typ limity a přepis', b: String.raw`Pro $x\to1$ jde čitatel i jmenovatel k $0$ – typ $\frac00$. Pro $x>0$ je $x^{2x}=e^{2x\log x}$ a $\log(x^3)=3\log x$, takže
$$\frac{x^{2x}-1}{\log(x^3)+(x-1)^2}=\frac{e^{2x\log x}-1}{3\log x+(x-1)^2}.$$` },
    { t: 'Rozklad na známé limity', b: String.raw`Pro $x\ne1$ blízko $1$ je $2x\log x\ne0$, můžeme tedy psát
$$\frac{e^{2x\log x}-1}{3\log x+(x-1)^2}=\frac{e^{2x\log x}-1}{2x\log x}\cdot\frac{2x\cdot\dfrac{\log x}{x-1}}{3\dfrac{\log x}{x-1}+(x-1)}$$
(čitatel i jmenovatel druhého zlomku jsme vydělili $x-1\ne0$).` },
    { t: 'Jednotlivé limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to1}\frac{e^{2x\log x}-1}{2x\log x}=1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{e^y-1}{y}=1$, vnitřní $g(x)=2x\log x\to0$ a $g(x)\ne0$ na prstencovém okolí $P(1,\tfrac12)$.</li>
<li>$\displaystyle\lim_{x\to1}\frac{\log x}{x-1}=1$ – známá limita (VOLSF se substitucí $y=x-1$ a $\lim_{y\to0}\frac{\log(1+y)}{y}=1$).</li>
<li>$\lim_{x\to1}2x=2$, $\lim_{x\to1}(x-1)=0$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Jmenovatel druhého zlomku má limitu $3\cdot1+0=3\ne0$, proto z aritmetiky limit
$$\lim_{x\to1}\frac{x^{2x}-1}{\log(x^3)+(x-1)^2}=1\cdot\frac{2\cdot1}{3\cdot1+0}=\frac23.$$` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\frac{x^{2x}-1}{\\log(x^3)+(x-1)^2}$ v okolí $1$',
    x: [0.3, 2], y: [0, 1.5],
    fns: [{ f: x => (Math.pow(x, 2 * x) - 1) / (3 * ln(x) + (x - 1) ** 2), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 2 / 3, label: 'L = 2/3' }],
    points: [{ x: 1, y: 2 / 3, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 15, level: 2,
  task: String.raw`Spočtěte derivaci funkce (resp. jednostranné derivace)
$$f(x)=\begin{cases}\operatorname{sgn}(\operatorname{tg}x), & x\in\mathbb R\setminus\{\frac\pi2+k\pi;\ k\in\mathbb Z\};\\ 1, & x\in\{\frac\pi2+k\pi;\ k\in\mathbb Z\}\end{cases}$$
ve všech bodech, kde existuje.`,
  answer: String.raw`$f'(x)=0$ pro $x\in\bigcup_{k\in\mathbb Z}\left(\left(-\frac\pi2+k\pi,k\pi\right)\cup\left(k\pi,\frac\pi2+k\pi\right)\right)$; $f'(k\pi)=+\infty$; v bodech $\frac\pi2+k\pi$: $f'_-=0$, $f'_+=-\infty$ (derivace neexistuje).`,
  hint: String.raw`Funkce je po částech konstantní (hodnoty $-1,0,1$). Mimo body $k\pi$ a $\frac\pi2+k\pi$ je derivace nula; v těchto bodech počítejte jednostranné derivace z definice.`,
  tags: ['signum', 'jednostranné derivace', 'derivace z definice', 'nevlastní derivace'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`Funkce $\operatorname{tg}$ má periodu $\pi$, stačí vyšetřit $x\in\left(-\frac\pi2,\frac\pi2\right]$:
<ul>
<li>$x\in\left(-\frac\pi2,0\right)$: $\operatorname{tg}x<0$, $f(x)=-1$;</li>
<li>$x=0$: $\operatorname{tg}0=0$, $f(0)=0$;</li>
<li>$x\in\left(0,\frac\pi2\right)$: $\operatorname{tg}x>0$, $f(x)=1$;</li>
<li>$x=\frac\pi2$: $f\left(\frac\pi2\right)=1$ (dodefinováno).</li>
</ul>
Totéž platí posunuté o $k\pi$.` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`Na každém intervalu $\left(-\frac\pi2+k\pi,k\pi\right)$ i $\left(k\pi,\frac\pi2+k\pi\right)$ je $f$ konstantní, tedy
$$f'(x)=0.$$` },
    { t: 'Body $k\\pi$', b: String.raw`$f(k\pi)=0$, zleva je $f=-1$, zprava $f=1$ (funkce tu není spojitá ani z jedné strany). Z definice:
$$f'_-(k\pi)=\lim_{x\to k\pi^-}\frac{f(x)-f(k\pi)}{x-k\pi}=\lim_{x\to k\pi^-}\frac{-1-0}{x-k\pi}=\frac{-1}{0^-}=+\infty,$$
$$f'_+(k\pi)=\lim_{x\to k\pi^+}\frac{1-0}{x-k\pi}=\frac{1}{0^+}=+\infty.$$
Obě jednostranné derivace jsou rovny $+\infty$, tedy $f'(k\pi)=+\infty$ (nevlastní derivace; funkce v bodě „vyskočí“ nahoru).` },
    { t: 'Body $\\frac\\pi2+k\\pi$', b: String.raw`$f\left(\frac\pi2+k\pi\right)=1$. Zleva (interval $\left(k\pi,\frac\pi2+k\pi\right)$) je $f=1$, zprava (interval $\left(\frac\pi2+k\pi,(k+1)\pi\right)$) je $f=-1$. Označme $a=\frac\pi2+k\pi$:
$$f'_-(a)=\lim_{x\to a^-}\frac{1-1}{x-a}=0,\qquad f'_+(a)=\lim_{x\to a^+}\frac{-1-1}{x-a}=\frac{-2}{0^+}=-\infty.$$
Jednostranné derivace se liší, <b>derivace v bodě $a$ neexistuje</b>. (Funkce je v $a$ spojitá zleva, zprava ne.)` },
    { t: 'Závěr', b: String.raw`$$f'(x)=\begin{cases}0, & x\in\bigcup_{k\in\mathbb Z}\left(-\frac\pi2+k\pi,k\pi\right)\cup\left(k\pi,\frac\pi2+k\pi\right),\\ +\infty, & x=k\pi,\end{cases}$$
$f'_-\left(\frac\pi2+k\pi\right)=0$, $f'_+\left(\frac\pi2+k\pi\right)=-\infty$, $k\in\mathbb Z$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{sgn}(\\operatorname{tg}x)$, v $\\frac\\pi2+k\\pi$ hodnota 1',
    x: [-4.8, 4.8], y: [-1.6, 1.6],
    fns: [{ f: x => sgn(Math.tan(x)), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -Math.PI, y: 0 }, { x: -Math.PI, y: -1, open: true }, { x: -Math.PI, y: 1, open: true },
      { x: 0, y: 0, label: 'f(0)=0' }, { x: 0, y: -1, open: true }, { x: 0, y: 1, open: true },
      { x: Math.PI, y: 0 }, { x: Math.PI, y: -1, open: true }, { x: Math.PI, y: 1, open: true },
      { x: -Math.PI / 2, y: 1 }, { x: -Math.PI / 2, y: -1, open: true },
      { x: Math.PI / 2, y: 1, label: 'f(π/2)=1' }, { x: Math.PI / 2, y: -1, open: true },
      { x: 3 * Math.PI / 2, y: 1 }, { x: 3 * Math.PI / 2, y: -1, open: true },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = jednostranná limita.',
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$h(x)=\frac{\cos x}{1+\sin x}.$$`,
  answer: String.raw`$D_h=\mathbb R\setminus\{-\frac\pi2+2k\pi\}$, $2\pi$-periodická, $h(x)=\operatorname{tg}\left(\frac\pi4-\frac x2\right)$. $h'(x)=-\frac1{1+\sin x}<0$: klesající na každém intervalu $\left(-\frac\pi2+2k\pi,\frac{3\pi}2+2k\pi\right)$, žádné extrémy. $\lim_{x\to(-\pi/2+2k\pi)^+}h=+\infty$, $\lim_{x\to(-\pi/2+2k\pi)^-}h=-\infty$, $H_h=\mathbb R$. $h''=\frac{\cos x}{(1+\sin x)^2}$: konvexní na $\left(-\frac\pi2+2k\pi,\frac\pi2+2k\pi\right)$, konkávní na $\left(\frac\pi2+2k\pi,\frac{3\pi}2+2k\pi\right)$, inflexe a nulové body $\frac\pi2+2k\pi$. Svislé asymptoty $x=-\frac\pi2+2k\pi$, v $\pm\infty$ asymptoty nejsou.`,
  hint: String.raw`Funkce je $2\pi$-periodická, stačí ji vyšetřit na jedné periodě, např. $\left(-\frac\pi2,\frac{3\pi}2\right)$. Derivace se díky $\sin^2+\cos^2=1$ velmi zjednoduší.`,
  tags: ['průběh', 'goniometrická funkce', 'periodicita', 'svislá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Jmenovatel $1+\sin x=0\iff\sin x=-1\iff x=-\frac\pi2+2k\pi$. Tedy
$$D_h=\mathbb R\setminus\left\{-\tfrac\pi2+2k\pi;\ k\in\mathbb Z\right\}.$$
Na $D_h$ je $h$ spojitá (podíl spojitých funkcí). Je <b>$2\pi$-periodická</b>, takže stačí vyšetřit interval $\left(-\frac\pi2,\frac{3\pi}2\right)$. Není sudá ani lichá ($D_h$ není symetrický: $-\frac\pi2\notin D_h$, ale $\frac\pi2\in D_h$).
<p>Užitečná úprava: $\dfrac{\cos x}{1+\sin x}=\dfrac{\cos x(1-\sin x)}{1-\sin^2x}=\dfrac{1-\sin x}{\cos x}$ (kde $\cos x\ne0$), a pomocí vzorců pro poloviční úhel $h(x)=\operatorname{tg}\left(\frac\pi4-\frac x2\right)$. Graf je tedy posunutý a natažený (a překlopený) graf tangenty.</p>
Nulové body: $\cos x=0$, $\sin x\ne-1$, tj. $x=\frac\pi2+2k\pi$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`V bodě $-\frac\pi2$ (a posunutých): čitatel $\cos x\to0$, jmenovatel $1+\sin x\to0^+$. Použijeme tvar $h=\frac{1-\sin x}{\cos x}$: čitatel $\to2$, a $\cos x\to0^+$ pro $x\to-\frac\pi2^+$, $\cos x\to0^-$ pro $x\to-\frac\pi2^-$ (tj. $x\to\frac{3\pi}2^-$). Proto
$$\lim_{x\to-\frac\pi2^+}h(x)=\frac{2}{0^+}=+\infty,\qquad\lim_{x\to\frac{3\pi}2^-}h(x)=\frac{2}{0^-}=-\infty.$$
V $\pm\infty$ limita neexistuje (periodická nekonstantní funkce). Na intervalu $\left(-\frac\pi2,\frac{3\pi}2\right)$ je $h$ spojitá a nabývá hodnot od $-\infty$ do $+\infty$, tedy $H_h=\mathbb R$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$h'(x)=\frac{-\sin x(1+\sin x)-\cos x\cdot\cos x}{(1+\sin x)^2}=\frac{-\sin x-(\sin^2x+\cos^2x)}{(1+\sin x)^2}=\frac{-(1+\sin x)}{(1+\sin x)^2}=-\frac{1}{1+\sin x}.$$
Na $D_h$ je $1+\sin x>0$, proto $h'(x)<0$: <b>$h$ je klesající na každém intervalu $\left(-\frac\pi2+2k\pi,\frac{3\pi}2+2k\pi\right)$</b>. (Na celém $D_h$ klesající není – po průchodu asymptotou skočí z $-\infty$ na $+\infty$.)
Lokální ani globální extrémy nemá ($h'\ne0$ a $D_h$ je sjednocení otevřených intervalů).` },
    { t: '4. Problémové body', b: String.raw`Žádné body $D_h$, kde by se derivace musela počítat zvlášť, nejsou – vzorec $h'(x)=-\frac1{1+\sin x}$ platí na celém $D_h$.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`$$h''(x)=\left(-(1+\sin x)^{-1}\right)'=\frac{\cos x}{(1+\sin x)^2}.$$
Znaménko určuje $\cos x$:
<table class="sign"><tr><th>interval</th><th>$\left(-\frac\pi2,\frac\pi2\right)$</th><th>$\left(\frac\pi2,\frac{3\pi}2\right)$</th></tr>
<tr><td>$h''$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$h$</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body: $x=\frac\pi2+2k\pi$, kde $h=0$ a $h'=-\frac12$.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty: $x=-\frac\pi2+2k\pi$, $k\in\mathbb Z$ (jednostranné limity jsou nevlastní).
Asymptota v $\pm\infty$ neexistuje: $\lim_{x\to\pm\infty}h(x)$ ani $\lim\frac{h(x)}x$ (resp. $\lim(h(x)-kx)$) neexistují, funkce je periodická a neomezená.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$H_h=\mathbb R$. Graf se opakuje s periodou $2\pi$, na každé periodě vypadá jako klesající větev tangenty se středem symetrie v inflexním bodě $\left(\frac\pi2,0\right)$; viz graf níže.` },
  ],
  graphs: [{
    title: 'Graf $h(x)=\\frac{\\cos x}{1+\\sin x}$',
    x: [-5, 8.5], y: [-5, 5],
    fns: [{ f: x => cos(x) / (1 + sin(x)), label: '$h(x)$', plain: 'h' }],
    asymptotes: [{ x: -Math.PI / 2 }, { x: 3 * Math.PI / 2 }],
    points: [
      { x: Math.PI / 2, y: 0, label: 'inflexe π/2' },
      { x: Math.PI / 2 - 2 * Math.PI, y: 0, label: 'inflexe' },
      { x: Math.PI / 2 + 2 * Math.PI, y: 0, label: 'inflexe' },
      { x: 0, y: 1, label: 'h(0)=1' },
    ],
  }],
},
]);
