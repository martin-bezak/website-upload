addSource({
  id: 'vlasak1819-E',
  name: 'Vlasák – ZS 2018/19, písemka E',
  lecturer: 'Vlasák',
  year: '2018/19',
  file: 'pisemky_vlasak_ZS_2018.pdf',
}, [
{
  n: 1, cat: 'posl', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu posloupnosti
$$\lim_{n\to\infty}\frac{\arcsin\left(\sqrt{n^2+\sin^2(n)}-\sqrt{n^2-\cos^2(n)}\right)}{\sqrt{n^2+1}-\sqrt{n^2-1}}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Oba rozdíly odmocnin rozšiřte součtem – v čitateli se objeví $\sin^2n+\cos^2n=1$. Pak použijte známou limitu $\frac{\arcsin y}{y}\to1$ (Heine).`,
  tags: ['rozšíření odmocnin', 'Heineho věta', 'známé limity', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření rozdílů odmocnin', b: String.raw`Označme $A_n=\sqrt{n^2+\sin^2n}+\sqrt{n^2-\cos^2n}$ a $B_n=\sqrt{n^2+1}+\sqrt{n^2-1}$. Pak
$$y_n:=\sqrt{n^2+\sin^2n}-\sqrt{n^2-\cos^2n}=\frac{\sin^2n+\cos^2n}{A_n}=\frac1{A_n},\qquad\sqrt{n^2+1}-\sqrt{n^2-1}=\frac{2}{B_n}.$$
Protože $A_n\ge n$, je $0< y_n\le1$ a $\arcsin y_n$ má smysl.` },
    { t: 'Přepis na známou limitu', b: String.raw`
$$a_n=\frac{\arcsin y_n}{2/B_n}=\frac{\arcsin y_n}{y_n}\cdot\frac{y_n}{2/B_n}=\frac{\arcsin y_n}{y_n}\cdot\frac{B_n}{2A_n}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$y_n=\frac1{A_n}\to0$ a $y_n\ne0$; protože $\lim_{y\to0}\frac{\arcsin y}{y}=1$, podle <b>Heineho věty</b> $\frac{\arcsin y_n}{y_n}\to1$.</li>
<li>$\frac{A_n}{n}=\sqrt{1+\frac{\sin^2n}{n^2}}+\sqrt{1-\frac{\cos^2n}{n^2}}\to2$, neboť $\frac{\sin^2 n}{n^2}\to0$ (omezená krát nulová) a odmocnina je spojitá. Stejně $\frac{B_n}{n}\to2$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`$$\lim a_n=1\cdot\frac{B_n/n}{2A_n/n}\to\frac{2}{2\cdot2}=\frac12.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1/2$',
    x: [0, 41], y: [0.3, 0.55],
    seq: { a: n => { const A = sqrt(n * n + sin(n) ** 2) + sqrt(n * n - cos(n) ** 2), B = sqrt(n * n + 1) + sqrt(n * n - 1); return arcsin(1 / A) / (2 / B); }, from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
  }],
},
{
  n: 2, cat: 'fce', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to+\infty}\left(\frac{\log(x+1)}{\log(x-1)}\right)^{x\log(x)}.$$`,
  answer: String.raw`$e^2$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna je $\frac{\log\frac{x+1}{x-1}}{\log(x-1)}=\frac{\log\left(1+\frac2{x-1}\right)}{\log(x-1)}$; vynásobte $x\log x$ a použijte $\frac{\log(1+t)}{t}\to1$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x>2$ je základ $b(x)=\frac{\log(x+1)}{\log(x-1)}>1$. Píšeme
$$b(x)^{x\log x}=\exp\big(x\log x\cdot\log b(x)\big),\qquad b(x)-1=\frac{\log(x+1)-\log(x-1)}{\log(x-1)}=\frac{\log\left(1+\frac2{x-1}\right)}{\log(x-1)}.$$
$b(x)\to1$ (čitatel jde k $0$, jmenovatel k $\infty$), exponent $\to\infty$: typ $1^\infty$.` },
    { t: 'Rozklad exponentu', b: String.raw`
$$x\log x\cdot\log b(x)=\frac{\log b(x)}{b(x)-1}\cdot\frac{\log\left(1+\frac2{x-1}\right)}{\frac2{x-1}}\cdot\frac{2x}{x-1}\cdot\frac{\log x}{\log(x-1)}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\frac{\log z}{z-1}\to1$ pro $z\to1$; $b(x)\to1$ a $b(x)\neq1$ pro $x>2$ – <b>VOLSF</b>, limita $1$.</li>
<li>$\frac{\log(1+t)}{t}\to1$ pro $t\to0$; $t=\frac2{x-1}\to0$, $t\ne0$ – VOLSF, limita $1$.</li>
<li>$\frac{2x}{x-1}\to2$.</li>
<li>$\frac{\log x}{\log(x-1)}=\frac{\log x}{\log x+\log\left(1-\frac1x\right)}=\frac{1}{1+\frac{\log(1-1/x)}{\log x}}\to\frac1{1+0}=1$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot1\cdot2\cdot1=2$, ze spojitosti exponenciály
$$\lim_{x\to+\infty}\left(\frac{\log(x+1)}{\log(x-1)}\right)^{x\log x}=e^2.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro velká $x$',
    x: [2.5, 40], y: [6.5, 14],
    fns: [{ f: x => Math.pow(ln(x + 1) / ln(x - 1), x * ln(x)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.exp(2), label: 'L = e²' }],
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 2,
  task: String.raw`Vyšetřete spojitost, resp. jednostrannou spojitost funkce $f$ a spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\left[\frac4\pi\operatorname{arctg}(x)\right]x^2.$$
(Výraz $[z]$ značí celou část čísla $z\in\mathbb R$.)`,
  answer: String.raw`$f$ je spojitá na $\mathbb R\setminus\{\pm1\}$, v bodech $\pm1$ je spojitá zprava, ale ne zleva.
$f'(x)=2x\left[\frac4\pi\operatorname{arctg}x\right]$ pro $x\in\mathbb R\setminus\{0,\pm1\}$, $f'(0)=0$, $f'_-(\pm1)=+\infty$, $f'_+(\pm1)=2$, tedy $f'(\pm1)$ neexistuje.`,
  hint: String.raw`$\frac4\pi\operatorname{arctg}x\in(-2,2)$ a celá číslo nabývá v bodech $x=\pm1$ (a $0$). Rozepište $f$ na intervalech $(-\infty,-1)$, $[-1,0)$, $[0,1)$, $[1,\infty)$.`,
  tags: ['celá část', 'jednostranná spojitost', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`Funkce $\frac4\pi\operatorname{arctg}x$ je rostoucí s hodnotami v $(-2,2)$ a celočíselných hodnot $-1,0,1$ nabývá v $x=-1,0,1$. Proto
$$f(x)=\begin{cases}-2x^2, & x<-1,\\ -x^2, & -1\le x<0,\\ 0, & 0\le x<1,\\ x^2, & x\ge1.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Na otevřených intervalech je $f$ polynom, tedy spojitá. V bodech zlomu:
<ul>
<li>$x=-1$: $\lim_{x\to-1^-}f=-2$, $f(-1)=-1=\lim_{x\to-1^+}f$ – spojitá zprava, ne zleva.</li>
<li>$x=0$: $\lim_{x\to0^-}(-x^2)=0=f(0)$ – spojitá.</li>
<li>$x=1$: $\lim_{x\to1^-}f=0$, $f(1)=1=\lim_{x\to1^+}f$ – spojitá zprava, ne zleva.</li>
</ul>` },
    { t: 'Derivace mimo body zlomu a v 0', b: String.raw`Na otevřených intervalech: $f'(x)=2x\left[\frac4\pi\operatorname{arctg}x\right]$ (celá část je tam konstantní).
V $0$ je $f$ spojitá, věta o limitě derivace: $f'_-(0)=\lim_{x\to0^-}(-2x)=0$, $f'_+(0)=0$, tedy $f'(0)=0$.` },
    { t: 'Jednostranné derivace v $\\pm1$', b: String.raw`<b>Zprava</b> je $f$ v $\pm1$ spojitá a vzorec platí na $[\pm1,\dots)$, takže $f'_+(1)=(x^2)'|_{1}=2$, $f'_+(-1)=(-x^2)'|_{-1}=2$.
<b>Zleva</b> není spojitá, počítáme z definice ($h\to0^-$):
$$f'_-(1)=\lim_{h\to0^-}\frac{f(1+h)-f(1)}{h}=\lim_{h\to0^-}\frac{0-1}{h}=+\infty,$$
$$f'_-(-1)=\lim_{h\to0^-}\frac{-2(-1+h)^2-(-1)}{h}=\lim_{h\to0^-}\frac{-1+4h-2h^2}{h}=+\infty.$$
Tedy $f'(\pm1)$ neexistuje.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=[\\frac4\\pi\\operatorname{arctg}x]\\,x^2$',
    x: [-2.2, 2.2], y: [-10, 5],
    fns: [{ f: x => floor(4 / PI * arctg(x)) * x * x, label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: -1, label: 'f(−1)=−1' }, { x: -1, y: -2, open: true }, { x: 1, y: 1, label: 'f(1)=1' }, { x: 1, y: 0, open: true }, { x: 0, y: 0 }],
    note: 'Plný bod = funkční hodnota, prázdný = limita zleva.',
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\operatorname{arccotan}\left(\frac1{1-x^3}\right).$$
(a) Určete intervaly monotonie funkce $f$, nalezněte její lokální extrémy a určete její obor hodnot.<br>
(b) Určete intervaly, na kterých je $f$ konvexní. Určete intervaly, na kterých je $f$ konkávní. Nalezněte inflexní body.<br>
(c) Načrtněte obrázek funkce $f$.`,
  answer: String.raw`(a) Klesající na $(-\infty,1)$ a na $(1,+\infty)$, lokální extrémy nemá, $H(f)=(0,\pi)\setminus\left\{\frac\pi2\right\}$.
(b) Konvexní na $\left(\sqrt[3]{\frac{1-\sqrt{17}}4},0\right)$, $\left(\sqrt[3]{\frac{1+\sqrt{17}}4},+\infty\right)$, konkávní na $\left(-\infty,\sqrt[3]{\frac{1-\sqrt{17}}4}\right)$, $(0,1)$, $\left(1,\sqrt[3]{\frac{1+\sqrt{17}}4}\right)$. Inflexní body $\sqrt[3]{\frac{1\pm\sqrt{17}}4}$ a $0$.`,
  hint: String.raw`$(\operatorname{arccotg}y)'=-\frac1{1+y^2}$. Po úpravě $f'(x)=-\frac{3x^2}{(1-x^3)^2+1}$. U druhé derivace substituujte $t=x^3$.`,
  tags: ['průběh', 'arccotg', 'obor hodnot', 'inflexe'],
  steps: [
    { t: '1. Definiční obor, limity', b: String.raw`$D_f=\mathbb R\setminus\{1\}$, $f$ je na $D_f$ spojitá, hodnoty v $(0,\pi)$. Označme $u=\frac1{1-x^3}$.
<ul>
<li>$x\to\pm\infty$: $u\to0$, $f\to\operatorname{arccotg}0=\frac\pi2$ (vodorovná asymptota $y=\frac\pi2$).</li>
<li>$x\to1^-$: $u\to+\infty$, $f\to0$; $x\to1^+$: $u\to-\infty$, $f\to\pi$. (V bodě $1$ je „skok“, svislá asymptota tam není.)</li>
</ul>
$f(0)=\operatorname{arccotg}1=\frac\pi4$.` },
    { t: '2. (a) První derivace, monotonie', b: String.raw`$u'=\frac{3x^2}{(1-x^3)^2}$, tedy
$$f'(x)=-\frac{1}{1+u^2}\cdot u'=-\frac{(1-x^3)^2}{(1-x^3)^2+1}\cdot\frac{3x^2}{(1-x^3)^2}=-\frac{3x^2}{(1-x^3)^2+1}.$$
$f'\le0$ a $f'=0$ jen v izolovaném bodě $0$, proto je <b>$f$ klesající na $(-\infty,1)$ i na $(1,\infty)$</b> (ne však na celém $D_f$). Lokální extrémy nemá (v $0$ se znaménko $f'$ nemění).` },
    { t: '3. (a) Obor hodnot', b: String.raw`Na $(-\infty,1)$ $f$ spojitě klesá od $\frac\pi2$ (limita v $-\infty$, nenabývá) k $0$ (limita v $1^-$): hodnoty $(0,\frac\pi2)$. Na $(1,\infty)$ klesá od $\pi$ k $\frac\pi2$: hodnoty $(\frac\pi2,\pi)$.
$$H(f)=(0,\pi)\setminus\left\{\tfrac\pi2\right\}.$$` },
    { t: '4. (b) Druhá derivace', b: String.raw`Jmenovatel $q(x)=(1-x^3)^2+1=x^6-2x^3+2$, $q'=6x^5-6x^2$:
$$f''(x)=\frac{-6x\,q+3x^2(6x^5-6x^2)}{q^2}=\frac{12x^7-6x^4-12x}{q^2}=\frac{6x\left(2x^6-x^3-2\right)}{q^2}.$$
S $t=x^3$: $2t^2-t-2=0\iff t=\frac{1\pm\sqrt{17}}4$, tj. $x_1=\sqrt[3]{\frac{1-\sqrt{17}}4}\approx-0{,}921$, $x_2=\sqrt[3]{\frac{1+\sqrt{17}}4}\approx1{,}086$. $2t^2-t-2$ je záporný mezi kořeny.
<table class="sign"><tr><th>interval</th><th>$(-\infty,x_1)$</th><th>$(x_1,0)$</th><th>$(0,1)$</th><th>$(1,x_2)$</th><th>$(x_2,\infty)$</th></tr>
<tr><td>$6x$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$2x^6-x^3-2$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní body: $x_1$, $0$, $x_2$ (v $1$ funkce není definována).` },
    { t: '5. (c) Graf', b: String.raw`Vodorovná asymptota $y=\frac\pi2$ v $\pm\infty$, v bodě $1$ skok z $0$ na $\pi$ (jednostranné limity derivace tam jsou $-3$), inflexe v $x_1$, $0$ ($f=\frac\pi4$, vodorovná tečna) a $x_2$.` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arccotg}\\frac{1}{1-x^3}$',
    x: [-4, 4], y: [-0.2, 3.4],
    fns: [{ f: x => x === 1 ? NaN : arccotg(1 / (1 - x ** 3)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: PI / 2 }],
    points: [{ x: 1, y: 0, open: true }, { x: 1, y: PI, open: true }, { x: 0, y: PI / 4, label: 'inflexe' },
             { x: cbrt((1 - Math.sqrt(17)) / 4), y: arccotg(1 / (1 - (1 - Math.sqrt(17)) / 4)), label: 'inflexe' },
             { x: cbrt((1 + Math.sqrt(17)) / 4), y: arccotg(1 / (1 - (1 + Math.sqrt(17)) / 4)), label: 'inflexe' }],
  }],
},
]);
