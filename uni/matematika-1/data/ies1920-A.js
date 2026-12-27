addSource({ id: 'ies1920-A', name: 'ZS 2019/20 (IES FSV), verze A', lecturer: 'FSV 2019/20', year: '2019/20', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/1920/mi-a.pdf' }, [
{
  n: 1, cat: 'posl', points: 12, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\sqrt{n^2+n}-\sqrt[4]{n^4+n^3}}{\sqrt{n^2+3n}-\sqrt[3]{n^3+2n}}.$$`,
  answer: String.raw`$\dfrac16$`,
  hint: String.raw`Všechny čtyři odmocniny se chovají jako $n$. V čitateli i jmenovateli $n$ odečtěte a přičtěte a každý rozdíl rozšiřte zvlášť.`,
  tags: ['rozšíření odmocnin', 'odečtení a přičtení', 'aritmetika limit'],
  steps: [
    { t: 'Odečtení a přičtení n', b: String.raw`$$\frac{\left(\sqrt{n^2+n}-n\right)-\left(\sqrt[4]{n^4+n^3}-n\right)}{\left(\sqrt{n^2+3n}-n\right)-\left(\sqrt[3]{n^3+2n}-n\right)}.$$
Každou závorku spočteme zvlášť. Všude použijeme, že $\sqrt[k]{1+t_n}\to1$ pro $0\le t_n\to0$ (<b>dva strážníci</b>: $1\le\sqrt[k]{1+t_n}\le1+t_n$).` },
    { t: 'Závorky v čitateli', b: String.raw`$$\sqrt{n^2+n}-n=\frac{n}{\sqrt{n^2+n}+n}=\frac1{\sqrt{1+\frac1n}+1}\to\frac12.$$
Pro čtvrtou odmocninu použijeme $a-b=\dfrac{a^4-b^4}{(a+b)(a^2+b^2)}$:
$$\sqrt[4]{n^4+n^3}-n=\frac{n^3}{\left(\sqrt[4]{n^4+n^3}+n\right)\left(\sqrt{n^4+n^3}+n^2\right)}=\frac{1}{\left(\sqrt[4]{1+\frac1n}+1\right)\left(\sqrt{1+\frac1n}+1\right)}\to\frac14.$$` },
    { t: 'Závorky ve jmenovateli', b: String.raw`$$\sqrt{n^2+3n}-n=\frac{3}{\sqrt{1+\frac3n}+1}\to\frac32,$$
$$\sqrt[3]{n^3+2n}-n=\frac{2n}{\sqrt[3]{n^3+2n}^{\,2}+n\sqrt[3]{n^3+2n}+n^2}=\frac2n\cdot\frac1{\sqrt[3]{1+\frac2{n^2}}^{\,2}+\sqrt[3]{1+\frac2{n^2}}+1}\to0\cdot\frac13=0.$$` },
    { t: 'Závěr', b: String.raw`Všechny limity jsou vlastní a jmenovatel nejde k nule, takže z aritmetiky limit
$$\frac{\frac12-\frac14}{\frac32-0}=\frac{1/4}{3/2}=\mathbf{\frac16}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $1/6$',
    x: [0, 61], y: [0, 0.3],
    seq: { a: n => { const t = 1 / n; return (1 / (sqrt(1 + t) + 1) - 1 / ((pow(1 + t, 0.25) + 1) * (sqrt(1 + t) + 1))) / (3 / (sqrt(1 + 3 * t) + 1) - (cbrt(n ** 3 + 2 * n) - n)); }, from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 1 / 6, label: 'L = 1/6' }],
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(1+\cos x-\cos^2x\right)^{\frac{1}{\sqrt{1+x^2}-\sqrt{1-x^2}}}.$$`,
  answer: String.raw`$\sqrt e$`,
  hint: String.raw`Typ $1^\infty$. Základ je $1+\cos x(1-\cos x)$, rozdíl odmocnin v exponentu rozšiřte součtem.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'rozšíření odmocnin'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Označme $u(x)=\cos x-\cos^2x=\cos x\,(1-\cos x)$. Pro $x\to0$ je $u(x)\to0$, základ $1+u(x)$ je blízko nuly kladný a
$$(1+u(x))^{\frac1{\sqrt{1+x^2}-\sqrt{1-x^2}}}=\exp\left(\frac{\ln(1+u(x))}{\sqrt{1+x^2}-\sqrt{1-x^2}}\right).$$` },
    { t: 'Úprava jmenovatele', b: String.raw`$$\sqrt{1+x^2}-\sqrt{1-x^2}=\frac{2x^2}{\sqrt{1+x^2}+\sqrt{1-x^2}}.$$` },
    { t: 'Rozklad exponentu', b: String.raw`Na prstencovém okolí $P(0,1)$ jsou obě odmocniny definované a $\cos x\in(0,1)$, tedy $u(x)\neq0$, a exponent je
$$\frac{\ln(1+u(x))}{u(x)}\cdot\cos x\cdot\frac{1-\cos x}{x^2}\cdot\frac{\sqrt{1+x^2}+\sqrt{1-x^2}}{2}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\dfrac{\ln(1+u(x))}{u(x)}\to1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{\ln(1+y)}y=1$, vnitřní $u(x)\to0$, $u(x)\neq0$ na $P(0,1)$.</li>
<li>$\cos x\to1$ (spojitost), $\dfrac{1-\cos x}{x^2}\to\dfrac12$ (známá limita).</li>
<li>$\dfrac{\sqrt{1+x^2}+\sqrt{1-x^2}}2\to1$ (spojitost).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent má limitu $1\cdot1\cdot\frac12\cdot1=\frac12$ a ze spojitosti exponenciály je výsledek $e^{1/2}=\mathbf{\sqrt e}$.` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1, 1], y: [0.8, 2],
    fns: [{ f: x => abs(x) < 1e-3 ? NaN : pow(1 + cos(x) - cos(x) ** 2, 1 / (sqrt(1 + x * x) - sqrt(1 - x * x))), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: Math.sqrt(Math.E), label: 'L = √e' }],
    points: [{ x: 0, y: Math.sqrt(Math.E), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 9, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\max\{x,\;1-x^2,\;(x-1)^2\}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. S $\alpha=\frac{\sqrt5-1}2$, $\beta=\frac{3+\sqrt5}2$: $f'(x)=2(x-1)$ na $(-\infty,0)\cup(\beta,\infty)$, $f'(x)=-2x$ na $(0,\alpha)$, $f'(x)=1$ na $(\alpha,\beta)$; $f'_-(0)=-2$, $f'_+(0)=0$, $f'_-(\alpha)=1-\sqrt5$, $f'_+(\alpha)=1$, $f'_-(\beta)=1$, $f'_+(\beta)=1+\sqrt5$.`,
  hint: String.raw`Najděte průsečíky všech tří dvojic grafů a na každém vzniklém intervalu určete největší funkci. Maximum spojitých funkcí je spojité.`,
  tags: ['maximum funkcí', 'jednostranné derivace', 'spojitost'],
  steps: [
    { t: 'Průsečíky', b: String.raw`<ul>
<li>$1-x^2=(x-1)^2\iff2x^2-2x=0\iff x\in\{0,1\}$; mezi nimi je větší $1-x^2$, jinde $(x-1)^2$.</li>
<li>$x=1-x^2\iff x^2+x-1=0\iff x=\frac{-1\pm\sqrt5}2$; mezi kořeny je větší $1-x^2$.</li>
<li>$x=(x-1)^2\iff x^2-3x+1=0\iff x=\frac{3\pm\sqrt5}2$; mezi kořeny je větší $x$.</li>
</ul>
Označme $\alpha=\frac{\sqrt5-1}2\approx0{,}618$ a $\beta=\frac{3+\sqrt5}2\approx2{,}618$.` },
    { t: 'Předpis po částech', b: String.raw`Porovnáním na jednotlivých intervalech
$$f(x)=\begin{cases}(x-1)^2,&x\in(-\infty,0]\cup[\beta,\infty),\\ 1-x^2,&x\in[0,\alpha],\\ x,&x\in[\alpha,\beta].\end{cases}$$
(Průsečíky $\frac{-1-\sqrt5}2\approx-1{,}618$, $\frac{3-\sqrt5}2\approx0{,}382$ a $1$ se neuplatní: tam je větší třetí funkce.)` },
    { t: 'Spojitost', b: String.raw`Uvnitř intervalů je $f$ polynom, v bodech $0,\alpha,\beta$ na sebe předpisy navazují. $f$ je <b>spojitá na $\mathbb R$</b>.` },
    { t: 'Derivace uvnitř intervalů', b: String.raw`$$f'(x)=\begin{cases}2(x-1),&x\in(-\infty,0)\cup(\beta,\infty),\\ -2x,&x\in(0,\alpha),\\ 1,&x\in(\alpha,\beta).\end{cases}$$` },
    { t: 'Derivace v bodech napojení', b: String.raw`Díky spojitosti použijeme větu o limitě derivace:
<ul>
<li>$f'_-(0)=-2$, $\quad f'_+(0)=0$,</li>
<li>$f'_-(\alpha)=-2\alpha=1-\sqrt5$, $\quad f'_+(\alpha)=1$,</li>
<li>$f'_-(\beta)=1$, $\quad f'_+(\beta)=2(\beta-1)=1+\sqrt5$.</li>
</ul>
Jednostranné derivace se vždy liší, v bodech $0,\alpha,\beta$ tedy $f'$ neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $f=\\max\\{x,1-x^2,(x-1)^2\\}$ a tři původní funkce',
    x: [-1.5, 4], y: [-1, 5],
    fns: [
      { f: x => max(x, 1 - x * x, (x - 1) ** 2), label: '$f(x)$', plain: 'f' },
      { f: x => x, label: '$x$', plain: 'x', dash: true },
      { f: x => 1 - x * x, label: '$1-x^2$', plain: '1−x²', dash: true },
      { f: x => (x - 1) ** 2, label: '$(x-1)^2$', plain: '(x−1)²', dash: true },
    ],
    points: [{ x: 0, y: 1, label: '0' }, { x: (sqrt(5) - 1) / 2, y: (sqrt(5) - 1) / 2, label: 'α' }, { x: (3 + sqrt(5)) / 2, y: (3 + sqrt(5)) / 2, label: 'β' }],
  }],
},
{
  n: 4, cat: 'prub', points: 17, level: 3,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt[4]{|x^4-5x^2+4|}.$$`,
  answer: String.raw`$D_f=\mathbb R$, spojitá, sudá, $H_f=[0,\infty)$. Na $[0,\infty)$: klesající na $[0,1]$ a $[\sqrt{5/2},2]$, rostoucí na $[1,\sqrt{5/2}]$ a $[2,\infty)$. Globální minima v $\pm1,\pm2$ (hodnota $0$), lokální maxima $f(0)=\sqrt2$, $f(\pm\sqrt{5/2})=\sqrt{3/2}$. Konkávní na $[-1,1]$, $[1,2]$, $[2,\infty)$ (a symetricky), inflexe není. Asymptoty $y=x$ v $+\infty$, $y=-x$ v $-\infty$.`,
  hint: String.raw`Rozložte $x^4-5x^2+4=(x^2-1)(x^2-4)$ a využijte sudost. Druhá derivace má pořád stejné znaménko.`,
  tags: ['průběh', 'absolutní hodnota', 'odmocnina', 'nevlastní derivace', 'šikmá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Označme $p(x)=x^4-5x^2+4=(x^2-1)(x^2-4)$. $D_f=\mathbb R$, $f$ je spojitá (složení spojitých funkcí) a <b>sudá</b>, stačí tedy $[0,\infty)$. $f\ge0$, nulové body jsou $\pm1,\pm2$, $f(0)=\sqrt[4]4=\sqrt2$. Na $[0,\infty)$ je $p>0$ na $[0,1)\cup(2,\infty)$ a $p<0$ na $(1,2)$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to\pm\infty}f(x)=\lim_{x\to\pm\infty}|x|\sqrt[4]{\left|1-\tfrac5{x^2}+\tfrac4{x^4}\right|}=+\infty.$$` },
    { t: '3. První derivace', b: String.raw`Pro $x\neq\pm1,\pm2$ je
$$f'(x)=\frac14|p|^{-3/4}\operatorname{sgn}(p)\,p'(x)=\operatorname{sgn}(p(x))\,\frac{x(2x^2-5)}{2\,|p(x)|^{3/4}}.$$
<table class="sign"><tr><th>interval</th><th>$(0,1)$</th><th>$(1,\sqrt{5/2})$</th><th>$(\sqrt{5/2},2)$</th><th>$(2,\infty)$</th></tr>
<tr><td>$\operatorname{sgn}p$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$2x^2-5$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>` },
    { t: '4. Extrémy a derivace v bodech 1 a 2', b: String.raw`<ul>
<li>$f'(0)=0$, v $0$ je lokální maximum $\sqrt2$ (sudost).</li>
<li>$p(\sqrt{5/2})=\frac{25}4-\frac{25}2+4=-\frac94$, lokální maximum $f(\sqrt{5/2})=\sqrt[4]{9/4}=\sqrt{3/2}$.</li>
<li>V $1$ a $2$ jsou <b>globální minima</b> s hodnotou $0$.</li>
</ul>
V bodech $1,2$ je $f$ spojitá, jmenovatel $f'$ jde k $0^+$ a čitatel k nenulovému číslu, takže podle věty o limitě derivace
$$f'_-(1)=-\infty,\quad f'_+(1)=+\infty,\quad f'_-(2)=-\infty,\quad f'_+(2)=+\infty.$$
Globální maximum není ($f\to\infty$).` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Pro $q=|p|$ je $(q^{1/4})''=\frac14q^{-7/4}\left(q\,q''-\frac34q'^2\right)$ a výraz v závorce se nezmění, nahradíme-li $q$ za $p$:
$$pp''-\tfrac34p'^2=(x^4-5x^2+4)(12x^2-10)-\tfrac34(4x^3-10x)^2=-\left(10x^4-23x^2+40\right).$$
Kvadratický trojčlen $10t^2-23t+40$ má diskriminant $529-1600<0$, je tedy stále kladný a
$$f''(x)=-\frac{10x^4-23x^2+40}{4\,|p(x)|^{7/4}}<0\quad\text{pro }x\neq\pm1,\pm2.$$
$f$ je <b>ryze konkávní</b> na $[-1,1]$, $[1,2]$, $[2,\infty)$ a symetricky na $[-2,-1]$, $(-\infty,-2]$. <b>Inflexní body nejsou.</b>` },
    { t: '6. Asymptoty', b: String.raw`$\lim_{x\to\infty}\frac{f(x)}x=1$. Pro $x>2$ rozšíříme
$$f(x)-x=\frac{p(x)-x^4}{(f(x)+x)(f(x)^2+x^2)}=\frac{-5x^2+4}{(f(x)+x)(f(x)^2+x^2)}\to0,$$
protože jmenovatel roste jako $4x^3$. Asymptota v $+\infty$ je <b>$y=x$</b>, ze sudosti v $-\infty$ <b>$y=-x$</b>.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$f\ge0$, hodnota $0$ se nabývá, $f\to+\infty$ a $f$ je spojitá, proto $H_f=[0,\infty)$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[4]{|x^4-5x^2+4|}$',
    x: [-4.5, 4.5], y: [-0.5, 4.5],
    fns: [{ f: x => pow(abs(x ** 4 - 5 * x * x + 4), 0.25), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 1, q: 0 }, { k: -1, q: 0 }],
    points: [{ x: 0, y: sqrt(2), label: 'lok. max' }, { x: sqrt(2.5), y: sqrt(1.5), label: 'lok. max' }, { x: -sqrt(2.5), y: sqrt(1.5) }, { x: 1, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 0, label: 'min' }, { x: -2, y: 0 }],
  }],
},
]);
