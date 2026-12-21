addSource({ id: 'johanis2021-A', name: 'Johanis – ZS 2020/21, písemka A', lecturer: 'Johanis', year: '2020/21', file: 'Johanis20-21A.pdf' }, [
{
  n: 1, cat: 'posl', points: 8, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\left(\sqrt[3]{n+3}-\sqrt[3]{n-2}\right)\log\left(n^2+4^n+2^n\right).$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Rozdíl třetích odmocnin rozšiřte pomocí $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$ (chová se jako $n^{-2/3}$), z logaritmu vytkněte $4^n$ (chová se jako $n\log 4$).`,
  tags: ['rozšíření odmocnin', 'růstová škála', 'dva strážníci', 'aritmetika limit', 'typ 0·∞'],
  steps: [
    { t: 'Typ limity', b: String.raw`První závorka je rozdíl dvou veličin, které obě rostou jako $\sqrt[3]{n}$, takže jde k nule (uvidíme, jak rychle). Logaritmus jde do $+\infty$. Jde o neurčitý výraz typu „$0\cdot\infty$“, musíme zjistit, co vyhraje.` },
    { t: 'Rozšíření rozdílu třetích odmocnin', b: String.raw`Pro $a=\sqrt[3]{n+3}$, $b=\sqrt[3]{n-2}$ je $a^3-b^3=(n+3)-(n-2)=5$, tedy
$$\sqrt[3]{n+3}-\sqrt[3]{n-2}=\frac{5}{\sqrt[3]{n+3}^{\,2}+\sqrt[3]{n+3}\sqrt[3]{n-2}+\sqrt[3]{n-2}^{\,2}}=\frac{5}{n^{2/3}\,B_n},$$
kde (po vytknutí $\sqrt[3]{n}$ z každé odmocniny)
$$B_n=\sqrt[3]{1+\tfrac3n}^{\,2}+\sqrt[3]{1+\tfrac3n}\sqrt[3]{1-\tfrac2n}+\sqrt[3]{1-\tfrac2n}^{\,2}.$$` },
    { t: 'Úprava logaritmu', b: String.raw`Nejrychleji rostoucí člen v argumentu je $4^n$ (růstová škála: $n^2\ll 2^n\ll 4^n$). Vytkneme ho:
$$\log\left(n^2+4^n+2^n\right)=\log\left(4^n\Big(1+\tfrac{n^2}{4^n}+\tfrac{1}{2^n}\Big)\right)=n\log4+\log\Big(1+\tfrac{n^2}{4^n}+\tfrac{1}{2^n}\Big).$$` },
    { t: 'Složení výrazu', b: String.raw`Dohromady
$$a_n=\frac{5\,n}{n^{2/3}B_n}\left(\log4+\frac1n\log\Big(1+\tfrac{n^2}{4^n}+\tfrac{1}{2^n}\Big)\right)=\sqrt[3]{n}\cdot\frac{5}{B_n}\cdot\left(\log4+\frac1n\log\Big(1+\tfrac{n^2}{4^n}+\tfrac{1}{2^n}\Big)\right).$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$1\le\sqrt[3]{1+\frac3n}\le1+\frac3n$ a (pro $n\ge3$) $1-\frac2n\le\sqrt[3]{1-\frac2n}\le1$; podle <b>dvou strážníků</b> obě odmocniny $\to1$, z aritmetiky limit $B_n\to1+1+1=3$.</li>
<li>$\frac{n^2}{4^n}\to0$ (růstová škála) a $\frac1{2^n}\to0$, takže argument logaritmu $\to1$ a ze spojitosti logaritmu v bodě $1$ je $\log(\dots)\to\log1=0$; tedy i $\frac1n\log(\dots)\to0$.</li>
<li>$\sqrt[3]{n}\to+\infty$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit: $\frac{5}{B_n}\left(\log4+\dots\right)\to\frac53\log4>0$, a součin posloupnosti jdoucí do $+\infty$ s posloupností jdoucí ke kladnému číslu jde do $+\infty$:
$$\lim_{n\to\infty}\left(\sqrt[3]{n+3}-\sqrt[3]{n-2}\right)\log\left(n^2+4^n+2^n\right)=+\infty.$$
(Přesněji $a_n\approx\frac{10\log2}{3}\sqrt[3]{n}$.)` },
  ],
  graphs: [{
    title: 'Členy $a_n$ rostou jako $\\frac{10\\log 2}{3}\\sqrt[3]{n}$',
    x: [0, 205], y: [0, 15],
    seq: { a: n => (cbrt(n + 3) - cbrt(n - 2)) * (n * ln(4) + ln(1 + n * n * Math.pow(4, -n) + Math.pow(2, -n))), from: 2, to: 200, label: '$a_n$' },
    fns: [{ f: x => 10 * ln(2) / 3 * cbrt(x), label: '$\\frac{10\\log2}{3}\\sqrt[3]{x}$', plain: '(10 ln2/3)·x^(1/3)', dash: true, color: 1 }],
    note: 'Limita je $+\\infty$, posloupnost roste pomalu (jako třetí odmocnina).',
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to1}\frac{\operatorname{cotg}(\pi x)\cdot\log\sqrt{\sin\left(\frac{\pi}{2}x\right)}}{x-1}.$$`,
  answer: String.raw`$-\dfrac{\pi}{16}$`,
  hint: String.raw`Substitucí $t=x-1$ převeďte limitu do nuly; $\operatorname{cotg}(\pi+\pi t)=\operatorname{cotg}(\pi t)$, $\sin(\frac\pi2+\frac\pi2t)=\cos(\frac\pi2 t)$. Pak rozložte na známé limity $\frac{\operatorname{tg}y}{y}$, $\frac{\log(1+z)}{z}$, $\frac{1-\cos u}{u^2}$.`,
  tags: ['substituce', 'VOLSF', 'známé limity', 'goniometrické limity'],
  steps: [
    { t: 'Substituce t = x − 1', b: String.raw`Podle VOLSF (vnitřní funkce $x\mapsto x-1$ je prostá, tedy na prstencovém okolí bodu $1$ nenabývá hodnoty $0$) můžeme psát $x=1+t$, $t\to0$. Z periodicity a vzorců pro posunutí:
$$\operatorname{cotg}(\pi+\pi t)=\operatorname{cotg}(\pi t),\qquad \sin\left(\tfrac\pi2+\tfrac\pi2t\right)=\cos\left(\tfrac\pi2 t\right).$$
Navíc $\log\sqrt{y}=\frac12\log y$. Počítáme tedy
$$\lim_{t\to0}\frac{\operatorname{cotg}(\pi t)\cdot\frac12\log\cos\left(\frac\pi2t\right)}{t}.$$
Typ: $\operatorname{cotg}(\pi t)\to\pm\infty$, $\log\cos(\dots)\to0$, jmenovatel $\to0$ – neurčitý výraz.` },
    { t: 'Rozklad na známé limity', b: String.raw`Pro $0<|t|<1$ (tam je $\cos(\frac\pi2t)\in(0,1)$ a $\operatorname{tg}(\pi t)\neq0$) platí
$$\frac{\operatorname{cotg}(\pi t)\cdot\frac12\log\cos\left(\frac\pi2t\right)}{t}
=\frac{\pi t}{\operatorname{tg}(\pi t)}\cdot\frac{\log\left(1+\left(\cos\frac{\pi t}2-1\right)\right)}{\cos\frac{\pi t}2-1}\cdot\frac{\cos\frac{\pi t}2-1}{\left(\frac{\pi t}{2}\right)^2}\cdot\frac{1}{2\pi t^2}\cdot\frac{\pi^2t^2}{4}.$$
Poslední dva činitele dávají konstantu $\frac{\pi}{8}$.` },
    { t: 'Jednotlivé limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{t\to0}\frac{\pi t}{\operatorname{tg}(\pi t)}=1$ – známá limita $\frac{\operatorname{tg}y}{y}\to1$ a VOLSF (vnitřní $y=\pi t\neq0$ pro $t\ne0$).</li>
<li>$\displaystyle\lim_{t\to0}\frac{\log(1+z)}{z}=1$ pro $z=\cos\frac{\pi t}{2}-1\to0$; podmínka VOLSF: $z\ne0$ na $P(0,1)$, protože $\cos\frac{\pi t}2\ne1$ pro $0<|t|<4$.</li>
<li>$\displaystyle\lim_{t\to0}\frac{\cos\frac{\pi t}2-1}{\left(\frac{\pi t}2\right)^2}=-\frac12$ – známá limita $\frac{1-\cos u}{u^2}\to\frac12$ a VOLSF ($u=\frac{\pi t}2\ne0$).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to1}\frac{\operatorname{cotg}(\pi x)\log\sqrt{\sin\left(\frac{\pi}{2}x\right)}}{x-1}=1\cdot1\cdot\left(-\frac12\right)\cdot\frac{\pi}{8}=-\frac{\pi}{16}.$$` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\frac{\\operatorname{cotg}(\\pi x)\\log\\sqrt{\\sin(\\pi x/2)}}{x-1}$',
    x: [0.05, 1.95], y: [-0.4, 0.1],
    fns: [{ f: x => cotg(PI * x) * ln(sqrt(sin(PI * x / 2))) / (x - 1), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: -PI / 16, label: 'L = −π/16' }],
    points: [{ x: 1, y: -PI / 16, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 12, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\left[\frac{2}{1+x^2}\right]\left(e^{\cos\left(\frac{\pi}{2}x\right)}-1\right),$$
kde $[z]$ značí celou část $z$.`,
  answer: String.raw`$f(x)=0$ pro $|x|>1$, $f(x)=e^{\cos(\frac\pi2x)}-1$ pro $0<|x|\le1$, $f(0)=2(e-1)$. $f$ je spojitá na $\mathbb R\setminus\{0\}$, v $0$ má odstranitelnou nespojitost (limita $e-1$). $f'(x)=-\frac\pi2\sin\left(\frac\pi2x\right)e^{\cos(\frac\pi2x)}$ na $(-1,0)\cup(0,1)$, $f'(x)=0$ pro $|x|>1$; $f'_-(1)=-\frac\pi2$, $f'_+(1)=0$, $f'_-(-1)=0$, $f'_+(-1)=\frac\pi2$; v bodech $0,\pm1$ derivace neexistuje.`,
  hint: String.raw`Zjistěte, jakých hodnot nabývá $\left[\frac{2}{1+x^2}\right]$: výraz $\frac{2}{1+x^2}$ leží v $(0,2]$, celá část je tedy $0$, $1$ nebo $2$. Problémové body jsou $0$ a $\pm1$.`,
  tags: ['celá část', 'jednostranné derivace', 'odstranitelná nespojitost', 'sudá funkce'],
  steps: [
    { t: 'Rozepsání celé části', b: String.raw`Pro všechna $x$ je $0<\frac2{1+x^2}\le2$, rovnost $=2$ jen pro $x=0$. Dále $\frac2{1+x^2}\ge1\iff x^2\le1$. Proto
$$\left[\frac2{1+x^2}\right]=\begin{cases}2,&x=0,\\1,&0<|x|\le1,\\0,&|x|>1,\end{cases}\qquad
f(x)=\begin{cases}2(e-1),&x=0,\\ g(x):=e^{\cos(\frac\pi2x)}-1,&0<|x|\le1,\\0,&|x|>1.\end{cases}$$
Funkce $f$ je sudá (obě složky jsou sudé), stačilo by vyšetřit $x\ge0$; počítáme ale oba body $\pm1$.` },
    { t: 'Spojitost mimo problémové body', b: String.raw`Na $(-1,0)$, $(0,1)$ je $f=g$, složení spojitých funkcí, tedy spojitá. Na $(-\infty,-1)$ a $(1,\infty)$ je $f\equiv0$, spojitá. Zbývají body $0$ a $\pm1$.` },
    { t: 'Bod 0', b: String.raw`Na prstencovém okolí $P(0,1)$ je $f=g$, a $g$ je spojitá v $0$, takže
$$\lim_{x\to0}f(x)=g(0)=e^{1}-1=e-1\neq2(e-1)=f(0).$$
<b>$f$ není v $0$ spojitá</b> (odstranitelná nespojitost), tedy tam nemá ani derivaci.` },
    { t: 'Body ±1 – spojitost', b: String.raw`$\cos\left(\pm\frac\pi2\right)=0$, proto $f(\pm1)=g(\pm1)=e^0-1=0$. Zevnitř $\lim_{x\to1^-}f(x)=g(1)=0$ (spojitost $g$), zvenku je $f\equiv0$. Tedy $f$ je spojitá v $1$ a stejně v $-1$.
<b>$f$ je spojitá na $\mathbb R\setminus\{0\}$.</b>` },
    { t: 'Derivace mimo problémové body', b: String.raw`Na $(-1,0)\cup(0,1)$:
$$f'(x)=g'(x)=e^{\cos(\frac\pi2x)}\cdot\left(-\sin\left(\tfrac\pi2x\right)\right)\cdot\frac\pi2=-\frac\pi2\sin\left(\tfrac\pi2x\right)e^{\cos(\frac\pi2x)}.$$
Pro $|x|>1$ je $f'(x)=0$.` },
    { t: 'Jednostranné derivace v ±1', b: String.raw`Na intervalu $(0,1]$ je $f=g$ včetně bodu $1$ (a $f(1)=g(1)$), proto z definice
$$f'_-(1)=\lim_{h\to0^-}\frac{g(1+h)-g(1)}{h}=g'(1)=-\frac\pi2\sin\frac\pi2\cdot e^0=-\frac\pi2.$$
Na $[1,\infty)$ je $f\equiv0$, tedy $f'_+(1)=0$. Jednostranné derivace se liší, <b>$f'(1)$ neexistuje</b>.
Analogicky v $-1$: $f'_-(-1)=0$ a $f'_+(-1)=g'(-1)=-\frac\pi2\sin\left(-\frac\pi2\right)=\frac\pi2$, takže <b>$f'(-1)$ neexistuje</b>.
(Stejný výsledek dává věta o limitě derivace, protože $f$ je v $\pm1$ spojitá.)` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\left[\\frac{2}{1+x^2}\\right]\\left(e^{\\cos(\\pi x/2)}-1\\right)$',
    x: [-2.5, 2.5], y: [-0.3, 3.8],
    fns: [{ f: x => floor(2 / (1 + x * x)) * (exp(cos(PI * x / 2)) - 1), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: 0, y: 2 * (E - 1), label: 'f(0)=2(e−1)' }, { x: 0, y: E - 1, open: true },
      { x: -1, y: 0, label: 'roh' }, { x: 1, y: 0, label: 'roh' },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = limita. V $\\pm1$ je funkce spojitá, ale má „roh“.',
  }],
},
{
  n: 4, cat: 'prub', points: 18, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\log\left(x^2-2x+2\right)-\operatorname{arctg}\frac{1}{x-1}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{1\}$, $\lim_{x\to1^\mp}f=\pm\frac\pi2$, $\lim_{x\to\pm\infty}f=+\infty$. $f'(x)=\frac{2x-1}{x^2-2x+2}$: klesající na $(-\infty,\frac12]$, rostoucí na $[\frac12,1)$ a na $(1,\infty)$; lokální minimum $f(\frac12)=\log\frac54+\operatorname{arctg}2\approx1{,}330$, globální extrémy nejsou. $f''(x)=\frac{-2(x^2-x-1)}{(x^2-2x+2)^2}$: konvexní na $[\frac{1-\sqrt5}2,1)$ a $(1,\frac{1+\sqrt5}2]$, konkávní na $(-\infty,\frac{1-\sqrt5}2]$ a $[\frac{1+\sqrt5}2,\infty)$, inflexe v $\frac{1\pm\sqrt5}2$. Asymptoty nemá. $H_f=\left(-\frac\pi2,\infty\right)$.`,
  hint: String.raw`Substituce $t=x-1$ dá $f=\log(t^2+1)-\operatorname{arctg}\frac1t$; derivace $\operatorname{arctg}\frac1t$ je $-\frac{1}{1+t^2}$, takže $f'$ vyjde velmi jednoduše.`,
  tags: ['průběh', 'logaritmus', 'arctg', 'skok v bodě mimo D_f'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$x^2-2x+2=(x-1)^2+1>0$ pro všechna $x$, logaritmus je tedy definován všude; problém je jen $\frac1{x-1}$. $D_f=\mathbb R\setminus\{1\}$, na $D_f$ je $f$ spojitá (složení spojitých funkcí).
Pro $t=x-1$ je $f=\log(1+t^2)-\operatorname{arctg}\frac1t$; první člen je sudý v $t$, druhý lichý, takže graf není symetrický podle $x=1$ ani podle bodu. Funkce není periodická.` },
    { t: '2. Limity v krajních bodech', b: String.raw`<ul>
<li>$x\to\pm\infty$: $\log(x^2-2x+2)\to+\infty$ a $\operatorname{arctg}\frac1{x-1}\to\operatorname{arctg}0=0$ (spojitost arctg), tedy $f\to+\infty$.</li>
<li>$x\to1^+$: $\frac1{x-1}\to+\infty$, $\operatorname{arctg}\to\frac\pi2$ (VOLSF, limita vnější funkce v $+\infty$), $\log(\dots)\to\log1=0$; tedy $\lim_{x\to1^+}f(x)=-\frac\pi2$.</li>
<li>$x\to1^-$: $\frac1{x-1}\to-\infty$, $\operatorname{arctg}\to-\frac\pi2$; $\lim_{x\to1^-}f(x)=\frac\pi2$.</li>
</ul>
V bodě $1$ má graf „skok“ (limity jsou konečné, svislá asymptota tam není).` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\ne1$:
$$f'(x)=\frac{2x-2}{x^2-2x+2}-\frac{1}{1+\frac{1}{(x-1)^2}}\cdot\left(-\frac{1}{(x-1)^2}\right)=\frac{2x-2}{x^2-2x+2}+\frac{1}{(x-1)^2+1}=\frac{2x-1}{x^2-2x+2}.$$
Jmenovatel je kladný, $f'<0$ pro $x<\frac12$, $f'>0$ pro $x>\frac12$, $x\ne1$.
<b>$f$ je klesající na $(-\infty,\frac12]$, rostoucí na $[\frac12,1)$ a na $(1,\infty)$</b> (na sjednocení $[\frac12,1)\cup(1,\infty)$ rostoucí není – za bodem $1$ hodnoty spadnou).
Lokální minimum v $x=\frac12$: $f(\frac12)=\log\frac54-\operatorname{arctg}(-2)=\log\frac54+\operatorname{arctg}2\approx1{,}330$.
Globální minimum neexistuje (na $(1,\infty)$ se hodnoty blíží $-\frac\pi2$, ale nenabývají ji), globální maximum také ne ($f\to\infty$).` },
    { t: '4. Chování derivace u bodu 1', b: String.raw`Bod $1$ nepatří do $D_f$, derivace tam není definována. Platí ale $\lim_{x\to1^\pm}f'(x)=\frac{1}{1}=1$, tj. obě větve grafu se k bodům $[1,\pm\frac\pi2]$ blíží se směrnicí tečny $1$.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`$$f''(x)=\frac{2(x^2-2x+2)-(2x-1)(2x-2)}{(x^2-2x+2)^2}=\frac{-2x^2+2x+2}{(x^2-2x+2)^2}=\frac{-2(x^2-x-1)}{(x^2-2x+2)^2}.$$
Kořeny $x^2-x-1$: $x_{1,2}=\frac{1\pm\sqrt5}2$, tj. $\approx-0{,}618$ a $\approx1{,}618$.
<table class="sign"><tr><th>interval</th><th>$(-\infty;-0{,}618)$</th><th>$(-0{,}618;1)$</th><th>$(1;1{,}618)$</th><th>$(1{,}618;\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body: $x=\frac{1-\sqrt5}2$ ($f\approx1{,}840$) a $x=\frac{1+\sqrt5}2$ ($f\approx-0{,}694$).` },
    { t: '6. Asymptoty', b: String.raw`Svislá asymptota neexistuje (v bodě $1$ jsou limity konečné).
V $\pm\infty$: $\lim\frac{f(x)}{x}=\lim\frac{\log(x^2-2x+2)}{x}-\lim\frac{\operatorname{arctg}\frac1{x-1}}{x}=0-0=0$ (logaritmus roste pomaleji než $x$), ale $\lim f(x)=+\infty$, proto asymptota v $\pm\infty$ neexistuje.` },
    { t: '7. Obor hodnot', b: String.raw`Na $(1,\infty)$ je $f$ spojitá a rostoucí, s limitami $-\frac\pi2$ a $+\infty$, tedy $f((1,\infty))=\left(-\frac\pi2,\infty\right)$. Na $(-\infty,1)$ jsou hodnoty $\ge f(\frac12)\approx1{,}33$, tedy už obsažené. Proto
$$H_f=\left(-\frac\pi2,+\infty\right).$$` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\log(x^2-2x+2)-\\operatorname{arctg}\\frac{1}{x-1}$',
    x: [-4, 5], y: [-2.5, 4],
    fns: [{ f: x => ln(x * x - 2 * x + 2) - arctg(1 / (x - 1)), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: 0.5, y: ln(1.25) + arctg(2), label: 'lok. min' },
      { x: (1 - sqrt(5)) / 2, y: ln(((1 - sqrt(5)) / 2) ** 2 - (1 - sqrt(5)) + 2) - arctg(1 / ((1 - sqrt(5)) / 2 - 1)), label: 'inflexe' },
      { x: (1 + sqrt(5)) / 2, y: ln(((1 + sqrt(5)) / 2) ** 2 - (1 + sqrt(5)) + 2) - arctg(1 / ((1 + sqrt(5)) / 2 - 1)), label: 'inflexe' },
      { x: 1, y: PI / 2, open: true }, { x: 1, y: -PI / 2, open: true },
    ],
    note: 'V bodě $1$ funkce není definována, limity zleva a zprava jsou $\\pm\\frac{\\pi}{2}$.',
  }],
},
]);
