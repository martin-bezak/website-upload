addSource({
  id: 'pis1718-3',
  name: '2017/18 – zkoušková písemka 3',
  lecturer: 'FSV 2017/18',
  year: '2017/18',
  file: 'Písemky s řešením (2017-2018) – Písemka 3',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{n\to\infty}\frac{\log\left(2^n+\sin n+n^3\right)}{\log\left(n^{12}+5^n\right)}.$$`,
  answer: String.raw`$\dfrac{\log2}{\log5}$`,
  hint: String.raw`Uvnitř logaritmů vytkněte nejrychleji rostoucí člen ($2^n$, resp. $5^n$), logaritmus součinu rozložte na součet a celý zlomek vydělte $n$.`,
  tags: ['logaritmus', 'vytknutí nejrychleji rostoucího členu', 'růstová škála', 'aritmetika limit'],
  steps: [
    { t: 'Vytknutí nejrychleji rostoucích členů', b: String.raw`
Podle růstové škály je $n^3\ll2^n$ a $n^{12}\ll5^n$, $\sin n$ je omezený. Vytkneme:
$$\frac{\log\left(2^n\left(1+\frac{\sin n}{2^n}+\frac{n^3}{2^n}\right)\right)}{\log\left(5^n\left(1+\frac{n^{12}}{5^n}\right)\right)}.$$` },
    { t: 'Logaritmus součinu', b: String.raw`Z $\log(ab)=\log a+\log b$:
$$=\frac{n\log2+\log\left(1+\frac{\sin n}{2^n}+\frac{n^3}{2^n}\right)}{n\log5+\log\left(1+\frac{n^{12}}{5^n}\right)}.$$` },
    { t: 'Vydělení $n$', b: String.raw`Čitatel i jmenovatel vydělíme $n$:
$$=\frac{\log2+\frac1n\log\left(1+\frac{\sin n}{2^n}+\frac{n^3}{2^n}\right)}{\log5+\frac1n\log\left(1+\frac{n^{12}}{5^n}\right)}.$$
<ul>
<li>$\frac{\sin n}{2^n}\to0$ (omezená krát nulová), $\frac{n^3}{2^n}\to0$ a $\frac{n^{12}}{5^n}\to0$ (růstová škála).</li>
<li>Logaritmus je spojitý v $1$, takže oba logaritmy v závorkách jdou k $\log1=0$; vynásobené $\frac1n\to0$ dávají $0$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit ($\log5\ne0$):
$$\lim_{n\to\infty}\frac{\log(2^n+\sin n+n^3)}{\log(n^{12}+5^n)}=\frac{\log2}{\log5}\approx0{,}431.$$` },
  ],
  scoring: '6 b vytknutí převládajícího členu, 4 b rozložení na součet logaritmů, 4 b podělení n, 1 b závěr.',
  graphs: [{
    title: 'Členy posloupnosti a limita $\\log 2/\\log 5$',
    x: [0, 101], y: [0, 1],
    seq: { a: n => (n * ln(2) + ln(1 + (sin(n) + n ** 3) / Math.pow(2, n))) / (n * ln(5) + ln(1 + n ** 12 / Math.pow(5, n))), from: 1, to: 100, label: '$a_n$' },
    hlines: [{ y: Math.log(2) / Math.log(5), label: 'L = log2/log5' }],
    note: 'Členy jsou spočteny v tvaru po vytknutí (aby nepřetekly). Pro malá $n$ ve jmenovateli převládá $n^{12}$, proto posloupnost nejdřív klesá.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 1,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{x\to0}\frac{e^x+e^{-x}-2}{e^x-x-\cos x}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Typ $\frac00$ – dvakrát l'Hospitalovo pravidlo, nebo Taylorovy rozvoje do 2. řádu.`,
  tags: ["l'Hospitalovo pravidlo", 'Taylorův rozvoj', 'typ 0/0'],
  steps: [
    { t: 'Typ limity', b: String.raw`Dosazením $x=0$: čitatel $1+1-2=0$, jmenovatel $1-0-1=0$. Jde o typ $\frac00$.` },
    { t: "První l'Hospital", b: String.raw`Čitatel i jmenovatel jsou diferencovatelné:
$$\lim_{x\to0}\frac{e^x+e^{-x}-2}{e^x-x-\cos x}\overset{\text{l'H}}{=}\lim_{x\to0}\frac{e^x-e^{-x}}{e^x-1+\sin x},$$
pokud limita vpravo existuje. Opět typ $\frac00$.` },
    { t: "Druhý l'Hospital", b: String.raw`
$$\lim_{x\to0}\frac{e^x-e^{-x}}{e^x-1+\sin x}\overset{\text{l'H}}{=}\lim_{x\to0}\frac{e^x+e^{-x}}{e^x+\cos x}=\frac{2}{1+1}=1,$$
poslední limita je dosazením (spojitost, jmenovatel $2\ne0$). Protože limita existuje, platí zpětně obě l'Hospitalovy rovnosti. (Na prstencovém okolí $0$ jsou jmenovatele derivací nenulové: $e^x+\cos x>0$ blízko $0$ a $e^x-1+\sin x$ má v $0$ derivaci $2>0$, takže je jinde blízko $0$ nenulový.)` },
    { t: 'Kontrola Taylorem', b: String.raw`$e^x+e^{-x}-2=x^2+o(x^2)$, $e^x-x-\cos x=\left(1+x+\frac{x^2}2\right)-x-\left(1-\frac{x^2}{2}\right)+o(x^2)=x^2+o(x^2)$. Podíl $\to1$.` },
  ],
  scoring: '7 b první derivace, 6 b druhá derivace, 2 b závěr.',
  graphs: [{
    title: 'Graf $g(x)=\\dfrac{e^x+e^{-x}-2}{e^x-x-\\cos x}$',
    x: [-1, 1], y: [0.5, 1.5],
    fns: [{ f: x => (exp(x) + exp(-x) - 2) / (exp(x) - x - cos(x)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    points: [{ x: 0, y: 1, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 15, level: 2,
  task: String.raw`Vyšetřete, ve kterých bodech je funkce
$$f(x)=[x]\,x^2,\qquad x\in\mathbb R,$$
(i jednostranně) diferencovatelná. (Zde $[x]$ značí celou část čísla $x$.)`,
  answer: String.raw`Pro $x\in(k,k+1)$, $k\in\mathbb Z$: $f'(x)=2kx$. $f'(0)=0$. V bodech $a\in\mathbb Z\setminus\{0\}$: $f'_+(a)=2a^2$, $f'_-(a)=+\infty$, derivace neexistuje. $f$ je diferencovatelná právě na $\mathbb R\setminus(\mathbb Z\setminus\{0\})$.`,
  hint: String.raw`Na $(k,k+1)$ je $[x]=k$ konstanta. V celých číslech počítejte jednostranné derivace z definice – zleva je $[x]=a-1$.`,
  tags: ['celá část', 'jednostranné derivace', 'derivace z definice'],
  steps: [
    { t: 'Necelá čísla', b: String.raw`Pro $x\in(k,k+1)$, $k\in\mathbb Z$, je $[x]=k$ na celém okolí, takže $f(x)=kx^2$ a
$$f'(x)=2kx=2x[x].$$` },
    { t: 'Bod $0$', b: String.raw`Pro $x\in(-1,1)$ je $|[x]|\le1$, tedy z definice
$$f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0}\frac{[x]x^2}{x}=\lim_{x\to0}x[x]=0$$
(omezená krát nulová). Tedy $f'(0)=0$.` },
    { t: 'Celá čísla $a\\ne0$: derivace zprava', b: String.raw`Na $[a,a+1)$ je $[x]=a$, tedy
$$f'_+(a)=\lim_{x\to a^+}\frac{a x^2-a\cdot a^2}{x-a}=a\lim_{x\to a^+}(x+a)=2a^2.$$` },
    { t: 'Celá čísla $a\\ne0$: derivace zleva', b: String.raw`Na $[a-1,a)$ je $[x]=a-1$, ale $f(a)=a^3$:
$$f'_-(a)=\lim_{x\to a^-}\frac{(a-1)x^2-a^3}{x-a}=\lim_{x\to a^-}\left(a\,\frac{x^2-a^2}{x-a}-\frac{x^2}{x-a}\right).$$
První člen $\to a\cdot2a=2a^2$, ve druhém $x^2\to a^2>0$ a $x-a\to0^-$, tedy $-\frac{x^2}{x-a}\to+\infty$. Z aritmetiky limit $f'_-(a)=+\infty$.
(Je to v souladu s tím, že $f$ je v $a\ne0$ nespojitá zleva: $\lim_{x\to a^-}f(x)=(a-1)a^2\ne a^3$.)` },
    { t: 'Závěr', b: String.raw`$f$ je diferencovatelná na $\mathbb R\setminus(\mathbb Z\setminus\{0\})$ s $f'(x)=2x[x]$ (včetně $f'(0)=0$). V bodech $a\in\mathbb Z\setminus\{0\}$ je $f'_+(a)=2a^2$, $f'_-(a)=+\infty$, derivace neexistuje.` },
  ],
  scoring: '4 b x ∉ ℤ, 4 b x = 0, 3 b f\'_+(a), 4 b f\'_-(a) pro a ∈ ℤ∖{0}.',
  graphs: [{
    title: 'Graf $f(x)=[x]x^2$',
    x: [-2.3, 2.5], y: [-17, 13],
    fns: [{ f: x => floor(x) * x * x, label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -2, y: -8 }, { x: -2, y: -12, open: true },
      { x: -1, y: -1 }, { x: -1, y: -2, open: true },
      { x: 0, y: 0, label: "f'(0)=0" },
      { x: 1, y: 1 }, { x: 1, y: 0, open: true },
      { x: 2, y: 8 }, { x: 2, y: 4, open: true },
    ],
    note: 'Plný bod = funkční hodnota, prázdný = limita zleva. V nenulových celých číslech je skok nahoru, proto $f\'_-=+\\infty$.',
  }],
},
{
  n: 4, cat: 'prub', points: 15, level: 3,
  task: String.raw`Uvažujte funkci
$$f(x)=\begin{cases}x\,e^{-\left|\frac{x-1}{x}\right|}, & x\ne0,\\ 0, & x=0.\end{cases}$$
Vyšetřete derivaci $f$ (i jednostranné derivace). Nalezněte její lokální i globální extrémy a obor hodnot. Dále nalezněte její intervaly konvexity, konkávity a inflexní body. Zjistěte, zdali má asymptoty, a načrtněte její graf.`,
  answer: String.raw`$f$ je spojitá a rostoucí na $\mathbb R$, extrémy nemá, $H_f=\mathbb R$. $f'(x)=e^{-1}e^{1/x}\left(1-\frac1x\right)$ na $(-\infty,0)\cup(1,\infty)$, $f'(x)=e\,e^{-1/x}\left(1+\frac1x\right)$ na $(0,1)$; $f'(0)=0$, $f'_-(1)=2$, $f'_+(1)=0$. Konkávní na $(-\infty,0]$, konvexní na $[0,1]$ a na $[1,\infty)$; inflexní bod $0$. Asymptota $y=\frac{x+1}{e}$ v $\pm\infty$.`,
  hint: String.raw`$\left|\frac{x-1}{x}\right|=\left|1-\frac1x\right|$; výraz $1-\frac1x$ je záporný právě na $(0,1)$. Rozepište $f$ bez absolutní hodnoty a počítejte na intervalech.`,
  tags: ['průběh', 'absolutní hodnota', 'exponenciála', 'jednostranné derivace', 'šikmá asymptota', 'inflexe'],
  steps: [
    { t: '1. Rozepsání a spojitost', b: String.raw`$\frac{x-1}{x}=1-\frac1x\ge0$ pro $x<0$ nebo $x\ge1$, záporné pro $x\in(0,1)$. Tedy
$$f(x)=\begin{cases}x\,e^{-1+\frac1x}=e^{-1}x\,e^{1/x},& x\in(-\infty,0)\cup[1,\infty),\\ 0,&x=0,\\ x\,e^{1-\frac1x}=e\,x\,e^{-1/x},& x\in(0,1).\end{cases}$$
Mimo $0$ je $f$ spojitá. V nule: $\lim_{x\to0^-}e^{-1}xe^{1/x}=0\cdot0=0$ a $\lim_{x\to0^+}e\,xe^{-1/x}=0$ (obě exponenciály jdou k $0$), tedy $\lim_{x\to0}f(x)=0=f(0)$ a <b>$f$ je spojitá na $\mathbb R$</b>. Navíc $\lim_{x\to\pm\infty}f(x)=\pm\infty$ (protože $e^{-|\ldots|}\to e^{-1}$).` },
    { t: '2. První derivace', b: String.raw`
$$f'(x)=\begin{cases}e^{-1}\left(e^{1/x}+xe^{1/x}\left(-\tfrac1{x^2}\right)\right)=e^{-1}e^{1/x}\left(1-\tfrac1x\right),& x\in(-\infty,0)\cup(1,\infty),\\[2mm] e\left(e^{-1/x}+xe^{-1/x}\tfrac1{x^2}\right)=e\,e^{-1/x}\left(1+\tfrac1x\right),& x\in(0,1).\end{cases}$$
<b>Bod $0$</b> (z definice):
$f'_-(0)=\lim_{x\to0^-}\frac{e^{-1}xe^{1/x}}{x}=\lim_{x\to0^-}e^{-1}e^{1/x}=0$, $\;f'_+(0)=\lim_{x\to0^+}e\,e^{-1/x}=0$. Tedy $f'(0)=0$.
<b>Bod $1$</b> ($f$ je spojitá, věta o limitě derivace):
$f'_-(1)=\lim_{x\to1^-}e\,e^{-1/x}(1+\frac1x)=e\cdot e^{-1}\cdot2=2$, $\;f'_+(1)=\lim_{x\to1^+}e^{-1}e^{1/x}(1-\frac1x)=0$. Derivace v $1$ neexistuje (zlom).` },
    { t: '3. Monotonie, extrémy, obor hodnot', b: String.raw`
<ul><li>$x<0$: $1-\frac1x>0$, tedy $f'>0$.</li>
<li>$x\in(0,1)$: $1+\frac1x>0$, $f'>0$.</li>
<li>$x>1$: $1-\frac1x>0$, $f'>0$.</li></ul>
$f'$ je kladná všude kromě bodu $0$ (a bodu $1$, kde neexistuje) a $f$ je spojitá, proto <b>$f$ je rostoucí na celém $\mathbb R$</b>. Lokální ani globální extrémy nemá. Ze spojitosti a limit $\pm\infty$ plyne $H_f=\mathbb R$.` },
    { t: '4. Druhá derivace', b: String.raw`
Pro $x<0$ nebo $x>1$:
$$f''(x)=e^{-1}\left(e^{1/x}\left(-\tfrac1{x^2}\right)\left(1-\tfrac1x\right)+e^{1/x}\tfrac1{x^2}\right)=e^{-1}e^{1/x}\cdot\frac{1}{x^2}\cdot\frac1x=\frac{e^{-1}e^{1/x}}{x^3}.$$
Pro $x\in(0,1)$:
$$f''(x)=e\left(e^{-1/x}\tfrac1{x^2}\left(1+\tfrac1x\right)+e^{-1/x}\left(-\tfrac1{x^2}\right)\right)=\frac{e\,e^{-1/x}}{x^3}.$$
Znaménko $f''$ je znaménko $x^3$:
<table class="sign"><tr><th>interval</th><th>$(-\infty,0)$</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konvexní</td></tr></table>
$f$ je <b>konkávní na $(-\infty,0]$, konvexní na $[0,1]$ a na $[1,\infty)$</b>. Konvexní na $[0,\infty)$ celkově není, protože $f'_-(1)=2>f'_+(1)=0$.
<b>Inflexní bod $0$</b>: existuje tečna ($f'(0)=0$, tečna $y=0$) a konvexita se tam mění. V bodě $1$ inflexe není (chybí tečna a konvexita se nemění).` },
    { t: '5. Asymptoty', b: String.raw`Svislé asymptoty nejsou ($f$ spojitá na $\mathbb R$). Pro $|x|$ velké ($x<0$ nebo $x>1$) je $f(x)=e^{-1}xe^{1/x}$:
$$\lim_{x\to\pm\infty}\frac{f(x)}{x}=\lim_{x\to\pm\infty}e^{-1}e^{1/x}=e^{-1},$$
$$\lim_{x\to\pm\infty}\left(f(x)-e^{-1}x\right)=\lim_{x\to\pm\infty}e^{-1}\,\frac{e^{1/x}-1}{1/x}=e^{-1}\cdot1=e^{-1}$$
(VOLSF se známou limitou $\frac{e^t-1}{t}\to1$, vnitřní $t=\frac1x\to0$, $t\ne0$). Asymptota v $+\infty$ i $-\infty$: $\;y=\frac{x}{e}+\frac1e$.` },
    { t: '6. Graf', b: String.raw`Graf stále roste, vlevo je konkávní a přimyká se k asymptotě, v počátku má vodorovnou inflexní tečnu, pak konvexně stoupá do bodu $(1,1)$, kde má zlom (sklon $2$ zleva, $0$ zprava), a dál se konvexně přibližuje k asymptotě $y=\frac{x+1}{e}$. Viz graf.` },
  ],
  scoring: '1 b spojitost, 2 b f\', 2 b monotonie, 1 b obor hodnot, 2 b f\'\', 2 + 1 b konvexita a inflexe, 2 b asymptoty, 2 b graf.',
  graphs: [{
    title: 'Graf $f(x)=x\\,e^{-|(x-1)/x|}$',
    x: [-4, 4], y: [-2, 2.5],
    fns: [{ f: x => (x === 0 ? 0 : x * exp(-abs((x - 1) / x))), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: 1 / Math.E, q: 1 / Math.E }],
    points: [
      { x: 0, y: 0, label: 'inflexe' },
      { x: 1, y: 1, label: 'zlom' },
    ],
  }],
},
]);
