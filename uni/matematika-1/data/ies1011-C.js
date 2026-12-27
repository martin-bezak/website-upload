addSource({ id: 'ies1011-C', name: 'ZS 2010/11 (IES FSV), verze C', lecturer: 'FSV 2010/11', year: '2010/11', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1011/mi-c.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\left(\left(n^7+3\right)^8-\left(n^8+2\right)^7-24\left(n^7+1\right)^7\right)\cdot\left(\left(1+\frac1{16n^6}\right)^8-\left(1+\frac1{18n^8}\right)^6\right)^8.$$`,
  answer: String.raw`$-\dfrac7{128}$`,
  hint: String.raw`Použijte binomickou větu. V první závorce se zruší členy $n^{56}$ i $n^{49}$ a rozhodne člen s $n^{48}$.`,
  tags: ['binomická věta', 'nejvyšší mocnina', 'aritmetika limit'],
  steps: [
    { t: 'První závorka', b: String.raw`Podle binomické věty
$$(n^7+3)^8=n^{56}+24n^{49}+P(n),\quad(n^8+2)^7=n^{56}+14n^{48}+Q(n),\quad24(n^7+1)^7=24n^{49}+R(n),$$
kde $P$, $R$ jsou polynomy stupně $42$ a $Q$ polynom stupně $40$. Členy $n^{56}$ a $24n^{49}$ se odečtou a zůstane
$$-14n^{48}+P(n)-Q(n)-R(n)=n^{48}\left(-14+\alpha_n\right),\qquad\alpha_n\to0.$$` },
    { t: 'Druhá závorka', b: String.raw`Opět binomická věta:
$$\left(1+\frac1{16n^6}\right)^8=1+\frac1{2n^6}+\beta_n,\qquad\left(1+\frac1{18n^8}\right)^6=1+\frac1{3n^8}+\gamma_n,$$
kde $\beta_n$ obsahuje mocniny nejvýš $n^{-12}$ a $\gamma_n$ nejvýš $n^{-16}$. Rozdíl je
$$\frac1{n^6}\left(\frac12-\frac1{3n^2}+n^6\beta_n-n^6\gamma_n\right)=\frac1{n^6}\left(\frac12+\delta_n\right),\qquad\delta_n\to0.$$` },
    { t: 'Součin', b: String.raw`Osmá mocnina druhé závorky je $\frac1{n^{48}}\left(\frac12+\delta_n\right)^8$, takže se $n^{48}$ zkrátí:
$$\left(-14+\alpha_n\right)\left(\frac12+\delta_n\right)^8.$$` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit je výsledek $-14\cdot\dfrac1{2^8}=-\dfrac{14}{256}=\mathbf{-\dfrac7{128}}$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $-7/128$',
    x: [0, 21], y: [-0.08, 0.03],
    seq: { a: n => { const B = [1, 8, 28, 56, 70, 56, 28, 8, 1], C = [1, 7, 21, 35, 35, 21, 7, 1]; let s = 0; for (let k = 2; k <= 8; k++) s += B[k] * 3 ** k * n ** (56 - 7 * k - 48); for (let k = 1; k <= 7; k++) { s -= C[k] * 2 ** k * n ** (56 - 8 * k - 48); if (k >= 1) s -= 24 * C[k] * n ** (49 - 7 * k - 48); } const d = Math.expm1(8 * Math.log1p(1 / (16 * n ** 6))) - Math.expm1(6 * Math.log1p(1 / (18 * n ** 8))); return s * (d * n ** 6) ** 8; }, from: 2, to: 20, label: '$a_n$' },
    hlines: [{ y: -7 / 128, label: 'L = −7/128' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\log\left(8^x+4^x+2^x+1\right)\cdot\operatorname{cotg}\left(\frac2x\right)\cdot\left(\sqrt{x^6+x+3}-\sqrt{x^6-x-3}\right).$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$\dfrac32\log2$`,
  hint: String.raw`Určete řád každého činitele: logaritmus roste jako $x\log8$, kotangens jako $\frac x2$, rozdíl odmocnin klesá jako $\frac1{x^2}$.`,
  tags: ['logaritmus', 'kotangens', 'rozšíření odmocnin', 'VOLSF'],
  steps: [
    { t: 'Logaritmus', b: String.raw`Vytkneme $8^x$:
$$\log(8^x+4^x+2^x+1)=x\log8+\log\left(1+2^{-x}+4^{-x}+8^{-x}\right)=x\left(3\log2+\frac{\log(1+2^{-x}+4^{-x}+8^{-x})}x\right).$$
Zlomek v závorce jde k $0$ (čitatel k $\log1=0$, jmenovatel k $\infty$).` },
    { t: 'Kotangens', b: String.raw`$$\operatorname{cotg}\frac2x=\frac x2\cdot\frac{\frac2x}{\operatorname{tg}\frac2x},$$
kde druhý zlomek jde k $1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac y{\operatorname{tg}y}=1$, vnitřní $\frac2x\to0$ a $\frac2x\neq0$.` },
    { t: 'Rozdíl odmocnin', b: String.raw`$$\sqrt{x^6+x+3}-\sqrt{x^6-x-3}=\frac{2x+6}{\sqrt{x^6+x+3}+\sqrt{x^6-x-3}}=\frac1{x^2}\cdot\frac{2+\frac6x}{\sqrt{1+\frac1{x^5}+\frac3{x^6}}+\sqrt{1-\frac1{x^5}-\frac3{x^6}}}.$$
Poslední zlomek jde k $\frac22=1$.` },
    { t: 'Závěr', b: String.raw`Mocniny se zkrátí, $x\cdot\frac x2\cdot\frac1{x^2}=\frac12$, a z aritmetiky limit
$$3\log2\cdot\frac12\cdot1\cdot1=\mathbf{\frac32\log2}\approx1{,}040.$$` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $\\frac32\\log2$',
    x: [1.4, 60], y: [0, 2],
    fns: [{ f: x => ln(pow(8, x) + pow(4, x) + pow(2, x) + 1) / Math.tan(2 / x) * (2 * x + 6) / (sqrt(x ** 6 + x + 3) + sqrt(x ** 6 - x - 3)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 1.5 * Math.LN2, label: 'L = (3/2) log 2' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\left[\frac2\pi\arccos x\right]\cdot\arcsin x,\qquad[\dots]\text{ znamená celou část,}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$D_f=[-1,1]$, $f$ je spojitá na $(-1,1]$, v bodě $-1$ není spojitá zprava. $f'(x)=\frac1{\sqrt{1-x^2}}$ na $(-1,0)$, $f'(x)=0$ na $(0,1)$; $f'_+(-1)=+\infty$, $f'_-(0)=1$, $f'_+(0)=0$, $f'_-(1)=0$.`,
  hint: String.raw`$\frac2\pi\arccos x$ klesá na $[-1,1]$ od $2$ k $0$ a hodnoty $1$ nabývá v nule. Pozor, hodnoty $2$ nabývá jen v bodě $-1$.`,
  tags: ['celá část', 'cyklometrické funkce', 'jednostranné derivace'],
  steps: [
    { t: 'Předpis po částech', b: String.raw`$D_f=[-1,1]$. Funkce $\frac2\pi\arccos x$ je klesající, v $-1$ má hodnotu $2$, v $0$ hodnotu $1$, v $1$ hodnotu $0$. Celá část je proto $2$ pro $x=-1$, $1$ pro $x\in(-1,0]$ a $0$ pro $x\in(0,1]$:
$$f(x)=\begin{cases}2\cdot\left(-\frac\pi2\right)=-\pi,&x=-1,\\\arcsin x,&x\in(-1,0],\\0,&x\in(0,1].\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`<ul>
<li>$x=-1$: $\lim_{x\to-1+}f(x)=-\frac\pi2\neq-\pi$, <b>není spojitá zprava</b>.</li>
<li>$x=0$: $f(0)=\arcsin0=0$ a limita zprava je $0$, <b>spojitá</b>.</li>
<li>Jinde je $f$ spojitá, v bodě $1$ zleva.</li>
</ul>` },
    { t: 'Derivace uvnitř intervalů', b: String.raw`$$f'(x)=\begin{cases}\dfrac1{\sqrt{1-x^2}},&x\in(-1,0),\\0,&x\in(0,1).\end{cases}$$` },
    { t: 'Derivace v bodech −1, 0, 1', b: String.raw`V $-1$ z definice (chybí spojitost):
$$f'_+(-1)=\lim_{x\to-1+}\frac{\arcsin x+\pi}{x+1}=+\infty,$$
čitatel jde k $\frac\pi2>0$ a jmenovatel k $0^+$. V $0$ a $1$ stačí limity derivace: $f'_-(0)=1$, $f'_+(0)=0$ (derivace v $0$ neexistuje) a $f'_-(1)=0$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)$',
    x: [-1.4, 1.4], y: [-3.6, 1],
    fns: [{ f: x => x <= -1 || x > 1 ? NaN : x <= 0 ? arcsin(x) : 0, label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: -PI, label: 'f(−1) = −π' }, { x: -1, y: -PI / 2, open: true }, { x: 0, y: 0, label: 'zlom' }, { x: 1, y: 0 }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{9^x-54}{\left(3^x-12\right)^2}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{\log_312\}$, $H_f=[-\frac35,\infty)$. Klesající na $(-\infty,\log_3\frac92]$ a $(\log_312,\infty)$, rostoucí na $[\log_3\frac92,\log_312)$; globální minimum $f(\log_3\frac92)=-\frac35$. Konkávní na $(-\infty,1]$, konvexní na $[1,\log_312)$ a $(\log_312,\infty)$, inflexe $1$. Asymptoty $x=\log_312$, $y=-\frac38$ v $-\infty$, $y=1$ v $+\infty$.`,
  hint: String.raw`Označte $s=3^x>0$, pak $f=\frac{s^2-54}{(s-12)^2}$ a $\frac{ds}{dx}=s\ln3$.`,
  tags: ['průběh', 'exponenciála', 'substituce', 'vodorovná asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$3^x=12\iff x=\log_312\approx2{,}262$, tedy $D_f=\mathbb R\setminus\{\log_312\}$; na $D_f$ je $f$ spojitá. S $s=3^x\in(0,\infty)$ je $f(x)=g(s)=\dfrac{s^2-54}{(s-12)^2}$. Funkce není sudá, lichá ani periodická. Nulový bod: $9^x=54$, $x=\log_954\approx1{,}816$.` },
    { t: '2. Limity', b: String.raw`<ul>
<li>$x\to-\infty$: $s\to0$, $f\to\frac{-54}{144}=-\frac38$.</li>
<li>$x\to+\infty$: $s\to\infty$, $f\to1$.</li>
<li>$x\to\log_312$: $s\to12$, čitatel jde k $144-54=90>0$, jmenovatel k $0^+$, tedy $f\to+\infty$ z obou stran.</li>
</ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$g'(s)=\frac{2s(s-12)-2(s^2-54)}{(s-12)^3}=\frac{-12(2s-9)}{(s-12)^3},\qquad f'(x)=g'(s)\cdot s\ln3=-12\ln3\cdot\frac{s(2s-9)}{(s-12)^3}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,\log_3\frac92)$</th><th>$(\log_3\frac92,\log_312)$</th><th>$(\log_312,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
V $\log_3\frac92\approx1{,}369$ je minimum $f=\dfrac{\frac{81}4-54}{\left(\frac92-12\right)^2}=\dfrac{-135/4}{225/4}=-\dfrac35$. Na $(\log_312,\infty)$ je $f>1$, minimum je proto <b>globální</b>. Maximum není.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`Derivujeme $s\,g'(s)=\dfrac{-24s^2+108s}{(s-12)^3}$ podle $s$ a vynásobíme $s\ln^23$:
$$f''(x)=\ln^23\cdot s\cdot\frac{24\left(s^2+15s-54\right)}{(s-12)^4}=24\ln^23\cdot\frac{s(s+18)(s-3)}{(s-12)^4}.$$
Znaménko určuje $s-3$, tedy $x-1$: <b>konkávní</b> na $(-\infty,1]$, <b>konvexní</b> na $[1,\log_312)$ a $(\log_312,\infty)$. <b>Inflexní bod</b> $1$, $f(1)=\frac{9-54}{81}=-\frac59$.` },
    { t: '5. Asymptoty', b: String.raw`Svislá $x=\log_312$, vodorovné $y=1$ v $+\infty$ a $y=-\frac38$ v $-\infty$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $[\log_3\frac92,\log_312)$ roste $f$ spojitě od $-\frac35$ do $+\infty$, jinde není menší než $-\frac35$. Proto $H_f=[-\frac35,\infty)$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac{9^x-54}{(3^x-12)^2}$',
    x: [-2.5, 6], y: [-1.5, 6],
    fns: [{ f: x => (pow(9, x) - 54) / (pow(3, x) - 12) ** 2, label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: ln(12) / ln(3) }, { k: 0, q: 1 }, { k: 0, q: -3 / 8 }],
    points: [{ x: ln(4.5) / ln(3), y: -0.6, label: 'min' }, { x: 1, y: -5 / 9, label: 'inflexe' }],
  }],
},
]);
