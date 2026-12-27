addSource({ id: 'ies0809-B', name: 'ZS 2008/09 (IES FSV), verze B', lecturer: 'FSV 2008/09', year: '2008/09', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0809/mi-b.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\left(n+\frac2n\right)^{30}-\left(n+\frac1n\right)^{30}}{\sqrt{\left(2+n^7\right)^8-2^8}}.$$`,
  answer: String.raw`$30$`,
  hint: String.raw`V čitateli použijte vzorec pro $a^{30}-b^{30}$, ve jmenovateli vytkněte $n^{28}$.`,
  tags: ['vzorec a^k − b^k', 'vytknutí', 'aritmetika limit'],
  steps: [
    { t: 'Čitatel', b: String.raw`Podle $a^{30}-b^{30}=(a-b)\displaystyle\sum_{k=0}^{29}a^{29-k}b^k$ s $a=n+\frac2n$, $b=n+\frac1n$ je $a-b=\frac1n$. Ze součtu vytkneme $n^{29}$:
$$\frac1n\cdot n^{29}S_n=n^{28}S_n,\qquad S_n=\sum_{k=0}^{29}\left(1+\tfrac2{n^2}\right)^{29-k}\left(1+\tfrac1{n^2}\right)^k\to30,$$
protože jde o pevný počet $30$ sčítanců a každý má limitu $1$.` },
    { t: 'Jmenovatel', b: String.raw`$$\sqrt{(2+n^7)^8-2^8}=\sqrt{n^{56}\left(\left(1+\tfrac2{n^7}\right)^8-\tfrac{2^8}{n^{56}}\right)}=n^{28}\sqrt{d_n},\qquad d_n\to1.$$
Pro $n\in\mathbb N$ je $d_n\geq1$ (z binomické věty se odečte právě poslední člen), takže $1\le\sqrt{d_n}\le d_n$ a podle dvou strážníků $\sqrt{d_n}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\frac{n^{28}S_n}{n^{28}\sqrt{d_n}}=\frac{S_n}{\sqrt{d_n}}\to\frac{30}1=\mathbf{30}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $30$',
    x: [0, 41], y: [0, 80],
    seq: { a: n => { let s = 0; for (let k = 0; k < 30; k++) s += (1 + 2 / n ** 2) ** (29 - k) * (1 + 1 / n ** 2) ** k; return s / sqrt((1 + 2 / n ** 7) ** 8 - 256 / n ** 56); }, from: 7, to: 40, label: '$a_n$' },
    hlines: [{ y: 30, label: 'L = 30' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\frac{\log\left(1+x^3+3^x+x^x\right)}{\log\left(1+x^3+3^x\right)\cdot\log\left(1+x^3\right)}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$\dfrac1{3\log3}$`,
  hint: String.raw`Z každého logaritmu vytkněte nejrychleji rostoucí člen: $x^x$, $3^x$ a $x^3$.`,
  tags: ['logaritmus', 'růstová škála', 'vytknutí'],
  steps: [
    { t: 'Vytknutí v logaritmech', b: String.raw`Pro $x>1$:
$$\log(1+x^3+3^x+x^x)=x\log x+\log\left(1+\tfrac{1+x^3+3^x}{x^x}\right),$$
$$\log(1+x^3+3^x)=x\log3+\log\left(1+\tfrac{1+x^3}{3^x}\right),\qquad\log(1+x^3)=3\log x+\log\left(1+\tfrac1{x^3}\right).$$` },
    { t: 'Zbytky jdou k nule', b: String.raw`Podle růstové škály $\dfrac{1+x^3}{3^x}\to0$ a $\dfrac1{x^3}\to0$. Dále pro $x>6$ je $\dfrac{3^x}{x^x}=\left(\dfrac3x\right)^x\le\left(\dfrac12\right)^x\to0$ a $\dfrac{1+x^3}{x^x}\le\dfrac{1+x^3}{3^x}\to0$. Všechny tři zbylé logaritmy proto jdou k $\log1=0$.` },
    { t: 'Zkrácení', b: String.raw`Čitatele i jmenovatele vydělíme $x\log x$:
$$\frac{1+\dfrac{r_1(x)}{x\log x}}{\left(\log3+\dfrac{r_2(x)}x\right)\left(3+\dfrac{r_3(x)}{\log x}\right)},\qquad r_1,r_2,r_3\to0.$$` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit je výsledek $\mathbf{\dfrac1{3\log3}}\approx0{,}303$.` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $\\frac1{3\\log3}$',
    x: [1, 60], y: [0, 0.6],
    fns: [{ f: x => ln(1 + x ** 3 + pow(3, x) + pow(x, x)) / (ln(1 + x ** 3 + pow(3, x)) * ln(1 + x ** 3)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 1 / (3 * ln(3)), label: 'L' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=[x]\cdot\sqrt[3]{x^2-9},\qquad[\dots]\text{ znamená celou část,}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`Spojitá na $\mathbb R\setminus(\mathbb Z\setminus\{-3,3\})$, v ostatních celých číslech jen zprava. $f'(x)=\dfrac{2x[x]}{3\sqrt[3]{(x^2-9)^2}}$ pro $x\notin\mathbb Z$; $f'(\pm3)=+\infty$; pro $k\in\mathbb Z\setminus\{\pm3\}$: $f'_+(k)=\dfrac{2k^2}{3\sqrt[3]{(k^2-9)^2}}$, $f'_-(k)=+\infty$ pro $|k|>3$ a $-\infty$ pro $|k|<3$.`,
  hint: String.raw`V bodech $\pm3$ je odmocnina nulová a skok celé části se neprojeví. V ostatních celých číslech počítejte derivaci zleva z definice.`,
  tags: ['celá část', 'třetí odmocnina', 'nevlastní derivace', 'derivace z definice'],
  steps: [
    { t: 'Spojitost', b: String.raw`Na $[k,k+1)$ je $f(x)=k\sqrt[3]{x^2-9}$, tedy $f$ je spojitá uvnitř a v $k$ zprava. Zleva
$$\lim_{x\to k-}f(x)=(k-1)\sqrt[3]{k^2-9},\qquad f(k)=k\sqrt[3]{k^2-9}.$$
Rozdíl je $f(k)-\lim_{x\to k-}f(x)=\sqrt[3]{k^2-9}$, což je nula jen pro $k=\pm3$. $f$ je <b>spojitá ve všech bodech kromě $k\in\mathbb Z\setminus\{-3,3\}$</b>, kde je spojitá jen zprava.` },
    { t: 'Derivace mimo celá čísla', b: String.raw`$$f'(x)=[x]\cdot\frac{2x}{3\sqrt[3]{(x^2-9)^2}},\qquad x\notin\mathbb Z.$$` },
    { t: 'Body 3 a −3', b: String.raw`$f$ je tam spojitá. Pro $x\to3$ je $[x]\in\{2,3\}$ a $2x\to6$, pro $x\to-3$ je $[x]\in\{-4,-3\}$ a $2x\to-6$. Čitatel je tedy v obou případech kladný a odražený od nuly, jmenovatel jde k $0^+$. Podle věty o limitě derivace
$$f'(3)=f'(-3)=+\infty.$$` },
    { t: 'Ostatní celá čísla', b: String.raw`Zprava (spojitost zprava a limita derivace): $f'_+(k)=\dfrac{2k^2}{3\sqrt[3]{(k^2-9)^2}}$.
Zleva z definice:
$$f'_-(k)=\lim_{x\to k-}\frac{f(x)-f(k)}{x-k},$$
čitatel jde k $-\sqrt[3]{k^2-9}\neq0$ a jmenovatel k $0^-$. Proto
$$f'_-(k)=\begin{cases}+\infty,&|k|>3,\\-\infty,&|k|<3.\end{cases}$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=[x]\\sqrt[3]{x^2-9}$',
    x: [-5, 5.5], y: [-14, 14],
    fns: [{ f: x => floor(x) * cbrt(x * x - 9), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 3, y: 0, label: 'svislá tečna' }, { x: -3, y: 0, label: 'svislá tečna' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=(x+\log2)\cdot2^{-\frac5x}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$, $H_f=\mathbb R$. S $x_{1}=-\frac{5+\sqrt5}2\log2$, $x_2=-\frac{5-\sqrt5}2\log2$: rostoucí na $(-\infty,x_1]$, $[x_2,0)$ a $(0,\infty)$, klesající na $[x_1,x_2]$; lok. maximum v $x_1$, lok. minimum v $x_2$. Konkávní na $(-\infty,-\frac53\log2]$, konvexní na $[-\frac53\log2,0)$ a $(0,\infty)$, inflexe $-\frac53\log2$. Asymptoty $y=x-4\log2$ v $\pm\infty$ a $x=0$ (zleva).`,
  hint: String.raw`Označte $a=\log2$, pak $2^{-5/x}=e^{-5a/x}$ a $f'=e^{-5a/x}\cdot\dfrac{x^2+5ax+5a^2}{x^2}$.`,
  tags: ['průběh', 'exponenciála', 'šikmá asymptota', 'svislá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Označme $a=\log2\approx0{,}693$, pak $f(x)=(x+a)e^{-5a/x}$. $D_f=\mathbb R\setminus\{0\}$, $f$ je na něm spojitá, jediný nulový bod je $x=-a$. Není sudá ani lichá ($f(-a)=0$, $f(a)\neq0$), ani periodická.` },
    { t: '2. Limity', b: String.raw`<ul>
<li>$x\to\pm\infty$: exponenciála jde k $1$, tedy $f\to\pm\infty$.</li>
<li>$x\to0-$: $-\frac{5a}x\to+\infty$, $x+a\to a>0$, tedy $f\to+\infty$.</li>
<li>$x\to0+$: $-\frac{5a}x\to-\infty$, tedy $f\to a\cdot0=0$.</li>
</ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=e^{-5a/x}\left(1+(x+a)\frac{5a}{x^2}\right)=e^{-5a/x}\cdot\frac{x^2+5ax+5a^2}{x^2}.$$
Kořeny: $x_{1,2}=\dfrac{-5\mp\sqrt5}2a$, tedy $x_1\approx-2{,}508$ a $x_2\approx-0{,}958$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,x_1)$</th><th>$(x_1,x_2)$</th><th>$(x_2,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td><td>roste</td></tr></table>
<b>Lokální maximum</b> $f(x_1)\approx-7{,}23$, <b>lokální minimum</b> $f(x_2)\approx-9{,}87$. Globální extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$f'(x)=e^{-5a/x}\left(1+\frac{5a}x+\frac{5a^2}{x^2}\right)$, proto
$$f''(x)=e^{-5a/x}\left[\frac{5a}{x^2}\left(1+\frac{5a}x+\frac{5a^2}{x^2}\right)-\frac{5a}{x^2}-\frac{10a^2}{x^3}\right]=e^{-5a/x}\cdot\frac{5a^2(3x+5a)}{x^4}.$$
<b>Konkávní</b> na $(-\infty,-\frac53a]$, <b>konvexní</b> na $[-\frac53a,0)$ a $(0,\infty)$. <b>Inflexní bod</b> $-\frac53\log2\approx-1{,}155$ s hodnotou asi $-9{,}28$.` },
    { t: '5. Asymptoty', b: String.raw`$\lim_{x\to\pm\infty}\frac{f(x)}x=1$ a s $y=-\frac{5a}x\to0$
$$f(x)-x=x\left(e^y-1\right)+a\,e^y=-5a\cdot\frac{e^y-1}y+a\,e^y\to-5a+a=-4a.$$
Asymptota v $\pm\infty$ je <b>$y=x-4\log2$</b>. Svislá asymptota $x=0$ (jen zleva).` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(-\infty,x_1]$ nabývá $f$ všech hodnot z $(-\infty,f(x_1)]$, na $[x_2,0)$ všech z $[f(x_2),\infty)$. Protože $f(x_2)\lt f(x_1)$, je $H_f=\mathbb R$. Zprava v $0$ má graf vodorovnou tečnu ($f'(x)\to0$).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(x+\\log2)\\,2^{-5/x}$',
    x: [-10, 10], y: [-14, 8],
    fns: [{ f: x => (x + Math.LN2) * pow(2, -5 / x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 1, q: -4 * Math.LN2 }],
    points: (() => { const F = x => (x + Math.LN2) * pow(2, -5 / x), a = Math.LN2; return [{ x: -(5 + sqrt(5)) / 2 * a, y: F(-(5 + sqrt(5)) / 2 * a), label: 'lok. max' }, { x: -(5 - sqrt(5)) / 2 * a, y: F(-(5 - sqrt(5)) / 2 * a), label: 'lok. min' }, { x: -5 / 3 * a, y: F(-5 / 3 * a) }, { x: 0, y: 0, open: true }]; })(),
  }],
},
]);
