addSource({ id: 'ies1920-C', name: 'ZS 2019/20 (IES FSV), verze C', lecturer: 'FSV 2019/20', year: '2019/20', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1920/mi-c.pdf' }, [
{
  n: 1, cat: 'posl', points: 12, level: 3,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\left(1+\frac1n\right)^{99}-\left(1+\frac3n\right)^{33}}{\left(2+\frac1n\right)^{99}-\left(8+\frac{12}n\right)^{33}}.$$`,
  answer: String.raw`$\dfrac1{2^{97}}$`,
  hint: String.raw`$99=3\cdot33$, takže $\left(1+\frac1n\right)^{99}=\left(\left(1+\frac1n\right)^3\right)^{33}$. Pak použijte vzorec pro $A^{33}-B^{33}$.`,
  tags: ['vzorec a^k − b^k', 'aritmetika limit', 'úprava mocnin'],
  steps: [
    { t: 'Stejné exponenty', b: String.raw`Přepíšeme $\left(1+\frac1n\right)^{99}=A_n^{33}$ a $\left(2+\frac1n\right)^{99}=C_n^{33}$, kde
$$A_n=\left(1+\tfrac1n\right)^3=1+\tfrac3n+\tfrac3{n^2}+\tfrac1{n^3},\qquad C_n=\left(2+\tfrac1n\right)^3=8+\tfrac{12}n+\tfrac6{n^2}+\tfrac1{n^3}.$$
Označme ještě $B_n=1+\frac3n$ a $D_n=8+\frac{12}n$.` },
    { t: 'Vzorec pro rozdíl mocnin', b: String.raw`Platí $a^{33}-b^{33}=(a-b)\displaystyle\sum_{k=0}^{32}a^{32-k}b^k$. Rozdíly základů jsou
$$A_n-B_n=\frac3{n^2}+\frac1{n^3},\qquad C_n-D_n=\frac6{n^2}+\frac1{n^3}.$$` },
    { t: 'Dosazení a zkrácení', b: String.raw`Zlomek rozšíříme $n^2$:
$$\frac{A_n^{33}-B_n^{33}}{C_n^{33}-D_n^{33}}=\frac{3+\frac1n}{6+\frac1n}\cdot\frac{\sum_{k=0}^{32}A_n^{32-k}B_n^k}{\sum_{k=0}^{32}C_n^{32-k}D_n^k}.$$` },
    { t: 'Limita a závěr', b: String.raw`$A_n,B_n\to1$ a $C_n,D_n\to8$. Součty mají pevný počet sčítanců ($33$), takže z aritmetiky limit jdou k $33\cdot1$ a $33\cdot8^{32}$. Celkem
$$\frac36\cdot\frac{33}{33\cdot8^{32}}=\frac1{2\cdot2^{96}}=\mathbf{\frac1{2^{97}}}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti vynásobené $2^{97}$ a limita $1$',
    x: [0, 1001], y: [0, 3],
    seq: { a: n => { const A = (1 + 1 / n) ** 3, B = 1 + 3 / n, C = (2 + 1 / n) ** 3 / 8, D = 1 + 1.5 / n; let s = 0, t = 0; for (let k = 0; k <= 32; k++) { s += A ** (32 - k) * B ** k; t += C ** (32 - k) * D ** k; } return 2 * (3 + 1 / n) / (6 + 1 / n) * s / t; }, from: 50, to: 1000, label: '$2^{97}a_n$' },
    hlines: [{ y: 1, label: '1' }],
    note: 'Limita $2^{-97}\\approx6{,}3\\cdot10^{-30}$ je velmi malá, proto jsou členy přenásobené $2^{97}$. Graf začíná u $n=50$, pro malá $n$ jsou hodnoty mnohem větší.',
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\frac{x^{4x}+(4x)^x-2}{(2x)^x-1}.$$`,
  answer: String.raw`$5$`,
  hint: String.raw`Mocniny přepište přes $e^{\ldots}$, dvojku rozdělte na $1+1$ a použijte $\frac{e^y-1}y\to1$. Vše porovnejte s $x\ln x$.`,
  tags: ['obecná mocnina', 'VOLSF', 'známé limity', 'x ln x'],
  steps: [
    { t: 'Přepis a rozdělení', b: String.raw`Pro $x>0$ je $x^{4x}=e^{4x\ln x}$, $(4x)^x=e^{x\ln(4x)}$, $(2x)^x=e^{x\ln(2x)}$, tedy
$$\frac{x^{4x}+(4x)^x-2}{(2x)^x-1}=\frac{\left(e^{4x\ln x}-1\right)+\left(e^{x\ln(4x)}-1\right)}{e^{x\ln(2x)}-1}.$$` },
    { t: 'Exponenty jdou k nule', b: String.raw`Ze známé limity $\lim_{x\to0+}x\ln x=0$ plyne $4x\ln x\to0$, $x\ln(4x)=x\ln4+x\ln x\to0$ a $x\ln(2x)\to0$. Na $(0,\frac14)$ jsou všechny tři exponenty záporné, tedy <b>nenulové</b>. Podle <b>VOLSF</b> s vnější $\lim_{y\to0}\frac{e^y-1}y=1$:
$$\frac{e^{4x\ln x}-1}{4x\ln x}\to1,\qquad\frac{e^{x\ln(4x)}-1}{x\ln(4x)}\to1,\qquad\frac{e^{x\ln(2x)}-1}{x\ln(2x)}\to1.$$` },
    { t: 'Dělení výrazem x ln x', b: String.raw`Čitatele i jmenovatele vydělíme $x\ln x$ (na $(0,\frac14)$ nenulové):
$$\frac{\dfrac{e^{4x\ln x}-1}{4x\ln x}\cdot4+\dfrac{e^{x\ln(4x)}-1}{x\ln(4x)}\cdot\dfrac{\ln(4x)}{\ln x}}{\dfrac{e^{x\ln(2x)}-1}{x\ln(2x)}\cdot\dfrac{\ln(2x)}{\ln x}}.$$` },
    { t: 'Podíly logaritmů a závěr', b: String.raw`Protože $\ln x\to-\infty$ pro $x\to0+$, je
$$\frac{\ln(4x)}{\ln x}=1+\frac{\ln4}{\ln x}\to1,\qquad\frac{\ln(2x)}{\ln x}\to1.$$
Z aritmetiky limit je výsledek $\dfrac{1\cdot4+1\cdot1}{1\cdot1}=\mathbf5$.` },
  ],
  graphs: [{
    title: 'Graf funkce v pravém okolí nuly',
    x: [-0.01, 0.15], y: [0, 7],
    fns: [{ f: x => x > 0 ? (pow(x, 4 * x) + pow(4 * x, x) - 2) / (pow(2 * x, x) - 1) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 5, label: 'L = 5' }],
    points: [{ x: 0, y: 5, open: true }],
    note: 'Konvergence je velmi pomalá: chyba je řádu $1/\\ln x$. Přibližte si okolí nuly.',
  }],
},
{
  n: 3, cat: 'der', points: 9, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=(x^3-2x^2+x)\cdot\left[\frac4\pi\operatorname{arctg}x\right],\qquad[\dots]\text{ znamená celou část,}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R\setminus\{-1\}$, v $-1$ jen zprava. $f'(x)=-6x^2+8x-2$ na $(-\infty,-1)$, $-3x^2+4x-1$ na $(-1,0)$, $0$ na $(0,1)$, $3x^2-4x+1$ na $(1,\infty)$; $f'_-(-1)=-\infty$, $f'_+(-1)=-8$, $f'_-(0)=-1$, $f'_+(0)=0$, $f'(1)=0$.`,
  hint: String.raw`$\frac4\pi\operatorname{arctg}x$ je rostoucí s hodnotami v $(-2,2)$, celá část tedy skáče jen v $-1$, $0$, $1$. Polynom je $x(x-1)^2$.`,
  tags: ['celá část', 'arctg', 'jednostranné derivace', 'spojitost'],
  steps: [
    { t: 'Předpis po částech', b: String.raw`Funkce $\frac4\pi\operatorname{arctg}x$ je rostoucí, má hodnoty v $(-2,2)$ a hodnot $-1,0,1$ nabývá v bodech $-1,0,1$. Polynom je $P(x)=x^3-2x^2+x=x(x-1)^2$. Proto
$$f(x)=\begin{cases}-2P(x),&x<-1,\\-P(x),&x\in[-1,0),\\0,&x\in[0,1),\\P(x),&x\ge1.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Uvnitř intervalů je $f$ polynom a v bodech $-1,0,1$ je spojitá zprava. Zleva:
<ul>
<li>$x=-1$: $P(-1)=-4$, takže $\lim_{x\to-1-}f=8$, ale $f(-1)=4$. <b>Není spojitá zleva.</b></li>
<li>$x=0$: $\lim_{x\to0-}f=-P(0)=0=f(0)$, spojitá.</li>
<li>$x=1$: $\lim_{x\to1-}f=0=P(1)=f(1)$, spojitá.</li>
</ul>` },
    { t: 'Derivace uvnitř intervalů', b: String.raw`$P'(x)=3x^2-4x+1=(3x-1)(x-1)$, proto
$$f'(x)=\begin{cases}-6x^2+8x-2,&x<-1,\\-3x^2+4x-1,&x\in(-1,0),\\0,&x\in(0,1),\\3x^2-4x+1,&x>1.\end{cases}$$` },
    { t: 'Derivace v bodě −1', b: String.raw`Zprava (spojitost zprava a věta o limitě derivace): $f'_+(-1)=-P'(-1)=-8$.
Zleva z definice:
$$f'_-(-1)=\lim_{x\to-1-}\frac{f(x)-4}{x+1}=-\infty,$$
protože čitatel jde k $8-4=4$ a jmenovatel k $0$ zleva. Oboustranná derivace neexistuje.` },
    { t: 'Derivace v bodech 0 a 1', b: String.raw`$f$ je v obou bodech spojitá, stačí limity derivace:
<ul>
<li>$f'_-(0)=-P'(0)=-1$, $f'_+(0)=0$, takže $f'(0)$ neexistuje.</li>
<li>$f'_-(1)=0$, $f'_+(1)=P'(1)=0$, takže $f'(1)=0$.</li>
</ul>` },
  ],
  graphs: [{
    title: 'Graf $f(x)$',
    x: [-2, 2.6], y: [-2, 14],
    fns: [{ f: x => x * (x - 1) ** 2 * (x < -1 ? -2 : x < 0 ? -1 : x < 1 ? 0 : 1), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: 8, open: true }, { x: -1, y: 4, label: 'f(−1) = 4' }, { x: 0, y: 0, label: 'zlom' }, { x: 1, y: 0 }],
  }],
},
{
  n: 4, cat: 'prub', points: 17, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\frac2x+\log(x^2+4)-\frac x4.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$D_f=\mathbb R\setminus\{0\}$, $H_f=\mathbb R$. Klesající na $(-\infty,0)$, $(0,2]$ a $[6,\infty)$, rostoucí na $[2,6]$; lok. minimum $f(2)=\frac\pi4+3\log2-\frac12$, lok. maximum $f(6)=\operatorname{arctg}\frac13+\log40-\frac32$. Konkávní na $(-\infty,1-\sqrt5]$ a $[1+\sqrt5,\infty)$, konvexní na $[1-\sqrt5,0)$ a $(0,1+\sqrt5]$, inflexe $1\pm\sqrt5$. V $0$ skok z $-\frac\pi2+2\log2$ na $\frac\pi2+2\log2$, asymptoty nejsou.`,
  hint: String.raw`Všechny členy v $f'$ mají společný jmenovatel $4(x^2+4)$. V nule má funkce jen skok, protože arctg je omezená.`,
  tags: ['průběh', 'arctg', 'logaritmus', 'skok', 'bez asymptot'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{0\}$, na něm je $f$ spojitá. Není periodická (tvar $D_f$) a není sudá ani lichá: $f(2)=\frac\pi4+\log8-\frac12\approx2{,}36$, $f(-2)=-\frac\pi4+\log8+\frac12\approx1{,}79$.` },
    { t: '2. Limity', b: String.raw`<ul>
<li>$x\to0\pm$: $\frac2x\to\pm\infty$, tedy $f\to\pm\frac\pi2+\log4$, číselně $2{,}957$ zprava a $-0{,}185$ zleva.</li>
<li>$x\to-\infty$: $\operatorname{arctg}\frac2x\to0$, $\log(x^2+4)\to\infty$, $-\frac x4\to\infty$, tedy $f\to+\infty$.</li>
<li>$x\to+\infty$: $f(x)=\operatorname{arctg}\frac2x+x\left(\frac{\log(x^2+4)}x-\frac14\right)\to-\infty$, protože $\frac{\log(x^2+4)}x\to0$ (škála).</li>
</ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\frac{1}{1+\frac4{x^2}}\cdot\frac{-2}{x^2}+\frac{2x}{x^2+4}-\frac14=\frac{2x-2}{x^2+4}-\frac14=-\frac{(x-2)(x-6)}{4(x^2+4)}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,2)$</th><th>$(2,6)$</th><th>$(6,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
V $2$ je <b>lokální minimum</b> $f(2)=\frac\pi4+3\log2-\frac12\approx2{,}365$, v $6$ <b>lokální maximum</b> $f(6)=\operatorname{arctg}\frac13+\log40-\frac32\approx2{,}511$. Globální extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\frac{2(x^2+4)-(2x-2)2x}{(x^2+4)^2}=-\frac{2(x^2-2x-4)}{(x^2+4)^2}.$$
Kořeny jsou $1\pm\sqrt5$ (přibližně $-1{,}236$ a $3{,}236$). Mezi nimi je $f''>0$, vně $f''<0$:
<b>konvexní</b> na $[1-\sqrt5,0)$ a $(0,1+\sqrt5]$, <b>konkávní</b> na $(-\infty,1-\sqrt5]$ a $[1+\sqrt5,\infty)$. <b>Inflexní body</b> jsou $1-\sqrt5$ a $1+\sqrt5$.` },
    { t: '5. Asymptoty', b: String.raw`$\lim_{x\to\pm\infty}\frac{f(x)}x=-\frac14$, ale $f(x)+\frac x4=\operatorname{arctg}\frac2x+\log(x^2+4)\to+\infty$. Asymptoty v $\pm\infty$ <b>neexistují</b>. Svislá asymptota také není, jednostranné limity v $0$ jsou vlastní. Pro graf: $f'(x)\to-\frac34$ pro $x\to0\pm$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $(-\infty,0)$ klesá $f$ spojitě z $+\infty$ k $-\frac\pi2+\log4$, na $(0,\infty)$ nabývá všech hodnot menších než $\frac\pi2+\log4$. Intervaly se překrývají, $H_f=\mathbb R$.` },
  ],
  note: String.raw`V oficiálních výsledcích je u extrémů přehozený popis („v bodě 2 lokální maximum, v bodě 6 infimum“). Neodpovídá to ani tam uvedené monotonii: v bodě $2$ je minimum a v bodě $6$ maximum.`,
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac2x+\\log(x^2+4)-\\frac x4$',
    x: [-8, 26], y: [-1.5, 7],
    fns: [{ f: x => arctg(2 / x) + ln(x * x + 4) - x / 4, label: '$f(x)$', plain: 'f' }],
    points: [
      { x: 2, y: PI / 4 + ln(8) - 0.5, label: 'lok. min' }, { x: 6, y: arctg(1 / 3) + ln(40) - 1.5, label: 'lok. max' },
      { x: 0, y: PI / 2 + ln(4), open: true }, { x: 0, y: -PI / 2 + ln(4), open: true },
      { x: 1 - sqrt(5), y: arctg(2 / (1 - sqrt(5))) + ln((1 - sqrt(5)) ** 2 + 4) - (1 - sqrt(5)) / 4, label: 'inflexe' },
      { x: 1 + sqrt(5), y: arctg(2 / (1 + sqrt(5))) + ln((1 + sqrt(5)) ** 2 + 4) - (1 + sqrt(5)) / 4 },
    ],
  }],
},
]);
