addSource({
  id: 'john0607-A',
  name: 'John – 2006/07, varianta A (10. 1. 2007)',
  lecturer: 'John',
  year: '2006/07',
  file: 'priklady_2006_2007_John.pdf',
}, [
{
  n: 1, cat: 'posl', level: 1,
  task: String.raw`Vypočtěte limitu posloupnosti
$$\lim_{n\to\infty}\frac{\log(n+3)}{\sqrt{n+\sin n+\log n}}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Člen $\sin n$ je omezený – odhadněte jmenovatel zdola pomocí $\sqrt{n-1}$ a použijte růstovou škálu ($\log n\ll n^a$).`,
  tags: ['růstová škála', 'dva strážníci', 'omezená posloupnost'],
  steps: [
    { t: 'Odhad jmenovatele', b: String.raw`$\sin n$ nemá limitu, ale $-1\le\sin n\le1$ a $\log n\ge0$, proto pro $n\ge2$
$$n+\sin n+\log n\ge n-1>0\qquad\Rightarrow\qquad\sqrt{n+\sin n+\log n}\ge\sqrt{n-1}.$$` },
    { t: 'Odhad čitatele a strážníci', b: String.raw`Pro $n\ge3$ je $n+3\le2n$, tedy $0<\log(n+3)\le\log2+\log n$. Dostáváme
$$0\le\frac{\log(n+3)}{\sqrt{n+\sin n+\log n}}\le\frac{\log2+\log n}{\sqrt{n-1}}=\sqrt{\frac{n}{n-1}}\cdot\left(\frac{\log2}{\sqrt n}+\frac{\log n}{\sqrt n}\right).$$` },
    { t: 'Limita horního odhadu', b: String.raw`$\sqrt{\frac n{n-1}}\to1$, $\frac{\log2}{\sqrt n}\to0$ a $\frac{\log n}{\sqrt n}\to0$ podle <b>růstové škály</b> ($\log n\ll n^a$ pro každé $a>0$). Horní odhad tedy jde k $0$.` },
    { t: 'Závěr', b: String.raw`Podle věty o dvou strážnících
$$\lim_{n\to\infty}\frac{\log(n+3)}{\sqrt{n+\sin n+\log n}}=0.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti (pomalá konvergence k 0)',
    x: [0, 401], y: [0, 1.1],
    seq: { a: n => Math.log(n + 3) / Math.sqrt(n + sin(n) + Math.log(n)), from: 1, to: 400, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  n: 3, cat: 'der', level: 1,
  task: String.raw`Určete definiční obor a vypočtěte derivace (respektive jednostranné derivace) funkce
$$f(x)=\min\{x^2-x,\;2x^2+8x\}$$
ve všech bodech, kde existují.`,
  answer: String.raw`$D_f=\mathbb R$, $f$ spojitá. $f(x)=x^2-x$ na $(-\infty,-9]\cup[0,\infty)$, $f(x)=2x^2+8x$ na $[-9,0]$. $f'(x)=2x-1$ na $(-\infty,-9)\cup(0,\infty)$, $f'(x)=4x+8$ na $(-9,0)$; $f'_-(-9)=-19$, $f'_+(-9)=-28$, $f'_-(0)=8$, $f'_+(0)=-1$.`,
  hint: String.raw`Zjistěte, kde je $2x^2+8x\le x^2-x$, tj. kde $x^2+9x\le0$. V bodech přepnutí spočtěte jednostranné derivace.`,
  tags: ['minimum', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Definiční obor a rozepsání', b: String.raw`Oba výrazy jsou polynomy, $D_f=\mathbb R$. Porovnání: $(2x^2+8x)-(x^2-x)=x^2+9x=x(x+9)$, což je $\le0$ právě na $[-9,0]$. Proto
$$f(x)=\begin{cases}2x^2+8x, & x\in[-9,0],\\ x^2-x, & x\in(-\infty,-9]\cup[0,\infty).\end{cases}$$
$f$ je spojitá (minimum dvou spojitých funkcí, $\min\{a,b\}=\frac{a+b-|a-b|}2$).` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`$$f'(x)=\begin{cases}4x+8, & x\in(-9,0),\\ 2x-1, & x\in(-\infty,-9)\cup(0,\infty).\end{cases}$$` },
    { t: 'Jednostranné derivace v $-9$ a $0$', b: String.raw`$f$ je spojitá a na jednostranných okolích je rovna polynomu, takže jednostranné derivace jsou derivacemi příslušných polynomů (věta o limitě derivace):
<ul>
<li>$x=-9$: $f'_-(-9)=2\cdot(-9)-1=-19$, $\;f'_+(-9)=4\cdot(-9)+8=-28$.</li>
<li>$x=0$: $f'_-(0)=4\cdot0+8=8$, $\;f'_+(0)=2\cdot0-1=-1$.</li>
</ul>
Jednostranné derivace se liší, oboustranná derivace v $-9$ ani v $0$ <b>neexistuje</b>.` },
  ],
  graphs: [
    {
      title: 'Graf $f(x)=\\min\\{x^2-x,2x^2+8x\\}$',
      x: [-11, 2], y: [-15, 135],
      fns: [
        { f: x => min(x * x - x, 2 * x * x + 8 * x), label: '$f(x)$', plain: 'f' },
        { f: x => x * x - x, label: '$x^2-x$', plain: 'x²−x', dash: true, color: 1 },
        { f: x => 2 * x * x + 8 * x, label: '$2x^2+8x$', plain: '2x²+8x', dash: true, color: 2 },
      ],
      points: [{ x: -9, y: 90, label: 'zlom (−9; 90)' }, { x: 0, y: 0, label: 'zlom' }],
    },
    {
      title: 'Detail okolí nuly',
      x: [-1, 1], y: [-4, 1],
      fns: [{ f: x => min(x * x - x, 2 * x * x + 8 * x), label: '$f(x)$', plain: 'f' }],
      points: [{ x: 0, y: 0, label: "f'₋=8, f'₊=−1" }],
    },
  ],
},
{
  n: 4, cat: 'fce', level: 2,
  task: String.raw`Vypočtěte limitu
$$\lim_{x\to0}\left(x+\frac1{x+1}\right)^{\frac1{\sin^2x}}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`Typ $1^\infty$. Základ upravte na $1+\frac{x^2}{x+1}$ a exponent zapište jako $\frac{\log(1+u)}{u}\cdot\frac{u}{\sin^2x}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Úprava základu', b: String.raw`$$x+\frac1{x+1}=\frac{x^2+x+1}{x+1}=1+\frac{x^2}{x+1}.$$
Pro $x\to0$ jde základ k $1$ a exponent $\frac1{\sin^2x}\to+\infty$: typ $1^\infty$. Pro $x>-1$ je základ kladný, takže
$$\left(x+\frac1{x+1}\right)^{\frac1{\sin^2x}}=\exp\left(\frac{\log\left(1+u(x)\right)}{\sin^2x}\right),\qquad u(x)=\frac{x^2}{x+1}.$$` },
    { t: 'Rozklad exponentu', b: String.raw`Pro $x\ne0$ blízko nuly je $u(x)>0$, tedy $u(x)\ne0$, a
$$\frac{\log(1+u)}{\sin^2x}=\frac{\log(1+u)}{u}\cdot\frac{1}{x+1}\cdot\left(\frac{x}{\sin x}\right)^2.$$
<ul>
<li>$\frac{\log(1+u)}{u}\to1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{\log(1+y)}y=1$, vnitřní $u(x)\to0$ a $u(x)\ne0$ na prstencovém okolí nuly.</li>
<li>$\frac1{x+1}\to1$, $\frac{x}{\sin x}\to1$ (známá limita).</li>
</ul>
Exponent tedy jde k $1$.` },
    { t: 'Závěr', b: String.raw`Exponenciála je spojitá v bodě $1$, proto
$$\lim_{x\to0}\left(x+\frac1{x+1}\right)^{\frac1{\sin^2x}}=e^1=e.$$` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\left(x+\\frac1{x+1}\\right)^{1/\\sin^2x}$',
    x: [-0.5, 1.5], y: [1, 6],
    fns: [{ f: x => Math.pow(x + 1 / (x + 1), 1 / sin(x) ** 2), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: E, label: 'L = e' }],
    points: [{ x: 0, y: E, open: true }],
  }],
},
{
  n: 5, cat: 'prub', level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=(x^2-2x-3)\cdot\exp(|x|).$$`,
  answer: String.raw`$D_f=\mathbb R$, spojitá, není sudá ani lichá; nulové body $-1$, $3$. Klesá na $(-\infty,2-\sqrt5]$ a $[0,\sqrt5]$, roste na $[2-\sqrt5,0]$ a $[\sqrt5,\infty)$. Lokální minimum $f(2-\sqrt5)=(2-2\sqrt5)e^{\sqrt5-2}\approx-3{,}130$, lokální maximum $f(0)=-3$ (zlom, $f'_-(0)=1$, $f'_+(0)=-5$), globální minimum $f(\sqrt5)=(2-2\sqrt5)e^{\sqrt5}\approx-23{,}13$. Konvexní na $(-\infty,0]$ a $[\sqrt6-1,\infty)$, konkávní na $[0,\sqrt6-1]$, inflexe v $\sqrt6-1$. Asymptoty nemá, $H_f=[(2-2\sqrt5)e^{\sqrt5},\infty)$.`,
  hint: String.raw`Rozdělte na $x\ge0$ ($f=(x^2-2x-3)e^x$) a $x<0$ ($f=(x^2-2x-3)e^{-x}$). V nule spočtěte jednostranné derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'exponenciála', 'jednostranné derivace'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá. $x^2-2x-3=(x+1)(x-3)$, nulové body $-1$ a $3$; $f<0$ na $(-1,3)$, $f>0$ jinde. Funkce není sudá ani lichá ($f(1)=-4e$, $f(-1)=0$).
$$f(x)=\begin{cases}(x^2-2x-3)e^{x}, & x\ge0,\\ (x^2-2x-3)e^{-x}, & x<0.\end{cases}$$` },
    { t: '2. Limity v krajních bodech', b: String.raw`$\lim_{x\to+\infty}(x^2-2x-3)e^x=+\infty$ (oba činitele $\to+\infty$), $\lim_{x\to-\infty}(x^2-2x-3)e^{-x}=+\infty$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`<ul>
<li>$x>0$: $f'(x)=(2x-2+x^2-2x-3)e^x=(x^2-5)e^x$; záporná na $(0,\sqrt5)$, kladná na $(\sqrt5,\infty)$.</li>
<li>$x<0$: $f'(x)=(2x-2-x^2+2x+3)e^{-x}=(-x^2+4x+1)e^{-x}$; kořeny $2\pm\sqrt5$, v $(-\infty,0)$ leží jen $2-\sqrt5\approx-0{,}236$. $f'<0$ na $(-\infty,2-\sqrt5)$, $f'>0$ na $(2-\sqrt5,0)$.</li>
</ul>
<table class="sign"><tr><th>interval</th><th>$(-\infty,2-\sqrt5)$</th><th>$(2-\sqrt5,0)$</th><th>$(0,\sqrt5)$</th><th>$(\sqrt5,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
Hodnoty: $f(2-\sqrt5)=\left((2-\sqrt5)^2-2(2-\sqrt5)-3\right)e^{\sqrt5-2}=(2-2\sqrt5)e^{\sqrt5-2}\approx-3{,}130$ (lokální minimum), $f(0)=-3$ (lokální maximum), $f(\sqrt5)=(2-2\sqrt5)e^{\sqrt5}\approx-23{,}13$ (lokální a zároveň <b>globální minimum</b>). Globální maximum neexistuje.` },
    { t: '4. Derivace v nule', b: String.raw`$f$ je spojitá, takže podle věty o limitě derivace
$$f'_+(0)=\lim_{x\to0^+}(x^2-5)e^x=-5,\qquad f'_-(0)=\lim_{x\to0^-}(-x^2+4x+1)e^{-x}=1.$$
Derivace v $0$ neexistuje (zlom).` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`<ul>
<li>$x>0$: $f''(x)=(x^2+2x-5)e^x$, kořen $\sqrt6-1\approx1{,}449$; $f''<0$ na $(0,\sqrt6-1)$, $f''>0$ na $(\sqrt6-1,\infty)$.</li>
<li>$x<0$: $f''(x)=(x^2-6x+3)e^{-x}$, kořeny $3\pm\sqrt6>0$, tedy $f''>0$ na celém $(-\infty,0)$.</li>
</ul>
$f$ je konvexní na $(-\infty,0]$, konkávní na $[0,\sqrt6-1]$, konvexní na $[\sqrt6-1,\infty)$. Inflexní bod $\sqrt6-1$, $f(\sqrt6-1)=(6-4\sqrt6)e^{\sqrt6-1}\approx-16{,}18$. V $0$ se sice konvexita mění, ale derivace neexistuje – inflexe to není.` },
    { t: '6. Asymptoty', b: String.raw`Svislé nejsou (spojitost). $\frac{f(x)}x\to+\infty$ pro $x\to+\infty$ a $\to-\infty$ pro $x\to-\infty$, šikmé asymptoty neexistují.` },
    { t: '7. Obor hodnot a graf', b: String.raw`Minimum $(2-2\sqrt5)e^{\sqrt5}$ je globální a $f\to+\infty$, ze spojitosti $H_f=\left[(2-2\sqrt5)e^{\sqrt5},\infty\right)$.` },
  ],
  graphs: [
    {
      title: 'Graf $f(x)=(x^2-2x-3)e^{|x|}$',
      x: [-1.9, 3.5], y: [-26, 30],
      fns: [{ f: x => (x * x - 2 * x - 3) * Math.exp(Math.abs(x)), label: '$f(x)$', plain: 'f' }],
      points: [
        { x: Math.sqrt(5), y: (2 - 2 * Math.sqrt(5)) * Math.exp(Math.sqrt(5)), label: 'glob. min' },
        { x: Math.sqrt(6) - 1, y: (6 - 4 * Math.sqrt(6)) * Math.exp(Math.sqrt(6) - 1), label: 'inflexe' },
        { x: -1, y: 0 }, { x: 3, y: 0 },
      ],
    },
    {
      title: 'Detail okolí nuly',
      x: [-1.2, 1], y: [-6, 1],
      fns: [{ f: x => (x * x - 2 * x - 3) * Math.exp(Math.abs(x)), label: '$f(x)$', plain: 'f' }],
      points: [
        { x: 2 - Math.sqrt(5), y: (2 - 2 * Math.sqrt(5)) * Math.exp(Math.sqrt(5) - 2), label: 'lok. min' },
        { x: 0, y: -3, label: 'lok. max (zlom)' },
      ],
    },
  ],
},
]);
