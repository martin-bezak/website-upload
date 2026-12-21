addSource({
  id: 'johanis1516-D',
  name: 'Johanis – ZS 2015/16, písemka D',
  lecturer: 'Johanis',
  year: '2015/16',
  file: '1_2015_2016_Johanis_zkouskove_pisemky_pisemkaD.pdf',
}, [
{
  n: 1, cat: 'posl', points: 14, level: 3,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\Big((n^2+2)^{30}-(n^3+3n)^{20}\Big)\left(\sqrt[3]{n^{84}+\sin^2 n}-\sqrt[3]{n^{84}-\cos^2 n}\right).$$`,
  answer: String.raw`$10$`,
  hint: String.raw`První závorka je polynom: koeficienty u $n^{60}$ i $n^{58}$ se odečtou, rozhoduje člen $n^{56}$. Rozdíl třetích odmocnin rozšiřte pomocí $a-b=\frac{a^3-b^3}{a^2+ab+b^2}$ – v čitateli vyjde $\sin^2n+\cos^2n=1$.`,
  tags: ['binomická věta', 'rozšíření odmocnin', 'dva strážníci', 'aritmetika limit'],
  steps: [
    { t: 'První závorka – binomická věta', b: String.raw`$(n^3+3n)^{20}=n^{20}(n^2+3)^{20}$. Vytkneme $n^{60}$ a označíme $t=\frac1{n^2}$:
$$(n^2+2)^{30}-(n^3+3n)^{20}=n^{60}\Big[(1+2t)^{30}-(1+3t)^{20}\Big].$$
Z binomické věty: $(1+2t)^{30}=1+60t+\binom{30}2 4t^2+\dots=1+60t+1740t^2+\dots$ a $(1+3t)^{20}=1+60t+\binom{20}2 9t^2+\dots=1+60t+1710t^2+\dots$ Konstantní a lineární členy se odečtou:
$$(n^2+2)^{30}-(n^3+3n)^{20}=n^{56}\Big(30+\sum_{k=3}^{30}d_k\,n^{4-2k}\Big),$$
kde $d_k$ jsou pevná čísla. Výraz v závorce má limitu $30$ (konečně mnoho členů, každý $\to0$).` },
    { t: 'Druhá závorka – rozšíření', b: String.raw`Označme $A=n^{84}+\sin^2n$, $B=n^{84}-\cos^2n$. Pak $A-B=\sin^2n+\cos^2n=1$ a
$$\sqrt[3]A-\sqrt[3]B=\frac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}=\frac{1}{n^{56}\left(\alpha_n^2+\alpha_n\beta_n+\beta_n^2\right)},$$
kde $\alpha_n=\sqrt[3]{1+\frac{\sin^2n}{n^{84}}}$, $\beta_n=\sqrt[3]{1-\frac{\cos^2n}{n^{84}}}$ (vytkli jsme $\sqrt[3]{n^{84}}=n^{28}$).` },
    { t: 'Limity $\\alpha_n$, $\\beta_n$', b: String.raw`$1\le\alpha_n\le1+\frac1{n^{84}}$ a $1-\frac1{n^{84}}\le\beta_n\le1$ (pro $y\in[0,1]$ je $\sqrt[3]y\ge y$, pro $y\ge1$ je $\sqrt[3]y\le y$). Podle <b>dvou strážníků</b> $\alpha_n\to1$, $\beta_n\to1$, tedy $\alpha_n^2+\alpha_n\beta_n+\beta_n^2\to3$.` },
    { t: 'Závěr', b: String.raw`Mocniny $n^{56}$ se zkrátí:
$$\Big((n^2+2)^{30}-(n^3+3n)^{20}\Big)\left(\sqrt[3]A-\sqrt[3]B\right)=\frac{30+\sum_{k=3}^{30}d_kn^{4-2k}}{\alpha_n^2+\alpha_n\beta_n+\beta_n^2}\to\frac{30}{3}=10.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $10$',
    x: [0, 61], y: [9, 14],
    seq: { a: n => { const t = 1 / (n * n); let s = 0;
      for (let k = 2; k <= 30; k++) s += (binom(30, k) * Math.pow(2, k) - (k <= 20 ? binom(20, k) * Math.pow(3, k) : 0)) * Math.pow(t, k - 2);
      const al = cbrt(1 + sin(n) ** 2 * Math.pow(n, -84)), be = cbrt(1 - cos(n) ** 2 * Math.pow(n, -84));
      return s / (al * al + al * be + be * be); }, from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 10, label: 'L = 10' }],
  }],
},
{
  n: 2, cat: 'fce', points: 14, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0+}\frac{\log(\cos x)}{\sqrt{\arcsin x}\cdot\sqrt{\sin x}\,(e^x-\cos x)}.$$`,
  answer: String.raw`$-\dfrac12$`,
  hint: String.raw`Čitatel se chová jako $-\frac{x^2}2$, jmenovatel jako $\sqrt x\cdot\sqrt x\cdot x=x^2$. Rozložte na součin známých limit.`,
  tags: ['známé limity', 'VOLSF', 'aritmetika limit'],
  steps: [
    { t: 'Rozklad na součin', b: String.raw`Pro $x\in(0,\frac\pi2)$ je $\cos x\neq1$, $\arcsin x>0$, $\sin x>0$ a $e^x-\cos x>0$. Vynásobíme a vydělíme $x^2$:
$$\frac{\log\cos x}{\sqrt{\arcsin x}\sqrt{\sin x}(e^x-\cos x)}=\frac{\log\cos x}{\cos x-1}\cdot\frac{\cos x-1}{x^2}\cdot\sqrt{\frac{x}{\arcsin x}}\cdot\sqrt{\frac{x}{\sin x}}\cdot\frac{x}{e^x-\cos x}.$$` },
    { t: 'Jednotlivé limity', b: String.raw`
<ul>
<li>$\dfrac{\log\cos x}{\cos x-1}\to1$: <b>VOLSF</b>, vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$, vnitřní $y=\cos x\to1$, $y\neq1$ na $(0,\frac\pi2)$.</li>
<li>$\dfrac{\cos x-1}{x^2}\to-\dfrac12$ (známá limita).</li>
<li>$\sqrt{\frac x{\arcsin x}}\to1$, $\sqrt{\frac x{\sin x}}\to1$ (známé limity a spojitost odmocniny v $1$).</li>
<li>$\dfrac{e^x-\cos x}{x}=\dfrac{e^x-1}{x}+\dfrac{1-\cos x}{x^2}\cdot x\to1+\dfrac12\cdot0=1$, tedy $\dfrac{x}{e^x-\cos x}\to1$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit
$$\lim_{x\to0+}\frac{\log\cos x}{\sqrt{\arcsin x}\sqrt{\sin x}(e^x-\cos x)}=1\cdot\left(-\frac12\right)\cdot1\cdot1\cdot1=-\frac12.$$` },
  ],
  graphs: [{
    title: 'Graf funkce z úlohy pro $x\\in(0;1)$',
    x: [0, 1], y: [-0.7, 0],
    fns: [{ f: x => ln(cos(x)) / (sqrt(arcsin(x)) * sqrt(sin(x)) * (exp(x) - cos(x))), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: -0.5, label: 'L = −1/2' }],
    points: [{ x: 0, y: -0.5, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 12, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\left[\frac4\pi\operatorname{arctg}x\right]\operatorname{arctg}x^2.$$
(Výraz $[z]$ značí celou část čísla $z\in\mathbb R$.)`,
  answer: String.raw`$D_f=\mathbb R$, $f$ je spojitá na $(-\infty,-1)$, $\langle-1,1)$ a $\langle1,\infty)$, v bodech $-1$ a $1$ není spojitá zleva (je spojitá zprava).
$$f'(x)=\begin{cases}-\frac{4x}{1+x^4}, & x\in(-\infty,-1),\\ -\frac{2x}{1+x^4}, & x\in(-1,0),\\ 0, & x\in(0,1),\\ \frac{2x}{1+x^4}, & x\in(1,\infty);\end{cases}$$
$f'_-(-1)=+\infty$, $f'_+(-1)=1$, $f'(0)=0$, $f'_-(1)=+\infty$, $f'_+(1)=1$.`,
  hint: String.raw`$\frac4\pi\operatorname{arctg}x\in(-2,2)$, celá část tedy nabývá jen hodnot $-2,-1,0,1$. Zjistěte, kde (body $\pm1$, $0$, protože $\operatorname{arctg}(\pm1)=\pm\frac\pi4$).`,
  tags: ['celá část', 'jednostranné derivace', 'derivace z definice', 'arctg'],
  steps: [
    { t: 'Rozepsání celé části', b: String.raw`$\operatorname{arctg}x\in(-\frac\pi2,\frac\pi2)$, tedy $\frac4\pi\operatorname{arctg}x\in(-2,2)$. Hranice celých čísel: $\frac4\pi\operatorname{arctg}x=-1\iff x=-1$, $=0\iff x=0$, $=1\iff x=1$. Proto
$$f(x)=\begin{cases}-2\operatorname{arctg}x^2, & x<-1,\\ -\operatorname{arctg}x^2, & -1\le x<0,\\ 0, & 0\le x<1,\\ \operatorname{arctg}x^2, & x\ge1.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Na otevřených intervalech je $f$ spojitá. V problémových bodech:
<ul>
<li>$x=-1$: $f(-1)=-\frac\pi4=\lim_{x\to-1+}f$, ale $\lim_{x\to-1-}f(x)=-2\cdot\frac\pi4=-\frac\pi2$. Spojitá jen zprava.</li>
<li>$x=0$: $\lim_{x\to0-}(-\operatorname{arctg}x^2)=0=f(0)$, zprava $0$. Spojitá.</li>
<li>$x=1$: $f(1)=\frac\pi4=\lim_{x\to1+}f$, ale $\lim_{x\to1-}f=0$. Spojitá jen zprava.</li>
</ul>` },
    { t: 'Derivace na intervalech', b: String.raw`$(\operatorname{arctg}x^2)'=\frac{2x}{1+x^4}$, z toho vzorce ve výsledku (na $(-\infty,-1)$ násobek $-2$, na $(-1,0)$ násobek $-1$, na $(0,1)$ nula, na $(1,\infty)$ násobek $1$).` },
    { t: 'Jednostranné derivace zprava a v nule', b: String.raw`Zprava je $f$ v $-1$, $0$, $1$ spojitá a derivace má limitu zprava, takže podle věty o limitě derivace:
$$f'_+(-1)=\lim_{x\to-1+}\frac{-2x}{1+x^4}=1,\qquad f'_+(1)=\frac{2}{2}=1.$$
V nule je $f$ spojitá, $f'_-(0)=\lim_{x\to0-}\frac{-2x}{1+x^4}=0$, $f'_+(0)=0$, tedy $f'(0)=0$.` },
    { t: 'Derivace zleva v ±1 (z definice)', b: String.raw`Zleva v $\pm1$ spojitost chybí, větu o limitě derivace použít nelze. Z definice:
$$f'_-(-1)=\lim_{x\to-1-}\frac{f(x)-f(-1)}{x+1}=\frac{-\frac\pi2+\frac\pi4}{0^-}=\frac{-\pi/4}{0^-}=+\infty,$$
$$f'_-(1)=\lim_{x\to1-}\frac{0-\frac\pi4}{x-1}=\frac{-\pi/4}{0^-}=+\infty.$$
Derivace v $\pm1$ tedy neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=[\\frac4\\pi\\operatorname{arctg}x]\\operatorname{arctg}x^2$',
    x: [-4, 4], y: [-3.3, 1.8],
    fns: [{ f: x => floor(4 / Math.PI * arctg(x)) * arctg(x * x), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -1, y: -Math.PI / 4, label: 'f(−1)=−π/4' }, { x: -1, y: -Math.PI / 2, open: true },
      { x: 0, y: 0 },
      { x: 1, y: Math.PI / 4, label: 'f(1)=π/4' }, { x: 1, y: 0, open: true },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = limita zleva.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\operatorname{arctg}\left(\frac1{1+x^3}\right).$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{-1\}$, $f$ spojitá na $D_f$, $\lim_{x\to\pm\infty}f=0$, $\lim_{x\to-1-}f=-\frac\pi2$, $\lim_{x\to-1+}f=\frac\pi2$. Klesající na $(-\infty,-1)$ a na $(-1,\infty)$, lokální ani globální extrémy neexistují. Ryze konkávní na $\left(-\infty,\sqrt[3]{\frac{-1-\sqrt{17}}4}\right)$ a $\left(0,\sqrt[3]{\frac{-1+\sqrt{17}}4}\right)$, ryze konvexní na $\left(\sqrt[3]{\frac{-1-\sqrt{17}}4},-1\right)$, $(-1,0)$ a $\left(\sqrt[3]{\frac{-1+\sqrt{17}}4},\infty\right)$; inflexní body $\sqrt[3]{\frac{-1-\sqrt{17}}4}$, $0$, $\sqrt[3]{\frac{-1+\sqrt{17}}4}$. Asymptota $y=0$ v $\pm\infty$. $H_f=(-\frac\pi2,0)\cup(0,\frac\pi2)$.`,
  hint: String.raw`$f'(x)=\frac{-3x^2}{(1+x^3)^2+1}\le0$. U druhé derivace substituujte $t=x^3$ – vyjde kvadratická rovnice $2t^2+t-2=0$.`,
  tags: ['průběh', 'arctg', 'skok', 'inflexe'],
  steps: [
    { t: '1. Definiční obor, spojitost', b: String.raw`$D_f=\mathbb R\setminus\{-1\}$ ($1+x^3=0\iff x=-1$), na $D_f$ je $f$ spojitá. Není sudá, lichá ani periodická. $f(x)\neq0$ pro všechna $x$; $f<0$ pro $x<-1$, $f>0$ pro $x>-1$. $f(0)=\frac\pi4$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`
$$\lim_{x\to\pm\infty}\frac1{1+x^3}=0\Rightarrow\lim_{x\to\pm\infty}f(x)=\operatorname{arctg}0=0,$$
$$\lim_{x\to-1-}\frac1{1+x^3}=\frac1{0^-}=-\infty\Rightarrow\lim_{x\to-1-}f(x)=-\frac\pi2,\qquad\lim_{x\to-1+}f(x)=\frac\pi2$$
(VOLSF s vnější $\lim_{y\to\pm\infty}\operatorname{arctg}y=\pm\frac\pi2$). V $-1$ má funkce „skok“, svislá asymptota tam není.` },
    { t: '3. První derivace, monotonie', b: String.raw`
$$f'(x)=\frac{1}{1+\frac1{(1+x^3)^2}}\cdot\frac{-3x^2}{(1+x^3)^2}=\frac{-3x^2}{(1+x^3)^2+1}=\frac{-3x^2}{x^6+2x^3+2}.$$
Jmenovatel je kladný, tedy $f'\le0$ a $f'=0$ jen v $x=0$ (izolovaný bod). <b>$f$ je klesající na $(-\infty,-1)$ i na $(-1,\infty)$</b> (ne na celém $D_f$!). Lokální ani globální extrémy neexistují (v $0$ derivace nemění znaménko; suprema $\pm\frac\pi2$ a infima nejsou nabyta).` },
    { t: '4. Druhá derivace, konvexita, inflexe', b: String.raw`Označme $D=x^6+2x^3+2$, $D'=6x^5+6x^2$:
$$f''(x)=\frac{-6xD+3x^2D'}{D^2}=\frac{12x^7+6x^4-12x}{D^2}=\frac{6x\,(2x^6+x^3-2)}{D^2}.$$
Substituce $t=x^3$: $2t^2+t-2=0\iff t=\frac{-1\pm\sqrt{17}}4$, tedy $x_1=\sqrt[3]{\frac{-1-\sqrt{17}}4}\approx-1{,}086$, $x_2=\sqrt[3]{\frac{-1+\sqrt{17}}4}\approx0{,}921$. $2t^2+t-2<0$ právě pro $x\in(x_1,x_2)$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,x_1)$</th><th>$(x_1,-1)$</th><th>$(-1,0)$</th><th>$(0,x_2)$</th><th>$(x_2,\infty)$</th></tr>
<tr><td>$6x$</td><td>$-$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$2x^6+x^3-2$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní body: $x_1$, $0$, $x_2$.` },
    { t: '5. Asymptoty a obor hodnot', b: String.raw`Asymptota $y=0$ v $-\infty$ i v $+\infty$; svislé asymptoty nejsou (funkce je omezená).
Na $(-\infty,-1)$ $f$ spojitě klesá z $0$ k $-\frac\pi2$ (ani jedna hodnota není nabyta), na $(-1,\infty)$ z $\frac\pi2$ k $0$. Tedy
$$H_f=\left(-\tfrac\pi2,0\right)\cup\left(0,\tfrac\pi2\right).$$` },
    { t: '6. Graf', b: 'Viz graf níže.' },
  ],
  note: 'Oficiální výsledek neuvádí asymptoty ani obor hodnot; doplněno: $y=0$ v $\\pm\\infty$, $H_f=(-\\pi/2,0)\\cup(0,\\pi/2)$.',
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac1{1+x^3}$',
    x: [-4, 4], y: [-1.8, 1.8],
    fns: [{ f: x => arctg(1 / (1 + x ** 3)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 0 }],
    hlines: [{ y: Math.PI / 2, label: 'π/2' }, { y: -Math.PI / 2, label: '−π/2' }],
    points: [
      { x: -1, y: -Math.PI / 2, open: true }, { x: -1, y: Math.PI / 2, open: true },
      { x: cbrt((-1 - Math.sqrt(17)) / 4), y: arctg(1 / (1 + (-1 - Math.sqrt(17)) / 4)), label: 'inflexe' },
      { x: 0, y: Math.PI / 4, label: 'inflexe' },
      { x: cbrt((-1 + Math.sqrt(17)) / 4), y: arctg(1 / (1 + (-1 + Math.sqrt(17)) / 4)), label: 'inflexe' },
    ],
  }],
},
]);
