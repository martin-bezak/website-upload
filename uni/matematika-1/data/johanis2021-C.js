addSource({ id: 'johanis2021-C', name: 'Johanis – ZS 2020/21, písemka C', lecturer: 'Johanis', year: '2020/21', file: 'Johanis20-21C.pdf' }, [
{
  n: 1, cat: 'posl', points: 11, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}\frac{n!\cdot\log(n+2^n)\cdot[n+\sin n]}{(n+10)!\cdot\left(\sqrt{n^{20}+n^2}-n^{10}\right)},$$
kde $[z]$ značí celou část $z$.`,
  answer: String.raw`$2\log2=\log4$`,
  hint: String.raw`$\frac{n!}{(n+10)!}=\frac{1}{(n+1)\cdots(n+10)}\approx n^{-10}$; $\log(n+2^n)\approx n\log2$; $[n+\sin n]\approx n$ (dva strážníci); rozdíl odmocnin rozšiřte – chová se jako $\frac{1}{2n^8}$.`,
  tags: ['faktoriál', 'celá část', 'dva strážníci', 'rozšíření odmocnin', 'aritmetika limit'],
  steps: [
    { t: 'Podíl faktoriálů', b: String.raw`$$\frac{n!}{(n+10)!}=\frac{1}{(n+1)(n+2)\cdots(n+10)}=\frac{1}{n^{10}}\cdot\frac{1}{\prod_{k=1}^{10}\left(1+\frac kn\right)},$$
a $\prod_{k=1}^{10}\left(1+\frac kn\right)\to1$ (součin deseti posloupností jdoucích k $1$).` },
    { t: 'Logaritmus', b: String.raw`$$\log(n+2^n)=\log\left(2^n\left(1+\tfrac{n}{2^n}\right)\right)=n\log2+\log\left(1+\tfrac n{2^n}\right),$$
kde $\frac n{2^n}\to0$ (růstová škála), takže $\log\left(1+\frac{n}{2^n}\right)\to0$ (spojitost logaritmu v $1$). Tedy $\frac{\log(n+2^n)}{n}\to\log2$.` },
    { t: 'Celá část', b: String.raw`Z $z-1<[z]\le z$ a $-1\le\sin n\le1$:
$$n-2<[n+\sin n]\le n+1\quad\Longrightarrow\quad 1-\frac2n<\frac{[n+\sin n]}{n}\le1+\frac1n.$$
Obě meze jdou k $1$, podle <b>dvou strážníků</b> $\frac{[n+\sin n]}{n}\to1$.` },
    { t: 'Rozdíl odmocnin', b: String.raw`$$\sqrt{n^{20}+n^2}-n^{10}=\frac{n^{20}+n^2-n^{20}}{\sqrt{n^{20}+n^2}+n^{10}}=\frac{n^2}{n^{10}\left(\sqrt{1+n^{-18}}+1\right)}=\frac{1}{n^8\left(\sqrt{1+n^{-18}}+1\right)}.$$` },
    { t: 'Složení', b: String.raw`$$a_n=\frac{1}{\prod_{k=1}^{10}(1+\frac kn)}\cdot\frac{\log(n+2^n)}{n}\cdot\frac{[n+\sin n]}{n}\cdot\left(\sqrt{1+n^{-18}}+1\right)\cdot\frac{n\cdot n\cdot n^8}{n^{10}}.$$
Poslední zlomek je roven $1$ – mocniny se přesně vyruší.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit ($\sqrt{1+n^{-18}}\to1$ ze spojitosti odmocniny):
$$\lim_{n\to\infty}a_n=1\cdot\log2\cdot1\cdot2=2\log2=\log4\approx1{,}386.$$` },
  ],
  graphs: [{
    title: 'Členy $a_n$ a limita $\\log 4$',
    x: [0, 1005], y: [0, 1.6],
    seq: { a: n => { let p = 1; for (let k = 1; k <= 10; k++) p *= (n + k); return (n * ln(2) + ln(1 + n * Math.pow(2, -n))) * floor(n + sin(n)) * Math.pow(n, 8) * (sqrt(1 + Math.pow(n, -18)) + 1) / p; }, from: 1, to: 1000, label: '$a_n$' },
    hlines: [{ y: ln(4), label: 'L = log 4' }],
    note: 'Konvergence je pomalá, protože $\\frac{n!}{(n+10)!}n^{10}\\approx1-\\frac{55}{n}$.',
  }],
},
{
  n: 2, cat: 'fce', points: 11, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to0^+}\left(\frac{\sqrt{x+1}}{\sqrt{x}+1}\right)^{\frac{1}{\sqrt x}}.$$`,
  answer: String.raw`$\dfrac1e$`,
  hint: String.raw`Typ $1^\infty$. Exponent po přepisu na $\exp$ je $\frac{\frac12\log(1+x)-\log(1+\sqrt x)}{\sqrt x}$; použijte $\frac{\log(1+y)}{y}\to1$ pro $y=x$ a $y=\sqrt x$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x>0$ je základ kladný, tedy
$$\left(\frac{\sqrt{x+1}}{\sqrt{x}+1}\right)^{\frac{1}{\sqrt x}}=\exp\left(\frac{\frac12\log(1+x)-\log(1+\sqrt x)}{\sqrt x}\right).$$
Základ $\to1$, exponent $\frac1{\sqrt x}\to+\infty$: typ $1^\infty$.` },
    { t: 'Rozklad exponentu', b: String.raw`$$\frac{\frac12\log(1+x)-\log(1+\sqrt x)}{\sqrt x}=\frac12\cdot\frac{\log(1+x)}{x}\cdot\sqrt x-\frac{\log(1+\sqrt x)}{\sqrt x}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to0^+}\frac{\log(1+x)}{x}=1$ – známá limita; $\sqrt x\to0$.</li>
<li>$\displaystyle\lim_{x\to0^+}\frac{\log(1+\sqrt x)}{\sqrt x}=1$ podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{\log(1+y)}{y}=1$, vnitřní $y=\sqrt x\to0$ a $\sqrt x\ne0$ pro $x>0$.</li>
</ul>
Exponent tedy $\to\frac12\cdot1\cdot0-1=-1$.` },
    { t: 'Závěr', b: String.raw`Ze spojitosti exponenciály v bodě $-1$:
$$\lim_{x\to0^+}\left(\frac{\sqrt{x+1}}{\sqrt{x}+1}\right)^{\frac{1}{\sqrt x}}=e^{-1}=\frac1e.$$` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\left(\\frac{\\sqrt{x+1}}{\\sqrt x+1}\\right)^{1/\\sqrt x}$',
    x: [0, 3], y: [0.2, 1],
    fns: [{ f: x => x > 0 ? Math.pow(sqrt(x + 1) / (sqrt(x) + 1), 1 / sqrt(x)) : NaN, label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 1 / E, label: 'L = 1/e' }],
    points: [{ x: 0, y: 1 / E, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$f(x)=\operatorname{sgn}(x^2-x-2)\cdot\log\frac{2}{1+x^2}.$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R\setminus\{2\}$; v $2$ má skok ($f(2^-)=\log\frac52$, $f(2^+)=\log\frac25$, $f(2)=0$). $f'(x)=-\operatorname{sgn}(x^2-x-2)\frac{2x}{1+x^2}$ pro $x\ne-1,2$; $f'_-(-1)=1$, $f'_+(-1)=-1$, takže $f'(-1)$ ani $f'(2)$ neexistují.`,
  hint: String.raw`$x^2-x-2=(x-2)(x+1)$. Problémové body jsou $-1$ a $2$. V $-1$ je logaritmus nulový ($\frac{2}{1+1}=1$), ve $2$ nikoli.`,
  tags: ['signum', 'jednostranné derivace', 'skok'],
  steps: [
    { t: 'Rozepsání znaménka', b: String.raw`$x^2-x-2=(x-2)(x+1)$, tedy $\operatorname{sgn}(x^2-x-2)=1$ pro $x<-1$ nebo $x>2$, $=-1$ na $(-1,2)$ a $=0$ v bodech $-1$, $2$. Označme $g(x)=\log\frac2{1+x^2}=\log2-\log(1+x^2)$ (hladká na $\mathbb R$, $g(\pm1)=0$). Pak
$$f(x)=\begin{cases}g(x),&x<-1\ \text{nebo}\ x>2,\\-g(x),&-1< x<2,\\0,&x\in\{-1,2\}.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Mimo body $-1$, $2$ je $f=\pm g$ na otevřených intervalech, tedy spojitá.
<ul><li>Bod $-1$: $g(-1)=\log1=0$, proto $\lim_{x\to-1^\pm}f(x)=\mp g(-1)=0=f(-1)$. <b>Spojitá.</b></li>
<li>Bod $2$: $g(2)=\log\frac25\ne0$, $\lim_{x\to2^-}f=-g(2)=\log\frac52$, $\lim_{x\to2^+}f=g(2)=\log\frac25$, $f(2)=0$. <b>Nespojitá</b> (skok), tedy ani derivace tam neexistuje.</li></ul>` },
    { t: 'Derivace mimo problémové body', b: String.raw`$g'(x)=-\frac{2x}{1+x^2}$, tedy pro $x\ne-1,2$:
$$f'(x)=\operatorname{sgn}(x^2-x-2)\cdot\left(-\frac{2x}{1+x^2}\right).$$` },
    { t: 'Jednostranné derivace v −1', b: String.raw`Na $(-\infty,-1]$ je $f=g$ (i v bodě $-1$, protože $g(-1)=0=f(-1)$), proto z definice $f'_-(-1)=g'(-1)=-\frac{-2}{2}=1$.
Na $[-1,2)$ je $f=-g$, tedy $f'_+(-1)=-g'(-1)=-1$.
Jednostranné derivace se liší, <b>$f'(-1)$ neexistuje</b> (graf má roh).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{sgn}(x^2-x-2)\\log\\frac{2}{1+x^2}$',
    x: [-3.5, 4.5], y: [-3, 1.5],
    fns: [{ f: x => sgn(x * x - x - 2) * ln(2 / (1 + x * x)), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -1, y: 0, label: 'roh' },
      { x: 2, y: 0, label: 'f(2)=0' }, { x: 2, y: ln(2.5), open: true }, { x: 2, y: ln(0.4), open: true },
    ],
    note: 'Plný bod = funkční hodnota, prázdné body = jednostranné limity.',
  }],
},
{
  n: 4, cat: 'prub', points: 17, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\log\left(e^{2x}-2e^x+4\right).$$`,
  answer: String.raw`$D_f=\mathbb R$; klesající na $(-\infty,0]$, rostoucí na $[0,\infty)$, globální minimum $f(0)=\log3$; maximum neexistuje. Konvexní na $[\log(4-2\sqrt3),\log(4+2\sqrt3)]$, konkávní na $(-\infty,\log(4-2\sqrt3)]$ a $[\log(4+2\sqrt3),\infty)$; inflexe v $\log(4\pm2\sqrt3)\approx-0{,}624;\ 2{,}010$. Asymptoty: $y=\log4$ v $-\infty$, $y=2x$ v $+\infty$. $H_f=[\log3,\infty)$.`,
  hint: String.raw`Substituce $y=e^x$: argument je $y^2-2y+4=(y-1)^2+3\ge3$. Při derivování se hodí psát $\frac{d}{dx}=y\frac{d}{dy}$.`,
  tags: ['průběh', 'logaritmus', 'exponenciála', 'šikmá asymptota'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Pro $y=e^x>0$ je $e^{2x}-2e^x+4=(y-1)^2+3\ge3>0$, tedy $D_f=\mathbb R$ a $f$ je spojitá. Funkce není sudá, lichá ani periodická. Protože argument je $\ge3$, je $f\ge\log3>0$ – graf nemá nulové body.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$x\to-\infty$: $e^x\to0$, argument $\to4$, $f\to\log4$ (spojitost logaritmu).
$x\to+\infty$: $f(x)=\log\left(e^{2x}\left(1-2e^{-x}+4e^{-2x}\right)\right)=2x+\log\left(1-2e^{-x}+4e^{-2x}\right)\to+\infty$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`$$f'(x)=\frac{2e^{2x}-2e^x}{e^{2x}-2e^x+4}=\frac{2e^x(e^x-1)}{e^{2x}-2e^x+4}.$$
Jmenovatel i $2e^x$ jsou kladné, znaménko určuje $e^x-1$: $f'<0$ pro $x<0$, $f'>0$ pro $x>0$.
<b>$f$ je klesající na $(-\infty,0]$, rostoucí na $[0,\infty)$</b>, v $x=0$ je (lokální i globální) minimum $f(0)=\log(1-2+4)=\log3$. Globální maximum neexistuje.` },
    { t: '4. Druhá derivace, konvexita, inflexe', b: String.raw`Píšeme $y=e^x$, $f'=\frac{2y^2-2y}{y^2-2y+4}$ a $f''=y\cdot\frac{d}{dy}f'$:
$$\frac{d}{dy}\frac{2y^2-2y}{y^2-2y+4}=\frac{(4y-2)(y^2-2y+4)-(2y^2-2y)(2y-2)}{(y^2-2y+4)^2}=\frac{-2(y^2-8y+4)}{(y^2-2y+4)^2},$$
$$f''(x)=\frac{-2e^x\left(e^{2x}-8e^x+4\right)}{\left(e^{2x}-2e^x+4\right)^2}.$$
Kořeny $y^2-8y+4=0$: $y=4\pm2\sqrt3$ (oba kladné), tj. $x_1=\log(4-2\sqrt3)\approx-0{,}624$, $x_2=\log(4+2\sqrt3)\approx2{,}010$. Mezi nimi je $y^2-8y+4<0$, tedy $f''>0$.
<table class="sign"><tr><th>interval</th><th>$(-\infty;x_1)$</th><th>$(x_1;x_2)$</th><th>$(x_2;\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Inflexní body $x_1$, $x_2$ ($f(x_1)\approx1{,}168$, $f(x_2)\approx3{,}802$).` },
    { t: '5. Asymptoty', b: String.raw`V $-\infty$: vodorovná asymptota $y=\log4$.
V $+\infty$: $k=\lim\frac{f(x)}x=\lim\left(2+\frac{\log(1-2e^{-x}+4e^{-2x})}{x}\right)=2$, $q=\lim(f(x)-2x)=\log1=0$. Šikmá asymptota $y=2x$.
Svislé asymptoty nejsou ($f$ spojitá na $\mathbb R$).` },
    { t: '6. Obor hodnot', b: String.raw`$f$ je spojitá, minimum $\log3$ a $\lim_{x\to\infty}f=\infty$, proto $H_f=[\log3,\infty)$. (Pozor: $\log4>\log3$, takže graf vlevo klesá z asymptoty $y=\log4$ pod ni k minimu a pak roste.)` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\log(e^{2x}-2e^x+4)$',
    x: [-5, 4], y: [0, 7],
    fns: [{ f: x => ln(exp(2 * x) - 2 * exp(x) + 4), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: ln(4) }, { k: 2, q: 0 }],
    points: [
      { x: 0, y: ln(3), label: 'min log 3' },
      { x: ln(4 - 2 * sqrt(3)), y: ln(Math.pow(4 - 2 * sqrt(3), 2) - 2 * (4 - 2 * sqrt(3)) + 4), label: 'inflexe' },
      { x: ln(4 + 2 * sqrt(3)), y: ln(Math.pow(4 + 2 * sqrt(3), 2) - 2 * (4 + 2 * sqrt(3)) + 4), label: 'inflexe' },
    ],
  }],
},
]);
