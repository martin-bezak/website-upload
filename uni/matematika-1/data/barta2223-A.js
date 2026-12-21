addSource({
  id: 'barta2223-A',
  name: 'Bárta – ZS 2022/23, verze A (11. 1. 2023)',
  lecturer: 'Bárta',
  year: '2022/23',
  file: 'zk_pisemky2223.pdf (verze A) + 2_Barta_2022_2023_pisemky_reseni_pisA.pdf',
}, [
{
  n: 1, cat: 'posl', points: 10, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{\left(n^2+\frac1n\right)^3-n^6}{2n^2\sqrt{n^2+1}-n^3}\cdot\left(\frac{3^n}{3^n+n^22^n}\right).$$`,
  answer: String.raw`$3$`,
  hint: String.raw`Čitatel roznásobte (člen $n^6$ se odečte), ve jmenovateli vytkněte $n^3$, v závorce vytkněte $3^n$. Zbývá ukázat $\frac{n^2 2^n}{3^n}\to0$ (např. podílovým kritériem).`,
  tags: ['aritmetika limit', 'vytýkání', 'podílové kritérium', 'věta o limitě odmocniny'],
  steps: [
    { t: 'Úprava čitatele', b: String.raw`Podle binomické věty $(a+b)^3=a^3+3a^2b+3ab^2+b^3$:
$$\left(n^2+\tfrac1n\right)^3-n^6=n^6+3n^4\cdot\tfrac1n+3n^2\cdot\tfrac1{n^2}+\tfrac1{n^3}-n^6=3n^3+3+\frac1{n^3}=n^3\left(3+\frac3{n^3}+\frac1{n^6}\right).$$
Tím jsme se zbavili neurčitého výrazu „$\infty-\infty$“ v čitateli.` },
    { t: 'Úprava jmenovatele a závorky', b: String.raw`Ve jmenovateli vytkneme $n^3$ (z odmocniny vytkneme $n$):
$$2n^2\sqrt{n^2+1}-n^3=2n^3\sqrt{1+\tfrac1{n^2}}-n^3=n^3\left(2\sqrt{1+\tfrac1{n^2}}-1\right).$$
V závorce vytkneme nejrychleji rostoucí člen $3^n$:
$$\frac{3^n}{3^n+n^22^n}=\frac{1}{1+\frac{n^22^n}{3^n}}.$$` },
    { t: 'Celkový výraz', b: String.raw`Po zkrácení $n^3$:
$$a_n=\frac{3+\frac3{n^3}+\frac1{n^6}}{2\sqrt{1+\frac1{n^2}}-1}\cdot\frac1{1+\frac{n^22^n}{3^n}}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\frac3{n^3}\to0$, $\frac1{n^6}\to0$, $\frac1{n^2}\to0$.</li>
<li>$1+\frac1{n^2}\to1$, tedy podle <b>věty o limitě odmocniny</b> ($b_n\to b\ge0\Rightarrow\sqrt{b_n}\to\sqrt b$) je $\sqrt{1+\frac1{n^2}}\to1$.</li>
<li>$c_n=\frac{n^22^n}{3^n}\to0$: podílové kritérium,
$$\frac{c_{n+1}}{c_n}=\frac{(n+1)^22^{n+1}}{3^{n+1}}\cdot\frac{3^n}{n^22^n}=\left(1+\frac1n\right)^2\cdot\frac23\to\frac23<1,$$
proto $c_n\to0$. (Alternativně růstová škála: $n^2\ll(3/2)^n$.)</li>
</ul>` },
    { t: 'Závěr (aritmetika limit)', b: String.raw`Jmenovatele mají nenulové limity ($2\cdot1-1=1$ a $1+0=1$), takže podle aritmetiky limit
$$\lim_{n\to\infty}a_n=\frac{3+0+0}{2-1}\cdot\frac1{1+0}=3.$$` },
  ],
  scoring: '2 b úprava čitatele, 2 b jmenovatel, 1 b závorka, 1 b aritmetika limit, 1 b výsledek, 1 b věta o odmocninách, 2 b zdůvodnění n²2ⁿ/3ⁿ → 0.',
  graphs: [{
    title: 'Členy posloupnosti a limita 3',
    x: [0, 61], y: [0, 3.5],
    seq: { a: n => (3 * n ** 3 + 3 + 1 / n ** 3) / (2 * n * n * Math.sqrt(n * n + 1) - n ** 3) / (1 + n * n * Math.pow(2 / 3, n)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 3, label: 'L = 3' }],
    note: 'Pomalý nárůst na začátku způsobuje člen $n^2(2/3)^n$, který jde k nule až pro větší $n$.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to4+}\left(\frac{1}{x-\sqrt x}-\frac1{x-2}\right)^{\sin(\sqrt x-2)}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Přepište na $e^{\sin(\sqrt x-2)\ln(\dots)}$, zlomky v závorce sečtěte (čitatel je $\sqrt x-2$) a exponent rozdělte na $\frac{\sin(\sqrt x-2)}{\sqrt x-2}$ a $(\sqrt x-2)\ln(\dots)$. Použijte známou limitu $y\ln y\to0$.`,
  tags: ['typ 0^0', 'VOLSF', 'známé limity', 'y ln y', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x>4$ je $\sqrt x>2$, tedy $x-\sqrt x< x-2$ a závorka je kladná. Proto
$$\left(\frac{1}{x-\sqrt x}-\frac1{x-2}\right)^{\sin(\sqrt x-2)}=\exp\left(\sin(\sqrt x-2)\cdot\ln\left(\frac{1}{x-\sqrt x}-\frac1{x-2}\right)\right).$$
Spočteme limitu exponentu. Závorka $\to\frac12-\frac12=0^+$, takže logaritmus $\to-\infty$, zatímco $\sin(\sqrt x-2)\to0$: neurčitý výraz „$0\cdot\infty$“.` },
    { t: 'Úprava závorky', b: String.raw`Sečteme zlomky:
$$\frac{1}{x-\sqrt x}-\frac1{x-2}=\frac{x-2-(x-\sqrt x)}{(x-\sqrt x)(x-2)}=\frac{\sqrt x-2}{(x-\sqrt x)(x-2)}.$$
Logaritmus podílu rozepíšeme (vše je kladné pro $x>4$):
$$\ln\frac{\sqrt x-2}{(x-\sqrt x)(x-2)}=\ln(\sqrt x-2)-\ln\big((x-\sqrt x)(x-2)\big).$$` },
    { t: 'Rozklad exponentu', b: String.raw`Pro $x>4$ je $\sqrt x-2\neq0$, můžeme tedy rozšířit:
$$\sin(\sqrt x-2)\ln(\dots)=\frac{\sin(\sqrt x-2)}{\sqrt x-2}\cdot\Big[(\sqrt x-2)\ln(\sqrt x-2)-(\sqrt x-2)\ln\big((x-\sqrt x)(x-2)\big)\Big].$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to4+}\frac{\sin(\sqrt x-2)}{\sqrt x-2}=1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{\sin y}{y}=1$, vnitřní $y=\sqrt x-2\to0$ a podmínka (P): $\sqrt x-2\neq0$ na prstencovém okolí $P(4)$.</li>
<li>$\displaystyle\lim_{x\to4+}(\sqrt x-2)\ln(\sqrt x-2)=0$ podle <b>VOLSF</b>: vnější známá limita $\lim_{y\to0+}y\ln y=0$, vnitřní $y=\sqrt x-2\to0^+$ a $y\neq0$ na $P_+(4)$.</li>
<li>$\displaystyle\lim_{x\to4+}(\sqrt x-2)\ln\big((x-\sqrt x)(x-2)\big)=0\cdot\ln(2\cdot2)=0\cdot\ln4=0$ – logaritmus je spojitý v bodě $4$, tedy $\ln\big((x-\sqrt x)(x-2)\big)\to\ln4$, a aritmetika limit.</li>
</ul>` },
    { t: 'Limita exponentu', b: String.raw`Z aritmetiky limit: exponent $\to1\cdot(0-0)=0$.` },
    { t: 'Závěr', b: String.raw`Funkce $\exp$ je spojitá v bodě $0$, proto
$$\lim_{x\to4+}\left(\frac{1}{x-\sqrt x}-\frac1{x-2}\right)^{\sin(\sqrt x-2)}=e^0=1.$$` },
  ],
  scoring: '1 b přepis na exp, 1 b „počítáme limitu exponentu“, 1 b rozšíření sinem, 2 b úprava rozdílu zlomků, 1 b rozklad logaritmu, 1 b aritmetika limit, 2 b VOLSF pro sin y/y, 3 b (√x−2)ln(√x−2) → 0, 1 b spojitost ln, 1 b spojitost exp, 1 b výsledek.',
  graphs: [{
    title: 'Graf funkce pro $x>4$',
    x: [3.9, 12], y: [0, 1.2],
    fns: [{ f: x => x > 4 ? Math.pow(1 / (x - Math.sqrt(x)) - 1 / (x - 2), sin(Math.sqrt(x) - 2)) : NaN, label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    points: [{ x: 4, y: 1, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=\operatorname{sgn}(\ln x)\,\frac{x-1}{e^{x^2}+1}.$$`,
  answer: String.raw`$D_g=(0,\infty)$, $g$ je spojitá na celém $D_g$. $g'(x)=\dfrac{e^{x^2}+1-2x(x-1)e^{x^2}}{(e^{x^2}+1)^2}$ pro $x>1$, $g'(x)=-\dfrac{e^{x^2}+1-2x(x-1)e^{x^2}}{(e^{x^2}+1)^2}$ pro $0< x<1$; $g'_+(1)=\frac1{e+1}$, $g'_-(1)=-\frac1{e+1}$, $g'(1)$ neexistuje.`,
  hint: String.raw`$\operatorname{sgn}(\ln x)$ je $1$ pro $x>1$, $0$ pro $x=1$ a $-1$ pro $0< x<1$. Funkci rozepište po částech; v bodě $1$ použijte větu o limitě derivace.`,
  tags: ['signum', 'funkce po částech', 'věta o limitě derivace', 'jednostranné derivace'],
  steps: [
    { t: 'Definiční obor a rozepsání', b: String.raw`$\ln x$ je definován pro $x>0$, tedy $D_g=(0,\infty)$. Protože $\ln x>0\iff x>1$ a $\ln x=0\iff x=1$:
$$g(x)=\begin{cases}\dfrac{x-1}{e^{x^2}+1}, & x>1,\\[2mm] 0, & x=1,\\[1mm] -\dfrac{x-1}{e^{x^2}+1}, & 0< x<1.\end{cases}$$
(Tedy $g(x)=\dfrac{|x-1|}{e^{x^2}+1}$.)` },
    { t: 'Spojitost', b: String.raw`Na $(0,1)$ a $(1,\infty)$ je $g$ podíl spojitých funkcí s nenulovým jmenovatelem, tedy spojitá.
V bodě $1$: $g(1)=0$ a z aritmetiky limit a spojitosti
$$\lim_{x\to1^+}g(x)=\frac{0}{e+1}=0,\qquad \lim_{x\to1^-}g(x)=-\frac{0}{e+1}=0.$$
Obě jednostranné limity jsou rovny $g(1)$, tedy <b>$g$ je spojitá v $1$, a tedy na celém $D_g=(0,\infty)$</b>.` },
    { t: 'Derivace mimo bod 1', b: String.raw`Podle vzorce pro derivaci podílu:
$$g'(x)=\frac{e^{x^2}+1-(x-1)e^{x^2}\cdot2x}{(e^{x^2}+1)^2}\quad (x>1),\qquad g'(x)=-\frac{e^{x^2}+1-(x-1)e^{x^2}\cdot2x}{(e^{x^2}+1)^2}\quad(0< x<1).$$` },
    { t: 'Jednostranné derivace v bodě 1', b: String.raw`$g$ je v $1$ spojitá, můžeme tedy použít <b>větu o limitě derivace</b> (VLD): $g'_\pm(1)=\lim_{x\to1^\pm}g'(x)$, pokud limita vpravo existuje. Ze spojitosti výrazů:
$$g'_+(1)=\lim_{x\to1^+}\frac{e^{x^2}+1-2x(x-1)e^{x^2}}{(e^{x^2}+1)^2}=\frac{e+1-0}{(e+1)^2}=\frac1{e+1},$$
$$g'_-(1)=\lim_{x\to1^-}\left(-\frac{e^{x^2}+1-2x(x-1)e^{x^2}}{(e^{x^2}+1)^2}\right)=-\frac1{e+1}.$$` },
    { t: 'Závěr', b: String.raw`$g'_+(1)\neq g'_-(1)$, proto <b>$g'(1)$ neexistuje</b> (graf má v bodě $1$ „hrot“ jako $|x-1|$). Jinde na $D_g$ je derivace dána vzorci výše.` },
  ],
  scoring: '1 b spojitost na (0,1), (1,∞), 1 b g(1), 1+1 b jednostranné limity, 1 b spojitost v 1, 1+1 b derivace mimo 1, 1+1 b jednostranné derivace v 1, 1 b neexistence g′(1).',
  graphs: [{
    title: 'Graf $g(x)=\\operatorname{sgn}(\\ln x)\\frac{x-1}{e^{x^2}+1}$',
    x: [0, 2.5], y: [-0.05, 0.25],
    fns: [{ f: x => x > 0 ? sgn(ln(x)) * (x - 1) / (exp(x * x) + 1) : NaN, label: '$g(x)$', plain: 'g' }],
    points: [{ x: 1, y: 0, label: 'hrot, $g\'(1)$ neex.' }],
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac x3+\operatorname{arctg}\frac{2}{x-2}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{2\}$; rostoucí na $(-\infty,2-\sqrt2]$ a $[2+\sqrt2,\infty)$, klesající na $[2-\sqrt2,2)$ a $(2,2+\sqrt2]$; lok. maximum $f(2-\sqrt2)=\frac{2-\sqrt2}3-\operatorname{arctg}\sqrt2\approx-0{,}760$, lok. minimum $f(2+\sqrt2)=\frac{2+\sqrt2}3+\operatorname{arctg}\sqrt2\approx2{,}093$. Konkávní na $(-\infty,2)$, konvexní na $(2,\infty)$, bez inflexe. Asymptota $y=\frac x3$ v $\pm\infty$, svislá asymptota není (skok v $2$). $H_f=(-\infty,f(2-\sqrt2)]\cup[f(2+\sqrt2),\infty)$.`,
  hint: String.raw`V bodě $2$ má $f$ jen skok (arctg je omezená), takže tam není svislá asymptota. Derivace vyjde $f'(x)=\frac13-\frac{2}{(x-2)^2+4}$.`,
  tags: ['průběh', 'arctg', 'šikmá asymptota', 'skok'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R\setminus\{2\}$, na $D_f$ je $f$ spojitá (součet a složení spojitých funkcí). Funkce není sudá, lichá ani periodická (např. $D_f$ není symetrický podle $0$).` },
    { t: '2. Limity v krajních bodech', b: String.raw`Protože $|\operatorname{arctg}|<\frac\pi2$ je omezená a $\frac x3\to\pm\infty$:
$$\lim_{x\to+\infty}f(x)=+\infty,\qquad\lim_{x\to-\infty}f(x)=-\infty.$$
V bodě $2$: $\frac2{x-2}\to\pm\infty$ pro $x\to2^\pm$, a díky spojitosti arctg a VOLSF ($\lim_{y\to\pm\infty}\operatorname{arctg}y=\pm\frac\pi2$):
$$\lim_{x\to2^-}f(x)=\frac23-\frac\pi2\approx-0{,}904,\qquad \lim_{x\to2^+}f(x)=\frac23+\frac\pi2\approx2{,}237.$$
V bodě $2$ je tedy skok, svislá asymptota tam není.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\neq2$:
$$f'(x)=\frac13+\frac{1}{1+\left(\frac{2}{x-2}\right)^2}\cdot\frac{-2}{(x-2)^2}=\frac13-\frac{2}{(x-2)^2+4}=\frac{(x-2)^2-2}{3\big((x-2)^2+4\big)}.$$
$f'(x)>0\iff(x-2)^2>2\iff|x-2|>\sqrt2$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,2-\sqrt2)$</th><th>$(2-\sqrt2,2)$</th><th>$(2,2+\sqrt2)$</th><th>$(2+\sqrt2,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
V $2-\sqrt2$ je <b>lokální maximum</b> $f(2-\sqrt2)=\frac{2-\sqrt2}3+\operatorname{arctg}(-\sqrt2)\approx-0{,}760$, v $2+\sqrt2$ <b>lokální minimum</b> $f(2+\sqrt2)=\frac{2+\sqrt2}3+\operatorname{arctg}\sqrt2\approx2{,}093$. Globální extrémy nejsou (limity $\pm\infty$).` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`Derivujeme $f'(x)=\frac13-2\big((x-2)^2+4\big)^{-1}$:
$$f''(x)=\frac{4(x-2)}{\big((x-2)^2+4\big)^2}.$$
$f''<0$ na $(-\infty,2)$ – <b>konkávní</b>; $f''>0$ na $(2,\infty)$ – <b>konvexní</b>. Inflexní bod není ($2\notin D_f$).` },
    { t: '5. Asymptoty', b: String.raw`$$\lim_{x\to\pm\infty}\frac{f(x)}x=\frac13+\lim_{x\to\pm\infty}\frac{\operatorname{arctg}\frac2{x-2}}{x}=\frac13,\qquad\lim_{x\to\pm\infty}\left(f(x)-\frac x3\right)=\lim\operatorname{arctg}\frac{2}{x-2}=\operatorname{arctg}0=0$$
(spojitost arctg v $0$). Asymptota v $\pm\infty$: <b>$y=\frac x3$</b>. Svislá asymptota neexistuje (jednostranné limity v $2$ jsou vlastní).` },
    { t: '6. Obor hodnot', b: String.raw`Na $(-\infty,2)$: $f$ roste z $-\infty$ do $f(2-\sqrt2)$, pak klesá k $\frac23-\frac\pi2>-\infty$; ze spojitosti (Darboux) dostaneme $(-\infty,f(2-\sqrt2)]$.
Na $(2,\infty)$: klesá z $\frac23+\frac\pi2$ do $f(2+\sqrt2)$, pak roste do $+\infty$: hodnoty $[f(2+\sqrt2),\infty)$.
$$H_f=\left(-\infty,\tfrac{2-\sqrt2}3-\operatorname{arctg}\sqrt2\right]\cup\left[\tfrac{2+\sqrt2}3+\operatorname{arctg}\sqrt2,\infty\right).$$` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  scoring: '1 b D_f, spojitost, symetrie, 2 b limity, 1 b f′, 2 b monotonie, 1 b extrémy, 1 b f″, 2 b konvexita, 1 b asymptota, 1 b H_f, 3 b graf.',
  graphs: [{
    title: 'Graf $f(x)=\\frac x3+\\operatorname{arctg}\\frac2{x-2}$',
    x: [-6, 10], y: [-3, 4.5],
    fns: [{ f: x => x / 3 + arctg(2 / (x - 2)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 1 / 3, q: 0 }],
    points: [
      { x: 2 - Math.SQRT2, y: (2 - Math.SQRT2) / 3 - arctg(Math.SQRT2), label: 'lok. max' },
      { x: 2 + Math.SQRT2, y: (2 + Math.SQRT2) / 3 + arctg(Math.SQRT2), label: 'lok. min' },
      { x: 2, y: 2 / 3 - PI / 2, open: true },
      { x: 2, y: 2 / 3 + PI / 2, open: true },
    ],
  }],
},
]);
