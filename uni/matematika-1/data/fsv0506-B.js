addSource({
  id: 'fsv0506-B',
  name: 'Písemná zkouška FSV – ZS 2005/06, varianta B (30. 1. 2006)',
  lecturer: 'FSV 2005/06',
  year: '2005/06',
  file: 'm1_05_06_2.pdf',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti
$$\lim_{n\to\infty}\frac{\log\left(\frac1n+e^{1/n}\right)}{\log\left(\frac1n+e^{2/n}\right)}.$$
($\log$ značí přirozený logaritmus.)`,
  answer: String.raw`$\dfrac23$`,
  hint: String.raw`Argumenty logaritmů jdou k $1$. Napište $\log(1+u_n)=\frac{\log(1+u_n)}{u_n}\cdot u_n$ a spočtěte $n\,u_n$ pomocí známé limity $\frac{e^y-1}{y}\to1$.`,
  tags: ['známé limity', 'Heineho věta', 'VOLSF', 'logaritmus'],
  steps: [
    { t: 'Typ limity', b: String.raw`$\frac1n\to0$ a $e^{1/n}\to e^0=1$ (spojitost exponenciály), takže čitatel i jmenovatel jdou k $\log1=0$: typ $\frac00$.
Označme $u_n=\frac1n+e^{1/n}-1$, $v_n=\frac1n+e^{2/n}-1$. Obě posloupnosti jsou kladné a jdou k $0$.` },
    { t: 'Přepis na známé limity', b: String.raw`$$\frac{\log(1+u_n)}{\log(1+v_n)}=\frac{\log(1+u_n)}{u_n}\cdot\frac{v_n}{\log(1+v_n)}\cdot\frac{n\,u_n}{n\,v_n}.$$
Podle <b>Heineho věty</b> a známé limity $\lim_{y\to0}\frac{\log(1+y)}{y}=1$ (posloupnosti $u_n,v_n$ jdou k $0$ a jsou nenulové) jdou první dva zlomky k $1$.` },
    { t: 'Výpočet $n u_n$ a $n v_n$', b: String.raw`$$n\,u_n=1+\frac{e^{1/n}-1}{1/n}\to1+1=2,\qquad n\,v_n=1+2\cdot\frac{e^{2/n}-1}{2/n}\to1+2=3,$$
opět z Heineho věty a známé limity $\lim_{y\to0}\frac{e^y-1}{y}=1$ (s $y=\frac1n$, resp. $y=\frac2n$).` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (limita jmenovatele $3\ne0$):
$$\lim_{n\to\infty}\frac{\log\left(\frac1n+e^{1/n}\right)}{\log\left(\frac1n+e^{2/n}\right)}=1\cdot1\cdot\frac23=\frac23.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2/3$',
    x: [0, 61], y: [0.55, 0.75],
    seq: { a: n => Math.log(1 / n + Math.exp(1 / n)) / Math.log(1 / n + Math.exp(2 / n)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 2 / 3, label: 'L = 2/3' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu funkce
$$\lim_{x\to0}\frac{2^{x+1}-4^x-1}{2\cdot3^x-9^x-1}.$$`,
  answer: String.raw`$\left(\dfrac{\log2}{\log3}\right)^2$`,
  hint: String.raw`Čitatel i jmenovatel jsou (až na znaménko) druhé mocniny: $2^{x+1}-4^x-1=-(2^x-1)^2$. Pak použijte $\frac{a^x-1}{x}\to\log a$.`,
  tags: ['známé limity', 'úprava na čtverec', 'a^x'],
  steps: [
    { t: 'Úprava na čtverce', b: String.raw`Označme $s=2^x$, $t=3^x$. Pak $4^x=s^2$, $9^x=t^2$ a
$$2^{x+1}-4^x-1=2s-s^2-1=-(s-1)^2=-(2^x-1)^2,\qquad 2\cdot3^x-9^x-1=-(3^x-1)^2.$$
Pro $x\ne0$ je $3^x\ne1$, takže
$$\frac{2^{x+1}-4^x-1}{2\cdot3^x-9^x-1}=\left(\frac{2^x-1}{3^x-1}\right)^2=\left(\frac{\frac{2^x-1}{x}}{\frac{3^x-1}{x}}\right)^2.$$` },
    { t: 'Známá limita', b: String.raw`$\displaystyle\lim_{x\to0}\frac{a^x-1}{x}=\lim_{x\to0}\frac{e^{x\log a}-1}{x\log a}\cdot\log a=\log a$ pro $a>0$, $a\neq1$ (VOLSF s vnější $\frac{e^y-1}{y}\to1$, vnitřní $y=x\log a\ne0$ pro $x\ne0$).` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (limita jmenovatele $\log3\ne0$) a spojitosti funkce $z\mapsto z^2$:
$$\lim_{x\to0}\frac{2^{x+1}-4^x-1}{2\cdot3^x-9^x-1}=\left(\frac{\log2}{\log3}\right)^2\approx0{,}398.$$` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\left(\\frac{2^x-1}{3^x-1}\\right)^2$',
    x: [-4, 4], y: [0, 1.1],
    fns: [{ f: x => (Math.pow(2, x + 1) - Math.pow(4, x) - 1) / (2 * Math.pow(3, x) - Math.pow(9, x) - 1), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.pow(Math.log(2) / Math.log(3), 2), label: 'L = (ln2/ln3)²' }],
    points: [{ x: 0, y: Math.pow(Math.log(2) / Math.log(3), 2), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=(x+1)^2\cdot\operatorname{sgn}(x^2+3x+2)$$
ve všech bodech, kde existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$f$ je spojitá právě na $(-\infty,-2)\cup(-2,\infty)$; v $-2$ není spojitá ani zleva, ani zprava. $f'(x)=2(x+1)$ na $(-\infty,-2)\cup(-1,\infty)$, $f'(x)=-2(x+1)$ na $(-2,-1)$, $f'(-1)=0$, $f'(-2)=-\infty$.`,
  hint: String.raw`$x^2+3x+2=(x+1)(x+2)$. Rozepište $f$ po intervalech; v bodě $-2$ (kde $f$ skáče) počítejte derivaci z definice.`,
  tags: ['signum', 'jednostranné derivace', 'nevlastní derivace', 'derivace z definice'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`$x^2+3x+2=(x+1)(x+2)$ je kladné na $(-\infty,-2)\cup(-1,\infty)$, záporné na $(-2,-1)$ a nulové v $-2$ a $-1$. Proto
$$f(x)=\begin{cases}(x+1)^2, & x\in(-\infty,-2)\cup[-1,\infty),\\ -(x+1)^2, & x\in(-2,-1),\\ 0, & x=-2.\end{cases}$$
(V bodě $-1$ je $f(-1)=0=(x+1)^2|_{x=-1}$.)` },
    { t: 'Spojitost', b: String.raw`Na otevřených intervalech je $f$ polynom, tedy spojitá.
<ul><li>$x=-1$: $\lim_{x\to-1^\pm}f(x)=\pm0=0=f(-1)$ (oba předpisy dávají $0$) – spojitá.</li>
<li>$x=-2$: $\lim_{x\to-2^-}f(x)=(-1)^2=1$, $\lim_{x\to-2^+}f(x)=-1$, ale $f(-2)=0$. <b>V $-2$ není spojitá zleva ani zprava.</b></li></ul>
$f$ je tedy spojitá právě na $(-\infty,-2)\cup(-2,\infty)$.` },
    { t: 'Derivace na intervalech', b: String.raw`$$f'(x)=\begin{cases}2(x+1), & x\in(-\infty,-2)\cup(-1,\infty),\\ -2(x+1), & x\in(-2,-1).\end{cases}$$` },
    { t: 'Derivace v bodě $-1$', b: String.raw`$f$ je v $-1$ spojitá, takže podle věty o limitě derivace $f'_+(-1)=\lim_{x\to-1^+}2(x+1)=0$ a $f'_-(-1)=\lim_{x\to-1^-}(-2(x+1))=0$. Tedy $f'(-1)=0$.
(Přímo z definice: $\left|\frac{f(x)-f(-1)}{x+1}\right|=|x+1|\to0$.)` },
    { t: 'Derivace v bodě $-2$ (z definice)', b: String.raw`Zde $f$ není spojitá, větu o limitě derivace použít nelze; počítáme z definice, $f(-2)=0$:
$$f'_-(-2)=\lim_{x\to-2^-}\frac{(x+1)^2-0}{x+2}=\frac{1}{0^-}=-\infty,\qquad f'_+(-2)=\lim_{x\to-2^+}\frac{-(x+1)^2-0}{x+2}=\frac{-1}{0^+}=-\infty.$$
Obě jednostranné derivace jsou rovny $-\infty$, tedy $f'(-2)=-\infty$ (nevlastní derivace v bodě nespojitosti).` },
  ],
  note: 'V oficiálních výsledcích je derivace omylem označena jako $f(x)$ místo $f\'(x)$; jinak výsledek souhlasí.',
  graphs: [{
    title: 'Graf $f(x)=(x+1)^2\\operatorname{sgn}(x^2+3x+2)$',
    x: [-3.6, 1], y: [-1.5, 3],
    fns: [
      { f: x => (x + 1) ** 2 * sgn(x * x + 3 * x + 2), label: '$f(x)$', plain: 'f' },
      { f: x => (x + 1) * (x + 2) > 0 ? 2 * (x + 1) : (x + 1) * (x + 2) < 0 ? -2 * (x + 1) : NaN, label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [
      { x: -2, y: 0, label: 'f(−2)=0' }, { x: -2, y: 1, open: true }, { x: -2, y: -1, open: true },
      { x: -1, y: 0, label: "f'(−1)=0" },
    ],
    note: 'Plný bod = funkční hodnota, prázdné body = jednostranné limity v $-2$.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$h(x)=\cos2x+|\cos x|\cdot\cos x.$$`,
  answer: String.raw`$D_h=\mathbb R$, spojitá, sudá, $2\pi$-periodická. $h=3\cos^2x-1$ kde $\cos x\ge0$, $h=-\sin^2x$ kde $\cos x<0$. Na $[0,\pi]$: klesá na $[0,\frac\pi2]$, roste na $[\frac\pi2,\pi]$. Globální maximum $2$ v $2k\pi$, lokální maximum $0$ v $\pi+2k\pi$, globální minimum $-1$ v $\frac\pi2+k\pi$. $h'$ existuje všude, $h''(\frac\pi2+k\pi)$ neexistuje. Konvexní na $[\frac\pi4,\frac{3\pi}4]+k\pi$, konkávní na $[-\frac\pi4,\frac\pi4]+k\pi$, inflexe v $\frac\pi4+\frac{k\pi}2$. Asymptoty nemá, $H_h=[-1,2]$.`,
  hint: String.raw`Rozlište $\cos x\ge0$ a $\cos x<0$ a použijte $\cos2x=2\cos^2x-1$. Díky sudosti a periodicitě stačí vyšetřit $[0,\pi]$.`,
  tags: ['průběh', 'absolutní hodnota', 'goniometrické funkce', 'periodicita'],
  steps: [
    { t: '1. Definiční obor, symetrie, rozepsání', b: String.raw`$D_h=\mathbb R$, $h$ je spojitá (složení spojitých funkcí), <b>sudá</b> ($\cos$ je sudý) a <b>$2\pi$-periodická</b>. Stačí tedy vyšetřit $[0,\pi]$ a výsledek rozšířit.
Pomocí $\cos2x=2\cos^2x-1$:
$$h(x)=\begin{cases}3\cos^2x-1, & \cos x\ge0\ \left(x\in[-\tfrac\pi2,\tfrac\pi2]+2k\pi\right),\\ \cos^2x-1=-\sin^2x, & \cos x<0\ \left(x\in(\tfrac\pi2,\tfrac{3\pi}2)+2k\pi\right).\end{cases}$$
V $\frac\pi2$ oba předpisy dávají $-1$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$h$ je periodická a nekonstantní, proto limity v $\pm\infty$ neexistují.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`<ul>
<li>$x\in(0,\frac\pi2)$: $h'(x)=-6\cos x\sin x=-3\sin2x<0$ $\Rightarrow$ $h$ klesá na $[0,\frac\pi2]$.</li>
<li>$x\in(\frac\pi2,\pi)$: $h'(x)=-2\sin x\cos x=-\sin2x>0$ (zde $\sin2x<0$) $\Rightarrow$ $h$ roste na $[\frac\pi2,\pi]$.</li>
</ul>
Hodnoty: $h(0)=2$, $h(\frac\pi2)=-1$, $h(\pi)=0$. Přeneseno sudostí a periodicitou:
<ul><li>globální maximum $2$ v bodech $2k\pi$,</li>
<li>ostré lokální (ne globální) maximum $0$ v bodech $\pi+2k\pi$,</li>
<li>globální minimum $-1$ v bodech $\frac\pi2+k\pi$.</li></ul>` },
    { t: '4. Derivace v bodech $\\frac\\pi2+k\\pi$', b: String.raw`$h$ je spojitá, takže podle věty o limitě derivace
$$h'_-\left(\tfrac\pi2\right)=\lim_{x\to\frac\pi2^-}(-3\sin2x)=0,\qquad h'_+\left(\tfrac\pi2\right)=\lim_{x\to\frac\pi2^+}(-\sin2x)=0,$$
tedy $h'(\frac\pi2)=0$ a $h'$ existuje na celém $\mathbb R$. Druhá derivace v $\frac\pi2$ ale neexistuje: zleva $(-3\sin2x)'=-6\cos2x\to6$, zprava $(-\sin2x)'=-2\cos2x\to2$.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`$h''(x)=-6\cos2x$ kde $\cos x>0$ a $h''(x)=-2\cos2x$ kde $\cos x<0$; v obou případech má $h''$ znaménko $-\cos2x$.
<table class="sign"><tr><th>interval</th><th>$(0,\frac\pi4)$</th><th>$(\frac\pi4,\frac{3\pi}4)$</th><th>$(\frac{3\pi}4,\pi)$</th></tr>
<tr><td>$\cos2x$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$h''$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$h$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td></tr></table>
Na $[\frac\pi4,\frac{3\pi}4]$ je $h'$ rostoucí (i přes bod $\frac\pi2$, kde je $h'$ spojitá), takže $h$ je tam konvexní. Obecně: konkávní na $[-\frac\pi4,\frac\pi4]+k\pi$, konvexní na $[\frac\pi4,\frac{3\pi}4]+k\pi$.
<b>Inflexní body</b>: $\frac\pi4+\frac{k\pi}2$, s hodnotami $h(\pm\frac\pi4+2k\pi)=\frac12$, $h(\frac{3\pi}4+2k\pi)=h(\frac{5\pi}4+2k\pi)=-\frac12$.` },
    { t: '6. Asymptoty, obor hodnot', b: String.raw`Svislé asymptoty nejsou (spojitá na $\mathbb R$); v $\pm\infty$ limita neexistuje a $\frac{h(x)}{x}\to0$, ale $h(x)$ nemá limitu, takže ani vodorovná/šikmá asymptota neexistuje.
Z monotonie: $H_h=[-1,2]$.` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $h(x)=\\cos2x+|\\cos x|\\cos x$',
    x: [-4, 7.6], y: [-1.5, 2.5],
    fns: [{ f: x => cos(2 * x) + abs(cos(x)) * cos(x), label: '$h(x)$', plain: 'h' }],
    points: [
      { x: 0, y: 2, label: 'max' }, { x: 2 * PI, y: 2, label: 'max' },
      { x: PI, y: 0, label: 'lok. max' }, { x: -PI, y: 0 },
      { x: PI / 2, y: -1, label: 'min' }, { x: -PI / 2, y: -1 }, { x: 3 * PI / 2, y: -1, label: 'min' },
      { x: PI / 4, y: 0.5, label: 'infl.' }, { x: -PI / 4, y: 0.5 }, { x: 3 * PI / 4, y: -0.5, label: 'infl.' },
      { x: 5 * PI / 4, y: -0.5 }, { x: 7 * PI / 4, y: 0.5 }, { x: -3 * PI / 4, y: -0.5 },
    ],
  }],
},
]);
