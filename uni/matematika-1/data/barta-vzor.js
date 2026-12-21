addSource({
  id: 'barta-vzor',
  name: 'Bárta – vzorová písemka',
  lecturer: 'Bárta',
  year: '2026/27',
  file: 'zk_0.pdf',
}, [
{
  n: 1, cat: 'posl', points: 10, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{2^n\sqrt[3]{n^3+n^2}-n\sqrt[3]{8^n+1}}{\sqrt[n]{2^{n^2}+1}}.$$`,
  answer: String.raw`$\dfrac13$`,
  hint: String.raw`Rozdíl dvou třetích odmocnin rozšiřte pomocí $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$, pak vytkněte nejrychleji rostoucí člen. Jmenovatel je $2^n\sqrt[n]{1+2^{-n^2}}$.`,
  tags: ['rozšíření odmocnin', 'růstová škála', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření rozdílu třetích odmocnin', b: String.raw`
Označme $a=2^n\sqrt[3]{n^3+n^2}$ a $b=n\sqrt[3]{8^n+1}$. Obě veličiny rostou jako $2^n n$, takže v čitateli je typ „$\infty-\infty$“.
Použijeme vzorec $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$:
$$a^3-b^3 = 2^{3n}(n^3+n^2)-n^3(2^{3n}+1)=2^{3n}n^2-n^3,$$
$$a^2+ab+b^2 = 2^{2n}\sqrt[3]{n^3+n^2}^{\,2}+2^n n\sqrt[3]{n^3+n^2}\sqrt[3]{8^n+1}+n^2\sqrt[3]{8^n+1}^{\,2}.$$` },
    { t: 'Vytknutí nejrychleji rostoucích členů', b: String.raw`
V čitateli vytkneme $2^{3n}n^2$: $\;a^3-b^3=2^{3n}n^2\left(1-\dfrac{n}{8^n}\right)$.
Ve jmenovateli vytkneme $2^{2n}n^2$ (z $\sqrt[3]{n^3+n^2}$ vytkneme $n$, z $\sqrt[3]{8^n+1}$ vytkneme $2^n$):
$$a^2+ab+b^2 = 2^{2n}n^2\Big[\underbrace{\sqrt[3]{1+\tfrac1n}^{\,2}+\sqrt[3]{1+\tfrac1n}\sqrt[3]{1+2^{-3n}}+\sqrt[3]{1+2^{-3n}}^{\,2}}_{=:A_n}\Big].$$
Tedy čitatel zadaného zlomku je $\dfrac{2^{3n}n^2(1-n8^{-n})}{2^{2n}n^2A_n}=2^n\,\dfrac{1-n8^{-n}}{A_n}$.` },
    { t: 'Úprava jmenovatele', b: String.raw`
$$\sqrt[n]{2^{n^2}+1}=\sqrt[n]{2^{n^2}\left(1+2^{-n^2}\right)}=2^n\sqrt[n]{1+2^{-n^2}}.$$
Po zkrácení $2^n$ dostáváme
$$\lim_{n\to\infty}\frac{1-n8^{-n}}{A_n\cdot\sqrt[n]{1+2^{-n^2}}}.$$` },
    { t: 'Výpočet dílčích limit', b: String.raw`
<ul>
<li>$\lim \dfrac{n}{8^n}=0$ podle růstové škály ($n^a\ll q^n$ pro $q>1$), proto čitatel $\to 1$.</li>
<li>$1\le\sqrt[3]{1+\frac1n}\le 1+\frac1n$ a $1\le\sqrt[3]{1+2^{-3n}}\le 1+2^{-3n}$, obě horní meze $\to1$, tedy podle <b>dvou strážníků</b> obě odmocniny $\to1$ a z aritmetiky limit $A_n\to 1+1+1=3$.</li>
<li>$1\le\sqrt[n]{1+2^{-n^2}}\le 1+2^{-n^2}\to 1$, tedy i tato odmocnina $\to 1$ (dva strážníci).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (jmenovatel má nenulovou limitu $3\cdot1=3$):
$$\lim_{n\to\infty}\frac{1-n8^{-n}}{A_n\sqrt[n]{1+2^{-n^2}}}=\frac{1-0}{3\cdot 1}=\frac13.$$` },
  ],
  scoring: '2 b roznásobení odmocnin, 3 b vytknutí nejrychleji rostoucího členu, 2 b aritmetika limit a výsledek, 3 b zdůvodnění tří limit v závěru.',
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $1/3$',
    x: [0, 41], y: [0.2, 0.4],
    seq: { a: n => (Math.pow(2, n) * cbrt(n ** 3 + n ** 2) - n * Math.pow(2, n) * cbrt(1 + Math.pow(8, -n))) / (Math.pow(2, n) * Math.pow(1 + Math.pow(2, -n * n), 1 / n)), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1 / 3, label: 'L = 1/3' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0}\left(2^{\cos x}-1\right)^{\frac{1}{\arcsin^2 x}}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp\!\left(\frac{\ln(2^{\cos x}-1)}{\arcsin^2 x}\right)$ a exponent rozložte na součin známých limit.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`
Pro $x$ blízko $0$ je $2^{\cos x}-1>0$, takže
$$\left(2^{\cos x}-1\right)^{\frac{1}{\arcsin^2 x}}=\exp\!\left(\frac{\ln\left(2^{\cos x}-1\right)}{\arcsin^2 x}\right).$$
Základ $\to 2^1-1=1$ a exponent $\to\infty$, jde o typ $1^\infty$. Spočteme limitu exponentu.` },
    { t: 'Rozklad exponentu na známé limity', b: String.raw`
Pro $x\ne0$ blízko nuly ($\cos x\ne1$) platí
$$\frac{\ln(2^{\cos x}-1)}{\arcsin^2 x}=\left(\frac{x}{\arcsin x}\right)^{\!2}\cdot\frac{\ln(2^{\cos x}-1)}{2^{\cos x}-2}\cdot 2\cdot\frac{2^{\cos x-1}-1}{\cos x-1}\cdot\frac{\cos x-1}{x^2}.$$
(Použili jsme $2^{\cos x}-2=2\,(2^{\cos x-1}-1)$.)` },
    { t: 'Jednotlivé limity', b: String.raw`
<ul>
<li>$\displaystyle\lim_{x\to0}\frac{x}{\arcsin x}=1$ – známá limita.</li>
<li>$\displaystyle\lim_{x\to0}\frac{\ln(2^{\cos x}-1)}{2^{\cos x}-2}=1$ podle <b>VOLSF</b> (věta o limitě složené funkce): vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $y=2^{\cos x}-1\to1$ a na prstencovém okolí $P(0,\pi)$ je $y\ne1$, protože $\cos x\ne1$.</li>
<li>$\displaystyle\lim_{x\to0}\frac{2^{\cos x-1}-1}{\cos x-1}=\ln2\cdot\lim_{x\to0}\frac{e^{\ln2(\cos x-1)}-1}{\ln2(\cos x-1)}=\ln 2$ podle VOLSF s vnější $\lim_{z\to0}\frac{e^z-1}{z}=1$; vnitřní funkce $\ln2(\cos x-1)\ne0$ na $P(0,\pi)$.</li>
<li>$\displaystyle\lim_{x\to0}\frac{\cos x-1}{x^2}=-\frac12$ – známá limita.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit: exponent $\to 1^2\cdot1\cdot2\cdot\ln2\cdot\left(-\tfrac12\right)=-\ln 2$.
Protože $\exp$ je spojitá v bodě $-\ln2$, je
$$\lim_{x\to0}\left(2^{\cos x}-1\right)^{\frac{1}{\arcsin^2 x}}=e^{-\ln 2}=\frac12.$$` },
  ],
  scoring: '2 b přepis pomocí exponenciály, 2 b x/arcsin x, 3 b logaritmus, 3 b (2^{cos x−1}−1)/(cos x−1), 2 b (cos x−1)/x², 1 b aritmetika limit, 2 b spojitost exponenciály a výsledek.',
  graphs: [{
    title: 'Graf $g(x)=(2^{\\cos x}-1)^{1/\\arcsin^2 x}$ v okolí nuly',
    x: [-1.2, 1.2], y: [0, 1],
    fns: [{ f: x => Math.pow(Math.pow(2, cos(x)) - 1, 1 / arcsin(x) ** 2), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
    points: [{ x: 0, y: 0.5, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=[x+1]\,x^3.$$
(Výraz $[z]$ značí celou část čísla $z\in\mathbb R$.)`,
  answer: String.raw`$f$ je spojitá na $\mathbb R\setminus(\mathbb Z\setminus\{0\})$, v celých $k\neq0$ je jen zprava spojitá. Pro $x\in(k,k+1)$: $f'(x)=3(k+1)x^2$. V celých číslech: $f'_+(k)=3(k+1)k^2$, $f'_-(k)=+\infty$ pro $k\ge1$, $f'_-(k)=-\infty$ pro $k\le-1$, $f'(0)=0$.`,
  hint: String.raw`Na každém intervalu $[k,k+1)$ je $[x+1]=k+1$ konstanta. Problémové jsou jen celé body – tam spočtěte jednostranné limity a jednostranné derivace.`,
  tags: ['celá část', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`Pro $x\in[k,k+1)$, $k\in\mathbb Z$, je $[x+1]=k+1$, tedy $f(x)=(k+1)x^3$.
Na otevřeném intervalu $(k,k+1)$ je $f$ polynom, tedy spojitá a má derivaci $f'(x)=3(k+1)x^2$.
V bodě $k$ je $f$ spojitá zprava (polynom $(k+1)x^3$ platí na $[k,k+1)$).` },
    { t: 'Spojitost zleva v celých číslech', b: String.raw`Na $[k-1,k)$ je $f(x)=kx^3$, proto
$$\lim_{x\to k^-}f(x)=k\cdot k^3=k^4,\qquad f(k)=(k+1)k^3=k^4+k^3.$$
Rovnost nastává právě když $k^3=0$, tj. $k=0$. <b>$f$ je spojitá v $0$, v ostatních celých číslech není spojitá zleva</b> (je tam jen spojitá zprava).` },
    { t: 'Derivace zprava v celých číslech', b: String.raw`Na $[k,k+1)$ je $f(x)=(k+1)x^3$, takže
$$f'_+(k)=\lim_{h\to0^+}\frac{(k+1)(k+h)^3-(k+1)k^3}{h}=3(k+1)k^2.$$` },
    { t: 'Derivace zleva v celých číslech', b: String.raw`Z definice (na $[k-1,k)$ je $f(x)=kx^3$):
$$f'_-(k)=\lim_{h\to0^+}\frac{f(k)-f(k-h)}{h}=\lim_{h\to0^+}\frac{k^4+k^3-k(k-h)^3}{h}=\lim_{h\to0^+}\left(\frac{k^3}{h}+3k^3-3k^2h+kh^2\right).$$
<ul><li>$k\ge1$: $k^3>0$, tedy $f'_-(k)=+\infty$.</li>
<li>$k\le-1$: $k^3<0$, tedy $f'_-(k)=-\infty$.</li>
<li>$k=0$: $f'_-(0)=0$.</li></ul>
(Nevlastní jednostranná derivace v bodě nespojitosti zleva je typická – funkce „skáče“.)` },
    { t: 'Závěr', b: String.raw`$f'(x)=3(k+1)x^2$ pro $x\in(k,k+1)$; v bodě $0$ je $f'_+(0)=f'_-(0)=0$, tedy $f'(0)=0$. V ostatních celých číslech derivace neexistuje ($f'_+(k)=3(k+1)k^2$, $f'_-(k)=\pm\infty$).` },
  ],
  scoring: '4 b spojitost, 2 b derivace v necelých číslech, 4 b derivace v celých číslech.',
  graphs: [{
    title: 'Graf $f(x)=[x+1]x^3$',
    x: [-2.5, 2.3], y: [-10, 26],
    fns: [{ f: x => floor(x + 1) * x ** 3, label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -2, y: -1 * -8, label: '' }, { x: -2, y: 16, open: true },
      { x: -1, y: 0 }, { x: -1, y: 1, open: true },
      { x: 1, y: 2, label: 'f(1)=2' }, { x: 1, y: 1, open: true },
      { x: 2, y: 24 }, { x: 2, y: 16, open: true },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = limita zleva. Spojitá je jen v $0$.',
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt[3]{x^2+\frac1x}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$, $H_f=\mathbb R$. Klesající na $(-\infty,0)$ a na $(0,2^{-1/3}]$, rostoucí na $[2^{-1/3},\infty)$, lokální minimum v $2^{-1/3}$ s hodnotou $\sqrt[3]{3}\cdot2^{-2/9}\approx1{,}236$. $f'(-1)=-\infty$. Konvexní na $(-1,\sqrt[3]{5-3\sqrt3})$ a $(0,\sqrt[3]{5+3\sqrt3})$, konkávní na $(-\infty,-1)$, $(\sqrt[3]{5-3\sqrt3},0)$, $(\sqrt[3]{5+3\sqrt3},\infty)$; inflexní body $\sqrt[3]{5\pm3\sqrt3}$. Svislá asymptota $x=0$, v $\pm\infty$ asymptoty nejsou.`,
  hint: String.raw`Pozor na bod $x=-1$, kde je výraz pod odmocninou nulový – tam derivaci počítejte jako limitu $f'$ (funkce je spojitá).`,
  tags: ['průběh', 'třetí odmocnina', 'nevlastní derivace'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Třetí odmocnina je definována na celém $\mathbb R$, problém je jen $\frac1x$: $D_f=\mathbb R\setminus\{0\}$. Na $D_f$ je $f$ spojitá (složení spojitých funkcí). Funkce není sudá, lichá ani periodická.
Nulový bod: $x^2+\frac1x=\frac{x^3+1}{x}=0\iff x=-1$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`
$$\lim_{x\to\pm\infty}f(x)=\lim_{x\to\pm\infty}\sqrt[3]{x^2}\,\sqrt[3]{1+x^{-3}}=+\infty,$$
$$\lim_{x\to0^\pm}f(x)=\lim_{x\to0^\pm}\frac{\sqrt[3]{x^3+1}}{\sqrt[3]{x}}=\pm\infty.$$
Globální extrémy tedy neexistují. Na $(-\infty,0)$ je $f$ spojitá a nabývá hodnot od $-\infty$ do $+\infty$, proto $H_f=\mathbb R$.` },
    { t: '3. První derivace, monotonie', b: String.raw`Pro $x\ne0,-1$:
$$f'(x)=\frac13\left(x^2+\frac1x\right)^{-2/3}\!\left(2x-\frac1{x^2}\right)=\frac{2x^3-1}{3x^2\sqrt[3]{\left(x^2+\frac1x\right)^2}}.$$
Jmenovatel je kladný, znaménko určuje $2x^3-1$: $f'>0$ pro $x>2^{-1/3}$, $f'<0$ pro $x<2^{-1/3}$ ($x\ne0,-1$).
<b>$f$ je klesající na $(-\infty,0)$ a na $(0,2^{-1/3}]$, rostoucí na $[2^{-1/3},+\infty)$.</b>
V bodě $2^{-1/3}=\sqrt[3]{1/2}$ je lokální minimum, $f(2^{-1/3})=\sqrt[3]{2^{-2/3}+2^{1/3}}=\sqrt[3]{3\cdot2^{-2/3}}\approx1{,}236$.` },
    { t: '4. Derivace v bodě −1', b: String.raw`$f$ je spojitá v $-1$, tedy jednostranné derivace jsou limitami derivace:
$$f'_\pm(-1)=\lim_{x\to-1^\pm}\frac{2x^3-1}{3x^2\sqrt[3]{\left(x^2+\frac1x\right)^2}}=\frac{-3}{3\cdot(0^+)}=-\infty.$$
Graf má v $-1$ svislou tečnu.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Pro $x\ne0,-1$ (po úpravě):
$$f''(x)=\frac29\left(x^2+\frac1x\right)^{-5/3}x^{-4}\left(-x^6+10x^3+2\right).$$
Znaménko $\left(x^2+\frac1x\right)^{-5/3}$ je znaménko $\frac{x^3+1}{x}$: kladné pro $x<-1$ a $x>0$, záporné na $(-1,0)$.
Polynom $-t^2+10t+2$ ($t=x^3$) má kořeny $t=5\pm3\sqrt3$ a je kladný mezi nimi. Kořeny v $x$: $\sqrt[3]{5-3\sqrt3}\approx-0{,}581$ a $\sqrt[3]{5+3\sqrt3}\approx2{,}168$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1;-0{,}58)$</th><th>$(-0{,}58;0)$</th><th>$(0;2{,}17)$</th><th>$(2{,}17;\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body: $\sqrt[3]{5\pm3\sqrt3}$. (V $-1$ se konvexita mění také, ale derivace je tam nevlastní.)` },
    { t: '6. Asymptoty', b: String.raw`$x=0$ je svislá asymptota (jednostranné limity $\pm\infty$).
V $\pm\infty$: $\lim\frac{f(x)}{x}=\lim\frac{\sqrt[3]{x^2}\sqrt[3]{1+x^{-3}}}{x}=0$, ale $\lim f(x)=+\infty$, takže asymptota v $\pm\infty$ neexistuje.` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  scoring: '2 b body 1 a 2, 2 b limity, 1 b obor hodnot, 3 b 1. derivace, monotonie, extrém, 1 b derivace v −1, 3 b 2. derivace, konvexita, inflexe, 1 b asymptoty, 2 b graf.',
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{x^2+1/x}$',
    x: [-4, 4.5], y: [-4, 4],
    fns: [{ f: x => cbrt(x * x + 1 / x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 0 }],
    points: [
      { x: Math.pow(2, -1 / 3), y: cbrt(3) * Math.pow(2, -2 / 9), label: 'min' },
      { x: -1, y: 0, label: 'svislá tečna' },
      { x: cbrt(5 - 3 * Math.sqrt(3)), y: cbrt(Math.pow(cbrt(5 - 3 * Math.sqrt(3)), 2) + 1 / cbrt(5 - 3 * Math.sqrt(3))), label: 'inflexe' },
      { x: cbrt(5 + 3 * Math.sqrt(3)), y: cbrt(Math.pow(cbrt(5 + 3 * Math.sqrt(3)), 2) + 1 / cbrt(5 + 3 * Math.sqrt(3))), label: 'inflexe' },
    ],
  }],
},
]);
