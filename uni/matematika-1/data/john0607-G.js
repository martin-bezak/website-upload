addSource({
  id: 'john0607-G',
  name: 'John – 2006/07, varianta G (13. 2. 2007)',
  lecturer: 'John',
  year: '2006/07',
  file: 'priklady_2006_2007_John.pdf',
}, [
{
  n: 1, cat: 'posl', level: 2,
  task: String.raw`Vypočtěte limitu posloupnosti
$$\lim_{n\to\infty}n\,\frac{\sin n-\sqrt[3]{n^2+1}}{n-\sqrt{n^2+1}}.$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Jmenovatel $n-\sqrt{n^2+1}=\frac{-1}{n+\sqrt{n^2+1}}$ jde k $0^-$. Čitatel je pro velká $n$ záporný a v absolutní hodnotě aspoň $n^{2/3}-1$.`,
  tags: ['rozšíření odmocnin', 'odhady', 'nevlastní limita'],
  steps: [
    { t: 'Úprava jmenovatele', b: String.raw`$$n-\sqrt{n^2+1}=\frac{n^2-(n^2+1)}{n+\sqrt{n^2+1}}=\frac{-1}{n+\sqrt{n^2+1}},$$
proto
$$a_n=n\,\frac{\sin n-\sqrt[3]{n^2+1}}{n-\sqrt{n^2+1}}=n\left(n+\sqrt{n^2+1}\right)\left(\sqrt[3]{n^2+1}-\sin n\right).$$` },
    { t: 'Odhad zdola', b: String.raw`$\sin n\le1$ a $\sqrt[3]{n^2+1}\ge n^{2/3}$, tedy $\sqrt[3]{n^2+1}-\sin n\ge n^{2/3}-1\ge0$. Dále $n+\sqrt{n^2+1}\ge2n$. Proto
$$a_n\ge 2n^2\left(n^{2/3}-1\right).$$` },
    { t: 'Závěr', b: String.raw`$2n^2(n^{2/3}-1)\to+\infty$, a podle věty o limitě a uspořádání (minorantě jdoucí k $+\infty$) je
$$\lim_{n\to\infty}n\,\frac{\sin n-\sqrt[3]{n^2+1}}{n-\sqrt{n^2+1}}=+\infty.$$` },
  ],
  graphs: [{
    title: 'Členy $a_n$ a minoranta $2n^2(n^{2/3}-1)$',
    x: [0, 21], y: [-100, 6500],
    seq: { a: n => n * (n + Math.sqrt(n * n + 1)) * (cbrt(n * n + 1) - sin(n)), from: 1, to: 20, label: '$a_n$' },
    fns: [{ f: x => 2 * x * x * (Math.pow(x, 2 / 3) - 1), label: '$2n^2(n^{2/3}-1)$', plain: 'minoranta', dash: true, color: 1, domain: [1, 21] }],
    note: 'Členy počítány z upraveného tvaru $n(n+\\sqrt{n^2+1})(\\sqrt[3]{n^2+1}-\\sin n)$ (algebraicky totožný).',
  }],
},
{
  n: 3, cat: 'der', level: 1,
  task: String.raw`Určete definiční obor a vypočtěte derivace (respektive jednostranné derivace) funkce $f$ dané předpisem
$$f(x)=\sqrt[3]{2-\sqrt x}$$
v bodech, kde existují.`,
  answer: String.raw`$D_f=[0,\infty)$. Pro $x\in(0,4)\cup(4,\infty)$: $f'(x)=-\dfrac{1}{6\sqrt x\,\sqrt[3]{(2-\sqrt x)^2}}$. $f'_+(0)=-\infty$, $f'(4)=-\infty$.`,
  hint: String.raw`Třetí odmocnina je definována pro všechna reálná čísla, omezení dává jen $\sqrt x$. Problémové body: $0$ (krajní bod) a $4$ (kde $2-\sqrt x=0$).`,
  tags: ['třetí odmocnina', 'nevlastní derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Definiční obor', b: String.raw`$\sqrt x$ vyžaduje $x\ge0$, třetí odmocnina je definována na $\mathbb R$: $D_f=[0,\infty)$. $f$ je spojitá na $D_f$, $f(0)=\sqrt[3]2$, $f(4)=0$.` },
    { t: 'Derivace v bodech $x>0$, $x\\ne4$', b: String.raw`Třetí odmocnina má vlastní derivaci v nenulových bodech, proto pro $x\in(0,4)\cup(4,\infty)$:
$$f'(x)=\frac13\left(2-\sqrt x\right)^{-2/3}\cdot\left(-\frac{1}{2\sqrt x}\right)=-\frac{1}{6\sqrt x\,\sqrt[3]{(2-\sqrt x)^2}}.$$` },
    { t: 'Bod $0$ (zprava)', b: String.raw`$f$ je spojitá zprava v $0$, podle věty o limitě derivace
$$f'_+(0)=\lim_{x\to0^+}\left(-\frac{1}{6\sqrt x\sqrt[3]{(2-\sqrt x)^2}}\right)=-\frac{1}{0^+\cdot\sqrt[3]4}=-\infty.$$` },
    { t: 'Bod $4$', b: String.raw`$f$ je v $4$ spojitá a $\sqrt[3]{(2-\sqrt x)^2}\to0^+$ z obou stran, proto
$$f'_\pm(4)=\lim_{x\to4^\pm}\left(-\frac{1}{6\sqrt x\sqrt[3]{(2-\sqrt x)^2}}\right)=-\frac1{12\cdot0^+}=-\infty.$$
Tedy $f'(4)=-\infty$ – graf má v bodě $[4,0]$ svislou tečnu.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{2-\\sqrt x}$',
    x: [-0.5, 12], y: [-1.4, 1.5],
    fns: [{ f: x => cbrt(2 - Math.sqrt(x)), label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: cbrt(2), label: "f'₊(0)=−∞" }, { x: 4, y: 0, label: 'svislá tečna' }],
  }],
},
{
  n: 4, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to\frac\pi2}(\sin x)^{\tan^2x}.$$`,
  answer: String.raw`$e^{-1/2}=\dfrac1{\sqrt e}$`,
  hint: String.raw`Typ $1^\infty$. Použijte $\sin x-1=-\frac{\cos^2x}{1+\sin x}$ a $\tan^2x=\frac{\sin^2x}{\cos^2x}$ – $\cos^2x$ se zkrátí.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Na $P(\frac\pi2,\frac\pi2)$ je $\sin x>0$, tedy
$$(\sin x)^{\tan^2x}=\exp\left(\tan^2x\cdot\log(\sin x)\right).$$
Základ $\to1$, exponent $\to+\infty$: typ $1^\infty$.` },
    { t: 'Rozklad exponentu', b: String.raw`Označme $y=\sin x-1$; na $P(\frac\pi2,\frac\pi2)$ je $y\ne0$. Platí $y=-\frac{1-\sin^2x}{1+\sin x}=-\frac{\cos^2x}{1+\sin x}$, proto
$$\tan^2x\cdot\log(\sin x)=\frac{\sin^2x}{\cos^2x}\cdot\frac{\log(1+y)}{y}\cdot\left(-\frac{\cos^2x}{1+\sin x}\right)=-\frac{\sin^2x}{1+\sin x}\cdot\frac{\log(1+y)}{y}.$$` },
    { t: 'Limity', b: String.raw`$-\frac{\sin^2x}{1+\sin x}\to-\frac12$ (spojitost). $\frac{\log(1+y)}y\to1$ podle VOLSF: vnitřní $y=\sin x-1\to0$ a $y\ne0$ na prstencovém okolí, vnější $\lim_{y\to0}\frac{\log(1+y)}y=1$. Exponent $\to-\frac12$.` },
    { t: 'Závěr', b: String.raw`Spojitost exponenciály:
$$\lim_{x\to\frac\pi2}(\sin x)^{\tan^2x}=e^{-1/2}=\frac{1}{\sqrt e}\approx0{,}607.$$` },
  ],
  graphs: [{
    title: 'Graf $g(x)=(\\sin x)^{\\tan^2 x}$',
    x: [0.4, 2.75], y: [0, 1],
    fns: [{ f: x => Math.pow(sin(x), Math.tan(x) ** 2), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.exp(-0.5), label: 'L = e^(−1/2)' }],
    points: [{ x: PI / 2, y: Math.exp(-0.5), open: true }],
  }],
},
{
  n: 5, cat: 'prub', level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=|x+2|\cdot e^{-x}.$$`,
  answer: String.raw`$D_f=\mathbb R$, spojitá, $f\ge0$, nulový bod $-2$. Klesá na $(-\infty,-2]$ a $[-1,\infty)$, roste na $[-2,-1]$. Globální minimum $f(-2)=0$, lokální maximum $f(-1)=e$. $f'_-(-2)=-e^2$, $f'_+(-2)=e^2$. Konvexní na $(-\infty,-2]$ a $[0,\infty)$, konkávní na $[-2,0]$, inflexe v $0$ ($f(0)=2$). Asymptota $y=0$ v $+\infty$, v $-\infty$ žádná. $H_f=[0,\infty)$.`,
  hint: String.raw`Rozlište $x\ge-2$ a $x<-2$. V bodě $-2$ spočtěte jednostranné derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'exponenciála', 'jednostranné derivace'],
  steps: [
    { t: '1. Definiční obor, rozepsání', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá a nezáporná, $f(x)=0\iff x=-2$.
$$f(x)=\begin{cases}(x+2)e^{-x}, & x\ge-2,\\ -(x+2)e^{-x}, & x<-2.\end{cases}$$
Není sudá, lichá ani periodická.` },
    { t: '2. Limity', b: String.raw`$x\to+\infty$: $\frac{x+2}{e^x}\to0$ (růstová škála). $x\to-\infty$: $|x+2|\to\infty$ a $e^{-x}\to\infty$, tedy $f\to+\infty$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x>-2$: $f'(x)=e^{-x}-(x+2)e^{-x}=-(x+1)e^{-x}$; pro $x<-2$: $f'(x)=(x+1)e^{-x}<0$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2)$</th><th>$(-2,-1)$</th><th>$(-1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
Globální minimum $f(-2)=0$, lokální maximum $f(-1)=e$ (není globální, $f\to\infty$ v $-\infty$).` },
    { t: '4. Derivace v bodě $-2$', b: String.raw`$f$ je spojitá, věta o limitě derivace:
$$f'_-(-2)=\lim_{x\to-2^-}(x+1)e^{-x}=-e^2,\qquad f'_+(-2)=\lim_{x\to-2^+}-(x+1)e^{-x}=e^2.$$
Derivace v $-2$ neexistuje (zlom).` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Pro $x>-2$: $f''(x)=-e^{-x}+(x+1)e^{-x}=xe^{-x}$; pro $x<-2$: $f''(x)=-xe^{-x}>0$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-2)$</th><th>$(-2,0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní bod $0$, $f(0)=2$. V $-2$ se konvexita mění, ale derivace neexistuje – není to inflexe.` },
    { t: '6. Asymptoty', b: String.raw`V $+\infty$: $y=0$. V $-\infty$: $\left|\frac{f(x)}{x}\right|=\frac{|x+2|}{|x|}\,e^{-x}\to1\cdot\infty=\infty$, šikmá asymptota neexistuje. Svislé nejsou.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$H_f=[0,\infty)$ (minimum $0$, $f\to\infty$ v $-\infty$, spojitost).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=|x+2|e^{-x}$',
    x: [-3, 5], y: [-0.3, 4],
    fns: [{ f: x => abs(x + 2) * exp(-x), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 0 }],
    points: [{ x: -2, y: 0, label: 'min (zlom)' }, { x: -1, y: E, label: 'lok. max' }, { x: 0, y: 2, label: 'inflexe' }],
  }],
},
]);
