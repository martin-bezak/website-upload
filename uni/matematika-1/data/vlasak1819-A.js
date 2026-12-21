addSource({
  id: 'vlasak1819-A',
  name: 'Vlasák – ZS 2018/19, písemka A',
  lecturer: 'Vlasák',
  year: '2018/19',
  file: 'pisemky_vlasak_ZS_2018.pdf',
}, [
{
  n: 1, cat: 'posl', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu posloupnosti
$$\lim_{n\to\infty}\frac{\sqrt[3]{n+1}-\sqrt[3]{n+\cos\left(\frac3n\right)}}{\sqrt[6]{n^2+\sin\left(\frac2n\right)}-\sqrt[3]{n}}.$$`,
  answer: String.raw`$\dfrac92$`,
  hint: String.raw`Čitatel i jmenovatel jsou rozdíly odmocnin – rozšiřte je pomocí $a^3-b^3$ a $c^6-d^6$ (všimněte si, že $\sqrt[3]{n}=\sqrt[6]{n^2}$). Zbude podíl $\frac{1-\cos(3/n)}{\sin(2/n)}$, na který použijte známé limity.`,
  tags: ['rozšíření odmocnin', 'známé limity', 'Heineho věta', 'aritmetika limit'],
  steps: [
    { t: 'Rozbor typu a rozšíření čitatele', b: String.raw`
Čitatel i jmenovatel jsou rozdíly dvou výrazů, které oba rostou do $+\infty$ (typ „$\infty-\infty$“), a celý zlomek je typu „$\frac00$“. Rozdíly odmocnin odstraníme rozšířením.
Pro $a=\sqrt[3]{n+1}$, $b=\sqrt[3]{n+\cos\frac3n}$ platí $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$, kde
$$a^3-b^3=(n+1)-\left(n+\cos\tfrac3n\right)=1-\cos\tfrac3n.$$
Vytknutím $\sqrt[3]{n^2}=n^{2/3}$ ve jmenovateli:
$$a^2+ab+b^2=n^{2/3}A_n,\qquad A_n=\sqrt[3]{1+\tfrac1n}^{\,2}+\sqrt[3]{1+\tfrac1n}\sqrt[3]{1+\tfrac{\cos(3/n)}{n}}+\sqrt[3]{1+\tfrac{\cos(3/n)}{n}}^{\,2}.$$` },
    { t: 'Rozšíření jmenovatele', b: String.raw`
Protože $\sqrt[3]{n}=\sqrt[6]{n^2}$, označíme $c=\sqrt[6]{n^2+\sin\frac2n}$, $d=\sqrt[6]{n^2}$ a použijeme
$c-d=\dfrac{c^6-d^6}{c^5+c^4d+c^3d^2+c^2d^3+cd^4+d^5}$, kde $c^6-d^6=\sin\frac2n$.
Každý člen součtu ve jmenovateli je tvaru $c^kd^{5-k}=n^{5/3}\left(\sqrt[6]{1+\frac{\sin(2/n)}{n^2}}\right)^{k}$, tedy
$$c^5+c^4d+\dots+d^5=n^{5/3}B_n,\qquad B_n=\sum_{k=0}^{5}\left(\sqrt[6]{1+\tfrac{\sin(2/n)}{n^2}}\right)^{k}.$$
(Pro $n\ge1$ je $0<\frac2n<\pi$, takže $\sin\frac2n>0$ a nic není nulové.)` },
    { t: 'Složení zlomku', b: String.raw`
$$\frac{a-b}{c-d}=\frac{1-\cos\frac3n}{n^{2/3}A_n}\cdot\frac{n^{5/3}B_n}{\sin\frac2n}=n\cdot\frac{1-\cos\frac3n}{\sin\frac2n}\cdot\frac{B_n}{A_n}.$$
Výraz $n\cdot\frac{1-\cos(3/n)}{\sin(2/n)}$ přepíšeme tak, aby se objevily známé limity:
$$n\cdot\frac{1-\cos\frac3n}{\sin\frac2n}=\frac{1-\cos\frac3n}{\left(\frac3n\right)^2}\cdot\frac{\frac2n}{\sin\frac2n}\cdot\underbrace{n\cdot\frac{9/n^2}{2/n}}_{=9/2}.$$` },
    { t: 'Dílčí limity', b: String.raw`
<ul>
<li>$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$ a $\displaystyle\lim_{x\to0}\frac{x}{\sin x}=1$ jsou známé limity. Podle <b>Heineho věty</b> (posloupnosti $\frac3n\to0$, $\frac2n\to0$, a jsou nenulové) je $\frac{1-\cos(3/n)}{(3/n)^2}\to\frac12$ a $\frac{2/n}{\sin(2/n)}\to1$.</li>
<li>$\frac1n\to0$ a $\frac{\cos(3/n)}{n}\to0$ (omezená krát nulová), ze spojitosti $\sqrt[3]{\cdot}$ v bodě $1$ jsou všechny odmocniny v $A_n$ konvergentní k $1$, tedy $A_n\to3$.</li>
<li>Stejně $\frac{\sin(2/n)}{n^2}\to0$, odmocniny v $B_n$ jdou k $1$ a $B_n\to6$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (všechny limity jsou vlastní, $\lim A_n=3\neq0$):
$$\lim_{n\to\infty}\frac{\sqrt[3]{n+1}-\sqrt[3]{n+\cos\frac3n}}{\sqrt[6]{n^2+\sin\frac2n}-\sqrt[3]{n}}=\frac12\cdot1\cdot\frac92\cdot\frac63=\frac92.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $9/2$',
    x: [0, 201], y: [3.9, 4.7],
    seq: { a: n => { const a = cbrt(n + 1), b = cbrt(n + cos(3 / n)), s = sin(2 / n), c = Math.pow(n * n + s, 1 / 6), d = Math.pow(n * n, 1 / 6);
      let B = 0; for (let k = 0; k <= 5; k++) B += Math.pow(c, k) * Math.pow(d, 5 - k);
      return (2 * Math.pow(sin(1.5 / n), 2) / (a * a + a * b + b * b)) / (s / B); }, from: 2, to: 200, label: '$a_n$' },
    hlines: [{ y: 4.5, label: 'L = 9/2' }],
    note: 'Členy počítány z algebraicky upraveného (ekvivalentního) tvaru, aby nedošlo ke ztrátě přesnosti při odčítání.',
  }],
},
{
  n: 2, cat: 'fce', points: 13, level: 3,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to0+}\left(\frac{1+\sqrt{\operatorname{tg}(x)}}{\cos(\sqrt{x})}\right)^{\frac{\sqrt{1-\sqrt{\sin(x)}}-\sqrt{1+\sqrt{\operatorname{tg}(x)}}}{x}}.$$`,
  answer: String.raw`$\dfrac1e$`,
  hint: String.raw`Přepište na $\exp(E(x)\ln B(x))$. Logaritmus základu se chová jako $\sqrt x$, exponent jako $-\frac1{\sqrt x}$ – spočtěte zvlášť $\lim\frac{\ln B(x)}{\sqrt x}$ a $\lim\sqrt x\,E(x)$ (u exponentu rozšiřte rozdíl odmocnin).`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'rozšíření odmocnin', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`
Pro $x\in(0,\frac{\pi}{2})$ malá je základ $B(x)=\frac{1+\sqrt{\operatorname{tg}x}}{\cos\sqrt x}>0$, takže
$$B(x)^{E(x)}=\exp\big(E(x)\ln B(x)\big),\qquad E(x)=\frac{\sqrt{1-\sqrt{\sin x}}-\sqrt{1+\sqrt{\operatorname{tg}x}}}{x}.$$
$B(x)\to1$ a $E(x)\to-\infty$ (čitatel $\to0$, ale jen jako $-\sqrt x$), jde o typ $1^\infty$. Součin $E\ln B$ zapíšeme jako
$$E(x)\ln B(x)=\big(\sqrt x\,E(x)\big)\cdot\frac{\ln B(x)}{\sqrt x}.$$` },
    { t: 'Limita $\\ln B(x)/\\sqrt x$', b: String.raw`
$$\frac{\ln B(x)}{\sqrt x}=\frac{\ln\left(1+\sqrt{\operatorname{tg}x}\right)}{\sqrt{\operatorname{tg}x}}\cdot\sqrt{\frac{\operatorname{tg}x}{x}}-\frac{\ln(\cos\sqrt x)}{\cos\sqrt x-1}\cdot\frac{\cos\sqrt x-1}{(\sqrt x)^2}\cdot\sqrt x.$$
<ul>
<li>$\frac{\ln(1+y)}{y}\to1$ pro $y\to0$; vnitřní funkce $y=\sqrt{\operatorname{tg}x}\to0$ a je nenulová na $(0,\frac\pi2)$ – podle <b>VOLSF</b> limita $=1$.</li>
<li>$\frac{\operatorname{tg}x}{x}\to1$ (známá limita) a odmocnina je spojitá v $1$, tedy $\sqrt{\operatorname{tg}x/x}\to1$.</li>
<li>$\frac{\ln z}{z-1}\to1$ pro $z\to1$, vnitřní $z=\cos\sqrt x\to1$, $z\neq1$ pro $0< x<4\pi^2$ – VOLSF dává $1$.</li>
<li>$\frac{\cos t-1}{t^2}\to-\frac12$ pro $t\to0$, $t=\sqrt x\neq0$ – VOLSF dává $-\frac12$; a $\sqrt x\to0$.</li>
</ul>
Celkem $\displaystyle\lim_{x\to0+}\frac{\ln B(x)}{\sqrt x}=1\cdot1-1\cdot\left(-\tfrac12\right)\cdot0=1.$` },
    { t: 'Limita $\\sqrt x\\,E(x)$ – rozšíření rozdílu odmocnin', b: String.raw`
$$\sqrt x\,E(x)=\frac{\sqrt{1-\sqrt{\sin x}}-\sqrt{1+\sqrt{\operatorname{tg}x}}}{\sqrt x}=\frac{(1-\sqrt{\sin x})-(1+\sqrt{\operatorname{tg}x})}{\sqrt x\left(\sqrt{1-\sqrt{\sin x}}+\sqrt{1+\sqrt{\operatorname{tg}x}}\right)}$$
$$=-\frac{\sqrt{\frac{\sin x}{x}}+\sqrt{\frac{\operatorname{tg}x}{x}}}{\sqrt{1-\sqrt{\sin x}}+\sqrt{1+\sqrt{\operatorname{tg}x}}}\;\longrightarrow\;-\frac{1+1}{1+1}=-1,$$
neboť $\frac{\sin x}{x}\to1$, $\frac{\operatorname{tg}x}{x}\to1$ a odmocnina je spojitá (jmenovatel má limitu $2\neq0$, aritmetika limit).` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit $E(x)\ln B(x)\to(-1)\cdot1=-1$. Exponenciála je spojitá v bodě $-1$, proto
$$\lim_{x\to0+}\left(\frac{1+\sqrt{\operatorname{tg}x}}{\cos\sqrt x}\right)^{E(x)}=e^{-1}=\frac1e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v pravém okolí nuly',
    x: [0, 0.6], y: [0.2, 0.45],
    fns: [{ f: x => x > 0 ? Math.pow((1 + sqrt(tg(x))) / cos(sqrt(x)), (sqrt(1 - sqrt(sin(x))) - sqrt(1 + sqrt(tg(x)))) / x) : NaN, label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 1 / Math.E, label: 'L = 1/e' }],
    points: [{ x: 0, y: 1 / Math.E, open: true }],
    note: 'Konvergence je pomalá (odchylka se chová jako $\\sqrt x$).',
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 2,
  task: String.raw`Vyšetřete spojitost funkce $f$ a spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\cos\left(\max\{x,x^2\}\right).$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$.
$f'(x)=-2x\sin(x^2)$ pro $x\in(-\infty,0)\cup(1,+\infty)$, $f'(x)=-\sin x$ pro $x\in(0,1)$; $f'(0)=0$; $f'_-(1)=-\sin1$, $f'_+(1)=-2\sin1$, tedy $f'(1)$ neexistuje.`,
  hint: String.raw`Zjistěte, kde je $x^2\ge x$, a rozepište $f$ po intervalech. V bodech zlomu $0$ a $1$ použijte spojitost a větu o limitě derivace.`,
  tags: ['maximum', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`$x^2\ge x\iff x(x-1)\ge0\iff x\le0$ nebo $x\ge1$. Proto
$$f(x)=\begin{cases}\cos(x^2), & x\in(-\infty,0]\cup[1,+\infty),\\ \cos x, & x\in[0,1].\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`Funkce $x$ a $x^2$ jsou spojité, maximum dvou spojitých funkcí je spojité (např. $\max\{a,b\}=\frac{a+b+|a-b|}{2}$) a složení se spojitou funkcí $\cos$ je spojité. <b>$f$ je spojitá na $\mathbb R$.</b>` },
    { t: 'Derivace na otevřených intervalech', b: String.raw`Na otevřených intervalech je $f$ dána jedním vzorcem, derivujeme podle pravidla pro složenou funkci:
$$f'(x)=-2x\sin(x^2)\ \text{ pro } x\in(-\infty,0)\cup(1,\infty),\qquad f'(x)=-\sin x\ \text{ pro } x\in(0,1).$$` },
    { t: 'Body 0 a 1 – věta o limitě derivace', b: String.raw`Protože $f$ je v bodech $0$ a $1$ spojitá a na jejich prstencových jednostranných okolích má derivaci, je jednostranná derivace rovna jednostranné limitě derivace (pokud existuje):
<ul>
<li>$f'_-(0)=\lim_{x\to0-}(-2x\sin x^2)=0$, $\;f'_+(0)=\lim_{x\to0+}(-\sin x)=0$, tedy $f'(0)=0$.</li>
<li>$f'_-(1)=\lim_{x\to1-}(-\sin x)=-\sin1$, $\;f'_+(1)=\lim_{x\to1+}(-2x\sin x^2)=-2\sin 1$.</li>
</ul>
Protože $-\sin1\neq-2\sin1$, <b>$f'(1)$ neexistuje</b> (graf má v bodě $1$ „zlom“).` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\cos(\\max\\{x,x^2\\})$ a její derivace',
    x: [-2.2, 2.2], y: [-4.5, 1.5],
    fns: [{ f: x => cos(max(x, x * x)), label: '$f(x)$', plain: 'f' },
          { f: x => (x < 0 || x > 1) ? -2 * x * sin(x * x) : (x > 0 && x < 1 ? -sin(x) : NaN), label: "$f'(x)$", plain: "f'", dash: true }],
    points: [{ x: 0, y: 1, label: "f'(0)=0" }, { x: 1, y: cos(1), label: 'zlom' },
             { x: 1, y: -sin(1), open: true }, { x: 1, y: -2 * sin(1), open: true }],
    note: 'Prázdné body ukazují jednostranné limity $f\'$ v bodě 1: $-\\sin 1$ a $-2\\sin 1$.',
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=|x+3|+2\operatorname{arctg}(|x+1|).$$
(a) Určete intervaly monotonie funkce $f$ a nalezněte její lokální extrémy.<br>
(b) Určete intervaly, na kterých je $f$ konvexní. Určete intervaly, na kterých je $f$ konkávní. Nalezněte inflexní body.<br>
(c) Spočtěte asymptotu funkce $f$ v $-\infty$.`,
  answer: String.raw`(a) Rostoucí na $[-3,-2]$ a $[-1,+\infty)$, klesající na $(-\infty,-3]$ a $[-2,-1]$. Lokální maximum v $-2$ ($f(-2)=1+\frac\pi2$), lokální minima v $-3$ ($f(-3)=2\operatorname{arctg}2$) a $-1$ ($f(-1)=2$).
(b) Konkávní na $(-\infty,-3)$, $(-3,-1)$, $(-1,+\infty)$, nikde konvexní, inflexní bod nemá.
(c) $y=-x+\pi-3$.`,
  hint: String.raw`Odstraňte absolutní hodnoty rozdělením na intervaly $(-\infty,-3]$, $[-3,-1]$, $[-1,\infty)$ a využijte lichost $\operatorname{arctg}$.`,
  tags: ['průběh', 'absolutní hodnota', 'arctg', 'asymptota'],
  steps: [
    { t: '1. Rozepsání funkce, spojitost', b: String.raw`$D_f=\mathbb R$, $f$ je spojitá (součet a složení spojitých funkcí). Pro $x<-1$ je $|x+1|=-(x+1)$ a z lichosti $\operatorname{arctg}(-(x+1))=-\operatorname{arctg}(x+1)$. Tedy
$$f(x)=\begin{cases}-x-3-2\operatorname{arctg}(x+1), & x\le-3,\\ x+3-2\operatorname{arctg}(x+1), & -3\le x\le-1,\\ x+3+2\operatorname{arctg}(x+1), & x\ge-1.\end{cases}$$` },
    { t: '2. První derivace', b: String.raw`Na otevřených intervalech:
<ul>
<li>$x<-3$: $f'(x)=-1-\dfrac{2}{1+(x+1)^2}<0$.</li>
<li>$-3< x<-1$: $f'(x)=1-\dfrac{2}{1+(x+1)^2}=\dfrac{(x+1)^2-1}{1+(x+1)^2}=\dfrac{x(x+2)}{1+(x+1)^2}$. Na $(-3,-1)$ je $x<0$, takže $f'>0$ na $(-3,-2)$ a $f'<0$ na $(-2,-1)$.</li>
<li>$x>-1$: $f'(x)=1+\dfrac{2}{1+(x+1)^2}>0$.</li>
</ul>
V bodech $-3$ a $-1$ ($f$ spojitá, věta o limitě derivace): $f'_-(-3)=-\frac75$, $f'_+(-3)=\frac35$, $f'_-(-1)=-1$, $f'_+(-1)=3$ – derivace tam neexistuje (zlomy grafu).` },
    { t: '3. (a) Monotonie a lokální extrémy', b: String.raw`<table class="sign"><tr><th>interval</th><th>$(-\infty,-3)$</th><th>$(-3,-2)$</th><th>$(-2,-1)$</th><th>$(-1,\infty)$</th></tr>
<tr><td>$f'$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>klesá</td><td>roste</td><td>klesá</td><td>roste</td></tr></table>
Protože $f$ je spojitá, monotonie platí na uzavřených intervalech: <b>klesající na $(-\infty,-3]$ a $[-2,-1]$, rostoucí na $[-3,-2]$ a $[-1,\infty)$.</b>
Lokální minima: $-3$ s hodnotou $f(-3)=2\operatorname{arctg}2\approx2{,}21$ a $-1$ s hodnotou $f(-1)=2$ (to je zároveň globální minimum). Lokální maximum: $-2$ s hodnotou $f(-2)=1+2\operatorname{arctg}1=1+\frac\pi2$.` },
    { t: '4. (b) Druhá derivace, konvexita', b: String.raw`Pro $x<-1$, $x\neq-3$ (na obou intervalech se liší jen konstanta $\pm1$ v $f'$):
$$f''(x)=\frac{4(x+1)}{\left(1+(x+1)^2\right)^2}<0.$$
Pro $x>-1$: $f''(x)=-\dfrac{4(x+1)}{\left(1+(x+1)^2\right)^2}<0$.
<b>$f$ je konkávní na $(-\infty,-3)$, $(-3,-1)$ a $(-1,\infty)$</b>, na žádném intervalu není konvexní. Inflexní bod nemá: v $-3$ a $-1$ neexistuje derivace (tečna) a navíc se tam konvexita nemění (na obou stranách je $f$ konkávní). Pozor: na $(-\infty,-1)$ jako celku konkávní není – v $-3$ je „zlom nahoru“.` },
    { t: '5. (c) Asymptota v $-\\infty$', b: String.raw`Pro $x<-3$:
$$k=\lim_{x\to-\infty}\frac{f(x)}{x}=\lim_{x\to-\infty}\left(-1-\frac3x-\frac{2\operatorname{arctg}(x+1)}{x}\right)=-1,$$
(arctg je omezená), a
$$q=\lim_{x\to-\infty}\big(f(x)+x\big)=\lim_{x\to-\infty}\big(-3-2\operatorname{arctg}(x+1)\big)=-3-2\cdot\left(-\tfrac\pi2\right)=\pi-3.$$
Asymptota v $-\infty$: <b>$y=-x+\pi-3$</b>. (Obdobně v $+\infty$ vyjde $y=x+3+\pi$.)` },
  ],
  graphs: [{
    title: 'Graf $f(x)=|x+3|+2\\operatorname{arctg}|x+1|$',
    x: [-8, 3], y: [0, 9],
    fns: [{ f: x => abs(x + 3) + 2 * arctg(abs(x + 1)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: -1, q: Math.PI - 3 }],
    points: [{ x: -3, y: 2 * arctg(2), label: 'lok. min' }, { x: -2, y: 1 + Math.PI / 2, label: 'lok. max' }, { x: -1, y: 2, label: 'lok. min' }],
  }],
},
]);
