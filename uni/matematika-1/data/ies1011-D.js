addSource({ id: 'ies1011-D', name: 'ZS 2010/11 (IES FSV), verze D', lecturer: 'FSV 2010/11', year: '2010/11', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1011/mi-d.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 3,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\sqrt[5]{n^3+3\cdot\sqrt[5]{n^2}+1}-\sqrt[5]{n^3+2\cdot\sqrt[5]n+1}}{1-\cos\frac3n}.$$`,
  answer: String.raw`$\dfrac2{15}$`,
  hint: String.raw`Čitatel rozšiřte podle $a-b=\dfrac{a^5-b^5}{a^4+a^3b+a^2b^2+ab^3+b^4}$, jmenovatel porovnejte s $\frac9{n^2}$.`,
  tags: ['rozšíření odmocnin', 'Heineho věta', 'známé limity'],
  steps: [
    { t: 'Rozšíření čitatele', b: String.raw`Označme $a_n$, $b_n$ první a druhou odmocninu. Pak
$$a_n-b_n=\frac{a_n^5-b_n^5}{a_n^4+a_n^3b_n+a_n^2b_n^2+a_nb_n^3+b_n^4},\qquad a_n^5-b_n^5=3n^{2/5}-2n^{1/5}=n^{2/5}\left(3-2n^{-1/5}\right).$$` },
    { t: 'Vytknutí ve jmenovateli', b: String.raw`$a_n=n^{3/5}\alpha_n$ a $b_n=n^{3/5}\beta_n$, kde
$$\alpha_n=\sqrt[5]{1+3n^{-13/5}+n^{-3}}\to1,\qquad\beta_n=\sqrt[5]{1+2n^{-14/5}+n^{-3}}\to1$$
(dva strážníci: $1\le\sqrt[5]{1+t}\le1+t$ pro $t\ge0$). Součet pěti členů je proto $n^{12/5}S_n$, $S_n\to5$, a
$$a_n-b_n=\frac{n^{2/5}}{n^{12/5}}\cdot\frac{3-2n^{-1/5}}{S_n}=\frac1{n^2}\cdot\frac{3-2n^{-1/5}}{S_n}.$$` },
    { t: 'Jmenovatel zlomku', b: String.raw`Podle <b>Heineho věty</b> a známé limity $\lim_{y\to0}\frac{1-\cos y}{y^2}=\frac12$ s $y_n=\frac3n\to0$, $y_n\neq0$:
$$1-\cos\frac3n=\frac9{n^2}\cdot\frac{1-\cos\frac3n}{\left(\frac3n\right)^2},\qquad\text{kde poslední zlomek}\to\frac12.$$` },
    { t: 'Závěr', b: String.raw`$\frac1{n^2}$ se zkrátí a z aritmetiky limit
$$\frac{\frac35}{9\cdot\frac12}=\frac35\cdot\frac29=\mathbf{\frac2{15}}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $2/15$',
    x: [0, 201], y: [0, 0.18],
    seq: { a: n => { const a = pow(n ** 3 + 3 * pow(n, 0.4) + 1, 0.2), b = pow(n ** 3 + 2 * pow(n, 0.2) + 1, 0.2); return (3 * pow(n, 0.4) - 2 * pow(n, 0.2)) / (a ** 4 + a ** 3 * b + a * a * b * b + a * b ** 3 + b ** 4) / (2 * sin(1.5 / n) ** 2); }, from: 2, to: 200, label: '$a_n$' },
    hlines: [{ y: 2 / 15, label: 'L = 2/15' }],
    note: 'Konvergence je pomalá, chyba je řádu $n^{-1/5}$.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to1}\left(\frac{x+\frac1x}2\right)^{\operatorname{cotg}^2(\pi x)}.$$`,
  answer: String.raw`$\exp\left(\dfrac1{2\pi^2}\right)$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna je $\dfrac{(x-1)^2}{2x}$ a $\sin\pi x$ se u jedničky chová jako $-\pi(x-1)$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'kotangens'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Označme $z(x)=\dfrac{x+\frac1x}2=\dfrac{x^2+1}{2x}$. Pro $x>0$ je $z(x)>0$ a
$$z(x)^{\operatorname{cotg}^2\pi x}=\exp\left(\operatorname{cotg}^2(\pi x)\cdot\ln z(x)\right).$$` },
    { t: 'Základ minus jedna', b: String.raw`$$z(x)-1=\frac{x^2-2x+1}{2x}=\frac{(x-1)^2}{2x},$$
pro $x\neq1$ je to nenulové.` },
    { t: 'Rozklad exponentu', b: String.raw`Na $P(1,\frac12)$:
$$\operatorname{cotg}^2(\pi x)\ln z(x)=\frac{\ln z(x)}{z(x)-1}\cdot\frac1{2x}\cdot\cos^2(\pi x)\cdot\frac{(x-1)^2}{\sin^2(\pi x)}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\ln z(x)}{z(x)-1}\to1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $z(x)\to1$, $z(x)\neq1$ pro $x\neq1$.</li>
<li>$\dfrac1{2x}\to\dfrac12$, $\cos^2(\pi x)\to1$ (spojitost).</li>
<li>$\sin(\pi x)=-\sin(\pi(x-1))$, takže $\dfrac{(x-1)^2}{\sin^2(\pi x)}=\dfrac1{\pi^2}\left(\dfrac{\pi(x-1)}{\sin(\pi(x-1))}\right)^2\to\dfrac1{\pi^2}$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent má limitu $1\cdot\frac12\cdot1\cdot\frac1{\pi^2}=\frac1{2\pi^2}$ a ze spojitosti exponenciály je výsledek $\mathbf{e^{\frac1{2\pi^2}}}\approx1{,}052$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $1$',
    x: [0.55, 1.45], y: [0.95, 1.1],
    fns: [{ f: x => abs(x - 1) < 1e-4 ? NaN : pow((x + 1 / x) / 2, 1 / Math.tan(PI * x) ** 2), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: exp(1 / (2 * PI * PI)), label: 'L' }],
    points: [{ x: 1, y: exp(1 / (2 * PI * PI)), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\sqrt{1-(x^2-1)^4}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$D_f=[-\sqrt2,\sqrt2]$, $f$ je spojitá na $D_f$. $f'(x)=-\dfrac{4x(x^2-1)^3}{\sqrt{1-(x^2-1)^4}}$ na $(-\sqrt2,0)\cup(0,\sqrt2)$; $f'_+(-\sqrt2)=+\infty$, $f'_-(0)=-2$, $f'_+(0)=2$, $f'_-(\sqrt2)=-\infty$.`,
  hint: String.raw`Odmocnina nemá vlastní derivaci v nule, zjistěte proto, kde je $(x^2-1)^4=1$. V nule vytkněte pod odmocninou $x^2$.`,
  tags: ['odmocnina', 'jednostranné derivace', 'nevlastní derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Definiční obor a spojitost', b: String.raw`Potřebujeme $(x^2-1)^4\le1\iff|x^2-1|\le1\iff0\le x^2\le2$, tedy $D_f=[-\sqrt2,\sqrt2]$. Na $D_f$ je $f$ <b>spojitá</b> (v krajních bodech jednostranně) a <b>sudá</b>.` },
    { t: 'Derivace', b: String.raw`Výraz pod odmocninou je nulový pro $x\in\{0,\pm\sqrt2\}$, jinde v $D_f$ kladný. Pro $x\in(-\sqrt2,0)\cup(0,\sqrt2)$
$$f'(x)=\frac{-4(x^2-1)^3\cdot2x}{2\sqrt{1-(x^2-1)^4}}=-\frac{4x(x^2-1)^3}{\sqrt{1-(x^2-1)^4}}.$$` },
    { t: 'Bod 0', b: String.raw`S $w=x^2-1$ je $1-w^4=(1-w^2)(1+w^2)=(1-w)(1+w)(1+w^2)=x^2(2-x^2)(1+w^2)$, takže
$$f(x)=|x|\sqrt{(2-x^2)(1+(x^2-1)^2)}.$$
Z definice s $f(0)=0$:
$$f'_\pm(0)=\lim_{x\to0\pm}\frac{|x|}x\sqrt{(2-x^2)(1+(x^2-1)^2)}=\pm\sqrt{2\cdot2}=\pm2.$$
Derivace v $0$ neexistuje.` },
    { t: 'Krajní body', b: String.raw`Pro $x\to\sqrt2-$ jde čitatel $-4x(x^2-1)^3$ k $-4\sqrt2$ a jmenovatel k $0^+$. Podle věty o limitě derivace
$$f'_-(\sqrt2)=-\infty\qquad\text{a ze sudosti}\qquad f'_+(-\sqrt2)=+\infty.$$` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt{1-(x^2-1)^4}$',
    x: [-1.8, 1.8], y: [-0.3, 1.4],
    fns: [{ f: x => { const v = 1 - (x * x - 1) ** 4; return v >= 0 ? sqrt(v) : NaN; }, label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 0, label: 'zlom' }, { x: sqrt(2), y: 0, label: 'svislá tečna' }, { x: -sqrt(2), y: 0 }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt[3]{x^3+5x^2+7x}.$$`,
  answer: String.raw`$D_f=H_f=\mathbb R$. Rostoucí na $(-\infty,-\frac73]$ a $[-1,\infty)$, klesající na $[-\frac73,-1]$; lok. maximum $f(-\frac73)=-\frac{\sqrt[3]{49}}3$, lok. minimum $f(-1)=-\sqrt[3]3$, $f'(0)=+\infty$. Konvexní na $(-\infty,-7]$ a $[-\frac74,0]$, konkávní na $[-7,-\frac74]$ a $[0,\infty)$, inflexe $-7$ a $-\frac74$. Asymptota $y=x+\frac53$ v $\pm\infty$.`,
  hint: String.raw`Označte $p=x^3+5x^2+7x$. Pak $f'=\dfrac{p'}{3\sqrt[3]{p^2}}$ a $f''=\dfrac{3pp''-2p'^2}{9\sqrt[3]{p^5}}$.`,
  tags: ['průběh', 'třetí odmocnina', 'šikmá asymptota', 'svislá tečna'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá. Označme $p(x)=x(x^2+5x+7)$; kvadratický člen má diskriminant $25-28<0$, je kladný, takže $f$ má znaménko jako $x$ a $f(x)=0$ jen v $0$. Není sudá, lichá ani periodická ($f(1)=\sqrt[3]{13}$, $f(-1)=-\sqrt[3]3$).` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to\pm\infty}x\sqrt[3]{1+\tfrac5x+\tfrac7{x^2}}=\pm\infty.$$` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\neq0$ je
$$f'(x)=\frac{3x^2+10x+7}{3\sqrt[3]{p(x)^2}}=\frac{(3x+7)(x+1)}{3\sqrt[3]{p(x)^2}}.$$
V nule je $f$ spojitá, čitatel jde k $7$ a jmenovatel k $0^+$, tedy $f'(0)=+\infty$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-\frac73)$</th><th>$(-\frac73,-1)$</th><th>$(-1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
$p(-\frac73)=-\frac{49}{27}$, <b>lokální maximum</b> $f(-\frac73)=-\frac{\sqrt[3]{49}}3\approx-1{,}220$; <b>lokální minimum</b> $f(-1)=-\sqrt[3]3\approx-1{,}442$. Globální extrémy nejsou.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\frac{3p\,p''-2p'^2}{9\sqrt[3]{p^5}}.$$
Po roznásobení se členy s $x^4$ a $x^3$ zruší:
$$3p\,p''-2p'^2=(18x^4+120x^3+276x^2+210x)-(18x^4+120x^3+284x^2+280x+98)=-2(4x^2+35x+49),$$
takže
$$f''(x)=-\frac{2(4x+7)(x+7)}{9\sqrt[3]{p(x)^5}}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,-7)$</th><th>$(-7,-\frac74)$</th><th>$(-\frac74,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$(4x+7)(x+7)$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$p$</td><td>$-$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
<b>Inflexní body:</b> $-7$ ($f\approx-5{,}278$) a $-\frac74$ ($f\approx-1{,}319$). V $0$ se konvexita také mění, ale derivace je nevlastní, mezi inflexní body se proto nepočítá.` },
    { t: '5. Asymptoty', b: String.raw`$\lim_{x\to\pm\infty}\frac{f(x)}x=1$ a
$$f(x)-x=\frac{5x^2+7x}{f(x)^2+xf(x)+x^2}=\frac{5+\frac7x}{\left(\frac{f(x)}x\right)^2+\frac{f(x)}x+1}\to\frac53.$$
Asymptota v $+\infty$ i $-\infty$ je <b>$y=x+\frac53$</b>.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Ze spojitosti a limit $\pm\infty$ plyne $H_f=\mathbb R$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{x^3+5x^2+7x}$',
    x: [-9, 4], y: [-7.5, 6],
    fns: [{ f: x => cbrt(x ** 3 + 5 * x * x + 7 * x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 1, q: 5 / 3 }],
    points: [{ x: -7 / 3, y: -cbrt(49) / 3, label: 'lok. max' }, { x: -1, y: -cbrt(3), label: 'lok. min' }, { x: -7, y: -cbrt(147), label: 'inflexe' }, { x: -1.75, y: -cbrt(2.296875) }, { x: 0, y: 0, label: 'svislá tečna' }],
  }],
},
]);
