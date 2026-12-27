addSource({ id: 'fsv1213-A', name: 'Bárta – ZS 2012/13, verze A (8. 1. 2013)', lecturer: 'Bárta', year: '2012/13', file: 'Písemky_KubaCermak.pdf, s. 142–148' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu (nebo ukažte, že neexistuje) a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{n\to\infty}n^3\left(\sqrt[3]{n!+3^n}-\sqrt[3]{n!+2^n}\right).$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rozdíl třetích odmocnin rozšiřte vzorcem $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$, ve jmenovateli vytkněte $\sqrt[3]{n!}^{\,2}$ a porovnejte $n^9\,27^n$ s $(n!)^2$ pomocí růstové škály.`,
  tags: ['rozšíření odmocnin', 'růstová škála', 'faktoriál', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření rozdílu třetích odmocnin', b: String.raw`Označme $a_n=\sqrt[3]{n!+3^n}$, $b_n=\sqrt[3]{n!+2^n}$. Obě rostou jako $\sqrt[3]{n!}$, rozdíl je typu „$\infty-\infty$“ a navíc je násoben $n^3\to\infty$. Použijeme $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$:
$$a_n^3-b_n^3=(n!+3^n)-(n!+2^n)=3^n-2^n=3^n\left(1-\left(\tfrac23\right)^n\right).$$` },
    { t: 'Vytknutí ve jmenovateli', b: String.raw`Z každé odmocniny vytkneme $\sqrt[3]{n!}$:
$$a_n^2+a_nb_n+b_n^2=\sqrt[3]{n!}^{\,2}\Big[\underbrace{\sqrt[3]{1+\tfrac{3^n}{n!}}^{\,2}+\sqrt[3]{1+\tfrac{3^n}{n!}}\sqrt[3]{1+\tfrac{2^n}{n!}}+\sqrt[3]{1+\tfrac{2^n}{n!}}^{\,2}}_{=:A_n}\Big].$$
Celkem tedy
$$n^3(a_n-b_n)=\frac{n^3\,3^n}{\sqrt[3]{n!}^{\,2}}\cdot\frac{1-\left(\frac23\right)^n}{A_n}.$$` },
    { t: 'Limita jmenovatele $A_n$', b: String.raw`Podle růstové škály ($q^n\ll n!$) je $\frac{3^n}{n!}\to0$ a $\frac{2^n}{n!}\to0$. Třetí odmocnina je spojitá v bodě $1$, takže obě odmocniny $\to1$ a z aritmetiky limit $A_n\to1+1+1=3$. Dále $\left(\frac23\right)^n\to0$ (geometrická posloupnost s kvocientem v $(-1,1)$).` },
    { t: 'Hlavní člen – růstová škála', b: String.raw`Zbývá $\dfrac{n^3\,3^n}{\sqrt[3]{n!}^{\,2}}$. Umocníme na třetí:
$$\left(\frac{n^3\,3^n}{(n!)^{2/3}}\right)^{3}=\frac{n^9\,27^n}{(n!)^2}=\frac{n^9\,3^n}{n!}\cdot\frac{9^n}{n!}.$$
Podle růstové škály ($n^a\ll q^n\ll n!$, tedy i $n^9 3^n\ll n!$, neboť $\frac{n^9 3^n}{n!}=\frac{n^9}{2^n}\cdot\frac{6^n}{n!}$) jsou oba zlomky $\to0$. Protože $\sqrt[3]{\,\cdot\,}$ je spojitá v $0$, platí $\dfrac{n^3\,3^n}{(n!)^{2/3}}\to0$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (jmenovatel $A_n\to3\ne0$):
$$\lim_{n\to\infty}n^3\left(\sqrt[3]{n!+3^n}-\sqrt[3]{n!+2^n}\right)=0\cdot\frac{1-0}{3}=0.$$
Pozn.: pro malá $n$ jsou členy velké (maximum asi $900$ pro $n=9$), protože pro malá $n$ ještě $n^3 3^n$ převažuje nad $(n!)^{2/3}$; od $n\approx 23$ jsou členy menší než $1$ a rychle klesají k nule.` },
  ],
  graphs: [{
    title: 'Členy $a_n=n^3(\\sqrt[3]{n!+3^n}-\\sqrt[3]{n!+2^n})$',
    x: [0, 41], y: [-30, 950],
    seq: { a: n => { const F = fact(n), a = cbrt(F + Math.pow(3, n)), b = cbrt(F + Math.pow(2, n)); return n ** 3 * (Math.pow(3, n) - Math.pow(2, n)) / (a * a + a * b + b * b); }, from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
    note: 'Rozdíl odmocnin počítáme v rozšířeném tvaru $\\frac{3^n-2^n}{a^2+ab+b^2}$, aby se v počítači neodečítala dvě téměř stejná velká čísla.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu a řádně odůvodněte jednotlivé kroky výpočtu:
$$\lim_{x\to+\infty}x\left(x\ln\sqrt{4+x^2}-\ln(x^x+1)\right).$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Vytkněte $x^2$ pod odmocninou a $x^x$ v druhém logaritmu – členy $x\ln x$ se odečtou. Zbytek převeďte na známou limitu $\frac{\ln(1+y)}{y}\to1$.`,
  tags: ['známé limity', 'VOLSF', 'růstová škála', 'logaritmus'],
  steps: [
    { t: 'Úprava logaritmů', b: String.raw`Pro $x>0$:
$$x\ln\sqrt{4+x^2}=\frac x2\ln\left(x^2\left(1+\tfrac4{x^2}\right)\right)=x\ln x+\frac x2\ln\left(1+\tfrac4{x^2}\right),$$
$$\ln(x^x+1)=\ln\left(x^x\left(1+x^{-x}\right)\right)=x\ln x+\ln\left(1+x^{-x}\right).$$
Člen $x\ln x$ (který způsoboval typ „$\infty-\infty$“) se odečte:
$$x\left(x\ln\sqrt{4+x^2}-\ln(x^x+1)\right)=\frac{x^2}{2}\ln\left(1+\tfrac4{x^2}\right)-x\ln\left(1+x^{-x}\right).$$` },
    { t: 'První člen – známá limita a VOLSF', b: String.raw`
$$\frac{x^2}{2}\ln\left(1+\tfrac4{x^2}\right)=2\cdot\frac{\ln\left(1+\frac4{x^2}\right)}{\frac4{x^2}}.$$
<b>VOLSF</b>: vnitřní funkce $y=\frac4{x^2}\to0$ pro $x\to+\infty$ a $y\ne0$ na okolí $+\infty$; vnější $\lim_{y\to0}\frac{\ln(1+y)}{y}=1$ (známá limita). Tedy první člen $\to2\cdot1=2$.` },
    { t: 'Druhý člen', b: String.raw`
$$x\ln\left(1+x^{-x}\right)=\frac{\ln\left(1+x^{-x}\right)}{x^{-x}}\cdot\frac{x}{x^x}.$$
<ul><li>$x^{-x}=e^{-x\ln x}\to0$ a $x^{-x}\ne0$, proto podle VOLSF $\frac{\ln(1+x^{-x})}{x^{-x}}\to1$.</li>
<li>$\dfrac{x}{x^x}=x^{1-x}=e^{(1-x)\ln x}$; exponent $(1-x)\ln x\to-\infty$ (součin $-\infty\cdot\infty$), a protože $\lim_{z\to-\infty}e^z=0$, je $\frac{x}{x^x}\to0$ (VOLSF, vnější funkce má v $-\infty$ limitu bez podmínky).</li></ul>
Druhý člen $\to1\cdot0=0$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to+\infty}x\left(x\ln\sqrt{4+x^2}-\ln(x^x+1)\right)=2-0=2.$$` },
  ],
  graphs: [{
    title: 'Graf $h(x)=x\\,(x\\ln\\sqrt{4+x^2}-\\ln(x^x+1))$',
    x: [0, 20], y: [-0.5, 2.5],
    fns: [{ f: x => x * x / 2 * Math.log1p(4 / (x * x)) - x * Math.log1p(Math.pow(x, -x)), label: '$h(x)$', plain: 'h' }],
    hlines: [{ y: 2, label: 'L = 2' }],
    note: 'Vzorec je v grafu vyhodnocen v upraveném (ekvivalentním) tvaru, aby $x^x$ nepřeteklo.',
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost a derivaci funkce
$$g(x)=x\ln(x+2)\operatorname{sgn}(x^2-1).$$`,
  answer: String.raw`$D_g=(-2,\infty)$. $g$ je spojitá na $(-2,1)\cup(1,\infty)$, v bodě $1$ nespojitá (skok). $g'(x)=\ln(x+2)+\frac{x}{x+2}$ na $(-2,-1)\cup(1,\infty)$, $g'(x)=-\ln(x+2)-\frac{x}{x+2}$ na $(-1,1)$; $g'_-(-1)=-1$, $g'_+(-1)=1$ (derivace v $-1$ neexistuje); v $1$ derivace neexistuje.`,
  hint: String.raw`Funkce $\operatorname{sgn}(x^2-1)$ je po částech konstantní, problémové jsou jen body $\pm1$. Rozhoduje, zda je tam $h(x)=x\ln(x+2)$ nulové.`,
  tags: ['signum', 'jednostranné derivace', 'věta o limitě derivace', 'derivace z definice'],
  steps: [
    { t: 'Definiční obor a rozepsání', b: String.raw`Logaritmus vyžaduje $x+2>0$, tedy $D_g=(-2,\infty)$. Označme $h(x)=x\ln(x+2)$. Protože $\operatorname{sgn}(x^2-1)=1$ pro $|x|>1$, $=0$ pro $x=\pm1$ a $=-1$ pro $|x|<1$:
$$g(x)=\begin{cases}h(x), & x\in(-2,-1)\cup(1,\infty),\\ 0, & x=\pm1,\\ -h(x), & x\in(-1,1).\end{cases}$$
Na otevřených intervalech je $g$ (až na znaménko) součin spojitých diferencovatelných funkcí, tedy spojitá a
$$g'(x)=\pm\left(\ln(x+2)+\frac{x}{x+2}\right)$$
(znaménko $+$ na $(-2,-1)\cup(1,\infty)$, $-$ na $(-1,1)$).` },
    { t: 'Spojitost v bodech ±1', b: String.raw`<ul><li>$x=-1$: $h(-1)=-1\cdot\ln1=0$, $h$ je spojitá, proto $\lim_{x\to-1^\pm}g(x)=\pm h(-1)=0=g(-1)$. <b>$g$ je spojitá v $-1$.</b></li>
<li>$x=1$: $h(1)=\ln3$, tedy $\lim_{x\to1^+}g(x)=\ln3$, $\lim_{x\to1^-}g(x)=-\ln3$, ale $g(1)=0$. <b>$g$ není v bodě $1$ spojitá ani z jedné strany</b>, proto tam nemá ani (jednostrannou) vlastní derivaci.</li></ul>` },
    { t: 'Derivace v bodě −1 (z definice)', b: String.raw`Protože $g(-1)=0=h(-1)$:
$$g'_-(-1)=\lim_{x\to-1^-}\frac{h(x)-h(-1)}{x+1}=h'(-1),\qquad g'_+(-1)=\lim_{x\to-1^+}\frac{-h(x)+h(-1)}{x+1}=-h'(-1).$$
$h'(x)=\ln(x+2)+\frac{x}{x+2}$, tedy $h'(-1)=0+\frac{-1}{1}=-1$.
Proto $g'_-(-1)=-1$ a $g'_+(-1)=1$; jednostranné derivace se liší, <b>$g'(-1)$ neexistuje</b> (graf má v $-1$ „hrot“).
(Stejný výsledek dá věta o limitě derivace – $g$ je v $-1$ spojitá.)` },
    { t: 'Derivace v bodě 1', b: String.raw`V bodě $1$ je $g$ nespojitá, takže derivace neexistuje. Pro úplnost z definice:
$$\lim_{x\to1^+}\frac{g(x)-g(1)}{x-1}=\lim_{x\to1^+}\frac{h(x)}{x-1}=\frac{\ln3}{0^+}=+\infty,\qquad \lim_{x\to1^-}\frac{-h(x)}{x-1}=\frac{-\ln3}{0^-}=+\infty.$$
Obě jednostranné „derivace“ jsou $+\infty$, ale vzhledem k nespojitosti to není derivace v běžném smyslu (graf nemá tečnu).` },
    { t: 'Shrnutí', b: String.raw`$g$ je spojitá na $(-2,1)\cup(1,\infty)$, v $1$ má skok. Derivace existuje na $D_g\setminus\{-1,1\}$:
$$g'(x)=\begin{cases}\ln(x+2)+\dfrac{x}{x+2}, & x\in(-2,-1)\cup(1,\infty),\\[2mm] -\ln(x+2)-\dfrac{x}{x+2}, & x\in(-1,1),\end{cases}$$
$g'_-(-1)=-1$, $g'_+(-1)=1$.` },
  ],
  graphs: [{
    title: 'Graf $g(x)=x\\ln(x+2)\\operatorname{sgn}(x^2-1)$',
    x: [-2, 2.5], y: [-1.6, 3.5],
    fns: [{ f: x => x * Math.log(x + 2) * sgn(x * x - 1), label: '$g(x)$', plain: 'g' }],
    points: [
      { x: -1, y: 0, label: 'hrot' },
      { x: 1, y: 0, label: 'g(1)=0' }, { x: 1, y: Math.log(3), open: true }, { x: 1, y: -Math.log(3), open: true },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = jednostranná limita. V $1$ skok, v $-1$ hrot.',
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\ln\left(x^2+|2x+1|\right)+x.$$`,
  answer: String.raw`$D_f=\mathbb R$, $H_f=\mathbb R$, spojitá. Rostoucí na $(-\infty,-\sqrt3]$ a $[-\tfrac12,\infty)$, klesající na $[-\sqrt3,-\tfrac12]$. Lokální maximum $f(-\sqrt3)=\ln(2+2\sqrt3)-\sqrt3\approx-0{,}034$, lokální minimum $f(-\tfrac12)=-2\ln2-\tfrac12\approx-1{,}886$ (hrot: $f'_-(-\tfrac12)=-11$, $f'_+(-\tfrac12)=5$). Globální extrémy nejsou. Konkávní na $(-\infty,-\tfrac12]$ i na $[-\tfrac12,\infty)$, inflexe není. Jediný nulový bod $x=0$. Asymptoty nemá.`,
  hint: String.raw`Rozdělte podle znaménka $2x+1$: pro $x\ge-\frac12$ je $x^2+2x+1=(x+1)^2$. V bodě $-\frac12$ spočtěte jednostranné derivace.`,
  tags: ['průběh', 'absolutní hodnota', 'logaritmus', 'jednostranné derivace'],
  steps: [
    { t: '1. Definiční obor, rozepsání, spojitost', b: String.raw`Výraz $x^2+|2x+1|$ je součet dvou nezáporných čísel, nulový by byl jen při $x=0$ a současně $x=-\frac12$, což nejde. Tedy $x^2+|2x+1|>0$ a $D_f=\mathbb R$; $f$ je spojitá (složení spojitých funkcí).
$$f(x)=\begin{cases}\ln\left((x+1)^2\right)+x=2\ln(x+1)+x, & x\ge-\frac12,\\ \ln\left(x^2-2x-1\right)+x, & x<-\frac12.\end{cases}$$
(Pro $x\ge-\frac12$ je $x+1>0$.) Funkce není sudá, lichá ani periodická. Nulové body: pro $x\ge-\frac12$ je $2\ln(x+1)+x$ rostoucí a nulová v $x=0$; pro $x<-\frac12$ uvidíme z monotonie, že $f<0$. Jediný nulový bod je $x=0$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`$$\lim_{x\to+\infty}\left(2\ln(x+1)+x\right)=+\infty\quad(\text{součet dvou výrazů jdoucích k }+\infty),$$
$$\lim_{x\to-\infty}\left(\ln(x^2-2x-1)+x\right)=\lim_{x\to-\infty}x\left(\frac{\ln(x^2-2x-1)}{x}+1\right)=-\infty\cdot(0+1)=-\infty,$$
neboť $\frac{\ln(x^2-2x-1)}{x}=\frac{2\ln|x|+\ln\left(1-\frac2x-\frac1{x^2}\right)}{x}\to0$ (růstová škála $\ln|x|\ll|x|$). Globální extrémy tedy neexistují a díky spojitosti $H_f=\mathbb R$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`Pro $x>-\frac12$: $f'(x)=\dfrac{2}{x+1}+1>0$.
Pro $x<-\frac12$:
$$f'(x)=\frac{2x-2}{x^2-2x-1}+1=\frac{x^2-3}{x^2-2x-1}.$$
Jmenovatel je pro $x<-\frac12$ kladný (kořeny $1\pm\sqrt2$ leží napravo od $-\frac12$), znaménko určuje $x^2-3$: $f'>0$ na $(-\infty,-\sqrt3)$, $f'<0$ na $(-\sqrt3,-\frac12)$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-\sqrt3)$</th><th>$(-\sqrt3,-\frac12)$</th><th>$(-\frac12,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
Lokální maximum v $-\sqrt3$: $f(-\sqrt3)=\ln(2+2\sqrt3)-\sqrt3\approx-0{,}034$ (záporné!). Lokální minimum v $-\frac12$: $f(-\frac12)=2\ln\frac12-\frac12=-2\ln2-\frac12\approx-1{,}886$.
Protože maximum na $(-\infty,-\frac12]$ je záporné, je tam $f<0$ – potvrzuje to, že jediný nulový bod je $0$.` },
    { t: '4. Derivace v bodě −1/2', b: String.raw`$f$ je v $-\frac12$ spojitá, proto podle věty o limitě derivace
$$f'_+\!\left(-\tfrac12\right)=\lim_{x\to-\frac12^+}\left(\frac2{x+1}+1\right)=5,\qquad f'_-\!\left(-\tfrac12\right)=\lim_{x\to-\frac12^-}\frac{x^2-3}{x^2-2x-1}=\frac{-\frac{11}4}{\frac14}=-11.$$
Derivace v $-\frac12$ neexistuje, graf má hrot (lokální minimum).` },
    { t: '5. Druhá derivace, konvexita', b: String.raw`Pro $x>-\frac12$: $f''(x)=-\dfrac{2}{(x+1)^2}<0$.
Pro $x<-\frac12$:
$$f''(x)=\frac{2x(x^2-2x-1)-(x^2-3)(2x-2)}{(x^2-2x-1)^2}=\frac{-2(x^2-2x+3)}{(x^2-2x-1)^2}<0,$$
protože $x^2-2x+3=(x-1)^2+2>0$. <b>$f$ je konkávní na $(-\infty,-\frac12]$ i na $[-\frac12,\infty)$</b>, inflexní body nemá (v $-\frac12$ je hrot, ne inflexe).` },
    { t: '6. Asymptoty', b: String.raw`Svislé asymptoty nejsou ($f$ je spojitá na $\mathbb R$).
$x\to+\infty$: $\frac{f(x)}{x}=\frac{2\ln(x+1)}{x}+1\to1$, ale $f(x)-x=2\ln(x+1)\to+\infty$ – asymptota není.
$x\to-\infty$: $\frac{f(x)}{x}\to1$ (viz bod 2), ale $f(x)-x=\ln(x^2-2x-1)\to+\infty$ – asymptota není.` },
    { t: '7. Obor hodnot a graf', b: String.raw`$H_f=\mathbb R$ (spojitost a limity $\pm\infty$). Graf: z $-\infty$ roste k nízkému maximu těsně pod osou $x$ v $-\sqrt3$, klesá do hrotu v $(-\frac12;-1{,}886)$, pak roste přes počátek do $+\infty$; všude konkávní.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\ln(x^2+|2x+1|)+x$',
    x: [-6, 3], y: [-5, 4],
    fns: [{ f: x => Math.log(x * x + Math.abs(2 * x + 1)) + x, label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -Math.sqrt(3), y: Math.log(2 + 2 * Math.sqrt(3)) - Math.sqrt(3), label: 'lok. max' },
      { x: -0.5, y: -2 * Math.log(2) - 0.5, label: 'lok. min (hrot)' },
      { x: 0, y: 0, label: 'nulový bod' },
    ],
  }],
},
]);
