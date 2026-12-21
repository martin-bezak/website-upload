addSource({
  id: 'johanis1516-A',
  name: 'Johanis – ZS 2015/16, písemka A',
  lecturer: 'Johanis',
  year: '2015/16',
  file: '1_2015_2016_Johanis_zkouskove_pisemky_pisemkaA.pdf',
}, [
{
  n: 1, cat: 'posl', points: 12, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{(n+2016)!}{n^{2016}}\cdot\frac{\sqrt{(n!)^2+2016^n}-\sqrt{(n!)^2-n^{2016}}}{2016^n}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Rozdíl odmocnin rozšiřte na $\frac{a-b}{\sqrt a+\sqrt b}$. Pak vydělte vše „největšími“ členy ($n!$ pod odmocninou, $2016^n$ v čitateli) a $\frac{(n+2016)!}{n!\,n^{2016}}$ zapište jako součin $2016$ zlomků.`,
  tags: ['rozšíření odmocnin', 'růstová škála', 'faktoriál', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření rozdílu odmocnin', b: String.raw`
Obě odmocniny se chovají jako $n!$, v čitateli je tedy typ „$\infty-\infty$“. Použijeme $\sqrt a-\sqrt b=\dfrac{a-b}{\sqrt a+\sqrt b}$:
$$\sqrt{(n!)^2+2016^n}-\sqrt{(n!)^2-n^{2016}}=\frac{2016^n+n^{2016}}{\sqrt{(n!)^2+2016^n}+\sqrt{(n!)^2-n^{2016}}}.$$
(Pro velká $n$ je $(n!)^2>n^{2016}$, takže druhá odmocnina je definována.)` },
    { t: 'Vytknutí dominantních členů', b: String.raw`
Ve jmenovateli vytkneme $n!$, v čitateli $2016^n$:
$$a_n=\underbrace{\frac{(n+2016)!}{n!\,n^{2016}}}_{=:P_n}\cdot\frac{1+\dfrac{n^{2016}}{2016^n}}{\sqrt{1+\dfrac{2016^n}{(n!)^2}}+\sqrt{1-\dfrac{n^{2016}}{(n!)^2}}}.$$
Zbývá spočítat limity jednotlivých částí.` },
    { t: 'Limita $P_n$', b: String.raw`
$$P_n=\frac{(n+1)(n+2)\cdots(n+2016)}{n^{2016}}=\prod_{k=1}^{2016}\left(1+\frac kn\right).$$
Je to součin <b>pevného</b> počtu ($2016$) posloupností, z nichž každá má limitu $1$. Podle aritmetiky limit je $\lim P_n=1^{2016}=1$.
(Pozor: počet činitelů nezávisí na $n$, jinak by tento argument neplatil – srovnej s $(1+\frac1n)^n\to e$.)` },
    { t: 'Ostatní limity – růstová škála', b: String.raw`
<ul>
<li>$\dfrac{n^{2016}}{2016^n}\to0$, protože mocnina roste pomaleji než exponenciála ($n^a\ll q^n$ pro $q>1$).</li>
<li>$\dfrac{2016^n}{(n!)^2}\le\dfrac{2016^n}{n!}\to0$, protože $q^n\ll n!$.</li>
<li>$\dfrac{n^{2016}}{(n!)^2}=\dfrac{n^{2016}}{2016^n}\cdot\dfrac{2016^n}{(n!)^2}\to0\cdot0=0$.</li>
</ul>
Odmocnina je spojitá v bodě $1$, takže obě odmocniny ve jmenovateli konvergují k $\sqrt1=1$ (Heineho věta / spojitost).` },
    { t: 'Závěr', b: String.raw`Jmenovatel má limitu $1+1=2\neq0$, takže podle aritmetiky limit
$$\lim_{n\to\infty}a_n=1\cdot\frac{1+0}{1+1}=\frac12.$$` },
  ],
  note: 'Konvergence je velmi pomalá: $P_n\\approx e^{2016^2/(2n)}$, takže blízko $1/2$ jsou členy až pro $n$ řádově $10^8$. Graf proto ukazuje vybranou podposloupnost $a_{10^7k}$.',
  graphs: [{
    title: 'Podposloupnost $a_{n}$ pro $n=10^7k$, $k=1,\\dots,40$ (osa $x$ = $k$)',
    x: [0, 41], y: [0.45, 0.65],
    seq: { a: k => { const n = 1e7 * k; let s = 0; for (let j = 1; j <= 2016; j++) s += Math.log1p(j / n);
      const lf = n * Math.log(n) - n + 0.5 * Math.log(2 * Math.PI * n) + 1 / (12 * n);
      const r1 = Math.exp(2016 * Math.log(n) - n * Math.log(2016)), r2 = Math.exp(n * Math.log(2016) - 2 * lf), r3 = Math.exp(2016 * Math.log(n) - 2 * lf);
      return Math.exp(s) * (1 + r1) / (Math.sqrt(1 + r2) + Math.sqrt(1 - r3)); }, from: 1, to: 40, label: '$a_{10^7k}$' },
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 18, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0+}\left(\frac{\cos\sqrt x}{1+\sqrt{\sin x}}\right)^{\frac{\sqrt{1+\sqrt x}-\sqrt{1-\sqrt{\sin x}}}{x}}.$$`,
  answer: String.raw`$\dfrac1e$`,
  hint: String.raw`Typ $1^\infty$: přepište na $\exp(b(x)\log a(x))$, exponent rozšiřte (rozdíl odmocnin) a v součinu vydělte i vynásobte $\sqrt x$.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`
Označme $a(x)=\dfrac{\cos\sqrt x}{1+\sqrt{\sin x}}$ a $b(x)=\dfrac{\sqrt{1+\sqrt x}-\sqrt{1-\sqrt{\sin x}}}{x}$. Pro $x\in(0,1)$ je $a(x)>0$, tedy
$$a(x)^{b(x)}=\exp\big(b(x)\log a(x)\big).$$
$a(x)\to1$, $b(x)\to+\infty$ (viz níže) – typ $1^\infty$.` },
    { t: 'Úprava exponentu', b: String.raw`
Rozšíříme rozdíl odmocnin:
$$b(x)=\frac{(1+\sqrt x)-(1-\sqrt{\sin x})}{x\left(\sqrt{1+\sqrt x}+\sqrt{1-\sqrt{\sin x}}\right)}=\frac{\sqrt x+\sqrt{\sin x}}{x\left(\sqrt{1+\sqrt x}+\sqrt{1-\sqrt{\sin x}}\right)}.$$
Protože $\log a(x)=\log\cos\sqrt x-\log(1+\sqrt{\sin x})$, dostaneme
$$b(x)\log a(x)=\underbrace{\frac{\sqrt x+\sqrt{\sin x}}{\sqrt x}}_{A(x)}\cdot\underbrace{\frac{1}{\sqrt{1+\sqrt x}+\sqrt{1-\sqrt{\sin x}}}}_{B(x)}\cdot\underbrace{\left(\frac{\log\cos\sqrt x}{\sqrt x}-\frac{\log(1+\sqrt{\sin x})}{\sqrt x}\right)}_{C(x)}.$$` },
    { t: 'Limity $A$ a $B$', b: String.raw`
$A(x)=1+\sqrt{\dfrac{\sin x}{x}}\to1+\sqrt1=2$ (známá limita $\frac{\sin x}{x}\to1$ a spojitost odmocniny).<br>
$B(x)\to\dfrac{1}{\sqrt1+\sqrt1}=\dfrac12$ (spojitost, $\sqrt x\to0$, $\sqrt{\sin x}\to0$).` },
    { t: 'Limita $C$ – první člen', b: String.raw`
Pro $x\in(0,4\pi^2)$ je $\cos\sqrt x\neq1$, takže
$$\frac{\log\cos\sqrt x}{\sqrt x}=\frac{\log\cos\sqrt x}{\cos\sqrt x-1}\cdot\frac{\cos\sqrt x-1}{(\sqrt x)^2}\cdot\sqrt x\;\to\;1\cdot\left(-\frac12\right)\cdot0=0.$$
První zlomek: <b>VOLSF</b> s vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$, vnitřní $y=\cos\sqrt x\to1$ a $y\neq1$ na $P_+(0,4\pi^2)$. Druhý: VOLSF s vnější $\lim_{t\to0}\frac{\cos t-1}{t^2}=-\frac12$ a vnitřní $t=\sqrt x\to0$, $t\neq0$.` },
    { t: 'Limita $C$ – druhý člen', b: String.raw`
Pro $x\in(0,\pi)$ je $\sqrt{\sin x}>0$, takže
$$\frac{\log(1+\sqrt{\sin x})}{\sqrt x}=\frac{\log(1+\sqrt{\sin x})}{\sqrt{\sin x}}\cdot\sqrt{\frac{\sin x}{x}}\to1\cdot1=1$$
(VOLSF s vnější $\lim_{y\to0}\frac{\log(1+y)}{y}=1$, vnitřní $y=\sqrt{\sin x}\to0$, $y\neq0$). Tedy $C(x)\to0-1=-1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit $b(x)\log a(x)\to2\cdot\frac12\cdot(-1)=-1$ a ze spojitosti $\exp$ v bodě $-1$:
$$\lim_{x\to0+}a(x)^{b(x)}=e^{-1}=\frac1e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce z úlohy pro $x\\in(0;1{,}2)$',
    x: [0, 1.2], y: [0, 1],
    fns: [{ f: x => Math.pow(cos(sqrt(x)) / (1 + sqrt(sin(x))), (sqrt(1 + sqrt(x)) - sqrt(1 - sqrt(sin(x)))) / x), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 1 / Math.E, label: 'L = 1/e' }],
    points: [{ x: 0, y: 1 / Math.E, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\sqrt{\big||x|-1\big|}\,\left(e^{x^2}-1\right).$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$.
$$f'(x)=\begin{cases}\frac{-1}{2\sqrt{-x-1}}(e^{x^2}-1)+2xe^{x^2}\sqrt{-x-1}, & x\in(-\infty,-1),\\[2pt] \frac{1}{2\sqrt{x+1}}(e^{x^2}-1)+2xe^{x^2}\sqrt{x+1}, & x\in(-1,0),\\[2pt] \frac{-1}{2\sqrt{1-x}}(e^{x^2}-1)+2xe^{x^2}\sqrt{1-x}, & x\in(0,1),\\[2pt] \frac{1}{2\sqrt{x-1}}(e^{x^2}-1)+2xe^{x^2}\sqrt{x-1}, & x\in(1,\infty);\end{cases}$$
$f'_-(-1)=-\infty$, $f'_+(-1)=+\infty$, $f'(0)=0$, $f'_-(1)=-\infty$, $f'_+(1)=+\infty$.`,
  hint: String.raw`Rozepište absolutní hodnoty na intervalech $(-\infty,-1)$, $(-1,0)$, $(0,1)$, $(1,\infty)$. Problémové body jsou $\pm1$ (nula pod odmocninou) a $0$ (zlom $|x|$) – tam počítejte z definice.`,
  tags: ['absolutní hodnota', 'jednostranné derivace', 'derivace z definice', 'sudá funkce'],
  steps: [
    { t: 'Spojitost a rozepsání', b: String.raw`$f$ je složena ze spojitých funkcí ($|\cdot|$, $\sqrt{\cdot}$, $\exp$, polynomy), proto je <b>spojitá na celém $\mathbb R$</b>. Navíc je sudá: $f(-x)=f(x)$.
$$\big||x|-1\big|=\begin{cases}-x-1,& x\le-1,\\ x+1,& -1\le x\le0,\\ 1-x,& 0\le x\le1,\\ x-1,& x\ge1.\end{cases}$$` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`Na každém z intervalů $(-\infty,-1)$, $(-1,0)$, $(0,1)$, $(1,\infty)$ je výraz pod odmocninou kladný a hladký, takže podle pravidla pro derivaci součinu a složené funkce, např. na $(1,\infty)$:
$$f'(x)=\frac{1}{2\sqrt{x-1}}\left(e^{x^2}-1\right)+2xe^{x^2}\sqrt{x-1},$$
a analogicky na ostatních intervalech (viz výsledek; na $(-\infty,-1)$ a $(0,1)$ vnitřní derivace dává znaménko $-$).` },
    { t: 'Derivace v bodě 1', b: String.raw`$f(1)=0$. Z definice pro $h\to0+$:
$$\frac{f(1+h)-f(1)}{h}=\frac{\sqrt h\,(e^{(1+h)^2}-1)}{h}=\frac{e^{(1+h)^2}-1}{\sqrt h}\to\frac{e-1}{0^+}=+\infty,$$
$$\frac{f(1-h)-f(1)}{-h}=-\frac{\sqrt h\,(e^{(1-h)^2}-1)}{h}=-\frac{e^{(1-h)^2}-1}{\sqrt h}\to-\infty.$$
Tedy $f'_+(1)=+\infty$, $f'_-(1)=-\infty$; derivace v $1$ neexistuje (graf má „hrot“ se svislou tečnou).` },
    { t: 'Derivace v bodě −1', b: String.raw`Protože $f$ je sudá, platí $f'_+(-1)=-f'_-(1)=+\infty$ a $f'_-(-1)=-f'_+(1)=-\infty$. (Lze ověřit i přímo z definice stejně jako v bodě $1$.)` },
    { t: 'Derivace v bodě 0', b: String.raw`$f(0)=0$. Pro $0<|x|<1$:
$$\frac{f(x)-f(0)}{x}=\sqrt{1-|x|}\cdot\frac{e^{x^2}-1}{x^2}\cdot x\to1\cdot1\cdot0=0,$$
kde $\frac{e^{x^2}-1}{x^2}\to1$ podle VOLSF (vnější $\frac{e^y-1}{y}\to1$, vnitřní $y=x^2\neq0$). Tedy $f'(0)=0$ (zlom funkce $|x|$ se díky činiteli $e^{x^2}-1$ neprojeví).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt{||x|-1|}\\,(e^{x^2}-1)$',
    x: [-1.7, 1.7], y: [-0.5, 12],
    fns: [{ f: x => sqrt(abs(abs(x) - 1)) * (exp(x * x) - 1), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: 0, label: 'svislé tečny' }, { x: 1, y: 0, label: 'svislé tečny' }, { x: 0, y: 0, label: "f'(0)=0" }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\frac{x^2+3x+2}{e^{|x-1|}}.$$`,
  answer: String.raw`$D_f=\mathbb R$, $f$ spojitá na $\mathbb R$, $\lim_{x\to\pm\infty}f(x)=0$, $f'_-(1)=11$, $f'_+(1)=-1$. Rostoucí na $\left(-\infty,\frac{-5-\sqrt5}2\right]$ a $\left[\frac{-5+\sqrt5}2,1\right]$, klesající na $\left[\frac{-5-\sqrt5}2,\frac{-5+\sqrt5}2\right]$ a $[1,\infty)$. V $1$ globální maximum $f(1)=6$, v $\frac{-5+\sqrt5}2$ globální minimum $(2-\sqrt5)e^{(\sqrt5-7)/2}\approx-0{,}0218$, v $\frac{-5-\sqrt5}2$ lokální maximum. Ryze konvexní na $(-\infty,-5)$, $(-2,1)$, $(2,\infty)$, ryze konkávní na $(-5,-2)$ a $(1,2)$, inflexní body $-5,-2,2$. Asymptota $y=0$ v $\pm\infty$. $H_f=\left[(2-\sqrt5)e^{(\sqrt5-7)/2},\,6\right]$.`,
  hint: String.raw`Rozepište $|x-1|$: pro $x\le1$ je $f(x)=(x^2+3x+2)e^{x-1}$, pro $x\ge1$ je $f(x)=(x^2+3x+2)e^{1-x}$. Každou větev derivujte zvlášť, v bodě $1$ spočtěte jednostranné derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'jednostranné derivace', 'růstová škála'],
  steps: [
    { t: '1. Definiční obor, spojitost, nulové body', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá (složení spojitých funkcí). Není sudá, lichá ani periodická.
$$f(x)=(x+1)(x+2)\,e^{-|x-1|}=\begin{cases}(x^2+3x+2)e^{x-1},& x\le1,\\ (x^2+3x+2)e^{1-x},& x\ge1.\end{cases}$$
Nulové body $-2$ a $-1$; $f<0$ na $(-2,-1)$, jinde $f\ge0$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`
$$\lim_{x\to-\infty}(x^2+3x+2)e^{x-1}=0,\qquad\lim_{x\to+\infty}\frac{x^2+3x+2}{e^{x-1}}=0$$
podle růstové škály (exponenciála roste rychleji než každý polynom; pro $x\to-\infty$ substituce $y=-x$).` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`
$$x<1:\ f'(x)=(x^2+5x+5)e^{x-1},\qquad x>1:\ f'(x)=-(x^2+x-1)e^{1-x}.$$
Kořeny $x^2+5x+5$: $\frac{-5\pm\sqrt5}{2}\approx-3{,}618;\,-1{,}382$ (oba $<1$). Kořeny $x^2+x-1$: $\frac{-1\pm\sqrt5}{2}$, ani jeden není $>1$, takže $f'<0$ na $(1,\infty)$.
<table class="sign"><tr><th>interval</th><th>$(-\infty;-3{,}62)$</th><th>$(-3{,}62;-1{,}38)$</th><th>$(-1{,}38;1)$</th><th>$(1;\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td><td>klesá</td></tr></table>
Lokální maxima: $x=\frac{-5-\sqrt5}2$ ($f\approx0{,}0418$) a $x=1$ ($f(1)=6$); lokální minimum $x=\frac{-5+\sqrt5}2$, $f=(2-\sqrt5)e^{(\sqrt5-7)/2}\approx-0{,}0218$.
Protože $f\ge0$ mimo $(-2,-1)$, je to minimum globální. Globální maximum je $f(1)=6$ (je větší než $0{,}0418$ i než limity $0$).` },
    { t: '4. Jednostranné derivace v bodě 1', b: String.raw`$f$ je v $1$ spojitá a na obou stranách má derivaci, která má jednostrannou limitu, proto podle věty o limitě derivace
$$f'_-(1)=\lim_{x\to1-}(x^2+5x+5)e^{x-1}=11,\qquad f'_+(1)=\lim_{x\to1+}-(x^2+x-1)e^{1-x}=-1.$$
$f'(1)$ neexistuje (graf má v bodě $1$ „zlom“).` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`
$$x<1:\ f''(x)=(x^2+7x+10)e^{x-1}=(x+2)(x+5)e^{x-1},\qquad x>1:\ f''(x)=(x^2-x-2)e^{1-x}=(x-2)(x+1)e^{1-x}.$$
<table class="sign"><tr><th>interval</th><th>$(-\infty,-5)$</th><th>$(-5,-2)$</th><th>$(-2,1)$</th><th>$(1,2)$</th><th>$(2,\infty)$</th></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní body: $-5$, $-2$, $2$. (V bodě $1$ se konvexita také mění, ale $f'(1)$ neexistuje, takže to inflexní bod není.)` },
    { t: '6. Asymptoty a obor hodnot', b: String.raw`Z bodu 2 je $y=0$ asymptota v $-\infty$ i v $+\infty$. Svislé asymptoty nejsou ($f$ je spojitá na $\mathbb R$).
$f$ je spojitá, nabývá globálního minima i maxima, tedy podle Darbouxovy vlastnosti
$$H_f=\left[(2-\sqrt5)e^{(\sqrt5-7)/2},\,6\right].$$` },
    { t: '7. Graf', b: 'Viz grafy níže (druhý je zvětšený výřez oblasti kolem $x\\in(-7,0)$, kde jsou malé extrémy).' },
  ],
  note: 'Oficiální výsledky neuvádějí obor hodnot ani asymptoty; doplněno: $H_f=[(2-\\sqrt5)e^{(\\sqrt5-7)/2},6]$, asymptota $y=0$ v $\\pm\\infty$.',
  graphs: [{
    title: 'Graf $f(x)=(x^2+3x+2)e^{-|x-1|}$',
    x: [-8, 8], y: [-0.5, 6.5],
    fns: [{ f: x => (x * x + 3 * x + 2) * exp(-abs(x - 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 0 }],
    points: [{ x: 1, y: 6, label: 'glob. max' }, { x: 2, y: 12 / Math.E, label: 'inflexe' }],
  }, {
    title: 'Výřez: malé extrémy a inflexe pro $x<0$',
    x: [-8, 0], y: [-0.03, 0.06],
    fns: [{ f: x => (x * x + 3 * x + 2) * exp(-abs(x - 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: 0 }],
    points: [
      { x: (-5 - Math.sqrt(5)) / 2, y: (((-5 - Math.sqrt(5)) / 2) ** 2 + 3 * (-5 - Math.sqrt(5)) / 2 + 2) * Math.exp((-5 - Math.sqrt(5)) / 2 - 1), label: 'lok. max' },
      { x: (-5 + Math.sqrt(5)) / 2, y: (2 - Math.sqrt(5)) * Math.exp((Math.sqrt(5) - 7) / 2), label: 'glob. min' },
      { x: -5, y: 12 * Math.exp(-6), label: 'inflexe' },
      { x: -2, y: 0, label: 'inflexe' },
      { x: -1, y: 0 },
    ],
  }],
},
]);
