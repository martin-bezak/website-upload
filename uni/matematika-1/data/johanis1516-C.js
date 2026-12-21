addSource({
  id: 'johanis1516-C',
  name: 'Johanis – ZS 2015/16, písemka C',
  lecturer: 'Johanis',
  year: '2015/16',
  file: '1_2015_2016_Johanis_zkouskove_pisemky_pisemkaC.pdf',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\left[\sqrt[n]{n^{2n}+n!}\,\right]\left(\left(3+\frac1n\right)^{14}-\left(9+\frac6n\right)^{7}\right).$$
(Výraz $[z]$ značí celou část čísla $z\in\mathbb R$.)`,
  answer: String.raw`$7\cdot3^{12}=3\,720\,087$`,
  hint: String.raw`Ukažte, že $\left[\sqrt[n]{n^{2n}+n!}\right]=n^2$ pro $n\ge2$ (odhad $n^{2n}+n!<(n^2+1)^n$). Dále $(3+\frac1n)^{14}=(9+\frac6n+\frac1{n^2})^7$ a použijte $a^7-b^7=(a-b)(a^6+a^5b+\dots+b^6)$.`,
  tags: ['celá část', 'odhady', 'a^k − b^k', 'aritmetika limit'],
  steps: [
    { t: 'Celá část odmocniny', b: String.raw`Zřejmě $\sqrt[n]{n^{2n}+n!}\ge\sqrt[n]{n^{2n}}=n^2$. Horní odhad: z binomické věty
$$(n^2+1)^n\ge n^{2n}+n\cdot n^{2n-2}=n^{2n}+n^{2n-1}>n^{2n}+n!\quad(n\ge2),$$
protože $n!\le n^n< n^{2n-1}$ pro $n\ge2$. Tedy $n^2\le\sqrt[n]{n^{2n}+n!}< n^2+1$, a proto
$$\left[\sqrt[n]{n^{2n}+n!}\right]=n^2\qquad\text{pro }n\ge2.$$
(Limita nezávisí na konečně mnoha členech, takže $n=1$ nevadí.)` },
    { t: 'Úprava rozdílu mocnin', b: String.raw`$\left(3+\frac1n\right)^{14}=\left(\left(3+\frac1n\right)^2\right)^7=\left(9+\frac6n+\frac1{n^2}\right)^7$. Označme $a_n=9+\frac6n+\frac1{n^2}$, $b_n=9+\frac6n$; pak $a_n-b_n=\frac1{n^2}$ a
$$a_n^7-b_n^7=(a_n-b_n)\sum_{i=0}^{6}a_n^{6-i}b_n^{i}=\frac1{n^2}\sum_{i=0}^{6}a_n^{6-i}b_n^{i}.$$
Bez této úpravy bychom měli typ „$\infty\cdot0$“.` },
    { t: 'Dosazení a limita', b: String.raw`Pro $n\ge2$ je celý výraz roven
$$n^2\cdot\frac1{n^2}\sum_{i=0}^{6}a_n^{6-i}b_n^{i}=\sum_{i=0}^{6}a_n^{6-i}b_n^{i}.$$
Protože $a_n\to9$ a $b_n\to9$, podle aritmetiky limit (součet pevného počtu sedmi členů) $\sum_{i=0}^6a_n^{6-i}b_n^i\to7\cdot9^6$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left[\sqrt[n]{n^{2n}+n!}\right]\left(\left(3+\tfrac1n\right)^{14}-\left(9+\tfrac6n\right)^7\right)=7\cdot9^6=7\cdot3^{12}=3\,720\,087.$$` },
  ],
  graphs: [{
    title: 'Členy $a_n/3^{12}$ (limita $7$)',
    x: [0, 151], y: [6.5, 9],
    seq: { a: n => { let lf = 0; for (let k = 2; k <= n; k++) lf += Math.log(k);
      const fl = floor(n * n * Math.pow(1 + Math.exp(lf - 2 * n * Math.log(n)), 1 / n));
      const a = 9 + 6 / n + 1 / (n * n), b = 9 + 6 / n; let s = 0; for (let i = 0; i <= 6; i++) s += Math.pow(a, 6 - i) * Math.pow(b, i);
      return fl * s / (n * n) / Math.pow(3, 12); }, from: 1, to: 150, label: '$a_n/3^{12}$' },
    hlines: [{ y: 7, label: 'L / 3^12 = 7' }],
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Nalezněte hodnoty parametru $\alpha\in\mathbb R$, pro které je následující funkce spojitá v bodě $0$:
$$f(x)=\left(\sqrt{\cos x}\right)^{\frac{\alpha}{x\sin x}}\quad\text{pro }x\in\left(-\tfrac\pi2,\tfrac\pi2\right)\setminus\{0\},\qquad f(0)=\sqrt e.$$
Řádně odůvodněte jednotlivé kroky výpočtu.`,
  answer: String.raw`$\alpha=-2$ (pro každé $\alpha$ je $\lim_{x\to0}f(x)=e^{-\alpha/4}$).`,
  hint: String.raw`Spočtěte $\lim_{x\to0}f(x)$ v závislosti na $\alpha$ přes $\exp\left(\frac{\alpha\log\cos x}{2x\sin x}\right)$ a porovnejte s $\sqrt e$.`,
  tags: ['typ 1^∞', 'parametr', 'spojitost', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Co je třeba ověřit', b: String.raw`$f$ je spojitá v $0$ právě když $\lim_{x\to0}f(x)=f(0)=\sqrt e$. Pro $x\in(-\frac\pi2,\frac\pi2)\setminus\{0\}$ je $\cos x>0$ a $x\sin x>0$, tedy
$$f(x)=\exp\left(\frac{\alpha}{x\sin x}\cdot\frac12\log\cos x\right)=\exp\left(\frac\alpha2\cdot\frac{\log\cos x}{x\sin x}\right).$$
Pro $\alpha\neq0$ jde o typ $1^\infty$.` },
    { t: 'Limita exponentu', b: String.raw`Pro $x\in(-\frac\pi2,\frac\pi2)\setminus\{0\}$ je $\cos x\neq1$, proto
$$\frac{\log\cos x}{x\sin x}=\frac{\log\cos x}{\cos x-1}\cdot\frac{\cos x-1}{x^2}\cdot\frac{x}{\sin x}\to1\cdot\left(-\frac12\right)\cdot1=-\frac12.$$
První limita podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$, vnitřní $y=\cos x\to1$, $y\neq1$ na prstencovém okolí. Další dvě jsou známé limity.` },
    { t: 'Limita funkce', b: String.raw`Exponent má limitu $\frac\alpha2\cdot\left(-\frac12\right)=-\frac\alpha4$, a protože $\exp$ je spojitá,
$$\lim_{x\to0}f(x)=e^{-\alpha/4}.$$` },
    { t: 'Podmínka spojitosti', b: String.raw`$e^{-\alpha/4}=\sqrt e=e^{1/2}$. Exponenciála je prostá, tedy $-\frac\alpha4=\frac12$, tj.
$$\alpha=-2.$$
Pro jiná $\alpha$ má $f$ v $0$ odstranitelnou nespojitost.` },
  ],
  graphs: [{
    title: 'Graf $f$ pro $\\alpha=-2$ (plně) a $\\alpha=2$ (čárkovaně)',
    x: [-1.5, 1.5], y: [0, 2],
    fns: [
      { f: x => Math.pow(sqrt(cos(x)), -2 / (x * sin(x))), label: '$\\alpha=-2$', plain: 'alfa=-2' },
      { f: x => Math.pow(sqrt(cos(x)), 2 / (x * sin(x))), label: '$\\alpha=2$', plain: 'alfa=2', dash: true },
    ],
    hlines: [{ y: Math.sqrt(Math.E), label: '√e' }],
    points: [{ x: 0, y: Math.sqrt(Math.E), label: 'f(0)=√e' }, { x: 0, y: Math.exp(-0.5), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 2,
  task: String.raw`Na intervalu $\left(-\frac\pi2,\frac\pi2\right)$ vyšetřete spojitost a derivaci funkce
$$f(x)=(\cos x)^{\max\{1,\,x^3-x+1\}}.$$`,
  answer: String.raw`$f$ je spojitá na $\left(-\frac\pi2,\frac\pi2\right)$.
$$f'(x)=\begin{cases}-\sin x, & x\in(-\frac\pi2,-1)\cup(0,1),\\ (\cos x)^{x^3-x+1}\big((3x^2-1)\log\cos x-(x^3-x+1)\operatorname{tg}x\big), & x\in(-1,0)\cup(1,\frac\pi2);\end{cases}$$
$f'_-(-1)=\sin1$, $f'_+(-1)=\sin1+2\cos1\log\cos1$, $f'(0)=0$, $f'_-(1)=-\sin1$, $f'_+(1)=-\sin1+2\cos1\log\cos1$.`,
  hint: String.raw`Zjistěte, kde $x^3-x+1\ge1$, tj. kde $x^3-x=x(x-1)(x+1)\ge0$. V bodech $-1,0,1$ použijte větu o limitě derivace (funkce je spojitá).`,
  tags: ['maximum', 'jednostranné derivace', 'věta o limitě derivace', 'f^g'],
  steps: [
    { t: 'Rozepsání maxima', b: String.raw`$x^3-x+1\ge1\iff x(x-1)(x+1)\ge0\iff x\in[-1,0]\cup[1,\infty)$. Na $\left(-\frac\pi2,\frac\pi2\right)$ (pozor, $\frac\pi2>1$) tedy
$$f(x)=\begin{cases}\cos x, & x\in(-\frac\pi2,-1]\cup[0,1],\\ (\cos x)^{x^3-x+1}=e^{(x^3-x+1)\log\cos x}, & x\in[-1,0]\cup[1,\frac\pi2).\end{cases}$$
(V bodech $-1,0,1$ se obě vyjádření shodují.)` },
    { t: 'Spojitost', b: String.raw`$\cos x>0$ na $\left(-\frac\pi2,\frac\pi2\right)$, funkce $\max\{1,x^3-x+1\}$ je spojitá (maximum spojitých funkcí) a $f=\exp\big(\max\{\dots\}\cdot\log\cos x\big)$ je složením spojitých funkcí. <b>$f$ je spojitá na celém intervalu.</b>` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`Na $(-\frac\pi2,-1)\cup(0,1)$: $f'(x)=-\sin x$.<br>
Na $(-1,0)\cup(1,\frac\pi2)$ derivujeme $e^{(x^3-x+1)\log\cos x}$:
$$f'(x)=(\cos x)^{x^3-x+1}\left((3x^2-1)\log\cos x+(x^3-x+1)\cdot\frac{-\sin x}{\cos x}\right)=(\cos x)^{x^3-x+1}\big((3x^2-1)\log\cos x-(x^3-x+1)\operatorname{tg}x\big).$$` },
    { t: 'Jednostranné derivace v −1, 0, 1', b: String.raw`$f$ je spojitá a vzorce pro $f'$ mají v těchto bodech jednostranné limity, proto podle <b>věty o limitě derivace</b> $f'_\pm(a)=\lim_{x\to a\pm}f'(x)$. V bodech $-1,0,1$ je $x^3-x+1=1$:
<ul>
<li>$f'_-(-1)=-\sin(-1)=\sin1$, $\;f'_+(-1)=\cos1\cdot\big(2\log\cos1-\operatorname{tg}(-1)\big)=2\cos1\log\cos1+\sin1$.</li>
<li>$f'_-(0)=1\cdot\big(-1\cdot\log1-1\cdot0\big)=0$, $\;f'_+(0)=-\sin0=0$, tedy $f'(0)=0$.</li>
<li>$f'_-(1)=-\sin1$, $\;f'_+(1)=\cos1\cdot\big(2\log\cos1-\operatorname{tg}1\big)=2\cos1\log\cos1-\sin1$.</li>
</ul>
Protože $\log\cos1\neq0$, v $\pm1$ derivace neexistuje (graf má zlom).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(\\cos x)^{\\max\\{1,x^3-x+1\\}}$ a funkce $\\cos x$',
    x: [-1.57, 1.57], y: [0, 1.1],
    fns: [
      { f: x => Math.pow(cos(x), max(1, x ** 3 - x + 1)), label: '$f(x)$', plain: 'f' },
      { f: x => cos(x), label: '$\\cos x$', plain: 'cos x', dash: true },
    ],
    points: [{ x: -1, y: Math.cos(1), label: 'zlom' }, { x: 0, y: 1 }, { x: 1, y: Math.cos(1), label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 22, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt[3]{\frac{x^2}{x+1}}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{-1\}$, $f$ spojitá na $D_f$, $\lim_{x\to-\infty}f=-\infty$, $\lim_{x\to+\infty}f=+\infty$, $\lim_{x\to-1-}f=-\infty$, $\lim_{x\to-1+}f=+\infty$, $f'_-(0)=-\infty$, $f'_+(0)=+\infty$. Rostoucí na $(-\infty,-2]$ a $[0,\infty)$, klesající na $[-2,-1)$ a $(-1,0]$; v $0$ ostré lokální minimum $f(0)=0$, v $-2$ ostré lokální maximum $f(-2)=-\sqrt[3]4$, globální extrémy neexistují. Ryze konvexní na $(-\infty,-2-\sqrt3)$ a $(-1,-2+\sqrt3)$, ryze konkávní na $(-2-\sqrt3,-1)$, $(-2+\sqrt3,0)$, $(0,\infty)$; inflexní body $-2\pm\sqrt3$. Svislá asymptota $x=-1$, v $\pm\infty$ asymptoty neexistují. $H_f=(-\infty,-\sqrt[3]4]\cup[0,\infty)$.`,
  hint: String.raw`Derivujte $u^{1/3}$ s $u=\frac{x^2}{x+1}$; v bodě $0$ (kde $u=0$) spočtěte jednostranné derivace jako limity $f'$. Znaménko $\sqrt[3]{\cdot}$ je znaménko argumentu.`,
  tags: ['průběh', 'třetí odmocnina', 'nevlastní derivace', 'hrot'],
  steps: [
    { t: '1. Definiční obor, spojitost, znaménko', b: String.raw`$D_f=\mathbb R\setminus\{-1\}$, $f$ je na $D_f$ spojitá (třetí odmocnina je definovaná a spojitá na $\mathbb R$). Není sudá, lichá ani periodická. $f(0)=0$, $f<0$ pro $x<-1$, $f>0$ pro $x>-1$, $x\neq0$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`
$$\lim_{x\to\pm\infty}\frac{x^2}{x+1}=\pm\infty\ \Rightarrow\ \lim_{x\to\pm\infty}f(x)=\pm\infty,$$
$$\lim_{x\to-1-}\frac{x^2}{x+1}=\frac{1}{0^-}=-\infty,\quad\lim_{x\to-1+}\frac{x^2}{x+1}=+\infty\ \Rightarrow\ \lim_{x\to-1\pm}f(x)=\pm\infty$$
(spojitost $\sqrt[3]{\cdot}$ a $\lim_{y\to\pm\infty}\sqrt[3]y=\pm\infty$). Globální extrémy tedy neexistují.` },
    { t: '3. První derivace, monotonie', b: String.raw`Pro $x\notin\{-1,0\}$ je $u=\frac{x^2}{x+1}\neq0$ a $u'=\frac{x(x+2)}{(x+1)^2}$, tedy
$$f'(x)=\frac{u'}{3\sqrt[3]{u^2}}=\frac{x(x+2)}{(x+1)^2}\cdot\frac{\sqrt[3]{(x+1)^2}}{3\sqrt[3]{x^4}}=\frac{x+2}{3\sqrt[3]{x}\,\sqrt[3]{(x+1)^4}}.$$
$\sqrt[3]{(x+1)^4}>0$, znaménko $f'$ je znaménko $\frac{x+2}{x}$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2)$</th><th>$(-2,-1)$</th><th>$(-1,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>klesá</td><td>roste</td></tr></table>
Ostré lokální maximum v $-2$: $f(-2)=\sqrt[3]{-4}=-\sqrt[3]4$; ostré lokální minimum v $0$: $f(0)=0$.` },
    { t: '4. Derivace v bodě 0', b: String.raw`$f$ je v $0$ spojitá, proto podle věty o limitě derivace
$$f'_\pm(0)=\lim_{x\to0\pm}\frac{x+2}{3\sqrt[3]x\sqrt[3]{(x+1)^4}}=\frac{2}{0^\pm}=\pm\infty.$$
Graf má v $0$ hrot se svislou tečnou.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Derivováním $f'(x)=\frac13(x+2)x^{-1/3}(x+1)^{-4/3}$ (reálné třetí odmocniny) a úpravou:
$$f''(x)=-\frac{2(x^2+4x+1)}{9\sqrt[3]{x^4}\,(x+1)^2\sqrt[3]{x+1}}.$$
Znaménko je $-\operatorname{sgn}(x^2+4x+1)\cdot\operatorname{sgn}(x+1)$; kořeny $x^2+4x+1$ jsou $-2\pm\sqrt3\approx-3{,}73;\,-0{,}27$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2-\sqrt3)$</th><th>$(-2-\sqrt3,-1)$</th><th>$(-1,-2+\sqrt3)$</th><th>$(-2+\sqrt3,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konkávní</td></tr></table>
Inflexní body: $-2-\sqrt3$ a $-2+\sqrt3$.` },
    { t: '6. Asymptoty', b: String.raw`$x=-1$ je svislá asymptota. V $\pm\infty$: $\frac{f(x)}{x}=\sqrt[3]{\frac{x^2}{x^3(x+1)}}=\sqrt[3]{\frac{1}{x(x+1)}}\to0$, ale $\lim f(x)=\pm\infty$, takže $q$ by bylo nekonečné – asymptoty v $\pm\infty$ neexistují.` },
    { t: '7. Obor hodnot', b: String.raw`Na $(-1,\infty)$ je $f$ spojitá a nabývá hodnot $0$ až $+\infty$; na $(-\infty,-1)$ nabývá hodnot $(-\infty,-\sqrt[3]4]$. Tedy $H_f=(-\infty,-\sqrt[3]4]\cup[0,\infty)$.` },
    { t: '8. Graf', b: 'Viz graf níže.' },
  ],
  note: 'Oficiální výsledek neuvádí obor hodnot; doplněno $H_f=(-\\infty,-\\sqrt[3]4]\\cup[0,\\infty)$.',
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{x^2/(x+1)}$',
    x: [-8, 5], y: [-5, 4],
    fns: [{ f: x => cbrt(x * x / (x + 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: -1 }],
    points: [
      { x: -2, y: -cbrt(4), label: 'lok. max' },
      { x: 0, y: 0, label: 'lok. min (hrot)' },
      { x: -2 - Math.sqrt(3), y: cbrt((2 + Math.sqrt(3)) ** 2 / (-1 - Math.sqrt(3))), label: 'inflexe' },
      { x: -2 + Math.sqrt(3), y: cbrt((2 - Math.sqrt(3)) ** 2 / (-1 + Math.sqrt(3))), label: 'inflexe' },
    ],
  }],
},
]);
