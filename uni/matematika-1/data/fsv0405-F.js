addSource({ id: 'fsv0405-F', name: 'ZS 2004/05 (IES FSV), verze F', lecturer: 'neuvedeno', year: '2004/05', file: 'karlin.mff.cuni.cz/~kalenda/pis-fsv/0405/mi_f.pdf' }, [
{
  n: 1, cat: 'posl', points: 15, level: 1,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\log\left(2^n+3^n+4^n\right)\cdot\sin\frac5n.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$10\log2$`,
  hint: String.raw`V logaritmu vytkněte $4^n$, sinus porovnejte s $\frac5n$.`,
  tags: ['logaritmus', 'vytknutí', 'Heineho věta'],
  steps: [
    { t: 'Logaritmus', b: String.raw`$$\log(2^n+3^n+4^n)=n\log4+\log\left(1+\left(\tfrac34\right)^n+\left(\tfrac12\right)^n\right),$$
takže $\dfrac{\log(2^n+3^n+4^n)}n\to\log4+0=2\log2$.` },
    { t: 'Sinus', b: String.raw`Podle <b>Heineho věty</b> a $\lim_{y\to0}\frac{\sin y}y=1$ ($y_n=\frac5n\to0$, $y_n\neq0$):
$$n\sin\frac5n=5\cdot\frac{\sin\frac5n}{\frac5n}\to5.$$` },
    { t: 'Závěr', b: String.raw`$$\frac{\log(2^n+3^n+4^n)}n\cdot n\sin\frac5n\to2\log2\cdot5=\mathbf{10\log2}\approx6{,}931.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti $a_n$ a limita $10\\log2$',
    x: [0, 41], y: [-3, 9],
    seq: { a: n => ln(pow(2, n) + pow(3, n) + pow(4, n)) * sin(5 / n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 10 * Math.LN2, label: 'L = 10 log 2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{\sqrt{e^{(x^2)}-1}}{\operatorname{arctg}x}.$$`,
  answer: String.raw`Limita neexistuje: zleva $-1$, zprava $1$.`,
  hint: String.raw`$\sqrt{x^2}=|x|$. Počítejte jednostranné limity.`,
  tags: ['jednostranné limity', 'neexistence limity', 'VOLSF'],
  steps: [
    { t: 'Úprava', b: String.raw`Pro $x\neq0$:
$$\frac{\sqrt{e^{x^2}-1}}{\operatorname{arctg}x}=\sqrt{\frac{e^{x^2}-1}{x^2}}\cdot\frac{|x|}x\cdot\frac x{\operatorname{arctg}x}.$$` },
    { t: 'Dílčí limity', b: String.raw`Podle <b>VOLSF</b> (vnější $\lim_{y\to0}\frac{e^y-1}y=1$, vnitřní $x^2\to0$, $x^2\neq0$) a spojitosti odmocniny jde první činitel k $1$. Dále $\dfrac x{\operatorname{arctg}x}\to1$ (známá limita).` },
    { t: 'Závěr', b: String.raw`$\frac{|x|}x=\operatorname{sgn}x$, proto je limita zprava $1$ a zleva $-1$. <b>Oboustranná limita neexistuje.</b>` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.5, 1.5], y: [-3, 3],
    fns: [{ f: x => abs(x) < 1e-7 ? NaN : sqrt(Math.expm1(x * x)) / arctg(x), label: '$h(x)$', plain: 'h' }],
    points: [{ x: 0, y: 1, open: true, label: 'zprava 1' }, { x: 0, y: -1, open: true, label: 'zleva −1' }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=(e+|x|)^x$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$ a $f'(x)=(e+|x|)^x\left(\log(e+|x|)+\dfrac{|x|}{e+|x|}\right)$ pro všechna $x\in\mathbb R$, speciálně $f'(0)=1$.`,
  hint: String.raw`Přepište jako $e^{x\log(e+|x|)}$. Bod $0$ vyšetřete zvlášť.`,
  tags: ['obecná mocnina', 'absolutní hodnota', 'věta o limitě derivace'],
  steps: [
    { t: 'Spojitost', b: String.raw`$e+|x|>0$, tedy $D_f=\mathbb R$ a $f(x)=e^{x\log(e+|x|)}$ je <b>spojitá na $\mathbb R$</b>.` },
    { t: 'Derivace pro x ≠ 0', b: String.raw`Protože $(|x|)'=\operatorname{sgn}x$ a $x\operatorname{sgn}x=|x|$:
$$f'(x)=(e+|x|)^x\left(\log(e+|x|)+\frac{x\operatorname{sgn}x}{e+|x|}\right)=(e+|x|)^x\left(\log(e+|x|)+\frac{|x|}{e+|x|}\right).$$` },
    { t: 'Bod 0', b: String.raw`$f$ je v $0$ spojitá a $\lim_{x\to0}f'(x)=e^0(\log e+0)=1$. Podle věty o limitě derivace <b>$f'(0)=1$</b>, což souhlasí s dosazením do vzorce. Derivace tedy existuje všude.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(e+|x|)^x$ a tečna v $0$',
    x: [-3, 1.6], y: [-1, 8],
    fns: [{ f: x => pow(Math.E + abs(x), x), label: '$f(x)$', plain: 'f' }, { f: x => 1 + x, label: '$1+x$', plain: '1+x', dash: true }],
    points: [{ x: 0, y: 1 }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{4^x-\frac52}{(2^x-2)^2}.$$`,
  answer: String.raw`$D_f=\mathbb R\setminus\{1\}$, $H_f=[-\frac53,\infty)$. Klesající na $(-\infty,\log_2\frac54]$ a $(1,\infty)$, rostoucí na $[\log_2\frac54,1)$; globální minimum $f(\log_2\frac54)=-\frac53$. Konkávní na $(-\infty,0]$, konvexní na $[0,1)$ a $(1,\infty)$, inflexe $0$. Asymptoty $x=1$, $y=-\frac58$ v $-\infty$, $y=1$ v $+\infty$.`,
  hint: String.raw`Označte $s=2^x>0$, pak $f=\frac{s^2-\frac52}{(s-2)^2}$ a $\frac{ds}{dx}=s\ln2$.`,
  tags: ['průběh', 'exponenciála', 'substituce', 'vodorovná asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`$2^x=2\iff x=1$, tedy $D_f=\mathbb R\setminus\{1\}$, na něm je $f$ spojitá. S $s=2^x\in(0,\infty)$ je $f(x)=g(s)=\dfrac{s^2-\frac52}{(s-2)^2}$. Není sudá, lichá ani periodická. Nulový bod $x=\log_4\frac52\approx0{,}661$.` },
    { t: '2. Limity', b: String.raw`<ul>
<li>$x\to-\infty$: $s\to0$, $f\to-\frac{5/2}4=-\frac58$.</li>
<li>$x\to+\infty$: $s\to\infty$, $f\to1$.</li>
<li>$x\to1$: čitatel jde k $\frac32>0$, jmenovatel k $0^+$, $f\to+\infty$ z obou stran.</li>
</ul>` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$g'(s)=\frac{2s(s-2)-2\left(s^2-\frac52\right)}{(s-2)^3}=\frac{5-4s}{(s-2)^3},\qquad f'(x)=\ln2\cdot\frac{s(5-4s)}{(s-2)^3}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,\log_2\frac54)$</th><th>$(\log_2\frac54,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
V $\log_2\frac54\approx0{,}322$ je $f=\dfrac{\frac{25}{16}-\frac{40}{16}}{\frac9{16}}=-\dfrac53$. Na $(1,\infty)$ je $f>1$, minimum je tedy <b>globální</b>. Maximum není.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`Derivujeme $s\,g'(s)=\dfrac{5s-4s^2}{(s-2)^3}$ podle $s$ a vynásobíme $s\ln^22$:
$$f''(x)=\ln^22\cdot s\cdot\frac{4s^2+6s-10}{(s-2)^4}=2\ln^22\cdot\frac{s(2s+5)(s-1)}{(s-2)^4}.$$
Znaménko určuje $s-1$, tedy znaménko $x$: <b>konkávní</b> na $(-\infty,0]$, <b>konvexní</b> na $[0,1)$ a $(1,\infty)$. <b>Inflexní bod</b> $0$, $f(0)=-\frac32$.` },
    { t: '5. Asymptoty', b: String.raw`Svislá $x=1$, vodorovné $y=1$ v $+\infty$ a $y=-\frac58$ v $-\infty$.` },
    { t: '6. Obor hodnot a graf', b: String.raw`Na $[\log_2\frac54,1)$ roste $f$ spojitě od $-\frac53$ do $+\infty$, jinde není menší. Proto $H_f=[-\frac53,\infty)$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac{4^x-5/2}{(2^x-2)^2}$',
    x: [-4, 6], y: [-3, 7],
    fns: [{ f: x => (pow(4, x) - 2.5) / (pow(2, x) - 2) ** 2, label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: 1 }, { k: 0, q: 1 }, { k: 0, q: -5 / 8 }],
    points: [{ x: ln(1.25) / Math.LN2, y: -5 / 3, label: 'min' }, { x: 0, y: -1.5, label: 'inflexe' }],
  }],
},
]);
