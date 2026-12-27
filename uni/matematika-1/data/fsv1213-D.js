addSource({ id: 'fsv1213-D', name: 'Bárta – ZS 2012/13, verze D (5. 2. 2013)', lecturer: 'Bárta', year: '2012/13', file: 'Písemky_KubaCermak.pdf, s. 154–155' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}n\ln\left(\frac{(-1)^n}{n}+1\right)\sqrt[n]{2^n+2^{n+1}+\dots+2^{2n}}.$$`,
  answer: String.raw`Limita neexistuje: pro sudá $n$ členy $\to4$, pro lichá $n$ členy $\to-4$.`,
  hint: String.raw`Součet pod odmocninou je geometrická řada, vytkněte $2^{2n}$. Logaritmus upravte na $\frac{\ln(1+y_n)}{y_n}\cdot y_n$ s $y_n=\frac{(-1)^n}{n}$ (Heine). Pak rozdělte na sudé a liché $n$.`,
  tags: ['Heineho věta', 'dva strážníci', 'geometrická řada', 'neexistence limity', 'vybrané posloupnosti'],
  steps: [
    { t: 'Odmocnina ze součtu', b: String.raw`Součet je geometrická řada: $2^n+2^{n+1}+\dots+2^{2n}=2^n\left(2^{n+1}-1\right)$. Vytkneme nejrychleji rostoucí člen $2^{2n}$:
$$\sqrt[n]{2^n+\dots+2^{2n}}=4\sqrt[n]{1+\tfrac12+\tfrac14+\dots+\tfrac1{2^n}}.$$
Výraz pod odmocninou leží v $[1,2]$, tedy $1\le\sqrt[n]{\cdots}\le\sqrt[n]2\to1$. Podle <b>dvou strážníků</b> je $\sqrt[n]{\cdots}\to1$ a celá odmocnina $\to4$.` },
    { t: 'Logaritmus – Heineho věta', b: String.raw`Pro $n\ge2$ označme $y_n=\frac{(-1)^n}{n}$; platí $y_n\to0$, $y_n\ne0$ a $1+y_n>0$. Pak
$$n\ln(1+y_n)=\frac{\ln(1+y_n)}{y_n}\cdot n\,y_n=\frac{\ln(1+y_n)}{y_n}\cdot(-1)^n.$$
Ze známé limity $\lim_{y\to0}\frac{\ln(1+y)}{y}=1$ a <b>Heineho věty</b> plyne $\frac{\ln(1+y_n)}{y_n}\to1$.` },
    { t: 'Vybrané posloupnosti', b: String.raw`Celkem $x_n=(-1)^n\cdot c_n$, kde $c_n=\frac{\ln(1+y_n)}{y_n}\cdot\sqrt[n]{2^n+\dots+2^{2n}}\to1\cdot4=4$ (aritmetika limit).
<ul><li>Pro sudá $n=2k$: $x_{2k}=c_{2k}\to4$.</li>
<li>Pro lichá $n=2k+1$: $x_{2k+1}=-c_{2k+1}\to-4$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Dvě vybrané posloupnosti mají různé limity $4\ne-4$. Kdyby $\lim x_n$ existovala, musela by se rovnat limitě každé vybrané posloupnosti. <b>Limita tedy neexistuje.</b>` },
  ],
  graphs: [{
    title: 'Členy $x_n$ – sudé $\\to4$, liché $\\to-4$',
    x: [0, 61], y: [-6, 6],
    seq: { a: n => n * Math.log(Math.pow(-1, n) / n + 1) * 4 * Math.pow(2 - Math.pow(2, -n), 1 / n), from: 2, to: 60, label: '$x_n$' },
    hlines: [{ y: 4, label: '4' }, { y: -4, label: '−4' }],
    note: 'Odmocnina je počítána v ekvivalentním tvaru $4\\sqrt[n]{2-2^{-n}}$.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}(\ln x)^{\sqrt[4]{x^2+1}-\sqrt{x+1}}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Přepište na $\exp\left(\left(\sqrt[4]{x^2+1}-\sqrt{x+1}\right)\ln\ln x\right)$. Rozdíl odmocnin rozšiřte (dvakrát) – je řádu $-\frac{1}{2\sqrt x}$, a $\ln\ln x\ll\sqrt x$.`,
  tags: ['typ ∞^0', 'rozšíření odmocnin', 'růstová škála', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x>e$ je $\ln x>1>0$, takže
$$(\ln x)^{\sqrt[4]{x^2+1}-\sqrt{x+1}}=\exp\Big(\underbrace{\left(\sqrt[4]{x^2+1}-\sqrt{x+1}\right)}_{=:d(x)}\ln(\ln x)\Big).$$
Exponent je typu „$(\infty-\infty)\cdot\infty$“; spočteme nejprve $d(x)$.` },
    { t: 'Rozdíl odmocnin', b: String.raw`Rozšíříme dvakrát (vzorec $a-b=\frac{a^2-b^2}{a+b}$):
$$d(x)=\frac{\sqrt{x^2+1}-(x+1)}{\sqrt[4]{x^2+1}+\sqrt{x+1}}=\frac{x^2+1-(x+1)^2}{\left(\sqrt{x^2+1}+x+1\right)\left(\sqrt[4]{x^2+1}+\sqrt{x+1}\right)}=\frac{-2x}{\left(\sqrt{x^2+1}+x+1\right)\left(\sqrt[4]{x^2+1}+\sqrt{x+1}\right)}.$$
Ve jmenovateli vytkneme $x$ a $\sqrt x$:
$$\sqrt x\,d(x)=\frac{-2}{\left(\sqrt{1+x^{-2}}+1+\frac1x\right)\left(\sqrt[4]{1+x^{-2}}+\sqrt{1+\frac1x}\right)}\;\longrightarrow\;\frac{-2}{2\cdot2}=-\frac12$$
(spojitost odmocnin v bodě $1$ a aritmetika limit).` },
    { t: 'Limita exponentu', b: String.raw`$$d(x)\ln\ln x=\sqrt x\,d(x)\cdot\frac{\ln\ln x}{\sqrt x}.$$
Podle růstové škály je $\frac{\ln y}{y}\to0$ a $\frac{\ln x}{\sqrt x}\to0$, tedy $\frac{\ln\ln x}{\sqrt x}=\frac{\ln\ln x}{\ln x}\cdot\frac{\ln x}{\sqrt x}\to0\cdot0=0$ (první zlomek podle VOLSF s vnitřní $\ln x\to+\infty$).
Exponent $\to-\frac12\cdot0=0$.` },
    { t: 'Závěr', b: String.raw`Funkce $\exp$ je spojitá v $0$, proto
$$\lim_{x\to+\infty}(\ln x)^{\sqrt[4]{x^2+1}-\sqrt{x+1}}=e^0=1.$$
Konvergence je pomalá (exponent je řádu $-\frac{\ln\ln x}{2\sqrt x}$), hodnoty se k $1$ blíží zdola.` },
  ],
  graphs: [{
    title: 'Graf $h(x)=(\\ln x)^{\\sqrt[4]{x^2+1}-\\sqrt{x+1}}$',
    x: [1, 400], y: [0.6, 1.2],
    fns: [{ f: x => Math.pow(Math.log(x), Math.pow(x * x + 1, 0.25) - Math.sqrt(x + 1)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce (včetně jednostranných derivací)
$$g(x)=\arcsin\left((1-x^2)^2\right).$$`,
  answer: String.raw`$D_g=[-\sqrt2,\sqrt2]$, $g$ je spojitá na $D_g$. Pro $x\in(-\sqrt2,0)\cup(0,\sqrt2)$: $g'(x)=\dfrac{-4x(1-x^2)}{\sqrt{1-(1-x^2)^4}}$. $g'_+(0)=-2$, $g'_-(0)=2$ (derivace v $0$ neexistuje), $g'_-(\sqrt2)=+\infty$, $g'_+(-\sqrt2)=-\infty$.`,
  hint: String.raw`Problémové jsou body, kde je argument arcsinu roven $1$: $x=0$ a $x=\pm\sqrt2$. Tam použijte větu o limitě derivace a $1-t^4=(1-t)(1+t)(1+t^2)$.`,
  tags: ['arcsin', 'jednostranné derivace', 'věta o limitě derivace', 'nevlastní derivace'],
  steps: [
    { t: 'Definiční obor a spojitost', b: String.raw`Musí platit $-1\le(1-x^2)^2\le1$. Levá nerovnost platí vždy, pravá $\iff|1-x^2|\le1\iff0\le x^2\le2$. Tedy $D_g=[-\sqrt2,\sqrt2]$. $g$ je složení spojitých funkcí, je spojitá na $D_g$ (v krajních bodech jednostranně). Funkce je sudá.` },
    { t: 'Derivace mimo problémové body', b: String.raw`$\arcsin$ má vlastní derivaci na $(-1,1)$. Argument $t=(1-x^2)^2\in[0,1]$ se rovná $1$ právě pro $x=0$ a $x=\pm\sqrt2$. Pro ostatní $x\in D_g$ je podle věty o derivaci složené funkce
$$g'(x)=\frac{1}{\sqrt{1-(1-x^2)^4}}\cdot2(1-x^2)\cdot(-2x)=\frac{-4x(1-x^2)}{\sqrt{1-(1-x^2)^4}}.$$
(V bodech $\pm1$ je $g'(\pm1)=0$.)` },
    { t: 'Bod 0', b: String.raw`$g$ je spojitá v $0$, použijeme větu o limitě derivace. Označme $w=1-x^2$; pak $1-w^4=(1-w)(1+w)(1+w^2)=x^2(1+w)(1+w^2)$, takže pro $x\ne0$ blízko $0$
$$g'(x)=\frac{-4x\,w}{|x|\sqrt{(1+w)(1+w^2)}}=-4\operatorname{sgn}x\cdot\frac{w}{\sqrt{(1+w)(1+w^2)}}.$$
Pro $x\to0$ je $w\to1$ a zlomek $\to\frac{1}{\sqrt{2\cdot2}}=\frac12$. Proto
$$g'_+(0)=-2,\qquad g'_-(0)=2.$$
Derivace v $0$ neexistuje – graf má hrot (maximum $g(0)=\frac\pi2$).` },
    { t: 'Krajní body ±√2', b: String.raw`Pro $x\to\sqrt2^-$: $w=1-x^2\to-1^+$, čitatel $-4x\,w\to-4\sqrt2\cdot(-1)=4\sqrt2>0$ a jmenovatel $\sqrt{1-w^4}\to0^+$. Podle věty o limitě derivace (g je spojitá zleva v $\sqrt2$)
$$g'_-(\sqrt2)=+\infty.$$
Ze sudosti (resp. stejným výpočtem: čitatel $\to-4\sqrt2$) $g'_+(-\sqrt2)=-\infty$. Graf má v krajních bodech svislé tečny; z druhé strany derivace nemají smysl (mimo $D_g$).` },
    { t: 'Shrnutí', b: String.raw`$g$ je spojitá na $[-\sqrt2,\sqrt2]$, vlastní derivaci má na $(-\sqrt2,0)\cup(0,\sqrt2)$ danou vzorcem výše; $g'_\pm(0)=\mp2$, $g'_-(\sqrt2)=+\infty$, $g'_+(-\sqrt2)=-\infty$.` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\arcsin((1-x^2)^2)$ a $g\'(x)$',
    x: [-1.6, 1.6], y: [-3, 3],
    fns: [
      { f: x => arcsin((1 - x * x) ** 2), label: '$g(x)$', plain: 'g' },
      { f: x => -4 * x * (1 - x * x) / Math.sqrt(1 - (1 - x * x) ** 4), label: "$g'(x)$", plain: "g'", dash: true },
    ],
    points: [
      { x: 0, y: Math.PI / 2, label: 'hrot' },
      { x: Math.sqrt(2), y: Math.PI / 2, label: 'svislá tečna' }, { x: -Math.sqrt(2), y: Math.PI / 2, label: 'svislá tečna' },
      { x: 0, y: 2, open: true }, { x: 0, y: -2, open: true },
    ],
    note: 'Prázdné body v $x=0$: jednostranné limity derivace $\\pm2$.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\begin{cases}\exp\left(\frac{2x-1}{x^2}\right) & \text{pro } x\neq0,\\ 0 & \text{pro } x=0.\end{cases}$$`,
  answer: String.raw`$D_f=\mathbb R$, $f$ spojitá, $H_f=[0,e]$. Klesající na $(-\infty,0]$ a na $[1,\infty)$, rostoucí na $[0,1]$; globální minimum $f(0)=0$, globální maximum $f(1)=e$. $f'(0)=0$. Konvexní na $(-\sqrt2,\frac12]$ a $[\sqrt2,\infty)$, konkávní na $(-\infty,-\sqrt2]$ a $[\frac12,\sqrt2]$; inflexní body $-\sqrt2$, $\frac12$, $\sqrt2$. Vodorovná asymptota $y=1$ v $\pm\infty$.`,
  hint: String.raw`V nule ukažte spojitost ($\frac{2x-1}{x^2}\to-\infty$) a derivaci spočtěte limitou derivace. $f'=f\cdot\frac{2(1-x)}{x^3}$, $f''=f\cdot\frac{2(2x-1)(x^2-2)}{x^6}$.`,
  tags: ['průběh', 'exponenciála', 'věta o limitě derivace', 'inflexe', 'asymptoty'],
  steps: [
    { t: '1. Definiční obor, spojitost', b: String.raw`$D_f=\mathbb R$. Pro $x\ne0$ je $f$ spojitá (složení spojitých funkcí). V bodě $0$: $\frac{2x-1}{x^2}\to\frac{-1}{0^+}=-\infty$ z obou stran, a protože $\lim_{z\to-\infty}e^z=0$, je $\lim_{x\to0}f(x)=0=f(0)$ (VOLSF). <b>$f$ je spojitá na $\mathbb R$.</b>
Funkce není sudá ani lichá, není periodická. $f>0$ pro $x\ne0$, jediný nulový bod je $0$. Pro orientaci: $f(\frac12)=e^0=1$.` },
    { t: '2. Limity v ±∞', b: String.raw`$\frac{2x-1}{x^2}=\frac2x-\frac1{x^2}\to0$, tedy $\lim_{x\to\pm\infty}f(x)=e^0=1$ (spojitost exp v $0$).
Navíc pro $x<0$ je exponent záporný, tedy $f<1$; pro $x>\frac12$ je $f>1$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x\ne0$:
$$f'(x)=f(x)\cdot\frac{2x^2-(2x-1)\,2x}{x^4}=f(x)\cdot\frac{2(1-x)}{x^3}.$$
$f(x)>0$, znaménko určuje $\frac{1-x}{x^3}$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
Lokální minimum v $0$: $f(0)=0$ – je to zároveň <b>globální minimum</b> ($f\ge0$). Lokální maximum v $1$: $f(1)=e^{1}=e$. Protože na $(-\infty,0]$ je $f<1$ a na $[1,\infty)$ klesá k $1$, je $f(1)=e$ <b>globální maximum</b>.` },
    { t: '4. Derivace v bodě 0', b: String.raw`$f$ je v $0$ spojitá, podle věty o limitě derivace
$$f'(0)=\lim_{x\to0}e^{\frac{2x-1}{x^2}}\cdot\frac{2(1-x)}{x^3}.$$
Substituce $t=\frac1x$ ($|t|\to\infty$): výraz je $e^{2t-t^2}\cdot2(1-\tfrac1t)t^3=2(t^3-t^2)e^{2t}e^{-t^2}\to0$, protože $e^{-t^2}$ klesá rychleji než roste $|t|^3e^{2t}$ (růstová škála: $\frac{|t|^3e^{2t}}{e^{t^2}}=|t|^3e^{-t(t-2)}\to0$). Tedy <b>$f'(0)=0$</b>, graf se v počátku dotýká osy $x$.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`Pro $x\ne0$:
$$f''(x)=f(x)\left[\frac{4(1-x)^2}{x^6}+\left(\frac{2}{x^3}-\frac{2}{x^2}\right)'\right]=f(x)\left[\frac{4(1-x)^2}{x^6}-\frac6{x^4}+\frac4{x^3}\right]=\frac{2f(x)}{x^6}\,(2x-1)(x^2-2).$$
(Polynom $4x^3-2x^2-8x+4=2(2x-1)(x^2-2)$.) Znaménko určuje $(2x-1)(x^2-2)$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,-\sqrt2)$</th><th>$(-\sqrt2,0)$</th><th>$(0,\frac12)$</th><th>$(\frac12,\sqrt2)$</th><th>$(\sqrt2,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Protože $f'$ je spojitá v $0$ a roste na $(-\sqrt2,\frac12)$, je $f$ konvexní na celém $[-\sqrt2,\frac12]$; bod $0$ není inflexní. <b>Inflexní body:</b> $-\sqrt2$ ($f=e^{-\sqrt2-\frac12}\approx0{,}147$), $\frac12$ ($f=1$), $\sqrt2$ ($f=e^{\sqrt2-\frac12}\approx2{,}495$).` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou (spojitost na $\mathbb R$). V $\pm\infty$ je $\lim f=1$, tedy <b>$y=1$ je vodorovná asymptota v $+\infty$ i $-\infty$</b>. Graf protíná asymptotu v $x=\frac12$; pro $x\to-\infty$ se k ní blíží zdola, pro $x\to+\infty$ shora.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$f$ je spojitá, $f(0)=0$ je globální minimum a $f(1)=e$ globální maximum, proto $H_f=[0,e]$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\exp\\left(\\frac{2x-1}{x^2}\\right)$, $f(0)=0$',
    x: [-6, 8], y: [-0.3, 3],
    fns: [{ f: x => x === 0 ? 0 : Math.exp((2 * x - 1) / (x * x)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 1 }],
    points: [
      { x: 0, y: 0, label: 'glob. min' },
      { x: 1, y: Math.E, label: 'glob. max e' },
      { x: 0.5, y: 1, label: 'inflexe' },
      { x: Math.SQRT2, y: Math.exp(Math.SQRT2 - 0.5), label: 'inflexe' },
      { x: -Math.SQRT2, y: Math.exp(-Math.SQRT2 - 0.5), label: 'inflexe' },
    ],
  }],
},
]);
