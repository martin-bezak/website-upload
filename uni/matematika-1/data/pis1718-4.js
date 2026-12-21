addSource({
  id: 'pis1718-4',
  name: '2017/18 – zkoušková písemka 4',
  lecturer: 'FSV 2017/18',
  year: '2017/18',
  file: 'Písemky s řešením (2017-2018) – Písemka 4',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{n\to\infty}\left(1-\cos\left(\frac{2n}{n^2+1}\right)\right)\log\left(3^{n^2}+1\right).$$`,
  answer: String.raw`$2\log3=\log 9$`,
  hint: String.raw`Označte $t_n=\frac{2n}{n^2+1}\to0$ a použijte známou limitu $\frac{1-\cos t}{t^2}\to\frac12$ (Heine). Z logaritmu vytkněte $3^{n^2}$.`,
  tags: ['Heineho věta', 'známé limity', 'logaritmus', 'typ 0·∞'],
  steps: [
    { t: 'Typ limity', b: String.raw`$t_n=\frac{2n}{n^2+1}\to0$, tedy $1-\cos t_n\to0$, zatímco $\log(3^{n^2}+1)\to\infty$. Jde o typ $0\cdot\infty$.` },
    { t: 'Rozšíření na známou limitu', b: String.raw`Protože $t_n\ne0$, můžeme psát
$$\left(1-\cos t_n\right)\log\left(3^{n^2}+1\right)=\underbrace{\frac{1-\cos t_n}{t_n^2}}_{=:\ell_n}\cdot t_n^2\cdot\log\left(3^{n^2}\left(1+3^{-n^2}\right)\right).$$
Podle <b>Heineho věty</b>: $\lim_{t\to0}\frac{1-\cos t}{t^2}=\frac12$, $t_n\to0$, $t_n\ne0$, tedy $\ell_n\to\frac12$.` },
    { t: 'Úprava logaritmu', b: String.raw`$\log\left(3^{n^2}(1+3^{-n^2})\right)=n^2\log3+\log(1+3^{-n^2})$ a $t_n^2=\frac{4n^2}{(n^2+1)^2}$. Celkem
$$=\ell_n\cdot\frac{4n^4}{n^4+2n^2+1}\cdot\log3+\ell_n\cdot\frac{4n^2}{n^4+2n^2+1}\cdot\log\left(1+3^{-n^2}\right).$$` },
    { t: 'Limity jednotlivých částí', b: String.raw`
<ul>
<li>$\frac{4n^4}{n^4+2n^2+1}=\frac{4}{1+\frac2{n^2}+\frac1{n^4}}\to4$.</li>
<li>$\frac{4n^2}{n^4+2n^2+1}\to0$ a $\log(1+3^{-n^2})\to\log1=0$ (spojitost $\log$ v $1$).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{n\to\infty}\left(1-\cos\frac{2n}{n^2+1}\right)\log\left(3^{n^2}+1\right)=\frac12\cdot4\cdot\log3+\frac12\cdot0\cdot0=2\log3\approx2{,}197.$$` },
  ],
  scoring: '5 b limita s cos, 5 b logaritmus, 3 b úprava, 2 b závěr.',
  graphs: [{
    title: 'Členy posloupnosti a limita $2\\log 3$',
    x: [0, 51], y: [0, 2.5],
    seq: { a: n => { const t = 2 * n / (n * n + 1); return 2 * sin(t / 2) ** 2 * (n * n * ln(3) + Math.log1p(Math.pow(3, -n * n))); }, from: 1, to: 50, label: '$a_n$' },
    hlines: [{ y: 2 * Math.log(3), label: 'L = 2 log 3' }],
    note: 'Pro numerickou přesnost je $1-\\cos t$ spočteno jako $2\\sin^2(t/2)$ a $\\log(3^{n^2}+1)$ jako $n^2\\log 3+\\log(1+3^{-n^2})$ (tytéž hodnoty).',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{x\to\infty}\left(\sin\sqrt{x+1}-\sin\sqrt x\right)\left(\sqrt[3]{x+\sqrt[3]{x^2}}-\sqrt[3]{x}\right).$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rozdíl sinů převeďte vzorcem na součin ($2\cos\frac{a+b}2\sin\frac{a-b}2$), rozdíl třetích odmocnin rozšiřte pomocí $A-B=\frac{A^3-B^3}{A^2+AB+B^2}$.`,
  tags: ['součtové vzorce', 'omezená krát nulová', 'rozšíření odmocnin', 'známé limity'],
  steps: [
    { t: 'Rozdíl sinů', b: String.raw`Ze vzorce $\sin a-\sin b=2\cos\frac{a+b}{2}\sin\frac{a-b}{2}$:
$$\sin\sqrt{x+1}-\sin\sqrt x=2\cos\frac{\sqrt{x+1}+\sqrt x}{2}\cdot\sin\frac{\sqrt{x+1}-\sqrt x}{2},$$
a $\sqrt{x+1}-\sqrt x=\frac{1}{\sqrt{x+1}+\sqrt x}=:u(x)\to0$ pro $x\to\infty$.` },
    { t: 'Sinus malého argumentu', b: String.raw`
$$\sin\frac{u(x)}{2}=\frac{\sin\frac{u(x)}2}{\frac{u(x)}2}\cdot\frac{u(x)}{2}.$$
Podle VOLSF ($\lim_{t\to0}\frac{\sin t}{t}=1$, vnitřní $t=\frac{u(x)}2\to0$ a $u(x)\ne0$) jde první zlomek k $1$, druhý činitel k $0$.
$2\cos\frac{\sqrt{x+1}+\sqrt x}{2}$ je <b>omezená</b> funkce (absolutní hodnota $\le2$), jeho limita neexistuje, ale to nevadí.` },
    { t: 'Rozdíl třetích odmocnin', b: String.raw`S $A=\sqrt[3]{x+\sqrt[3]{x^2}}$, $B=\sqrt[3]x$ je $A^3-B^3=\sqrt[3]{x^2}=x^{2/3}$, tedy
$$A-B=\frac{x^{2/3}}{\left(x+x^{2/3}\right)^{2/3}+\left(x+x^{2/3}\right)^{1/3}x^{1/3}+x^{2/3}}=\frac{1}{\left(1+x^{-1/3}\right)^{2/3}+\left(1+x^{-1/3}\right)^{1/3}+1}\to\frac13$$
(po vydělení $x^{2/3}$; odmocniny jsou spojité v $1$).` },
    { t: 'Závěr', b: String.raw`Celý výraz je
$$\underbrace{2\cos\tfrac{\sqrt{x+1}+\sqrt x}{2}}_{\text{omezené}}\cdot\underbrace{\frac{\sin\frac{u}{2}}{\frac u2}}_{\to1}\cdot\underbrace{\frac{u(x)}{2}}_{\to0}\cdot\underbrace{(A-B)}_{\to1/3}.$$
Součin posledních tří činitelů jde k $0$, a omezená krát nulová je nulová. Proto
$$\lim_{x\to\infty}\left(\sin\sqrt{x+1}-\sin\sqrt x\right)\left(\sqrt[3]{x+\sqrt[3]{x^2}}-\sqrt[3]{x}\right)=0.$$` },
  ],
  scoring: '4 b sin − sin, 4 b rozdíl třetích odmocnin, 4 b limita sin t / t, 3 b závěr.',
  note: 'Ve vzorovém řešení je ve jmenovateli rozšíření překlep $x+\\sqrt x$ místo $x+\\sqrt[3]{x^2}$; výsledek $1/3$ pro tuto část i celkový výsledek $0$ jsou správně.',
  graphs: [{
    title: 'Graf $h(x)=(\\sin\\sqrt{x+1}-\\sin\\sqrt x)(\\sqrt[3]{x+\\sqrt[3]{x^2}}-\\sqrt[3]x)$ a obálka',
    x: [0, 200], y: [-0.15, 0.15],
    fns: [
      { f: x => (sin(sqrt(x + 1)) - sin(sqrt(x))) * (cbrt(x + cbrt(x * x)) - cbrt(x)), label: '$h(x)$', plain: 'h' },
      { f: x => (cbrt(x + cbrt(x * x)) - cbrt(x)) / (sqrt(x + 1) + sqrt(x)), label: 'obálka $\\pm\\frac{A-B}{\\sqrt{x+1}+\\sqrt x}$', plain: 'obálka', dash: true },
      { f: x => -(cbrt(x + cbrt(x * x)) - cbrt(x)) / (sqrt(x + 1) + sqrt(x)), label: '', plain: '−obálka', dash: true },
    ],
    hlines: [{ y: 0, label: 'L = 0' }],
    note: 'Protože $|\\sin a-\\sin b|\\le|a-b|$, leží graf mezi čárkovanými křivkami, které jdou k nule.',
  }],
},
{
  n: 3, cat: 'der', points: 15, level: 1,
  task: String.raw`Vyšetřete, ve kterých bodech je funkce
$$f(x)=\max\{x,x^3\},\qquad x\in\mathbb R,$$
(i jednostranně) diferencovatelná.`,
  answer: String.raw`$f(x)=x$ na $(-\infty,-1]\cup[0,1]$, $f(x)=x^3$ na $[-1,0]\cup[1,\infty)$. $f'(x)=1$ na $(-\infty,-1)\cup(0,1)$, $f'(x)=3x^2$ na $(-1,0)\cup(1,\infty)$. $f'_-(-1)=1$, $f'_+(-1)=3$; $f'_-(0)=0$, $f'_+(0)=1$; $f'_-(1)=1$, $f'_+(1)=3$. Diferencovatelná na $\mathbb R\setminus\{-1,0,1\}$.`,
  hint: String.raw`Zjistěte, kde $x^3\ge x$, tj. kde $x(x-1)(x+1)\ge0$. V bodech přepnutí použijte větu o limitě derivace (funkce je spojitá).`,
  tags: ['maximum funkcí', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`$x^3-x=x(x-1)(x+1)\ge0\iff x\in[-1,0]\cup[1,\infty)$. Tedy
$$f(x)=\begin{cases}x,& x\in(-\infty,-1],\\ x^3,& x\in[-1,0],\\ x,& x\in[0,1],\\ x^3,& x\in[1,\infty).\end{cases}$$
V bodech $-1,0,1$ se oba výrazy rovnají, $f$ je maximum dvou spojitých funkcí, tedy <b>spojitá na $\mathbb R$</b>.` },
    { t: 'Derivace mimo body přepnutí', b: String.raw`$$f'(x)=\begin{cases}1,& x\in(-\infty,-1)\cup(0,1),\\ 3x^2,& x\in(-1,0)\cup(1,\infty).\end{cases}$$` },
    { t: 'Jednostranné derivace v $-1,0,1$', b: String.raw`$f$ je spojitá, takže podle <b>věty o limitě derivace</b> je jednostranná derivace rovna jednostranné limitě $f'$:
<ul>
<li>$x=-1$: $f'_-(-1)=1$, $f'_+(-1)=\lim_{x\to-1^+}3x^2=3$.</li>
<li>$x=0$: $f'_-(0)=\lim_{x\to0^-}3x^2=0$, $f'_+(0)=1$.</li>
<li>$x=1$: $f'_-(1)=1$, $f'_+(1)=\lim_{x\to1^+}3x^2=3$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Ve všech třech bodech se jednostranné derivace liší, <b>derivace v $-1$, $0$, $1$ neexistuje</b> (graf má zlomy). Na $\mathbb R\setminus\{-1,0,1\}$ je $f$ diferencovatelná.` },
  ],
  scoring: '3 b rozepsání f, 4 b f\' mimo {−1, 0, 1}, 2 b spojitost f, po 2 b body −1, 0, 1.',
  graphs: [{
    title: 'Graf $f(x)=\\max\\{x,x^3\\}$',
    x: [-1.7, 1.7], y: [-2, 3],
    fns: [
      { f: x => max(x, x ** 3), label: '$f(x)$', plain: 'f' },
      { f: x => x, label: '$y=x$', plain: 'x', dash: true },
      { f: x => x ** 3, label: '$y=x^3$', plain: 'x^3', dash: true },
    ],
    points: [{ x: -1, y: -1, label: 'zlom' }, { x: 0, y: 0, label: 'zlom' }, { x: 1, y: 1, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\frac{x}{\sqrt{|x^2-1|}}.$$
Vyšetřete definiční obor, limity v krajních bodech $D_f$ a derivaci $f$. Nalezněte její lokální i globální extrémy a obor hodnot. Dále nalezněte její intervaly konvexity, konkávity a inflexní body. Zjistěte, zdali má asymptoty, a načrtněte její graf.`,
  answer: String.raw`$D_f=\mathbb R\setminus\{-1,1\}$, $f$ lichá. $\lim_{x\to\pm\infty}f=\pm1$, $\lim_{x\to1^\pm}f=+\infty$, $\lim_{x\to-1^\pm}f=-\infty$. $f'(x)=-(x^2-1)^{-3/2}$ pro $|x|>1$, $f'(x)=(1-x^2)^{-3/2}$ pro $|x|<1$: klesající na $(-\infty,-1)$ a $(1,\infty)$, rostoucí na $(-1,1)$; extrémy nemá, $H_f=\mathbb R$. Konkávní na $(-\infty,-1)$ a $(-1,0]$, konvexní na $[0,1)$ a $(1,\infty)$, inflexe v $0$. Asymptoty $x=\pm1$, $y=1$ v $+\infty$, $y=-1$ v $-\infty$.`,
  hint: String.raw`Rozdělte na $|x|>1$ a $|x|<1$, kde se absolutní hodnota odstraní. Využijte lichost.`,
  tags: ['průběh', 'absolutní hodnota', 'lichá funkce', 'svislé asymptoty', 'inflexe'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Jmenovatel musí být nenulový: $x^2\ne1$, tedy $D_f=\mathbb R\setminus\{-1,1\}$. Na $D_f$ je $f$ spojitá. $f(-x)=-f(x)$, <b>$f$ je lichá</b>. Rozepsání:
$$f(x)=\begin{cases}\dfrac{x}{\sqrt{x^2-1}},& |x|>1,\\[3mm]\dfrac{x}{\sqrt{1-x^2}},& |x|<1.\end{cases}$$` },
    { t: '2. Limity v krajních bodech', b: String.raw`
$$\lim_{x\to\infty}\frac{x}{\sqrt{x^2-1}}=\lim_{x\to\infty}\frac{1}{\sqrt{1-\frac1{x^2}}}=1,\qquad\lim_{x\to-\infty}f(x)=-1\ (\text{lichost}).$$
$$\lim_{x\to1^\pm}f(x)=\frac{1}{0^+}=+\infty,\qquad\lim_{x\to-1^\pm}f(x)=\frac{-1}{0^+}=-\infty.$$` },
    { t: '3. První derivace, monotonie', b: String.raw`Pro $|x|>1$:
$$f'(x)=(x^2-1)^{-1/2}+x\cdot\left(-\tfrac12\right)(x^2-1)^{-3/2}\cdot2x=(x^2-1)^{-3/2}\left((x^2-1)-x^2\right)=-\frac{1}{(x^2-1)^{3/2}}<0.$$
Pro $|x|<1$:
$$f'(x)=(1-x^2)^{-1/2}+x\cdot\left(-\tfrac12\right)(1-x^2)^{-3/2}(-2x)=(1-x^2)^{-3/2}\left((1-x^2)+x^2\right)=\frac{1}{(1-x^2)^{3/2}}>0.$$
<b>$f$ je klesající na $(-\infty,-1)$ a na $(1,\infty)$, rostoucí na $(-1,1)$.</b> Derivace nikde není nulová, lokální extrémy tedy nejsou (a v $\pm1$ funkce není definovaná).` },
    { t: '4. Obor hodnot a globální extrémy', b: String.raw`Na $(-1,1)$ je $f$ spojitá a rostoucí s limitami $-\infty$ v $-1^+$ a $+\infty$ v $1^-$, proto už $f((-1,1))=\mathbb R$. Tedy $H_f=\mathbb R$ a globální extrémy neexistují.
(Pro úplnost: $f((1,\infty))=(1,\infty)$, $f((-\infty,-1))=(-\infty,-1)$.)` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`
$$f''(x)=\begin{cases}\tfrac32(x^2-1)^{-5/2}\cdot2x=3x\,(x^2-1)^{-5/2},& |x|>1,\\[1mm] -\tfrac32(1-x^2)^{-5/2}\cdot(-2x)=3x\,(1-x^2)^{-5/2},& |x|<1.\end{cases}$$
Znaménko $f''$ je znaménko $x$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konkávní</td><td>konvexní</td><td>konvexní</td></tr></table>
Inflexní bod je $0$ ($f(0)=0$, $f'(0)=1$, tečna $y=x$). Body $\pm1$ nejsou v $D_f$.` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty $x=1$ a $x=-1$ (nevlastní jednostranné limity). V $+\infty$ je vodorovná asymptota $y=1$, v $-\infty$ je $y=-1$ (vlastní limity z bodu 2).` },
    { t: '7. Graf', b: String.raw`Prostřední větev na $(-1,1)$ roste z $-\infty$ do $+\infty$ s inflexí v počátku; vnější větve klesají: pravá z $+\infty$ k asymptotě $y=1$ (shora), levá z $-1$ (zdola) do $-\infty$. Viz graf.` },
  ],
  scoring: '1 b D_f, 1 b limity, 1 b spojitost, 2 b f\', 2 b monotonie, 1 b H_f, 2 b f\'\', 2 b konvexita, 1 b asymptoty, 2 b graf.',
  graphs: [{
    title: 'Graf $f(x)=\\dfrac{x}{\\sqrt{|x^2-1|}}$',
    x: [-4, 4], y: [-4, 4],
    fns: [{ f: x => x / sqrt(abs(x * x - 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: -1 }, { x: 1 }, { y: 1 }, { y: -1 }],
    points: [{ x: 0, y: 0, label: 'inflexe' }],
    note: 'Asymptota $y=1$ platí v $+\\infty$, $y=-1$ v $-\\infty$.',
  }],
},
]);
