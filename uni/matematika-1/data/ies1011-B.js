addSource({ id: 'ies1011-B', name: 'ZS 2010/11 (IES FSV), verze B', lecturer: 'FSV 2010/11', year: '2010/11', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1011/mi-b.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 1,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\sqrt[n]{\left(\frac{2n+1}{n+2}\right)^n+\left(\frac{3n+1}{n+3}\right)^n}.$$`,
  answer: String.raw`$3$`,
  hint: String.raw`Ukažte, že druhý základ je větší nebo roven prvnímu, a odmocninu sevřete mezi $b_n$ a $\sqrt[n]2\,b_n$.`,
  tags: ['n-tá odmocnina', 'dva strážníci'],
  steps: [
    { t: 'Porovnání základů', b: String.raw`Označme $a_n=\dfrac{2n+1}{n+2}$, $b_n=\dfrac{3n+1}{n+3}$. Oba jsou kladné a
$$a_n\le b_n\iff(2n+1)(n+3)\le(3n+1)(n+2)\iff2n^2+7n+3\le3n^2+7n+2\iff1\le n^2,$$
což platí pro všechna $n\in\mathbb N$.` },
    { t: 'Dva strážníci', b: String.raw`Proto $b_n^n\le a_n^n+b_n^n\le2b_n^n$ a po odmocnění
$$b_n\le\sqrt[n]{a_n^n+b_n^n}\le\sqrt[n]2\cdot b_n.$$` },
    { t: 'Limity odhadů a závěr', b: String.raw`$b_n=\dfrac{3+\frac1n}{1+\frac3n}\to3$ a $\sqrt[n]2\to1$ (známá limita), takže oba odhady mají limitu $3$. Podle věty o dvou strážnících je limita $\mathbf3$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $3$',
    x: [0, 101], y: [0, 3.6],
    seq: { a: n => { const a = (2 * n + 1) / (n + 2), b = (3 * n + 1) / (n + 3); return b * pow(1 + pow(a / b, n), 1 / n); }, from: 1, to: 100, label: '$a_n$' },
    hlines: [{ y: 3, label: 'L = 3' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to1}\frac{4^{(2^x)}-16}{\sqrt{1-\cos(2\pi x)}}.$$`,
  answer: String.raw`Limita neexistuje: zleva $-\dfrac{32\sqrt2}\pi\log^22$, zprava $\dfrac{32\sqrt2}\pi\log^22$.`,
  hint: String.raw`$1-\cos2\pi x=2\sin^2\pi x$, takže ve jmenovateli vznikne absolutní hodnota $|\sin\pi x|$. Počítejte jednostranné limity.`,
  tags: ['jednostranné limity', 'neexistence limity', 'absolutní hodnota', 'VOLSF'],
  steps: [
    { t: 'Úprava jmenovatele', b: String.raw`Ze vzorce $1-\cos2\alpha=2\sin^2\alpha$ je
$$\sqrt{1-\cos(2\pi x)}=\sqrt{2\sin^2\pi x}=\sqrt2\,|\sin\pi x|.$$` },
    { t: 'Úprava čitatele', b: String.raw`$$4^{(2^x)}-16=16\left(4^{2^x-2}-1\right)=16\left(e^{(2^x-2)\log4}-1\right),\qquad2^x-2=2\left(e^{(x-1)\log2}-1\right).$$` },
    { t: 'Limita čitatele děleného (x − 1)', b: String.raw`$$\frac{4^{(2^x)}-16}{x-1}=16\cdot\frac{e^{(2^x-2)\log4}-1}{(2^x-2)\log4}\cdot\log4\cdot2\cdot\frac{e^{(x-1)\log2}-1}{(x-1)\log2}\cdot\log2.$$
Oba zlomky jdou k $1$ podle <b>VOLSF</b> s vnější $\lim_{y\to0}\frac{e^y-1}y=1$; vnitřní funkce $(2^x-2)\log4$ a $(x-1)\log2$ jdou k $0$ a pro $x\neq1$ jsou nenulové. Limita je
$$16\cdot2\log2\cdot2\cdot\log2=64\log^22.$$` },
    { t: 'Jmenovatel dělený |x − 1|', b: String.raw`$\sin\pi x=-\sin(\pi(x-1))$, takže podle VOLSF
$$\frac{\sqrt2\,|\sin\pi x|}{|x-1|}=\sqrt2\,\pi\left|\frac{\sin(\pi(x-1))}{\pi(x-1)}\right|\to\sqrt2\,\pi.$$` },
    { t: 'Jednostranné limity a závěr', b: String.raw`Zadaný výraz je
$$\frac{4^{(2^x)}-16}{x-1}\cdot\frac{|x-1|}{\sqrt2|\sin\pi x|}\cdot\frac{x-1}{|x-1|},$$
kde poslední činitel je $\operatorname{sgn}(x-1)$. Proto
$$\lim_{x\to1+}=\frac{64\log^22}{\sqrt2\,\pi}=\frac{32\sqrt2}\pi\log^22,\qquad\lim_{x\to1-}=-\frac{32\sqrt2}\pi\log^22.$$
Jednostranné limity se liší, <b>oboustranná limita neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $1$',
    x: [0.6, 1.4], y: [-20, 30],
    fns: [{ f: x => abs(x - 1) < 1e-6 ? NaN : (pow(4, pow(2, x)) - 16) / sqrt(1 - cos(2 * PI * x)), label: '$h(x)$', plain: 'h' }],
    points: [{ x: 1, y: 32 * sqrt(2) / PI * Math.LN2 ** 2, open: true, label: 'zprava' }, { x: 1, y: -32 * sqrt(2) / PI * Math.LN2 ** 2, open: true, label: 'zleva' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=(x-[x])\cdot\sin\left(\frac\pi2x\right),\qquad[\dots]\text{ znamená celou část,}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`Spojitá na $\mathbb R$ kromě lichých celých čísel, tam jen zprava. Pro $x\notin\mathbb Z$: $f'(x)=\sin\frac{\pi x}2+\frac\pi2(x-[x])\cos\frac{\pi x}2$. Sudá $k$: $f'_+(k)=0$, $f'_-(k)=(-1)^{k/2}\frac\pi2$. $k=4l+1$: $f'_+(k)=1$, $f'_-(k)=-\infty$. $k=4l+3$: $f'_+(k)=-1$, $f'_-(k)=+\infty$.`,
  hint: String.raw`Na $[k,k+1)$ je $x-[x]=x-k$. V sudých celých číslech je sinus nulový, v lichých je $\pm1$.`,
  tags: ['celá část', 'jednostranné derivace', 'goniometrické funkce'],
  steps: [
    { t: 'Spojitost', b: String.raw`Na $[k,k+1)$, $k\in\mathbb Z$, je $f(x)=(x-k)\sin\frac{\pi x}2$, funkce je tam spojitá a v $k$ spojitá zprava s $f(k)=0$. Zleva je $[x]=k-1$, takže
$$\lim_{x\to k-}f(x)=1\cdot\sin\frac{k\pi}2=\begin{cases}0,&k\text{ sudé},\\\pm1,&k\text{ liché}.\end{cases}$$
$f$ je tedy <b>spojitá všude kromě lichých celých čísel</b>, v nich je spojitá jen zprava.` },
    { t: 'Derivace mimo celá čísla', b: String.raw`$$f'(x)=\sin\frac{\pi x}2+\frac\pi2(x-[x])\cos\frac{\pi x}2,\qquad x\notin\mathbb Z.$$` },
    { t: 'Derivace zprava v celých číslech', b: String.raw`Z definice $f'_+(k)=\lim_{x\to k+}\dfrac{(x-k)\sin\frac{\pi x}2}{x-k}=\sin\dfrac{k\pi}2$, tedy
$0$ pro $k$ sudé, $1$ pro $k=4l+1$ a $-1$ pro $k=4l+3$.` },
    { t: 'Derivace zleva, k sudé', b: String.raw`$f$ je v $k$ spojitá, použijeme větu o limitě derivace. Pro $x\to k-$ je $x-[x]\to1$:
$$f'_-(k)=\sin\frac{k\pi}2+\frac\pi2\cos\frac{k\pi}2=\frac\pi2(-1)^{k/2}.$$
To je $\frac\pi2$ pro $k=4l$ a $-\frac\pi2$ pro $k=4l+2$. Oboustranná derivace neexistuje.` },
    { t: 'Derivace zleva, k liché', b: String.raw`Z definice $f'_-(k)=\lim_{x\to k-}\dfrac{f(x)-0}{x-k}$, čitatel jde k $\sin\frac{k\pi}2=\pm1$ a jmenovatel k $0$ zleva:
$$f'_-(k)=\begin{cases}-\infty,&k=4l+1,\\+\infty,&k=4l+3.\end{cases}$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(x-[x])\\sin\\frac{\\pi x}2$',
    x: [-3, 5], y: [-1.5, 1.5],
    fns: [{ f: x => (x - floor(x)) * sin(PI * x / 2), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 1, y: 1, open: true }, { x: 1, y: 0 }, { x: 3, y: -1, open: true }, { x: 3, y: 0 }, { x: -1, y: -1, open: true }, { x: -1, y: 0 }, { x: 0, y: 0, label: 'zlom' }, { x: 2, y: 0, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{x\cdot\sqrt[9]x}{\sqrt[3]{\sqrt[3]x-3}}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{27\}$, $H_f=(-\infty,0]\cup[\frac{1000}{27}\sqrt[3]{10},\infty)$. Rostoucí na $(-\infty,0]$ a $[\frac{1000}{27},\infty)$, klesající na $[0,27)$ a $(27,\frac{1000}{27}]$; $f'(0)=0$, lok. maximum $f(0)=0$, lok. minimum $f(\frac{1000}{27})=\frac{1000}{27}\sqrt[3]{10}$. Konkávní na $(-\infty,27)$ a $[125,\infty)$, konvexní na $(27,125]$, inflexe $125$. Svislá asymptota $x=27$, asymptoty v $\pm\infty$ nejsou.`,
  hint: String.raw`Označte $t=\sqrt[3]x$. Pak $f=t^3\sqrt[3]{\frac t{t-3}}$ a derivace podle $x$ se získá dělením $3t^2$.`,
  tags: ['průběh', 'odmocniny', 'substituce', 'svislá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, substituce', b: String.raw`Jmenovatel je nulový pro $\sqrt[3]x=3$, tedy $D_f=\mathbb R\setminus\{27\}$; na $D_f$ je $f$ spojitá. S $t=\sqrt[3]x$ (rostoucí funkce $x$) je
$$f(x)=t^3\cdot\sqrt[3]{\frac t{t-3}}.$$
$f(0)=0$, pro $x<27$, $x\neq0$ je $f<0$, pro $x>27$ je $f>0$. Sudá, lichá ani periodická není (tvar $D_f$).` },
    { t: '2. Limity', b: String.raw`Pro $x\to\pm\infty$ je $\frac t{t-3}\to1$, tedy $f\to\pm\infty$. Pro $x\to27\pm$ je $t\to3\pm$, $\frac t{t-3}\to\pm\infty$, tedy
$$\lim_{x\to27+}f=+\infty,\qquad\lim_{x\to27-}f=-\infty.$$` },
    { t: '3. První derivace', b: String.raw`Zapíšeme $f=t^{10/3}(t-3)^{-1/3}$ (s lichými odmocninami). Derivace podle $t$ je
$$\frac{df}{dt}=\frac{10}3t^{7/3}(t-3)^{-1/3}-\frac13t^{10/3}(t-3)^{-4/3}=\frac{t^{7/3}(3t-10)}{(t-3)^{4/3}}.$$
Protože $\frac{dt}{dx}=\frac1{3t^2}$, je pro $x\neq0,27$
$$f'(x)=\frac{\sqrt[3]t\,(3t-10)}{3\sqrt[3]{(t-3)^4}}.$$
V nule je $f$ spojitá a $\lim_{x\to0}f'(x)=0$, tedy <b>$f'(0)=0$</b>.` },
    { t: '4. Monotonie a extrémy', b: String.raw`Jmenovatel je kladný, znaménko určuje $t(3t-10)$; $t=\frac{10}3$ odpovídá $x=\frac{1000}{27}\approx37{,}04$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,27)$</th><th>$(27,\frac{1000}{27})$</th><th>$(\frac{1000}{27},\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
<b>Lokální maximum</b> $f(0)=0$, <b>lokální minimum</b> $f\left(\frac{1000}{27}\right)=\frac{1000}{27}\sqrt[3]{\frac{10/3}{1/3}}=\frac{1000}{27}\sqrt[3]{10}\approx79{,}8$. Globální extrémy nejsou.` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Derivujeme $f'$ podle $t$ (po úpravě na společného jmenovatele zbude v čitateli $-6t+30$) a vydělíme $3t^2$:
$$f''(x)=-\frac{2(t-5)}{9\,\sqrt[3]{t^8}\,\sqrt[3]{(t-3)^7}}\qquad(x\neq0,27).$$
<ul>
<li>$t<3$, $t\neq0$: $t-5<0$ a $\sqrt[3]{(t-3)^7}<0$, tedy $f''<0$.</li>
<li>$t\in(3,5)$: $f''>0$.</li>
<li>$t>5$: $f''<0$.</li>
</ul>
Protože $f'$ je spojitá i v nule, je $f$ <b>konkávní na celém $(-\infty,27)$</b>. Dále <b>konvexní</b> na $(27,125]$ a <b>konkávní</b> na $[125,\infty)$. <b>Inflexní bod</b> $125$, $f(125)=125\sqrt[3]{\frac52}\approx169{,}7$.` },
    { t: '6. Asymptoty', b: String.raw`Svislá asymptota $x=27$. V nekonečnu $\frac{f(x)}x=\sqrt[3]{\frac t{t-3}}\to1$, ale s $w=\sqrt[3]{\frac t{t-3}}$
$$f(x)-x=t^3(w-1)=t^3\cdot\frac{w^3-1}{w^2+w+1}=\frac{t^3}{w^2+w+1}\cdot\frac3{t-3}\to+\infty,$$
protože $\frac{t^3}{t-3}\to\infty$ pro $t\to\pm\infty$. Asymptoty v $\pm\infty$ <b>neexistují</b>.` },
    { t: '7. Obor hodnot a graf', b: String.raw`Ze spojitosti: na $(-\infty,27)$ hodnoty $(-\infty,0]$, na $(27,\infty)$ hodnoty $[\frac{1000}{27}\sqrt[3]{10},\infty)$. $H_f$ je jejich sjednocení.` },
  ],
  graphs: [{
    title: 'Graf $f(x)$',
    x: [-100, 200], y: [-120, 260],
    asymptotes: [{ x: 27 }],
    fns: [{ f: x => { const t = cbrt(x); return x * cbrt(t / (t - 3)); }, label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 0, label: 'lok. max' }, { x: 1000 / 27, y: 1000 / 27 * cbrt(10), label: 'lok. min' }, { x: 125, y: 125 * cbrt(2.5), label: 'inflexe' }],
  }],
},
]);
