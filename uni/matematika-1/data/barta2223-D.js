addSource({
  id: 'barta2223-D',
  name: 'Bárta – ZS 2022/23, verze D (1. 2. 2023)',
  lecturer: 'Bárta',
  year: '2022/23',
  file: 'zk_pisemky2223.pdf (verze D) + 2_Barta_2022_2023_pisemky_reseni_pisD.pdf',
}, [
{
  n: 1, cat: 'posl', points: 10, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{\sqrt[3]{8^n+n4^n}-\sqrt[3]{8^n-n4^n}}{n+5}.$$`,
  answer: String.raw`$\dfrac23$`,
  hint: String.raw`Rozdíl třetích odmocnin rozšiřte podle $\sqrt[3]a-\sqrt[3]b=\frac{a-b}{\sqrt[3]{a^2}+\sqrt[3]{ab}+\sqrt[3]{b^2}}$ a ve jmenovateli vytkněte $4^n=\sqrt[3]{8^n}^{\,2}$.`,
  tags: ['rozšíření odmocnin', 'vytýkání', 'podílové kritérium', 'věta o limitě odmocniny'],
  steps: [
    { t: 'Rozšíření rozdílu třetích odmocnin', b: String.raw`Oba členy se chovají jako $\sqrt[3]{8^n}=2^n$, typ „$\infty-\infty$“. Pro $a=8^n+n4^n$, $b=8^n-n4^n$ ($b>0$ pro $n\ge1$):
$$\sqrt[3]a-\sqrt[3]b=\frac{a-b}{\sqrt[3]{a}^{\,2}+\sqrt[3]{a}\sqrt[3]{b}+\sqrt[3]{b}^{\,2}},\qquad a-b=2n4^n.$$` },
    { t: 'Vytknutí ve jmenovateli', b: String.raw`$\sqrt[3]{8^n\pm n4^n}=2^n\sqrt[3]{1\pm n2^{-n}}$, tedy
$$\sqrt[3]{a}^{\,2}+\sqrt[3]{ab}+\sqrt[3]{b}^{\,2}=4^n\Big(\underbrace{\sqrt[3]{1+n2^{-n}}^{\,2}+\sqrt[3]{1+n2^{-n}}\sqrt[3]{1-n2^{-n}}+\sqrt[3]{1-n2^{-n}}^{\,2}}_{=:A_n}\Big).$$
Po zkrácení $4^n$:
$$a_n=\frac{2n}{n+5}\cdot\frac1{A_n}=\frac{2}{1+\frac5n}\cdot\frac1{A_n}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\frac{n}{2^n}\to0$: podílové kritérium, $\frac{(n+1)/2^{n+1}}{n/2^n}=\frac{n+1}{n}\cdot\frac12\to\frac12<1$.</li>
<li>Tedy $1\pm n2^{-n}\to1$ a podle <b>věty o limitě odmocniny</b> ($c_n\to c\Rightarrow\sqrt[3]{c_n}\to\sqrt[3]c$) je $\sqrt[3]{1\pm n2^{-n}}\to1$, takže $A_n\to3$.</li>
<li>$\frac5n\to0$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (jmenovatele mají nenulové limity):
$$\lim_{n\to\infty}a_n=\frac{2}{1+0}\cdot\frac13=\frac23.$$` },
  ],
  scoring: '2 b rozšíření, 2 b vytknutí 4ⁿ, 1 b 2n/(n+5) → 2, 1 b aritmetika limit, 1 b výsledek, 2 b n/2ⁿ → 0, 1 b věta o odmocninách.',
  graphs: [{
    title: 'Členy posloupnosti a limita $2/3$',
    x: [0, 81], y: [0, 0.75],
    seq: { a: n => { const p = cbrt(1 + n * Math.pow(2, -n)), m = cbrt(1 - n * Math.pow(2, -n)); return 2 * n / (n + 5) / (p * p + p * m + m * m); }, from: 1, to: 80, label: '$a_n$' },
    hlines: [{ y: 2 / 3, label: 'L = 2/3' }],
    note: 'Počítáno z upraveného (ekvivalentního) tvaru, aby se neodečítala obrovská čísla.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to2+}\operatorname{tg}\left(\frac\pi x\right)-\operatorname{tg}\left(\frac\pi x+(x-2)^2\right).$$`,
  answer: String.raw`$-\dfrac{16}{\pi^2}$`,
  hint: String.raw`Použijte $\operatorname{tg}u-\operatorname{tg}v=\frac{\sin(u-v)}{\cos u\cos v}$ a kosiny blízko $\frac\pi2$ převeďte na siny malých argumentů: $\cos u=\sin\left(\frac\pi2-u\right)$.`,
  tags: ['goniometrické vzorce', 'VOLSF', 'sin t/t', 'typ ∞−∞'],
  steps: [
    { t: 'Rozdíl tangent', b: String.raw`Pro $u,v$ s $\cos u,\cos v\ne0$:
$$\operatorname{tg}u-\operatorname{tg}v=\frac{\sin u\cos v-\sin v\cos u}{\cos u\cos v}=\frac{\sin(u-v)}{\cos u\cos v}.$$
S $u=\frac\pi x$, $v=\frac\pi x+(x-2)^2$ je $u-v=-(x-2)^2$:
$$\operatorname{tg}\frac\pi x-\operatorname{tg}\left(\frac\pi x+(x-2)^2\right)=\frac{\sin\left(-(x-2)^2\right)}{\cos\frac\pi x\,\cos\left(\frac\pi x+(x-2)^2\right)}.$$
Oba argumenty jdou k $\frac\pi2$, kde je tg nevlastní – výchozí výraz je typu „$\infty-\infty$“, nyní „$\frac00$“.` },
    { t: 'Převod kosinů na siny', b: String.raw`Podle $\cos w=\sin\left(\frac\pi2-w\right)$:
$$\cos\frac\pi x=\sin\left(\frac\pi2-\frac\pi x\right)=\sin\frac{\pi(x-2)}{2x},$$
$$\cos\left(\frac\pi x+(x-2)^2\right)=\sin\left(\frac{\pi(x-2)}{2x}-(x-2)^2\right)=\sin\Big((x-2)\Big[\frac{\pi}{2x}-(x-2)\Big]\Big).$$` },
    { t: 'Rozklad na známé limity', b: String.raw`Označme $s=-(x-2)^2$, $p=\frac{\pi}{2x}(x-2)$, $q=(x-2)\left[\frac\pi{2x}-(x-2)\right]$. Pak výraz je
$$\frac{\sin s}{\sin p\,\sin q}=\frac{\sin s}{s}\cdot\frac{p}{\sin p}\cdot\frac{q}{\sin q}\cdot\frac{s}{pq},\qquad \frac{s}{pq}=\frac{-(x-2)^2}{\frac\pi{2x}(x-2)^2\left[\frac\pi{2x}-(x-2)\right]}=\frac{-1}{\frac{\pi}{2x}\left[\frac\pi{2x}-(x-2)\right]}.$$` },
    { t: 'Dílčí limity (VOLSF)', b: String.raw`Ve všech třech případech použijeme <b>VOLSF</b> s vnější limitou $\lim_{t\to0}\frac{\sin t}{t}=1$ a podmínkou (P):
<ul>
<li>$s=-(x-2)^2\to0$ a $s\ne0$ na $P(2)$, tedy $\frac{\sin s}s\to1$.</li>
<li>$p=\frac\pi{2x}(x-2)\to0$ a $p\neq0$ na $P(2)$, tedy $\frac p{\sin p}\to1$.</li>
<li>$q\to0$ a $q\ne0$ na prstencovém okolí $2$, protože $\frac\pi{2x}\to\frac\pi4\ne0$, kdežto $x-2\to0$, takže $\frac\pi{2x}\ne x-2$ blízko $2$; tedy $\frac q{\sin q}\to1$.</li>
<li>$\frac{s}{pq}\to\dfrac{-1}{\frac\pi4\left(\frac\pi4-0\right)}=-\dfrac{16}{\pi^2}$ – spojitost (racionální funkce, nenulový jmenovatel).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to2+}\left(\operatorname{tg}\frac\pi x-\operatorname{tg}\left(\frac\pi x+(x-2)^2\right)\right)=1\cdot1\cdot1\cdot\left(-\frac{16}{\pi^2}\right)=-\frac{16}{\pi^2}\approx-1{,}621.$$
(Výpočet by fungoval stejně i pro oboustrannou limitu.)` },
  ],
  scoring: '2 b vzorec pro rozdíl tangent, 1 b převod cos(π/x), 3 b převod druhého kosinu, 2 b VOLSF pro sin s/s, 1 b spojitost, 2 b VOLSF pro p/sin p, 3 b VOLSF pro q/sin q (ověření podmínky), 1 b výsledek.',
  graphs: [{
    title: 'Graf funkce v okolí bodu 2 (zprava)',
    x: [2, 2.4], y: [-2, 0],
    fns: [{ f: x => x > 2 ? tg(PI / x) - tg(PI / x + (x - 2) ** 2) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: -16 / (PI * PI), label: 'L = −16/π²' }],
    points: [{ x: 2, y: -16 / (PI * PI), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\begin{cases}(x^2-x)\cos(e^x)&x<1,\\ \operatorname{arctg}(x+\sin x)&x\ge1.\end{cases}$$`,
  answer: String.raw`$g$ je spojitá na $\mathbb R\setminus\{1\}$, v $1$ jen zprava (skok: $\lim_{x\to1^-}g=0$, $g(1)=\operatorname{arctg}(1+\sin1)>0$). $g'(x)=(2x-1)\cos(e^x)-(x^2-x)e^x\sin(e^x)$ pro $x<1$, $g'(x)=\frac{1+\cos x}{1+(x+\sin x)^2}$ pro $x>1$; $g'_+(1)=\frac{1+\cos1}{1+(1+\sin1)^2}$, $g'_-(1)=+\infty$, $g'(1)$ neexistuje.`,
  hint: String.raw`Nejdřív porovnejte $g(1)$ s limitou zleva. Je-li tam skok, derivace zleva vyjde nevlastní (z definice) a větu o limitě derivace zleva použít nelze.`,
  tags: ['funkce po částech', 'nespojitost', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Spojitost', b: String.raw`Na $(-\infty,1)$ i $(1,\infty)$ je $g$ spojitá (složení spojitých funkcí); v $1$ je spojitá zprava, protože předpis $\operatorname{arctg}(x+\sin x)$ platí na $[1,\infty)$.
$$g(1)=\operatorname{arctg}(1+\sin1)>0,\qquad\lim_{x\to1^-}g(x)=(1-1)\cos e=0.$$
Limita zleva se nerovná $g(1)$, <b>$g$ není spojitá v $1$</b> (skok).` },
    { t: 'Derivace mimo bod 1', b: String.raw`$$g'(x)=(2x-1)\cos(e^x)-(x^2-x)e^x\sin(e^x),\quad x<1,$$
$$g'(x)=\frac{1+\cos x}{1+(x+\sin x)^2},\quad x>1.$$` },
    { t: 'Derivace zprava v 1', b: String.raw`$g$ je v $1$ spojitá zprava, podle věty o limitě derivace
$$g'_+(1)=\lim_{x\to1^+}\frac{1+\cos x}{1+(x+\sin x)^2}=\frac{1+\cos1}{1+(1+\sin1)^2}\approx0{,}35.$$` },
    { t: 'Derivace zleva v 1', b: String.raw`Zleva $g$ spojitá není, VLD použít nelze; počítáme z definice:
$$g'_-(1)=\lim_{h\to0^-}\frac{g(1+h)-g(1)}{h}.$$
Čitatel $\to0-\operatorname{arctg}(1+\sin1)<0$ a $h\to0^-$, tedy podíl $\to\frac{\text{záporné číslo}}{0^-}=+\infty$. <b>$g'_-(1)=+\infty$</b>.` },
    { t: 'Závěr', b: String.raw`$g'_+(1)\neq g'_-(1)$, <b>$g'(1)$ neexistuje</b> (což je ostatně nutné, $g$ v $1$ není spojitá).` },
  ],
  scoring: '1 b spojitost mimo 1, 1 b spojitost zprava v 1, 1 b g(1), 1 b limita zleva, 1 b nespojitost, 1+1 b derivace mimo 1, 1 b g′₊(1), 1 b g′₋(1) = +∞, 1 b neexistence g′(1).',
  graphs: [{
    title: 'Graf funkce $g$',
    x: [-2, 3], y: [-1, 2.5],
    fns: [{ f: x => x < 1 ? (x * x - x) * cos(exp(x)) : arctg(x + sin(x)), label: '$g(x)$', plain: 'g' }],
    points: [{ x: 1, y: arctg(1 + sin(1)), label: 'g(1)' }, { x: 1, y: 0, open: true }],
    note: 'Plný bod = funkční hodnota $g(1)$, prázdný = limita zleva.',
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{x}{x^2-1}+x.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{\pm1\}$, lichá. $f'(x)=\frac{x^2(x^2-3)}{(x^2-1)^2}$: rostoucí na $(-\infty,-\sqrt3]$ a $[\sqrt3,\infty)$, klesající na $[-\sqrt3,-1)$, $(-1,1)$, $(1,\sqrt3]$; lok. max $f(-\sqrt3)=-\frac{3\sqrt3}2$, lok. min $f(\sqrt3)=\frac{3\sqrt3}2$. $f''(x)=\frac{2x(x^2+3)}{(x^2-1)^3}$: konvexní na $(-1,0)$ a $(1,\infty)$, konkávní na $(-\infty,-1)$ a $(0,1)$, inflexe v $0$. Asymptoty $x=\pm1$, $y=x$ v $\pm\infty$. $H_f=\mathbb R$.`,
  hint: String.raw`Funkce je lichá – stačí vyšetřit $x\ge0$. Při derivování sečtěte vše na společný jmenovatel $(x^2-1)^2$.`,
  tags: ['průběh', 'racionální funkce', 'lichá funkce', 'šikmá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{-1,1\}$, $f$ je na $D_f$ spojitá. $f(-x)=-f(x)$, <b>$f$ je lichá</b>; není periodická.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to\pm\infty}f(x)=\pm\infty\quad\left(\tfrac{x}{x^2-1}\to0\right),$$
$$\lim_{x\to1^+}f(x)=\frac{1}{0^+}+1=+\infty,\qquad\lim_{x\to1^-}f(x)=\frac1{0^-}+1=-\infty,$$
a z lichosti $\lim_{x\to-1^+}f=+\infty$, $\lim_{x\to-1^-}f=-\infty$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\frac{x^2-1-2x^2}{(x^2-1)^2}+1=\frac{-x^2-1+x^4-2x^2+1}{(x^2-1)^2}=\frac{x^2(x^2-3)}{(x^2-1)^2}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,-\sqrt3)$</th><th>$(-\sqrt3,-1)$</th><th>$(-1,0)$</th><th>$(0,1)$</th><th>$(1,\sqrt3)$</th><th>$(\sqrt3,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr></table>
Rostoucí na $(-\infty,-\sqrt3]$ a $[\sqrt3,\infty)$, klesající na $[-\sqrt3,-1)$, $(-1,1)$ (v $0$ je jen stacionární bod, $f'$ tam nemění znaménko) a $(1,\sqrt3]$.
Lokální minimum $f(\sqrt3)=\frac{\sqrt3}{2}+\sqrt3=\frac{3\sqrt3}2\approx2{,}598$, lokální maximum $f(-\sqrt3)=-\frac{3\sqrt3}2$. Globální extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$f'(x)=1+\frac{-x^2-1}{(x^2-1)^2}$, tedy
$$f''(x)=\frac{-2x(x^2-1)^2+(x^2+1)\cdot2(x^2-1)\cdot2x}{(x^2-1)^4}=\frac{-2x(x^2-1)+4x(x^2+1)}{(x^2-1)^3}=\frac{2x(x^2+3)}{(x^2-1)^3}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
<b>Inflexní bod</b> $[0,0]$.` },
    { t: '5. Asymptoty', b: String.raw`Svislé asymptoty $x=1$ a $x=-1$. V $\pm\infty$: $\lim\frac{f(x)}{x}=\lim\left(\frac1{x^2-1}+1\right)=1$ a $\lim(f(x)-x)=\lim\frac{x}{x^2-1}=0$, asymptota <b>$y=x$</b>.` },
    { t: '6. Obor hodnot', b: String.raw`Na $(-1,1)$ je $f$ spojitá a klesá z $+\infty$ do $-\infty$, takže už tam nabude všech reálných hodnot: <b>$H_f=\mathbb R$</b>.` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  scoring: '1 b D_f a lichost, 2 b limity, 1 b f′, 2 b monotonie, 1 b extrémy, 1 b H_f, 1 b f″, 1,5 b konvexita, 0,5 b inflexe, 1 b asymptoty, 3 b graf.',
  graphs: [{
    title: 'Graf $f(x)=\\frac{x}{x^2-1}+x$',
    x: [-5, 5], y: [-8, 8],
    fns: [{ f: x => x / (x * x - 1) + x, label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 1 }, { x: -1 }, { k: 1, q: 0 }],
    points: [
      { x: Math.sqrt(3), y: 1.5 * Math.sqrt(3), label: 'lok. min' },
      { x: -Math.sqrt(3), y: -1.5 * Math.sqrt(3), label: 'lok. max' },
      { x: 0, y: 0, label: 'inflexe' },
    ],
  }],
},
]);
