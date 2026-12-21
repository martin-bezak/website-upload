addSource({
  id: 'fsv0506-D',
  name: 'Písemná zkouška FSV – ZS 2005/06, varianta D (13. 2. 2006)',
  lecturer: 'FSV 2005/06',
  year: '2005/06',
  file: 'm1_05_06_2.pdf',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti
$$\lim_{n\to\infty}\left(\frac{\log n}{\log(n+1)}\right)^{n\log n}.$$`,
  answer: String.raw`$\dfrac1e$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp\left(n\log n\cdot\log\frac{\log n}{\log(n+1)}\right)$ a využijte $\log(n+1)=\log n+\log\left(1+\frac1n\right)$.`,
  tags: ['typ 1^∞', 'Heineho věta', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $n\ge2$ je základ kladný a
$$\left(\frac{\log n}{\log(n+1)}\right)^{n\log n}=\exp\left(n\log n\cdot\log\frac{\log n}{\log(n+1)}\right).$$
Základ jde k $1$ (viz níže) a exponent $n\log n\to\infty$: typ $1^\infty$.` },
    { t: 'Úprava základu', b: String.raw`$\log(n+1)=\log n+\log\left(1+\frac1n\right)$, tedy
$$\frac{\log n}{\log(n+1)}=1-\frac{\log\left(1+\frac1n\right)}{\log(n+1)}=1-w_n,\qquad w_n=\frac{\log\left(1+\frac1n\right)}{\log(n+1)}.$$
Platí $w_n>0$ a $w_n\to0$ (čitatel $\to0$, jmenovatel $\to\infty$).` },
    { t: 'Rozklad exponentu', b: String.raw`$$n\log n\cdot\log(1-w_n)=\frac{\log(1-w_n)}{-w_n}\cdot\left(-n\log n\cdot w_n\right)=\frac{\log(1-w_n)}{-w_n}\cdot\left(-\,n\log\left(1+\tfrac1n\right)\right)\cdot\frac{\log n}{\log(n+1)}.$$
<ul>
<li>$\frac{\log(1-w_n)}{-w_n}\to1$ – Heineho věta a známá limita $\frac{\log(1+y)}{y}\to1$ ($-w_n\to0$, $-w_n\ne0$).</li>
<li>$n\log\left(1+\frac1n\right)=\frac{\log(1+1/n)}{1/n}\to1$ – totéž s $y=\frac1n$.</li>
<li>$\frac{\log n}{\log(n+1)}=1-w_n\to1$.</li>
</ul>
Exponent tedy jde k $1\cdot(-1)\cdot1=-1$.` },
    { t: 'Závěr', b: String.raw`Exponenciála je spojitá v $-1$, proto (Heine)
$$\lim_{n\to\infty}\left(\frac{\log n}{\log(n+1)}\right)^{n\log n}=e^{-1}=\frac1e.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1/e$',
    x: [0, 201], y: [0.33, 0.55],
    seq: { a: n => Math.pow(Math.log(n) / Math.log(n + 1), n * Math.log(n)), from: 2, to: 200, label: '$a_n$' },
    hlines: [{ y: 1 / E, label: 'L = 1/e' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu funkce
$$\lim_{x\to0}\frac{\arcsin x-\operatorname{arctg}x}{e^x-\cos x-x-x^2}.$$`,
  answer: String.raw`$3$`,
  hint: String.raw`Taylorovy polynomy do řádu $3$: v čitateli i ve jmenovateli se nižší řády odečtou a zůstanou členy s $x^3$.`,
  tags: ['Taylorův polynom', 'o-notace'],
  steps: [
    { t: 'Typ limity', b: String.raw`Čitatel $\to0$, jmenovatel $\to1-1-0-0=0$: typ $\frac00$. Členy prvního i druhého řádu se odečtou, je třeba rozvoj do řádu $3$.` },
    { t: 'Taylorovy rozvoje', b: String.raw`Pro $x\to0$:
$$\arcsin x=x+\tfrac{x^3}6+o(x^3),\qquad \operatorname{arctg}x=x-\tfrac{x^3}3+o(x^3),$$
$$e^x=1+x+\tfrac{x^2}2+\tfrac{x^3}6+o(x^3),\qquad \cos x=1-\tfrac{x^2}2+o(x^3).$$
Tedy
$$\arcsin x-\operatorname{arctg}x=\tfrac{x^3}2+o(x^3),\qquad e^x-\cos x-x-x^2=\left(\tfrac12+\tfrac12-1\right)x^2+\tfrac{x^3}6+o(x^3)=\tfrac{x^3}6+o(x^3).$$` },
    { t: 'Závěr', b: String.raw`Po vydělení $x^3$:
$$\lim_{x\to0}\frac{\frac12+\frac{o(x^3)}{x^3}}{\frac16+\frac{o(x^3)}{x^3}}=\frac{1/2}{1/6}=3.$$` },
  ],
  graphs: [{
    title: 'Graf zlomku v okolí nuly',
    x: [-0.95, 0.95], y: [2, 4],
    fns: [{ f: x => (arcsin(x) - arctg(x)) / (exp(x) - cos(x) - x - x * x), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 3, label: 'L = 3' }],
    points: [{ x: 0, y: 3, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\sin\left(\frac\pi2\max\{x,x^2\}\right)$$
ve všech bodech, kde existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$. $f'(x)=\pi x\cos\left(\frac\pi2x^2\right)$ na $(-\infty,0)\cup(1,\infty)$, $f'(x)=\frac\pi2\cos\left(\frac\pi2x\right)$ na $(0,1)$; $f'_-(0)=0$, $f'_+(0)=\frac\pi2$, $f'(1)=0$.`,
  hint: String.raw`$\max\{x,x^2\}=x$ přesně na $[0,1]$. Problémové body jsou $0$ a $1$ – použijte větu o limitě derivace.`,
  tags: ['maximum', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`$x\ge x^2\iff x(1-x)\ge0\iff x\in[0,1]$. Proto
$$f(x)=\begin{cases}\sin\left(\frac\pi2x^2\right), & x\in(-\infty,0]\cup[1,\infty),\\ \sin\left(\frac\pi2x\right), & x\in[0,1].\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`$\max\{x,x^2\}=\frac{x+x^2+|x-x^2|}2$ je spojitá, $\sin$ také, proto je $f$ jako složení <b>spojitá na celém $\mathbb R$</b>.` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`$$f'(x)=\begin{cases}\pi x\cos\left(\frac\pi2x^2\right), & x\in(-\infty,0)\cup(1,\infty),\\ \frac\pi2\cos\left(\frac\pi2x\right), & x\in(0,1).\end{cases}$$` },
    { t: 'Body $0$ a $1$', b: String.raw`$f$ je spojitá, takže jednostranné derivace jsou jednostrannými limitami $f'$ (věta o limitě derivace):
<ul>
<li>$x=0$: $f'_-(0)=\lim_{x\to0^-}\pi x\cos\left(\frac\pi2x^2\right)=0$, $\;f'_+(0)=\lim_{x\to0^+}\frac\pi2\cos\left(\frac\pi2x\right)=\frac\pi2$. Derivace v $0$ neexistuje.</li>
<li>$x=1$: $f'_-(1)=\frac\pi2\cos\frac\pi2=0$, $\;f'_+(1)=\pi\cos\frac\pi2=0$. Tedy $f'(1)=0$.</li>
</ul>` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sin(\\frac\\pi2\\max\\{x,x^2\\})$ a $f\'$',
    x: [-1.8, 1.8], y: [-2.5, 2.5],
    fns: [
      { f: x => sin(PI / 2 * max(x, x * x)), label: '$f(x)$', plain: 'f' },
      { f: x => (x > 0 && x < 1 ? PI / 2 * cos(PI / 2 * x) : PI * x * cos(PI / 2 * x * x)), label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [{ x: 0, y: 0, label: 'zlom' }, { x: 1, y: 1, label: "f'(1)=0" }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce definované předpisem
$$f(x)=|x^2-1|\,e^{-x^2/2}.$$`,
  answer: String.raw`$D_f=\mathbb R$, spojitá, sudá, $f\ge0$, nulové body $\pm1$. Roste na $(-\infty,-\sqrt3]$, $[-1,0]$, $[1,\sqrt3]$, klesá na $[-\sqrt3,-1]$, $[0,1]$, $[\sqrt3,\infty)$. Globální maximum $f(0)=1$, lokální maxima $f(\pm\sqrt3)=2e^{-3/2}\approx0{,}446$, globální minima $f(\pm1)=0$; $f'_\pm(1)=\pm2e^{-1/2}$, $f'_\pm(-1)=\pm2e^{-1/2}$. Konkávní na $[0,x_1]$, $[1,x_2]$, konvexní na $[x_1,1]$, $[x_2,\infty)$ (a symetricky), kde $x_1=\sqrt{3-\sqrt6}$, $x_2=\sqrt{3+\sqrt6}$; inflexe $\pm x_1,\pm x_2$. Asymptota $y=0$ v $\pm\infty$, $H_f=[0,1]$.`,
  hint: String.raw`Funkce je sudá. Pracujte s $g(x)=(x^2-1)e^{-x^2/2}$: $f=g$ pro $|x|\ge1$ a $f=-g$ pro $|x|<1$. V bodech $\pm1$ spočtěte jednostranné derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'exponenciála', 'jednostranné derivace'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá, <b>sudá</b>, nezáporná a $f(x)=0\iff x=\pm1$. Označme $g(x)=(x^2-1)e^{-x^2/2}$; pak $f=g$ pro $|x|\ge1$ a $f=-g$ pro $|x|<1$.` },
    { t: '2. Limity', b: String.raw`$\lim_{x\to\pm\infty}(x^2-1)e^{-x^2/2}=0$ (exponenciála roste rychleji než polynom; substituce $y=x^2/2\to\infty$, $\frac{2y-1}{e^y}\to0$ podle růstové škály).` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$g'(x)=2xe^{-x^2/2}-x(x^2-1)e^{-x^2/2}=x(3-x^2)e^{-x^2/2}$. Pro $x\ge0$:
<table class="sign"><tr><th>interval</th><th>$(0,1)$</th><th>$(1,\sqrt3)$</th><th>$(\sqrt3,\infty)$</th></tr>
<tr><td>$g'$</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f'$</td><td>$-$ ($f'=-g'$)</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
Ze sudosti: roste na $(-\infty,-\sqrt3]$, klesá na $[-\sqrt3,-1]$, roste na $[-1,0]$.
Lokální maxima: $f(0)=1$, $f(\pm\sqrt3)=2e^{-3/2}\approx0{,}446$; lokální minima $f(\pm1)=0$ (zároveň globální, $f\ge0$). Protože $f\to0$ v $\pm\infty$ a $2e^{-3/2}<1$, je $f(0)=1$ <b>globální maximum</b>.` },
    { t: '4. Derivace v bodech $\\pm1$', b: String.raw`$f$ je spojitá, jednostranné derivace jsou limitami $f'$: $g'(1)=2e^{-1/2}$, proto
$$f'_+(1)=g'(1)=\frac{2}{\sqrt e},\qquad f'_-(1)=-g'(1)=-\frac2{\sqrt e}.$$
Ze sudosti $f'_-(-1)=-\frac2{\sqrt e}$, $f'_+(-1)=\frac2{\sqrt e}$. V $\pm1$ derivace neexistuje (zlom, „hrot“ grafu).` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`$g''(x)=(x^4-6x^2+3)e^{-x^2/2}$; $f''=g''$ pro $|x|>1$, $f''=-g''$ pro $|x|<1$. Kořeny $x^4-6x^2+3$: $x^2=3\pm\sqrt6$, tj. $x_1=\sqrt{3-\sqrt6}\approx0{,}742$ a $x_2=\sqrt{3+\sqrt6}\approx2{,}334$. Pro $x\ge0$:
<table class="sign"><tr><th>interval</th><th>$(0,x_1)$</th><th>$(x_1,1)$</th><th>$(1,x_2)$</th><th>$(x_2,\infty)$</th></tr>
<tr><td>$g''$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Symetricky pro $x<0$. Inflexní body $\pm x_1$ ($f=(\sqrt6-2)e^{-(3-\sqrt6)/2}\approx0{,}341$) a $\pm x_2$ ($f=(2+\sqrt6)e^{-(3+\sqrt6)/2}\approx0{,}292$). V $\pm1$ inflexe není (neexistuje derivace).` },
    { t: '6. Asymptoty', b: String.raw`Svislé nejsou (spojitost). V $\pm\infty$ je $\lim f=0$, tedy asymptota $y=0$.` },
    { t: '7. Obor hodnot a graf', b: String.raw`Ze spojitosti a extrémů $H_f=[0,1]$. Graf viz níže.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=|x^2-1|e^{-x^2/2}$',
    x: [-5, 5], y: [-0.15, 1.15],
    fns: [{ f: x => abs(x * x - 1) * exp(-x * x / 2), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 0 }],
    points: [
      { x: 0, y: 1, label: 'max' },
      { x: Math.sqrt(3), y: 2 * Math.exp(-1.5), label: 'lok. max' }, { x: -Math.sqrt(3), y: 2 * Math.exp(-1.5) },
      { x: 1, y: 0, label: 'min (zlom)' }, { x: -1, y: 0 },
      { x: Math.sqrt(3 - Math.sqrt(6)), y: (Math.sqrt(6) - 2) * Math.exp(-(3 - Math.sqrt(6)) / 2), label: 'infl.' },
      { x: -Math.sqrt(3 - Math.sqrt(6)), y: (Math.sqrt(6) - 2) * Math.exp(-(3 - Math.sqrt(6)) / 2) },
      { x: Math.sqrt(3 + Math.sqrt(6)), y: (2 + Math.sqrt(6)) * Math.exp(-(3 + Math.sqrt(6)) / 2), label: 'infl.' },
      { x: -Math.sqrt(3 + Math.sqrt(6)), y: (2 + Math.sqrt(6)) * Math.exp(-(3 + Math.sqrt(6)) / 2) },
    ],
  }],
},
]);
