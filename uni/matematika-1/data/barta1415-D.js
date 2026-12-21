addSource({
  id: 'barta1415-D',
  name: 'Bárta – ZS 2014/15, verze D (10. 2. 2015)',
  lecturer: 'Bárta',
  year: '2014/15',
  file: '5_zk_D',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu ($[z]$ značí celou část $z$):
$$\lim_{n\to\infty}\left[\frac{2^{n+2}-\sqrt{n+2}}{2^n+\sqrt n}\right]\cdot\frac{1-\frac2\pi\operatorname{arctg}n}{\cos\left(\frac\pi2+\frac1n\right)}.$$`,
  answer: String.raw`$-\dfrac6\pi$`,
  hint: String.raw`Výraz v celé části jde ke $4$, ale <i>zdola</i> – celá část je tedy od jistého $n$ rovna $3$. Ve druhém zlomku použijte $\frac\pi2-\operatorname{arctg}n=\operatorname{arctg}\frac1n$ a $\cos\left(\frac\pi2+y\right)=-\sin y$.`,
  tags: ['celá část', 'Heineho věta', 'známé limity', 'růstová škála'],
  steps: [
    { t: 'Limita výrazu v celé části', b: String.raw`Označme $x_n=\dfrac{2^{n+2}-\sqrt{n+2}}{2^n+\sqrt n}=\dfrac{4-\frac{\sqrt{n+2}}{2^n}}{1+\frac{\sqrt n}{2^n}}$.
Podle růstové škály ($n^a\ll q^n$, $q>1$) – případně podílovým kritériem: $\frac{\sqrt{n+3}}{2^{n+1}}\cdot\frac{2^n}{\sqrt{n+2}}\to\frac12<1$ – jsou $\frac{\sqrt{n+2}}{2^n}\to0$ a $\frac{\sqrt n}{2^n}\to0$, tedy $x_n\to4$.` },
    { t: 'Celá část: z které strany?', b: String.raw`Celá část není v bodě $4$ spojitá, proto nestačí znát limitu – rozhoduje, z které strany se $x_n$ blíží.
$$x_n<4\iff2^{n+2}-\sqrt{n+2}<4\cdot2^n+4\sqrt n\iff-\sqrt{n+2}<4\sqrt n,$$
což platí vždy. Současně z $x_n\to4$ plyne $x_n>3$ pro všechna $n\ge n_0$. Proto $3< x_n<4$ a <b>$[x_n]=3$ pro $n\ge n_0$</b> (ve skutečnosti už od $n=3$).` },
    { t: 'Úprava druhého zlomku', b: String.raw`Pro $y>0$ platí $\operatorname{arctg}y+\operatorname{arctg}\frac1y=\frac\pi2$, a $\cos\left(\frac\pi2+y\right)=-\sin y$. Tedy
$$\frac{1-\frac2\pi\operatorname{arctg}n}{\cos\left(\frac\pi2+\frac1n\right)}=\frac{\frac2\pi\left(\frac\pi2-\operatorname{arctg}n\right)}{-\sin\frac1n}=-\frac2\pi\cdot\frac{\operatorname{arctg}\frac1n}{\frac1n}\cdot\frac{\frac1n}{\sin\frac1n}.$$` },
    { t: 'Dílčí limity', b: String.raw`Podle <b>Heineho věty</b> s posloupností $y_n=\frac1n\to0$, $y_n\ne0$, a známých limit $\lim_{y\to0}\frac{\operatorname{arctg}y}{y}=1$, $\lim_{y\to0}\frac{y}{\sin y}=1$ jdou oba zlomky k $1$. Druhý zlomek zadání tedy $\to-\frac2\pi$.` },
    { t: 'Závěr', b: String.raw`Pro $n\ge n_0$ je první činitel konstantně $3$, takže z aritmetiky limit
$$\lim_{n\to\infty}\left[x_n\right]\cdot\frac{1-\frac2\pi\operatorname{arctg}n}{\cos\left(\frac\pi2+\frac1n\right)}=3\cdot\left(-\frac2\pi\right)=-\frac6\pi\approx-1{,}910.$$
<p>Pozor na častou chybu: kdybychom „dosadili“ $[4]=4$, vyšlo by chybně $-\frac8\pi$.</p>` },
  ],
  graphs: [{
    title: 'Členy $a_n$ a limita $-6/\\pi$',
    x: [0, 41], y: [-2.1, -1.1],
    seq: { a: n => floor((Math.pow(2, n + 2) - sqrt(n + 2)) / (Math.pow(2, n) + sqrt(n))) * (1 - 2 / PI * arctg(n)) / cos(PI / 2 + 1 / n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: -6 / Math.PI, label: 'L = −6/π' }],
  }, {
    title: 'Výraz v celé části $x_n$ se blíží ke $4$ zdola',
    x: [0, 21], y: [1.8, 4.3],
    seq: { a: n => (Math.pow(2, n + 2) - sqrt(n + 2)) / (Math.pow(2, n) + sqrt(n)), from: 1, to: 20, label: '$x_n$' },
    hlines: [{ y: 4, label: '4' }, { y: 3, label: '3' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}\left(\frac{x-1}{x}+\frac{1}{\ln x}\right)^{\ln\sqrt{x^4+1}}.$$`,
  answer: String.raw`$e^2$`,
  hint: String.raw`Typ $1^\infty$. Základ je $1+v(x)$ s $v=\frac1{\ln x}-\frac1x$; exponent je $2\ln x+\frac12\ln(1+x^{-4})$. Součin $v\cdot$exponent spočtěte a použijte $\frac{\ln x}{x}\to0$.`,
  tags: ['typ 1^∞', 'VOLSF', 'růstová škála', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Základ: $\frac{x-1}{x}+\frac1{\ln x}=1+v(x)$, kde $v(x)=\frac1{\ln x}-\frac1x$. Pro $x>1$ je $\ln x< x$, tedy $v(x)>0$ a $v(x)\to0$. Základ je kladný, a
$$\left(1+v\right)^{\ln\sqrt{x^4+1}}=\exp\left(\ln\sqrt{x^4+1}\cdot\ln(1+v(x))\right).$$
Základ $\to1$, exponent $\to\infty$ – typ $1^\infty$.` },
    { t: 'Rozklad exponentu', b: String.raw`$$\ln\sqrt{x^4+1}\cdot\ln(1+v)=\frac{\ln(1+v)}{v}\cdot v\cdot\ln\sqrt{x^4+1}.$$
$\frac{\ln(1+v)}{v}\to1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{\ln(1+y)}{y}=1$, vnitřní $v(x)\to0$ a $v(x)\ne0$ na $(1,\infty)$.` },
    { t: 'Součin v · ln√(x⁴+1)', b: String.raw`$\ln\sqrt{x^4+1}=\frac12\ln\left(x^4(1+x^{-4})\right)=2\ln x+\frac12\ln(1+x^{-4})$. Tedy
$$v\cdot\ln\sqrt{x^4+1}=\left(\frac1{\ln x}-\frac1x\right)\ln x\left(2+\frac{\ln(1+x^{-4})}{2\ln x}\right)=\left(1-\frac{\ln x}{x}\right)\left(2+\frac{\ln(1+x^{-4})}{2\ln x}\right).$$
<ul><li>$\frac{\ln x}{x}\to0$ (růstová škála: logaritmus roste pomaleji než mocnina).</li>
<li>$\ln(1+x^{-4})\to\ln1=0$ (spojitost $\ln$ v bodě $1$) a $\ln x\to\infty$, tedy $\frac{\ln(1+x^{-4})}{2\ln x}\to0$.</li></ul>
Z aritmetiky limit: $v\cdot\ln\sqrt{x^4+1}\to(1-0)(2+0)=2$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot2=2$ a $\exp$ je spojitá v $2$, tedy
$$\lim_{x\to+\infty}\left(\frac{x-1}{x}+\frac{1}{\ln x}\right)^{\ln\sqrt{x^4+1}}=e^2\approx7{,}389.$$
<p>Konvergence je velmi pomalá (chyba je řádu $\frac{\ln x}{x}$ a $\frac{1}{\ln x}$), proto se hodnoty k $e^2$ blíží zdola jen velmi pozvolna.</p>` },
  ],
  graphs: [{
    title: 'Graf $h(x)=\\left(\\frac{x-1}{x}+\\frac1{\\ln x}\\right)^{\\ln\\sqrt{x^4+1}}$ (osa $x$: $t=\\log_{10}x$)',
    x: [0.5, 12], y: [2, 8],
    fns: [{ f: t => { const x = Math.pow(10, t); return Math.pow((x - 1) / x + 1 / Math.log(x), 0.5 * Math.log(x ** 4 + 1)); }, label: '$h(10^t)$', plain: 'h(10^t)' }],
    hlines: [{ y: Math.exp(2), label: 'L = e²' }],
    note: 'Vodorovná osa je logaritmická: bod $t$ odpovídá $x=10^t$. I pro $x=10^{12}$ je funkce stále pod $e^2$ (≈7,13) – konvergence je pomalá.',
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce (včetně jednostranných derivací)
$$g(x)=\begin{cases}\left|\operatorname{arctg}\frac{x+1}{x-2}\right| & \text{pro }x\ne2,\\ 0 & \text{pro }x=2.\end{cases}$$`,
  answer: String.raw`$g$ je spojitá na $\mathbb R\setminus\{2\}$, v bodě $2$ nespojitá ($\lim_{x\to2}g=\frac\pi2\ne0$). $g'(x)=-\frac{3}{2x^2-2x+5}$ na $(-\infty,-1)\cup(2,\infty)$, $g'(x)=\frac{3}{2x^2-2x+5}$ na $(-1,2)$; $g'_-(-1)=-\frac13$, $g'_+(-1)=\frac13$; $g'_-(2)=-\infty$, $g'_+(2)=+\infty$. V bodech $-1$ a $2$ derivace neexistuje.`,
  hint: String.raw`Rozepište absolutní hodnotu podle znaménka $\frac{x+1}{x-2}$. V bodě $2$ je funkce nespojitá – jednostranné derivace počítejte z definice.`,
  tags: ['absolutní hodnota', 'arctg', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Rozepsání absolutní hodnoty', b: String.raw`$\frac{x+1}{x-2}>0$ na $(-\infty,-1)\cup(2,\infty)$, $<0$ na $(-1,2)$. Protože $\operatorname{arctg}$ zachovává znaménko:
$$g(x)=\begin{cases}\operatorname{arctg}\frac{x+1}{x-2}, & x\in(-\infty,-1]\cup(2,\infty),\\ -\operatorname{arctg}\frac{x+1}{x-2}, & x\in(-1,2),\\ 0, & x=2.\end{cases}$$
Na $\mathbb R\setminus\{2\}$ je $g$ spojitá (složení spojitých funkcí; absolutní hodnota je spojitá) – i v bodě $-1$.` },
    { t: 'Spojitost v bodě 2', b: String.raw`$\frac{x+1}{x-2}\to\frac{3}{0^\pm}=\pm\infty$ pro $x\to2^\pm$, tedy $\operatorname{arctg}\frac{x+1}{x-2}\to\pm\frac\pi2$ a
$$\lim_{x\to2^-}g(x)=\lim_{x\to2^+}g(x)=\frac\pi2\ne0=g(2).$$
<b>$g$ není v bodě $2$ spojitá</b> (odstranitelná nespojitost).` },
    { t: 'Derivace mimo body −1 a 2', b: String.raw`$$\left(\operatorname{arctg}\frac{x+1}{x-2}\right)'=\frac{1}{1+\frac{(x+1)^2}{(x-2)^2}}\cdot\frac{(x-2)-(x+1)}{(x-2)^2}=\frac{-3}{(x-2)^2+(x+1)^2}=\frac{-3}{2x^2-2x+5}.$$
Tedy $g'(x)=-\frac{3}{2x^2-2x+5}$ na $(-\infty,-1)\cup(2,\infty)$ a $g'(x)=\frac{3}{2x^2-2x+5}$ na $(-1,2)$.` },
    { t: 'Derivace v bodě −1', b: String.raw`$g$ je v $-1$ spojitá, podle <b>věty o limitě derivace</b> ($2+2+5=9$):
$$g'_-(-1)=\lim_{x\to-1^-}\frac{-3}{2x^2-2x+5}=-\frac13,\qquad g'_+(-1)=\frac13.$$
Liší se – $g'(-1)$ neexistuje (zlom, typický pro absolutní hodnotu v nulovém bodě).` },
    { t: 'Derivace v bodě 2', b: String.raw`$g$ zde není spojitá, větu o limitě derivace použít <b>nelze</b> (dala by nesmyslné $\pm\frac13$). Z definice:
$$g'_-(2)=\lim_{x\to2^-}\frac{g(x)-0}{x-2}=\frac{\pi/2}{0^-}=-\infty,\qquad g'_+(2)=\lim_{x\to2^+}\frac{g(x)-0}{x-2}=\frac{\pi/2}{0^+}=+\infty.$$
$g'(2)$ neexistuje.` },
  ],
  scoring: 'Dle opravené práce: 1 b spojitost mimo 2, 3 b nespojitost v 2 (obě limity a závěr), 2 b derivace na intervalech, 2 b jednostranné derivace v 2, 2 b jednostranné derivace v −1.',
  graphs: [{
    title: 'Graf $g(x)=\\left|\\operatorname{arctg}\\frac{x+1}{x-2}\\right|$',
    x: [-6, 8], y: [-0.2, 1.8],
    fns: [{ f: x => abs(arctg((x + 1) / (x - 2))), label: '$g(x)$', plain: 'g' }],
    asymptotes: [{ y: Math.PI / 4 }],
    points: [{ x: -1, y: 0, label: 'zlom' }, { x: 2, y: 0, label: 'g(2)=0' }, { x: 2, y: Math.PI / 2, open: true }],
    note: 'Přímka $y=\\pi/4$ je vodorovná asymptota v $\\pm\\infty$ (není součástí úlohy).',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\ln\left(\frac{x^2-6}{x^2-1}\right).$$`,
  answer: String.raw`$D_f=(-\infty,-\sqrt6)\cup(-1,1)\cup(\sqrt6,\infty)$, sudá. Klesající na $(-\infty,-\sqrt6)$ a $(-1,0]$, rostoucí na $[0,1)$ a $(\sqrt6,\infty)$; lokální minimum $f(0)=\ln6$, globální extrémy nejsou. Konvexní na $(-1,1)$, konkávní na $(-\infty,-\sqrt6)$ a $(\sqrt6,\infty)$, inflexní body nejsou. Asymptoty: $x=\pm1$, $x=\pm\sqrt6$, $y=0$ v $\pm\infty$. $H_f=(-\infty,0)\cup[\ln6,\infty)$.`,
  hint: String.raw`Definiční obor: zlomek kladný, tj. čitatel i jmenovatel stejného znaménka. Derivujte jako $\ln|x^2-6|-\ln|x^2-1|$.`,
  tags: ['průběh', 'logaritmus', 'sudá funkce', 'svislé asymptoty'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$\frac{x^2-6}{x^2-1}>0$: buď $x^2>6$ (obojí kladné), nebo $x^2<1$ (obojí záporné):
$$D_f=(-\infty,-\sqrt6)\cup(-1,1)\cup(\sqrt6,\infty).$$
$f$ je na $D_f$ spojitá a <b>sudá</b> ($f(-x)=f(x)$). Nulové body: $\frac{x^2-6}{x^2-1}=1$ nemá řešení ($-6\ne-1$).` },
    { t: '2. Limity v krajních bodech', b: String.raw`$$\lim_{x\to\pm\infty}f(x)=\ln\lim\frac{1-6/x^2}{1-1/x^2}=\ln1=0\quad(\text{spojitost }\ln),$$
$$\lim_{x\to\sqrt6^+}f(x)=\ln0^+=-\infty,\qquad\lim_{x\to1^-}f(x)=\ln\frac{-5}{0^-}=\ln(+\infty)=+\infty,$$
a symetricky $\lim_{x\to-\sqrt6^-}f=-\infty$, $\lim_{x\to-1^+}f=+\infty$. Globální extrémy tedy neexistují.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Na $D_f$ je $f(x)=\ln|x^2-6|-\ln|x^2-1|$, tedy
$$f'(x)=\frac{2x}{x^2-6}-\frac{2x}{x^2-1}=\frac{2x\left[(x^2-1)-(x^2-6)\right]}{(x^2-6)(x^2-1)}=\frac{10x}{(x^2-6)(x^2-1)}.$$
Na $D_f$ je $(x^2-6)(x^2-1)>0$, znaménko $f'$ je znaménko $x$:
<b>klesající na $(-\infty,-\sqrt6)$ a $(-1,0]$, rostoucí na $[0,1)$ a $(\sqrt6,\infty)$</b>. Lokální minimum v $0$: $f(0)=\ln6\approx1{,}79$.` },
    { t: '4. Problémové body', b: String.raw`$f$ je na celém (otevřeném) $D_f$ diferencovatelná, jednostranné derivace neřešíme.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`$f'=\frac{10x}{P}$, $P=x^4-7x^2+6$, $P'=4x^3-14x$:
$$f''(x)=\frac{10\left(P-xP'\right)}{P^2}=\frac{10(-3x^4+7x^2+6)}{P^2}=\frac{-10(x^2-3)(3x^2+2)}{(x^2-1)^2(x^2-6)^2}.$$
Znaménko určuje $-(x^2-3)$: na $(-1,1)$ je $x^2<3$, tedy $f''>0$ – <b>konvexní</b>; na $(-\infty,-\sqrt6)$ a $(\sqrt6,\infty)$ je $x^2>3$, $f''<0$ – <b>konkávní</b>. Body $\pm\sqrt3$ do $D_f$ nepatří, <b>inflexní body nejsou</b>.` },
    { t: '6. Asymptoty', b: String.raw`Svislé: $x=\pm1$ (limita $+\infty$ zevnitř), $x=\pm\sqrt6$ (limita $-\infty$ zvenku). Vodorovná: $y=0$ v $\pm\infty$.` },
    { t: '7. Obor hodnot a graf', b: String.raw`Na $(\sqrt6,\infty)$ je $f$ spojitá rostoucí z $-\infty$ k $0$ (zlomek je tam v $(0,1)$, tedy $f<0$): obor hodnot $(-\infty,0)$. Na $(-1,1)$ je minimum $\ln6$ a limity $+\infty$: $[\ln6,\infty)$. Celkem
$$H_f=(-\infty,0)\cup[\ln6,\infty).$$` },
  ],
  note: 'V ručně psaném řešení je v čitateli f\'\' překlep ($3x^4-7x^2+6$ místo $3x^4-7x^2-6$); závěry o konvexitě tam jsou přesto správné.',
  graphs: [{
    title: 'Graf $f(x)=\\ln\\dfrac{x^2-6}{x^2-1}$',
    x: [-7, 7], y: [-5, 6],
    fns: [{ f: x => ln((x * x - 6) / (x * x - 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 1 }, { x: -1 }, { x: Math.sqrt(6) }, { x: -Math.sqrt(6) }, { y: 0 }],
    points: [{ x: 0, y: Math.log(6), label: 'min ln 6' }],
  }],
},
]);
