addSource({
  id: 'pis1718-2',
  name: '2017/18 – zkoušková písemka 2',
  lecturer: 'FSV 2017/18',
  year: '2017/18',
  file: 'Písemky s řešením (2017-2018) – Písemka 2',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{n\to\infty}\frac{\sqrt{n^2+n}-\sqrt[3]{n^3+n}}{\sqrt{n+\sqrt n}-\sqrt{n+\sqrt[3]{n}}}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Čitatel i jmenovatel zvlášť: čitatel rozepište jako $(\sqrt{n^2+n}-n)-(\sqrt[3]{n^3+n}-n)$, ve jmenovateli rozšiřte součtem odmocnin. Obě části jdou k $\frac12$.`,
  tags: ['rozšíření odmocnin', 'rozdíl odmocnin', 'aritmetika limit', 'vytknutí'],
  steps: [
    { t: 'Strategie', b: String.raw`
Označme $a_n=\sqrt{n^2+n}-\sqrt[3]{n^3+n}$ (čitatel) a $b_n=\sqrt{n+\sqrt n}-\sqrt{n+\sqrt[3]{n}}$ (jmenovatel). Obojí je typu „$\infty-\infty$“. Spočteme limitu každého zvlášť; pokud vyjdou vlastní a $\lim b_n\ne0$, použijeme aritmetiku limit.` },
    { t: 'Čitatel', b: String.raw`
Přičteme a odečteme $n$:
$$a_n=\left(\sqrt{n^2+n}-n\right)-\left(\sqrt[3]{n^3+n}-n\right).$$
První závorku rozšíříme ($A-B=\frac{A^2-B^2}{A+B}$):
$$\sqrt{n^2+n}-n=\frac{n}{\sqrt{n^2+n}+n}=\frac{1}{\sqrt{1+\frac1n}+1}\to\frac12.$$
Druhou pomocí $A-B=\frac{A^3-B^3}{A^2+AB+B^2}$ s $A=\sqrt[3]{n^3+n}$, $B=n$:
$$\sqrt[3]{n^3+n}-n=\frac{n}{A^2+An+n^2}=\frac1n\cdot\frac{1}{\sqrt[3]{1+\frac1{n^2}}^{\,2}+\sqrt[3]{1+\frac1{n^2}}+1}\to0\cdot\frac13=0.$$
(Odmocniny $\sqrt{1+\frac1n}$, $\sqrt[3]{1+\frac1{n^2}}\to1$ ze spojitosti odmocniny v bodě $1$.) Tedy $a_n\to\frac12-0=\frac12$.
<i>Vzorové řešení postupuje jinak:</i> rozšíří celý rozdíl na společnou šestou mocninu, $a_n=\frac{(n^2+n)^3-(n^3+n)^2}{\sum_{k=0}^5(n^2+n)^{\frac{5-k}2}(n^3+n)^{\frac k3}}=\frac{3n^5+n^4+n^3-n^2}{\cdots}$, a vytkne $n^5$; vyjde $\frac36=\frac12$.` },
    { t: 'Jmenovatel', b: String.raw`
Rozšíříme součtem odmocnin:
$$b_n=\frac{(n+\sqrt n)-(n+\sqrt[3]n)}{\sqrt{n+\sqrt n}+\sqrt{n+\sqrt[3]n}}=\frac{\sqrt n-\sqrt[3]n}{\sqrt{n+\sqrt n}+\sqrt{n+\sqrt[3]n}}.$$
Vytkneme $\sqrt n$ z čitatele i jmenovatele:
$$b_n=\frac{1-n^{\frac13-\frac12}}{\sqrt{1+n^{-1/2}}+\sqrt{1+n^{\frac13-1}}}=\frac{1-n^{-1/6}}{\sqrt{1+n^{-1/2}}+\sqrt{1+n^{-2/3}}}\to\frac{1-0}{1+1}=\frac12.$$` },
    { t: 'Závěr', b: String.raw`Protože $\lim b_n=\frac12\ne0$, z aritmetiky limit
$$\lim_{n\to\infty}\frac{a_n}{b_n}=\frac{1/2}{1/2}=1.$$` },
  ],
  scoring: 'Čitatel: 5 b úprava, 3 b dokončení; jmenovatel: 4 b úprava, 3 b dokončení.',
  graphs: [{
    title: 'Hodnoty $a_n/b_n$ v závislosti na $\\log_{10} n$ (pomalá konvergence k $1$)',
    x: [0.3, 12], y: [0, 8],
    fns: [{ f: t => { const n = Math.pow(10, t), c = cbrt(n ** 3 + n); return (n / (sqrt(n * n + n) + n) - n / (c * c + c * n + n * n)) / ((sqrt(n) - cbrt(n)) / (sqrt(n + sqrt(n)) + sqrt(n + cbrt(n)))); }, label: '$a_n/b_n$, $n=10^t$', plain: 'a_n/b_n' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    note: 'Vodorovná osa je $t=\\log_{10}n$ (tj. $n$ od $2$ do $10^{12}$). Výraz je spočten v algebraicky upraveném (rozšířeném) tvaru, aby nedocházelo ke ztrátě přesnosti. Konvergence je velmi pomalá, chyba je řádu $n^{-1/6}$.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{x\to0_+}\left((\operatorname{cotg}x)^{\operatorname{tg}x}\right)^{\frac{1}{\sin x\,\log x}}.$$`,
  answer: String.raw`$e^{-1}$`,
  hint: String.raw`Přepište na $\exp$; po zkrácení $\frac{\operatorname{tg}x}{\sin x}=\frac1{\cos x}$ zbude $\frac{\log\operatorname{cotg}x}{\log x}$ – rozepište $\log\operatorname{cotg}x=\log\cos x-\log\frac{\sin x}{x}-\log x$.`,
  tags: ['přepis pomocí exp', 'logaritmus', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`
Pro $x\in(0,1)$ je $\operatorname{cotg}x>0$ a $\sin x\log x\ne0$, výraz je tedy definován na pravém prstencovém okolí nuly a
$$\left((\operatorname{cotg}x)^{\operatorname{tg}x}\right)^{\frac{1}{\sin x\log x}}=\exp\left(\frac{\operatorname{tg}x\cdot\log\operatorname{cotg}x}{\sin x\,\log x}\right)=\exp\left(\frac{1}{\cos x}\cdot\frac{\log\operatorname{cotg}x}{\log x}\right),$$
kde jsme použili $\frac{\operatorname{tg}x}{\sin x}=\frac1{\cos x}$.` },
    { t: 'Rozklad logaritmu', b: String.raw`
$\log\operatorname{cotg}x=\log\cos x-\log\sin x=\log\cos x-\log\frac{\sin x}{x}-\log x$, tedy
$$\frac{\log\operatorname{cotg}x}{\log x}=\frac{\log\cos x}{\log x}-\frac{\log\frac{\sin x}{x}}{\log x}-1.$$` },
    { t: 'Jednotlivé limity', b: String.raw`
<ul>
<li>$\log\cos x\to\log1=0$ (spojitost $\log$ a $\cos$), $\log x\to-\infty$; podíl typu $\frac{0}{-\infty}$ jde k $0$.</li>
<li>$\frac{\sin x}{x}\to1$ (známá limita), $\log$ je spojitý v $1$, tedy $\log\frac{\sin x}{x}\to0$ a podíl s $\log x\to-\infty$ jde k $0$.</li>
<li>$\frac1{\cos x}\to1$.</li>
</ul>
Exponent tedy jde k $1\cdot(0-0-1)=-1$.` },
    { t: 'Závěr', b: String.raw`Exponenciála je spojitá v bodě $-1$, proto (VOLSF se spojitou vnější funkcí)
$$\lim_{x\to0_+}\left((\operatorname{cotg}x)^{\operatorname{tg}x}\right)^{\frac{1}{\sin x\log x}}=e^{-1}.$$` },
  ],
  scoring: '4 b přepis pomocí exp, 4 b úprava, 6 b výpočet limity, 1 b závěr.',
  graphs: [{
    title: 'Graf $g(x)=\\left((\\operatorname{cotg}x)^{\\operatorname{tg}x}\\right)^{1/(\\sin x\\log x)}$ pro $x\\in(0;0{,}8)$',
    x: [0, 0.8], y: [0, 1],
    fns: [{ f: x => (x <= 0 ? NaN : Math.pow(Math.pow(cotg(x), tg(x)), 1 / (sin(x) * ln(x)))), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.exp(-1), label: 'L = 1/e' }],
    points: [{ x: 0, y: Math.exp(-1), open: true }],
    note: 'V bodě $x=1$ je $\\log x=0$, proto graf končí před ním.',
  }],
},
{
  n: 3, cat: 'der', points: 15, level: 2,
  task: String.raw`Vyšetřete, ve kterých bodech je funkce
$$f(x)=(x-1)\operatorname{sgn}\left((x-1)(x+1)^2\right)$$
spojitá. Dále vyšetřete (i jednostrannou) diferencovatelnost funkce $f$.`,
  answer: String.raw`$f(x)=1-x$ pro $x<1$, $x\ne-1$; $f(-1)=0$; $f(x)=x-1$ pro $x\ge1$. Spojitá na $\mathbb R\setminus\{-1\}$, v $-1$ nespojitá. $f'(x)=-1$ na $(-\infty,-1)\cup(-1,1)$, $f'(x)=1$ na $(1,\infty)$; $f'_-(1)=-1$, $f'_+(1)=1$; $f'_-(-1)=-\infty$, $f'_+(-1)=+\infty$. V $\pm1$ derivace neexistuje.`,
  hint: String.raw`Určete znaménko $(x-1)(x+1)^2$ – čtverec je nezáporný a nulový jen v $-1$. Funkce je pak skoro $|x-1|$, až na jeden bod.`,
  tags: ['signum', 'jednostranné derivace', 'derivace z definice', 'nespojitost'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`
$(x+1)^2>0$ pro $x\ne-1$, tedy znaménko $(x-1)(x+1)^2$ je znaménko $x-1$, kromě bodu $-1$, kde je výraz nulový:
$$\operatorname{sgn}\left((x-1)(x+1)^2\right)=\begin{cases}-1,& x\in(-\infty,-1)\cup(-1,1),\\ 0,& x\in\{-1,1\},\\ 1,& x>1.\end{cases}\qquad f(x)=\begin{cases}1-x,& x\in(-\infty,-1)\cup(-1,1),\\ 0,& x=-1,\\ 0,& x=1,\\ x-1,& x>1.\end{cases}$$
Tedy $f(x)=|x-1|$ pro $x\ne-1$, ale $f(-1)=0$ místo $2$.` },
    { t: 'Spojitost', b: String.raw`
Na otevřených intervalech $(-\infty,-1)$, $(-1,1)$, $(1,\infty)$ je $f$ polynom, tedy spojitá.
<ul>
<li>$x=-1$: $\lim_{x\to-1}f(x)=\lim_{x\to-1}(1-x)=2\ne0=f(-1)$, <b>$f$ není v $-1$ spojitá</b> (ani zleva, ani zprava).</li>
<li>$x=1$: $\lim_{x\to1^+}(x-1)=0=f(1)$ a $\lim_{x\to1^-}(1-x)=0=f(1)$, <b>$f$ je v $1$ spojitá</b>.</li>
</ul>` },
    { t: 'Derivace mimo $\\pm1$', b: String.raw`$f'(x)=-1$ pro $x\in(-\infty,-1)\cup(-1,1)$ a $f'(x)=1$ pro $x>1$.` },
    { t: 'Derivace v bodě $1$', b: String.raw`$f$ je v $1$ spojitá, můžeme tedy použít větu o limitě derivace:
$$f'_+(1)=\lim_{x\to1^+}f'(x)=1,\qquad f'_-(1)=\lim_{x\to1^-}f'(x)=-1.$$
Jednostranné derivace jsou různé, <b>$f'(1)$ neexistuje</b> (graf má „hrot“ jako $|x-1|$).` },
    { t: 'Derivace v bodě $-1$ (z definice)', b: String.raw`Zde $f$ není spojitá, větu o limitě derivace použít <b>nelze</b> – počítáme z definice:
$$f'_+(-1)=\lim_{x\to-1^+}\frac{f(x)-f(-1)}{x+1}=\lim_{x\to-1^+}\frac{1-x}{x+1}=\frac{2}{0^+}=+\infty,$$
$$f'_-(-1)=\lim_{x\to-1^-}\frac{1-x}{x+1}=\frac{2}{0^-}=-\infty.$$
Jednostranné derivace jsou nevlastní a různé, <b>$f'(-1)$ neexistuje</b>.` },
  ],
  scoring: '5 b derivace mimo {−1, 1} (vč. rozepsání a spojitosti), 5 b bod −1, 5 b bod 1.',
  note: 'Ve vzorovém řešení je u výpočtu limity zleva v bodě −1 překlep „f\'_-(1)“ místo „f\'_-(−1)“.',
  graphs: [{
    title: 'Graf $f(x)=(x-1)\\operatorname{sgn}((x-1)(x+1)^2)$',
    x: [-3, 3], y: [-0.5, 4.5],
    fns: [{ f: x => (x - 1) * sgn((x - 1) * (x + 1) ** 2), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: 0, label: 'f(−1)=0' }, { x: -1, y: 2, open: true }, { x: 1, y: 0, label: 'hrot' }],
    note: 'Plný bod = funkční hodnota, prázdný = limita v bodě $-1$.',
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\frac{x}{2}+\operatorname{arccotg}|x+1|.$$
Vyšetřete derivaci $f$ (i jednostranné derivace). Nalezněte její lokální i globální extrémy a obor hodnot. Dále nalezněte její intervaly konvexity, konkávity a inflexní body. Zjistěte, zdali má asymptoty, a načrtněte její graf.`,
  answer: String.raw`$f'(x)=\frac12-\frac1{1+(x+1)^2}$ pro $x>-1$, $f'(x)=\frac12+\frac1{1+(x+1)^2}$ pro $x<-1$; $f'_-(-1)=\frac32$, $f'_+(-1)=-\frac12$. Rostoucí na $(-\infty,-1]$ a $[0,\infty)$, klesající na $[-1,0]$; lokální maximum v $-1$ ($f=\frac\pi2-\frac12$), lokální minimum v $0$ ($f=\frac\pi4$), globální extrémy nejsou, $H_f=\mathbb R$. Konvexní na $(-\infty,-1]$ a na $[-1,\infty)$, inflexní body nejsou. Asymptota $y=\frac x2$ v $+\infty$ i $-\infty$.`,
  hint: String.raw`Rozdělte podle znaménka $x+1$. Pozor na derivaci $\operatorname{arccotg}$: $(\operatorname{arccotg}t)'=-\frac{1}{1+t^2}$, a v $-1$ použijte větu o limitě derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'arccotg', 'jednostranné derivace', 'šikmá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, limity', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá (složení spojitých funkcí). Protože $0<\operatorname{arccotg}t<\pi$, je $\frac x2\le f(x)\le\frac x2+\pi$, odkud
$$\lim_{x\to\infty}f(x)=+\infty,\qquad\lim_{x\to-\infty}f(x)=-\infty.$$
Funkce není sudá ani lichá.` },
    { t: '2. První derivace', b: String.raw`Pro $x>-1$ je $|x+1|=x+1$, pro $x<-1$ je $|x+1|=-(x+1)$. S $(\operatorname{arccotg}t)'=-\frac1{1+t^2}$:
$$f'(x)=\begin{cases}\dfrac12-\dfrac{1}{1+(x+1)^2},& x>-1,\\[3mm]\dfrac12+\dfrac{1}{1+(x+1)^2},& x<-1.\end{cases}$$
V bodě $-1$ je $f$ spojitá, podle věty o limitě derivace
$$f'_+(-1)=\lim_{x\to-1^+}f'(x)=\frac12-1=-\frac12,\qquad f'_-(-1)=\lim_{x\to-1^-}f'(x)=\frac12+1=\frac32.$$
Jsou různé, tedy $f'(-1)$ neexistuje (hrot).` },
    { t: '3. Monotonie a extrémy', b: String.raw`
<ul>
<li>$x<-1$: $f'(x)>0$.</li>
<li>$x>-1$: $f'(x)=0\iff(x+1)^2=1\iff x=0$ (řešení $x=-2$ do intervalu nepatří). $f'<0$ pro $(x+1)^2<1$, tj. na $(-1,0)$, a $f'>0$ na $(0,\infty)$.</li>
</ul>
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
<b>Lokální maximum v $-1$</b>: $f(-1)=-\frac12+\operatorname{arccotg}0=\frac\pi2-\frac12\approx1{,}07$; <b>lokální minimum v $0$</b>: $f(0)=\operatorname{arccotg}1=\frac\pi4\approx0{,}79$.
Globální extrémy nejsou (limity $\pm\infty$). Ze spojitosti a limit $\pm\infty$ plyne $H_f=\mathbb R$.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`
$$f''(x)=\begin{cases}\dfrac{2(x+1)}{\left(1+(x+1)^2\right)^2}>0,& x>-1,\\[3mm]\dfrac{-2(x+1)}{\left(1+(x+1)^2\right)^2}>0,& x<-1.\end{cases}$$
Tedy <b>$f$ je konvexní na $(-\infty,-1]$ i na $[-1,\infty)$</b>. Na žádném okolí bodu $-1$ ale konvexní není, protože $f'_-(-1)=\frac32>f'_+(-1)=-\frac12$ (graf má v $-1$ hrot „nahoru“). Inflexní body nejsou (v $-1$ neexistuje tečna).` },
    { t: '5. Asymptoty', b: String.raw`
$$\lim_{x\to\pm\infty}\frac{f(x)}{x}=\lim_{x\to\pm\infty}\left(\frac12+\frac{\operatorname{arccotg}|x+1|}{x}\right)=\frac12,$$
(čitatel je omezený), a
$$\lim_{x\to\pm\infty}\left(f(x)-\frac x2\right)=\lim_{x\to\pm\infty}\operatorname{arccotg}|x+1|=\lim_{t\to+\infty}\operatorname{arccotg}t=0.$$
Asymptota v $+\infty$ i v $-\infty$ je $y=\frac x2$. Svislé asymptoty nejsou ($f$ je spojitá na $\mathbb R$).` },
    { t: '6. Graf', b: String.raw`Graf leží nad asymptotou $y=\frac x2$, k níž se přimyká na obou stranách, s hrotem v $(-1,\frac\pi2-\frac12)$ a minimem v $(0,\frac\pi4)$. Viz níže.` },
  ],
  scoring: '1 b spojitost, 2 + 3 b první derivace (výpočet, monotonie a extrémy), 2 + 3 b druhá derivace (výpočet, konvexita), 2 b asymptoty, 2 b graf.',
  note: 'Vzorové řešení uvádí „lokální maximum v −1, 0“ – správně je lokální maximum v −1 a lokální minimum v 0.',
  graphs: [{
    title: 'Graf $f(x)=\\frac x2+\\operatorname{arccotg}|x+1|$',
    x: [-6, 5], y: [-3.5, 3.5],
    fns: [{ f: x => x / 2 + arccotg(abs(x + 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 0.5, q: 0 }],
    points: [
      { x: -1, y: Math.PI / 2 - 0.5, label: 'lok. max (hrot)' },
      { x: 0, y: Math.PI / 4, label: 'lok. min' },
    ],
  }],
},
]);
