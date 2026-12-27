addSource({ id: 'barta1213-E', name: 'Bárta – ZS 2012/13, verze E (22. 2. 2013)', lecturer: 'Bárta', year: '2012/13', file: 'www2.karlin.mff.cuni.cz/~barta/FSV/mat1_zs12/zk_E.pdf (zadání; oficiální řešení není k dispozici)' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{\ln(2^n+3n)-\ln(2^n+1)}{\sqrt{4^n+3n}-\sqrt{4^n+1}}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Rozdíl logaritmů je $\ln(1+y_n)$ s $y_n=\frac{3n-1}{2^n+1}$, rozdíl odmocnin rozšiřte součtem. V obou se objeví stejný člen $3n-1$ a zkrátí se.`,
  tags: ['logaritmus', 'rozšíření odmocnin', 'Heineho věta', 'růstová škála'],
  steps: [
    { t: 'Úprava čitatele', b: String.raw`Rozdíl logaritmů je logaritmus podílu:
$$\ln(2^n+3n)-\ln(2^n+1)=\ln\frac{2^n+3n}{2^n+1}=\ln(1+y_n),\qquad y_n=\frac{3n-1}{2^n+1}.$$` },
    { t: 'Úprava jmenovatele', b: String.raw`Rozšíříme součtem odmocnin:
$$\sqrt{4^n+3n}-\sqrt{4^n+1}=\frac{3n-1}{\sqrt{4^n+3n}+\sqrt{4^n+1}}.$$` },
    { t: 'Rozklad na součin', b: String.raw`Protože $3n-1=y_n(2^n+1)$ a $y_n\ne0$, je zadaný výraz roven
$$\frac{\ln(1+y_n)}{3n-1}\left(\sqrt{4^n+3n}+\sqrt{4^n+1}\right)=\frac{\ln(1+y_n)}{y_n}\cdot\frac{\sqrt{4^n+3n}+\sqrt{4^n+1}}{2^n+1}.$$` },
    { t: 'První činitel', b: String.raw`Podle růstové škály $\frac{n}{2^n}\to0$, takže $y_n=\dfrac{3n2^{-n}-2^{-n}}{1+2^{-n}}\to0$. Navíc $y_n\neq0$ pro všechna $n\in\mathbb N$. Ze známé limity $\lim_{y\to0}\frac{\ln(1+y)}y=1$ a <b>Heineho věty</b> plyne
$$\frac{\ln(1+y_n)}{y_n}\to1.$$` },
    { t: 'Druhý činitel', b: String.raw`Vytkneme $2^n=\sqrt{4^n}$:
$$\frac{\sqrt{4^n+3n}+\sqrt{4^n+1}}{2^n+1}=\frac{\sqrt{1+3n4^{-n}}+\sqrt{1+4^{-n}}}{1+2^{-n}}\to\frac{1+1}{1}=2.$$
Použili jsme $n4^{-n}\to0$ (škála) a <b>dva strážníky</b> $1\le\sqrt{1+t_n}\le1+t_n$ pro $t_n\ge0$, $t_n\to0$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit je limita $1\cdot2=\mathbf{2}$.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $2$',
    x: [0, 21], y: [0, 2.5],
    seq: { a: n => { const y = (3 * n - 1) / (2 ** n + 1); return Math.log1p(y) / (3 * n - 1) * (sqrt(4 ** n + 3 * n) + sqrt(4 ** n + 1)); }, from: 1, to: 20, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0+}\frac{\sin\sqrt x}{x^2}\left(\sqrt{x+2x^2}-\sqrt{2\sqrt{1+x}-2}\right).$$`,
  answer: String.raw`$\dfrac98$`,
  hint: String.raw`Závorku rozšiřte součtem odmocnin. V čitateli zůstane $2x^2+(x+2-2\sqrt{1+x})$ a výraz v závorce je úplný čtverec $(\sqrt{1+x}-1)^2$.`,
  tags: ['rozšíření odmocnin', 'známé limity', 'VOLSF', 'úplný čtverec'],
  steps: [
    { t: 'Rozšíření součtem odmocnin', b: String.raw`Pro $x>0$ jsou obě odmocniny definované a kladné. Platí
$$\sqrt{x+2x^2}-\sqrt{2\sqrt{1+x}-2}=\frac{x+2x^2-2\sqrt{1+x}+2}{\sqrt{x+2x^2}+\sqrt{2\sqrt{1+x}-2}}.$$` },
    { t: 'Úprava čitatele', b: String.raw`Všimneme si úplného čtverce: $x+2-2\sqrt{1+x}=(\sqrt{1+x}-1)^2$. Protože $\sqrt{1+x}-1=\dfrac{x}{\sqrt{1+x}+1}$, je čitatel
$$2x^2+\frac{x^2}{(\sqrt{1+x}+1)^2}=x^2\left(2+\frac1{(\sqrt{1+x}+1)^2}\right).$$` },
    { t: 'Úprava jmenovatele', b: String.raw`Podobně $2\sqrt{1+x}-2=\dfrac{2x}{\sqrt{1+x}+1}$. Z obou odmocnin vytkneme $\sqrt x$:
$$\sqrt{x+2x^2}+\sqrt{2\sqrt{1+x}-2}=\sqrt x\left(\sqrt{1+2x}+\sqrt{\frac{2}{\sqrt{1+x}+1}}\right).$$` },
    { t: 'Zkrácení', b: String.raw`Po zkrácení $x^2$ dostáváme pro $x>0$
$$\frac{\sin\sqrt x}{\sqrt x}\cdot\frac{2+\dfrac1{(\sqrt{1+x}+1)^2}}{\sqrt{1+2x}+\sqrt{\dfrac2{\sqrt{1+x}+1}}}.$$` },
    { t: 'Limity a závěr', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to0+}\frac{\sin\sqrt x}{\sqrt x}=1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{\sin y}y=1$, vnitřní $\sqrt x\to0$ a $\sqrt x\neq0$ pro $x>0$.</li>
<li>Druhý zlomek je funkce spojitá zprava v $0$, stačí dosadit: $\dfrac{2+\frac14}{1+1}=\dfrac98$.</li>
</ul>
Z aritmetiky limit je výsledek $1\cdot\dfrac98=\mathbf{\dfrac98}$.` },
  ],
  graphs: [{
    title: 'Graf funkce v pravém okolí nuly',
    x: [-0.1, 2], y: [0, 1.6],
    fns: [{ f: x => x > 0 ? sin(sqrt(x)) / sqrt(x) * (2 + 1 / (sqrt(1 + x) + 1) ** 2) / (sqrt(1 + 2 * x) + sqrt(2 / (sqrt(1 + x) + 1))) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 9 / 8, label: 'L = 9/8' }],
    points: [{ x: 0, y: 9 / 8, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=[x]\ln(-2x^2+5x-1),$$
$[x]$ značí celou část čísla $x$.`,
  answer: String.raw`$D_g=\left(\frac{5-\sqrt{17}}4,\frac{5+\sqrt{17}}4\right)$. $g$ je spojitá na $D_g\setminus\{1\}$, v bodě $1$ jen zprava. $g'=0$ na $\left(\frac{5-\sqrt{17}}4,1\right)$, $g'(x)=\frac{5-4x}{-2x^2+5x-1}$ na $(1,2)$, $g'(x)=\frac{2(5-4x)}{-2x^2+5x-1}$ na $\left(2,\frac{5+\sqrt{17}}4\right)$; $g'_-(1)=+\infty$, $g'_+(1)=\frac12$, $g'_-(2)=-3$, $g'_+(2)=-6$.`,
  hint: String.raw`Určete $D_g$ (přibližně $(0{,}22;\,2{,}28)$). Celá část se tam mění jen v bodech $1$ a $2$. Logaritmus je v bodě $2$ nulový, v bodě $1$ ne.`,
  tags: ['celá část', 'spojitost', 'jednostranné derivace', 'logaritmus'],
  steps: [
    { t: 'Definiční obor a předpis po částech', b: String.raw`Označme $h(x)=-2x^2+5x-1$. Podmínka $h(x)>0$ dává $x\in(x_1,x_2)$, kde $x_{1,2}=\frac{5\mp\sqrt{17}}4$, tedy $x_1\approx0{,}22$, $x_2\approx2{,}28$. Proto
$$g(x)=\begin{cases}0,&x\in(x_1,1),\\ \ln h(x),&x\in[1,2),\\ 2\ln h(x),&x\in[2,x_2).\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Uvnitř intervalů je $g$ spojitá (složení spojitých funkcí) a v bodech $1$, $2$ je spojitá zprava. Zbývá spojitost zleva:
<ul>
<li>$x=1$: $h(1)=2$, $g(1)=\ln2$, ale $\lim_{x\to1-}g(x)=0\neq\ln2$. V bodě $1$ <b>není spojitá zleva</b>.</li>
<li>$x=2$: $h(2)=1$, $g(2)=2\ln1=0$ a $\lim_{x\to2-}\ln h(x)=\ln1=0$. V bodě $2$ <b>je spojitá</b>.</li>
</ul>` },
    { t: 'Derivace uvnitř intervalů', b: String.raw`$h'(x)=5-4x$, proto
$$g'(x)=\begin{cases}0,&x\in(x_1,1),\\[2pt] \dfrac{5-4x}{-2x^2+5x-1},&x\in(1,2),\\[8pt] \dfrac{2(5-4x)}{-2x^2+5x-1},&x\in(2,x_2).\end{cases}$$` },
    { t: 'Derivace v bodě 1', b: String.raw`Zprava je $g$ spojitá, takže podle věty o limitě derivace $g'_+(1)=\lim_{x\to1+}\frac{5-4x}{h(x)}=\frac12$.
Zleva spojitá není, počítáme z definice:
$$g'_-(1)=\lim_{x\to1-}\frac{0-\ln2}{x-1}=+\infty,$$
protože čitatel je záporný a jmenovatel jde k $0$ zleva. Derivace v bodě $1$ neexistuje.` },
    { t: 'Derivace v bodě 2', b: String.raw`$g$ je v bodě $2$ spojitá, použijeme větu o limitě derivace z obou stran:
$$g'_-(2)=\frac{5-8}{1}=-3,\qquad g'_+(2)=\frac{2(5-8)}{1}=-6.$$
Jednostranné derivace se liší, $g'(2)$ neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $g(x)=[x]\\ln(-2x^2+5x-1)$',
    x: [0, 2.6], y: [-3, 1.5],
    fns: [{ f: x => { const h = -2 * x * x + 5 * x - 1; return h > 0 ? floor(x) * ln(h) : NaN; }, label: '$g(x)$', plain: 'g' }],
    points: [{ x: 1, y: 0, open: true }, { x: 1, y: Math.LN2, label: 'g(1) = ln 2' }, { x: 2, y: 0, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\left(\frac{|x|}{x+1}\right).$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{-1\}$, $H_f=(-\frac\pi2,-\frac\pi4)\cup[0,\frac\pi2)$. Klesající na $(-\infty,-1)$ a $(-1,0]$, rostoucí na $[0,\infty)$; lokální minimum $f(0)=0$, $f'_\pm(0)=\pm1$, globální extrémy nejsou. Konkávní na $(-\infty,-1)$, $(-1,-\frac12]$ a $[0,\infty)$, konvexní na $[-\frac12,0]$, inflexe v $-\frac12$. Asymptoty $y=-\frac\pi4$ v $-\infty$, $y=\frac\pi4$ v $+\infty$; v bodě $-1$ skok z $-\frac\pi2$ na $\frac\pi2$.`,
  hint: String.raw`Rozdělte na $x\ge0$ a $x<0$. Derivace vyjde na obou částech stejná až na znaménko: $\pm\frac1{2x^2+2x+1}$.`,
  tags: ['průběh', 'arctg', 'absolutní hodnota', 'skok'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{-1\}$, na něm je $f$ spojitá (složení spojitých funkcí). $D_f$ není symetrický podle $0$ ani periodický, takže $f$ není sudá, lichá ani periodická. $f(x)=0$ jen pro $x=0$; $f>0$ na $(-1,0)\cup(0,\infty)$, $f<0$ na $(-\infty,-1)$.` },
    { t: '2. Limity', b: String.raw`$$\lim_{x\to+\infty}f=\operatorname{arctg}1=\frac\pi4,\qquad \lim_{x\to-\infty}f=\operatorname{arctg}(-1)=-\frac\pi4.$$
V bodě $-1$ je $|x|\to1$ a $x+1\to0^\pm$, takže zlomek jde k $\pm\infty$ a
$$\lim_{x\to-1+}f=\frac\pi2,\qquad\lim_{x\to-1-}f=-\frac\pi2.$$
Svislá asymptota tu není, funkce má v $-1$ skok.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x>0$ je $\left(\frac x{x+1}\right)'=\frac1{(x+1)^2}$, takže
$$f'(x)=\frac{1}{1+\frac{x^2}{(x+1)^2}}\cdot\frac1{(x+1)^2}=\frac1{(x+1)^2+x^2}=\frac1{2x^2+2x+1}>0.$$
Pro $x<0$, $x\neq-1$ se změní jen znaménko: $f'(x)=-\dfrac1{2x^2+2x+1}<0$ (jmenovatel je součet čtverců, je vždy kladný).
V nule je $f$ spojitá, takže podle věty o limitě derivace $f'_+(0)=1$, $f'_-(0)=-1$ a $f'(0)$ neexistuje.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
V bodě $0$ je <b>lokální minimum</b> $f(0)=0$. Není globální, protože na $(-\infty,-1)$ je $f<0$.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`$$f''(x)=\mp\frac{4x+2}{(2x^2+2x+1)^2}\quad(-\text{ pro }x>0,\ +\text{ pro }x<0).$$
<ul>
<li>$x>0$: $f''<0$, <b>konkávní</b> na $[0,\infty)$.</li>
<li>$x<0$: $f''>0\iff x>-\frac12$. <b>Konvexní</b> na $[-\frac12,0]$, <b>konkávní</b> na $(-\infty,-1)$ a $(-1,-\frac12]$.</li>
</ul>
<b>Inflexní bod</b> je $-\frac12$, $f(-\frac12)=\operatorname{arctg}1=\frac\pi4$, $f'(-\frac12)=-2$. V bodě $0$ se konvexita také mění, ale $f'(0)$ neexistuje, inflexe to není.` },
    { t: '5. Asymptoty a chování u bodu −1', b: String.raw`Vodorovné asymptoty $y=\frac\pi4$ v $+\infty$ a $y=-\frac\pi4$ v $-\infty$. Pro přesný graf: $\lim_{x\to-1\pm}f'(x)=-1$, graf tedy k bodům $[-1,\pm\frac\pi2]$ přichází se směrnicí $-1$.` },
    { t: '6. Obor hodnot', b: String.raw`Ze spojitosti a monotonie na intervalech: na $(-\infty,-1)$ hodnoty $(-\frac\pi2,-\frac\pi4)$, na $(-1,0]$ hodnoty $[0,\frac\pi2)$, na $[0,\infty)$ hodnoty $[0,\frac\pi4)$. Celkem
$$H_f=\left(-\frac\pi2,-\frac\pi4\right)\cup\left[0,\frac\pi2\right).$$
Supremum ani infimum se nenabývá, <b>globální extrémy neexistují</b>.` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac{|x|}{x+1}$',
    x: [-6, 6], y: [-2, 2],
    fns: [{ f: x => arctg(abs(x) / (x + 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 0, q: PI / 4 }, { k: 0, q: -PI / 4 }],
    points: [{ x: 0, y: 0, label: 'lok. min' }, { x: -0.5, y: PI / 4, label: 'inflexe' }, { x: -1, y: PI / 2, open: true }, { x: -1, y: -PI / 2, open: true }],
  }],
},
]);
