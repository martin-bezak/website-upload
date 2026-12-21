addSource({
  id: 'vlasak1819-C',
  name: 'Vlasák – ZS 2018/19, písemka C',
  lecturer: 'Vlasák',
  year: '2018/19',
  file: 'pisemky_vlasak_ZS_2018.pdf',
}, [
{
  n: 1, cat: 'posl', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu posloupnosti
$$\lim_{n\to\infty}\left(\sqrt[3]{n^{48}+n}-\sqrt[3]{n^{48}+n^2}\right)\left(\left(n^3+3\right)^{12}-\left(n^4+4n\right)^{9}\right).$$`,
  answer: String.raw`$-6$`,
  hint: String.raw`První závorku rozšiřte pomocí $a-b=\frac{a^3-b^3}{a^2+ab+b^2}$ (chová se jako $-\frac{n^2}{3n^{32}}$). Ve druhé závorce se členy $n^{36}$ i $n^{33}$ odečtou – rozhoduje koeficient u $n^{30}$ (binomická věta).`,
  tags: ['rozšíření odmocnin', 'binomická věta', 'aritmetika limit'],
  steps: [
    { t: 'Rozbor typu', b: String.raw`První závorka jde k $0$ (rozdíl odmocnin z téměř stejných čísel), druhá je rozdíl dvou polynomů stupně $36$ – typ „$0\cdot(\infty-\infty)$“. Musíme přesně určit řád obou činitelů.` },
    { t: 'První činitel', b: String.raw`Pro $a=\sqrt[3]{n^{48}+n}$, $b=\sqrt[3]{n^{48}+n^2}$:
$$a-b=\frac{a^3-b^3}{a^2+ab+b^2}=\frac{n-n^2}{n^{32}A_n},\qquad A_n=\sqrt[3]{1+n^{-47}}^{\,2}+\sqrt[3]{1+n^{-47}}\sqrt[3]{1+n^{-46}}+\sqrt[3]{1+n^{-46}}^{\,2},$$
(vytkli jsme $\sqrt[3]{n^{48}}^{\,2}=n^{32}$). Ze spojitosti třetí odmocniny v bodě $1$ je $A_n\to3$.` },
    { t: 'Druhý činitel – binomická věta', b: String.raw`Rozvineme oba členy (stačí první tři mocniny):
$$(n^3+3)^{12}=n^{36}+\binom{12}{1}3\,n^{33}+\binom{12}{2}3^2n^{30}+\dots=n^{36}+36n^{33}+594n^{30}+\dots,$$
$$(n^4+4n)^9=n^{36}\left(1+\tfrac4{n^3}\right)^9=n^{36}+\binom91 4\,n^{33}+\binom92 4^2n^{30}+\dots=n^{36}+36n^{33}+576n^{30}+\dots$$
Členy s $n^{36}$ a $n^{33}$ se odečtou a zbude polynom stupně $30$ s vedoucím koeficientem $594-576=18$:
$$(n^3+3)^{12}-(n^4+4n)^9=n^{30}\left(18+R_n\right),$$
kde $R_n$ je polynom v $\frac1{n^3}$ bez absolutního členu, tedy $R_n\to0$.` },
    { t: 'Složení a závěr', b: String.raw`
$$a_n=\frac{n-n^2}{n^{32}A_n}\cdot n^{30}(18+R_n)=\frac{n^2\left(\frac1n-1\right)}{n^{2}}\cdot\frac{18+R_n}{A_n}=\left(\tfrac1n-1\right)\frac{18+R_n}{A_n}.$$
Z aritmetiky limit ($A_n\to3\neq0$):
$$\lim_{n\to\infty}a_n=(0-1)\cdot\frac{18}{3}=-6.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $-6$',
    x: [1, 41], y: [-9, -3],
    seq: { a: n => { const u = 1 / n ** 3; let D = 0; for (let k = 2; k <= 12; k++) D += (binom(12, k) * Math.pow(3, k) - (k <= 9 ? binom(9, k) * Math.pow(4, k) : 0)) * Math.pow(u, k - 2);
      const al = cbrt(1 + Math.pow(n, -47)), be = cbrt(1 + Math.pow(n, -46));
      return (1 / n - 1) * D / (al * al + al * be + be * be); }, from: 2, to: 40, label: '$a_n$' },
    hlines: [{ y: -6, label: 'L = −6' }],
    note: 'Členy počítány z ekvivalentního upraveného tvaru (přímý výpočet v plovoucí čárce by kvůli $n^{48}$ ztratil přesnost).',
  }],
},
{
  n: 2, cat: 'fce', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to0}\left(\frac{4^{\operatorname{tg}(x)}+\cos(x)}{2}\right)^{\operatorname{cotg}(x)}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Typ $1^\infty$. Základ zapište jako $1+u(x)$, $u=\frac{(4^{\operatorname{tg}x}-1)+(\cos x-1)}{2}$, a spočtěte $\lim u(x)\operatorname{cotg}x$ pomocí známých limit $\frac{e^y-1}{y}$ a $\frac{1-\cos x}{x^2}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Označme $u(x)=\dfrac{4^{\operatorname{tg}x}+\cos x}{2}-1=\dfrac{(4^{\operatorname{tg}x}-1)+(\cos x-1)}{2}$. Pro $x$ blízko $0$ je základ $1+u(x)>0$, $u(x)\to0$ a $\operatorname{cotg}x\to\pm\infty$ (typ $1^\infty$). Platí
$$\left(1+u(x)\right)^{\operatorname{cotg}x}=\exp\Big(\operatorname{cotg}x\cdot\ln(1+u(x))\Big).$$` },
    { t: 'Limita $u(x)\\operatorname{cotg}x$', b: String.raw`
$$u(x)\operatorname{cotg}x=\frac12\left[\frac{4^{\operatorname{tg}x}-1}{\operatorname{tg}x}+\frac{\cos x-1}{x^2}\cdot x\cdot\frac{x}{\operatorname{tg}x}\right].$$
<ul>
<li>$\dfrac{4^{\operatorname{tg}x}-1}{\operatorname{tg}x}=\ln4\cdot\dfrac{e^{y}-1}{y}$ s $y=\operatorname{tg}x\ln4$. Podle <b>VOLSF</b> ($\frac{e^y-1}{y}\to1$, $y\to0$ a $y\neq0$ na $P(0,\frac\pi2)$) je limita $\ln4$.</li>
<li>$\frac{\cos x-1}{x^2}\to-\frac12$, $x\to0$, $\frac{x}{\operatorname{tg}x}\to1$, druhý sčítanec $\to0$.</li>
</ul>
Tedy $\lim_{x\to0}u(x)\operatorname{cotg}x=\frac12\ln4=\ln2$.` },
    { t: 'Limita $\\frac{\\ln(1+u)}{u}$', b: String.raw`Protože $\frac{u(x)}{x}=u(x)\operatorname{cotg}x\cdot\frac{\operatorname{tg}x}{x}\to\ln2\neq0$, je $u(x)\neq0$ na nějakém prstencovém okolí nuly. Podle VOLSF ($\frac{\ln(1+y)}{y}\to1$ pro $y\to0$) je $\lim_{x\to0}\frac{\ln(1+u(x))}{u(x)}=1$.` },
    { t: 'Závěr', b: String.raw`Exponent: $\operatorname{cotg}x\ln(1+u)=\frac{\ln(1+u)}{u}\cdot u\operatorname{cotg}x\to1\cdot\ln2$. Ze spojitosti exponenciály
$$\lim_{x\to0}\left(\frac{4^{\operatorname{tg}x}+\cos x}{2}\right)^{\operatorname{cotg}x}=e^{\ln2}=2.$$
(Limita je oboustranná – výpočet nijak nezávisel na znaménku $x$.)` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1, 1], y: [1.8, 2.8],
    fns: [{ f: x => Math.pow((Math.pow(4, tg(x)) + cos(x)) / 2, cotg(x)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 2, label: 'L = 2' }],
    points: [{ x: 0, y: 2, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 3,
  task: String.raw`Vyšetřete spojitost funkce $f$ a spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\cos(x)^{\min\{2,\,x^3+x^2-2x+2\}}.$$`,
  answer: String.raw`$D_f=\bigcup_{k\in\mathbb Z}\left(-\frac\pi2+2k\pi,\frac\pi2+2k\pi\right)$ (obecná mocnina $a^b=e^{b\ln a}$ vyžaduje $a>0$), $f$ je spojitá na $D_f$. S $g(x)=\min\{2,x^3+x^2-2x+2\}$:
$f'(x)=f(x)\big(-\operatorname{tg}x\cdot g(x)+\ln(\cos x)\,g'(x)\big)$ pro $x\in D_f\setminus\{0,1\}$, kde $g'(x)=3x^2+2x-2$ na $(-\infty,-2)\cup(0,1)$ a $g'(x)=0$ na $(-2,0)\cup(1,\infty)$.
$f'(0)=0$; $f'_+(1)=-2\cos^2(1)\operatorname{tg}(1)$, $f'_-(1)=-\cos^2(1)\big(2\operatorname{tg}(1)-3\ln\cos(1)\big)$, tedy $f'(1)$ neexistuje.`,
  hint: String.raw`Zjistěte, kde je $x^3+x^2-2x+2\le2$ (rozložte $x^3+x^2-2x$). Pište $f=e^{g(x)\ln\cos x}$; v bodech, kde se mění větev minima, použijte větu o limitě derivace.`,
  tags: ['obecná mocnina', 'minimum', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání minima', b: String.raw`$x^3+x^2-2x+2\le2\iff x^3+x^2-2x=x(x+2)(x-1)\le0\iff x\in(-\infty,-2]\cup[0,1]$. Tedy
$$g(x)=\min\{2,x^3+x^2-2x+2\}=\begin{cases}x^3+x^2-2x+2, & x\in(-\infty,-2]\cup[0,1],\\ 2, & x\in[-2,0]\cup[1,\infty).\end{cases}$$
$g$ je spojitá na $\mathbb R$ (minimum spojitých funkcí).` },
    { t: 'Definiční obor a spojitost', b: String.raw`Mocninu s proměnným exponentem chápeme jako $f(x)=e^{g(x)\ln(\cos x)}$, proto
$$D_f=\{x:\cos x>0\}=\bigcup_{k\in\mathbb Z}\left(-\tfrac\pi2+2k\pi,\tfrac\pi2+2k\pi\right).$$
Na $D_f$ je $f$ složením spojitých funkcí, tedy <b>spojitá na $D_f$</b>.` },
    { t: 'Derivace mimo body zlomu', b: String.raw`$g$ je diferencovatelná všude kromě bodů $-2,0,1$; bod $-2\notin D_f$ ($\cos(-2)<0$). Pro $x\in D_f\setminus\{0,1\}$:
$$f'(x)=e^{g\ln\cos x}\big(g(x)\ln\cos x\big)'=f(x)\left(-\operatorname{tg}x\cdot g(x)+\ln(\cos x)\,g'(x)\right),$$
kde $g'(x)=3x^2+2x-2$ na $(-\infty,-2)\cup(0,1)$ a $g'(x)=0$ na $(-2,0)\cup(1,\infty)$.` },
    { t: 'Bod 0', b: String.raw`$f$ je v $0$ spojitá, použijeme větu o limitě derivace ($f(0)=1$, $g(0)=2$, $\operatorname{tg}0=0$, $\ln\cos0=0$):
$$f'_-(0)=\lim_{x\to0-}f(x)\left(-2\operatorname{tg}x+0\right)=0,\qquad f'_+(0)=\lim_{x\to0+}f(x)\big(-\operatorname{tg}x\,g(x)+\ln(\cos x)(3x^2+2x-2)\big)=1\cdot(0+0)=0.$$
Tedy <b>$f'(0)=0$</b>.` },
    { t: 'Bod 1', b: String.raw`$\cos1>0$, $1\in D_f$, $g(1)=2$, $f(1)=\cos^21$. Zleva je $g'(x)\to3+2-2=3$, zprava $g'=0$:
$$f'_-(1)=\cos^2(1)\left(-2\operatorname{tg}1+3\ln\cos1\right)=-\cos^2(1)\left(2\operatorname{tg}1-3\ln\cos1\right)\approx-1{,}448,$$
$$f'_+(1)=\cos^2(1)\left(-2\operatorname{tg}1\right)=-2\cos^2(1)\operatorname{tg}(1)\approx-0{,}909.$$
Protože $\ln\cos1\neq0$, jsou různé a <b>$f'(1)$ neexistuje</b>.` },
  ],
  note: 'V oficiálním řešení je u $g\'(x)$ na $(-2,0)\\cup(1,+\\infty)$ uvedeno „2“ – správně je $0$ (derivace konstanty); výsledné jednostranné derivace v oficiálním řešení jsou ale spočteny správně (s $g\'=0$). Definiční obor dle oficiálního řešení ($\\cos x>0$, konvence obecné mocniny).',
  graphs: [{
    title: 'Graf $f(x)=\\cos(x)^{\\min\\{2,x^3+x^2-2x+2\\}}$ na $(-\\pi/2,\\pi/2)$',
    x: [-1.6, 1.6], y: [-0.1, 1.15],
    fns: [{ f: x => cos(x) > 0 ? Math.pow(cos(x), min(2, x ** 3 + x ** 2 - 2 * x + 2)) : NaN, label: '$f(x)$', plain: 'f' }],
    points: [{ x: 0, y: 1, label: "f'(0)=0" }, { x: 1, y: Math.pow(cos(1), 2), label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\frac{4^x-12}{(2^x-9)^2}.$$
(a) Najděte definiční obor funkce $f$.<br>
(b) Určete intervaly monotonie funkce $f$ a nalezněte její lokální i globální extrémy.<br>
(c) Určete intervaly, na kterých je $f$ konvexní. Určete intervaly, na kterých je $f$ konkávní. Nalezněte inflexní body.`,
  answer: String.raw`(a) $D_f=\mathbb R\setminus\{\log_2 9\}$.
(b) Rostoucí na $\left[\log_2\frac43,\log_29\right)$, klesající na $\left(-\infty,\log_2\frac43\right]$ a $(\log_29,+\infty)$. Lokální i globální minimum v $\log_2\frac43$, $f=-\frac4{23}$; globální maximum neexistuje.
(c) Konvexní na $\left(\log_2\frac{-23+\sqrt{637}}3,\log_29\right)$ a $(\log_29,+\infty)$, konkávní na $\left(-\infty,\log_2\frac{-23+\sqrt{637}}3\right)$, inflexní bod $\log_2\frac{-23+\sqrt{637}}3\approx-0{,}42$.`,
  hint: String.raw`Substituce $t=2^x>0$: $f=\frac{t^2-12}{(t-9)^2}$. Protože $\frac{dt}{dx}=t\ln2>0$, znaménko $f'$ je znaménko $\frac{df}{dt}$.`,
  tags: ['průběh', 'exponenciála', 'substituce', 'globální extrémy'],
  steps: [
    { t: '(a) Definiční obor', b: String.raw`Jmenovatel je nulový pro $2^x=9$, tj. $x=\log_29$. <b>$D_f=\mathbb R\setminus\{\log_29\}$</b>, na $D_f$ je $f$ spojitá. Označme $t=2^x\in(0,\infty)$; pak $4^x=t^2$ a $f=\frac{t^2-12}{(t-9)^2}$.` },
    { t: 'Limity v krajních bodech', b: String.raw`<ul>
<li>$x\to-\infty$: $t\to0^+$, $f\to\frac{-12}{81}=-\frac4{27}$.</li>
<li>$x\to+\infty$: $f=\frac{1-12t^{-2}}{(1-9t^{-1})^2}\to1$.</li>
<li>$x\to\log_29$: čitatel $\to81-12=69>0$, jmenovatel $\to0^+$, tedy $f\to+\infty$ z obou stran.</li>
</ul>` },
    { t: '(b) První derivace, monotonie', b: String.raw`Podle derivace složené funkce ($\frac{dt}{dx}=t\ln2$):
$$f'(x)=t\ln2\cdot\frac{2t(t-9)^2-2(t-9)(t^2-12)}{(t-9)^4}=t\ln2\cdot\frac{2\big(t(t-9)-(t^2-12)\big)}{(t-9)^3}=\frac{2\ln2\cdot t\,(12-9t)}{(t-9)^3}.$$
<table class="sign"><tr><th>$t=2^x$</th><th>$(0,\frac43)$</th><th>$(\frac43,9)$</th><th>$(9,\infty)$</th></tr>
<tr><td>$12-9t$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>$(t-9)^3$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td></tr></table>
<b>$f$ je klesající na $\left(-\infty,\log_2\frac43\right]$ a na $(\log_29,\infty)$, rostoucí na $\left[\log_2\frac43,\log_29\right)$.</b>` },
    { t: '(b) Extrémy', b: String.raw`V $x_m=\log_2\frac43$ je lokální minimum, $f(x_m)=\frac{\frac{16}9-12}{\left(\frac43-9\right)^2}=\frac{-92/9}{529/9}=-\frac4{23}$.
Je i globální: na $(-\infty,\log_29)$ je to nejmenší hodnota (klesá, pak roste), na $(\log_29,\infty)$ funkce klesá k limitě $1$, tedy tam $f>1$. (Všimněte si, že $-\frac4{23}<-\frac4{27}$.)
Globální maximum neexistuje, protože $\lim_{x\to\log_29}f(x)=+\infty$.` },
    { t: '(c) Druhá derivace', b: String.raw`Opět $\frac{d}{dx}=t\ln2\frac{d}{dt}$. Po derivaci a úpravě:
$$f''(x)=\ln^2 2\cdot\frac{6t\left(3t^2+46t-36\right)}{(t-9)^4}.$$
Znaménko určuje $3t^2+46t-36$ s kořeny $t=\frac{-23\pm\sqrt{637}}3$; kladný kořen je $t_0=\frac{-23+\sqrt{637}}{3}\approx0{,}746$ (záporný nás nezajímá, $t>0$).
<table class="sign"><tr><th>$t$</th><th>$(0,t_0)$</th><th>$(t_0,9)$</th><th>$(9,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konvexní</td></tr></table>
<b>Konvexní na $\left(\log_2t_0,\log_29\right)$ a $(\log_29,\infty)$, konkávní na $(-\infty,\log_2t_0)$, inflexní bod $\log_2\frac{-23+\sqrt{637}}3\approx-0{,}42$.</b>` },
    { t: 'Asymptoty (pro graf)', b: String.raw`$y=-\frac4{27}$ v $-\infty$, $y=1$ v $+\infty$, svislá asymptota $x=\log_29\approx3{,}17$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\frac{4^x-12}{(2^x-9)^2}$',
    x: [-7, 9], y: [-0.4, 3],
    fns: [{ f: x => (Math.pow(4, x) - 12) / Math.pow(Math.pow(2, x) - 9, 2), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ x: Math.log2(9) }, { y: 1 }, { y: -4 / 27 }],
    points: [{ x: Math.log2(4 / 3), y: -4 / 23, label: 'min' },
             { x: Math.log2((-23 + Math.sqrt(637)) / 3), y: (Math.pow((-23 + Math.sqrt(637)) / 3, 2) - 12) / Math.pow((-23 + Math.sqrt(637)) / 3 - 9, 2), label: 'inflexe' }],
    note: 'Vodorovná asymptota $y=-4/27$ platí v $-\\infty$, $y=1$ v $+\\infty$.',
  }],
},
]);
