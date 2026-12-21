addSource({
  id: 'm1-2324-3',
  name: 'ZS 2023/24, 3. termín (23. 1. 2024)',
  lecturer: 'FSV 2023/24',
  year: '2023/24',
  file: 'M1_Pisemka_23_24_03_reseni.pdf',
}, [
{
  n: 1, cat: 'posl', points: 12, level: 2,
  task: String.raw`Spočtěte následující limitu posloupnosti.
$$\lim_{n\to\infty}\left((n^2+n+1)^3-(n^3+n^2+1)^2\right)\cdot\left(\sqrt[3]{n^{15}+n^5+1}-\sqrt[3]{n^{15}+1}\right).$$`,
  answer: String.raw`$\dfrac13$`,
  hint: String.raw`V první závorce se $n^6$ odečte – zjistěte nejvyšší zbývající mocninu. Rozdíl třetích odmocnin rozšiřte pomocí $a-b=\frac{a^3-b^3}{a^2+ab+b^2}$.`,
  tags: ['rozšíření odmocnin', 'vytknutí nejvyšší mocniny', 'aritmetika limit', 'typ ∞·0'],
  steps: [
    { t: 'Označení a typ', b: String.raw`Označme $b_n=(n^2+n+1)^3-(n^3+n^2+1)^2$ a $c_n=\sqrt[3]{n^{15}+n^5+1}-\sqrt[3]{n^{15}+1}$, $a_n=b_nc_n$. První závorka je typu „$\infty-\infty$“, druhá také; každou upravíme zvlášť.` },
    { t: 'Úprava $b_n$', b: String.raw`Roznásobením (stačí sledovat nejvyšší mocniny):
$$(n^2+n+1)^3=n^6+3n^5+\dots,\qquad (n^3+n^2+1)^2=n^6+2n^5+\dots,$$
přesně
$$b_n=n^5+5n^4+5n^3+4n^2+3n=n^5+P(n),\quad \deg P\le4.$$
Tedy $\frac{b_n}{n^5}=1+\frac{P(n)}{n^5}\to1$.` },
    { t: 'Úprava $c_n$', b: String.raw`Pomocí $a-b=\frac{a^3-b^3}{a^2+ab+b^2}$ s $a=\sqrt[3]{n^{15}+n^5+1}$, $b=\sqrt[3]{n^{15}+1}$:
$$c_n=\frac{(n^{15}+n^5+1)-(n^{15}+1)}{(n^{15}+n^5+1)^{2/3}+(n^{15}+n^5+1)^{1/3}(n^{15}+1)^{1/3}+(n^{15}+1)^{2/3}}.$$
Čitatel je $n^5$; ve jmenovateli vytkneme $n^{10}$:
$$c_n=\frac{n^5}{n^{10}\,d_n}=\frac1{n^5}\cdot\frac1{d_n},\quad d_n=\left(1+n^{-10}+n^{-15}\right)^{2/3}+\left(1+n^{-10}+n^{-15}\right)^{1/3}\left(1+n^{-15}\right)^{1/3}+\left(1+n^{-15}\right)^{2/3}.$$
Ze spojitosti mocniny a aritmetiky limit $d_n\to1+1\cdot1+1=3$.` },
    { t: 'Závěr', b: String.raw`
$$a_n=b_nc_n=\left(n^5+P(n)\right)\cdot\frac1{n^5}\cdot\frac1{d_n}=\left(1+\frac{P(n)}{n^5}\right)\frac1{d_n}\to(1+0)\cdot\frac13=\frac13,$$
protože $\frac{P(n)}{n^5}\to0$ (stupeň čitatele menší než stupeň jmenovatele) a $\lim d_n=3\ne0$.` },
  ],
  scoring: 'úprava $\\{b_n\\}$ 4 b, úprava $\\{c_n\\}$ 5 b, závěrečný výpočet 3 b.',
  graphs: [{
    title: 'Členy $a_n$ a limita $1/3$',
    x: [0, 61], y: [0.3, 0.7],
    seq: { a: n => (n ** 5 + 5 * n ** 4 + 5 * n ** 3 + 4 * n * n + 3 * n) / (n ** 5) / (Math.pow(1 + Math.pow(n, -10) + Math.pow(n, -15), 2 / 3) + Math.pow(1 + Math.pow(n, -10) + Math.pow(n, -15), 1 / 3) * Math.pow(1 + Math.pow(n, -15), 1 / 3) + Math.pow(1 + Math.pow(n, -15), 2 / 3)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 1 / 3, label: 'L = 1/3' }],
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to0}\left(\sqrt{\cos x}\right)^{\left(\operatorname{cotg}^2(x)\right)}.$$`,
  answer: String.raw`$e^{-1/4}$`,
  hint: String.raw`Typ $1^\infty$: přepište na $e^{g(x)}$ s $g(x)=\operatorname{cotg}^2x\cdot\log\sqrt{\cos x}$ a $g$ rozložte na součin známých limit.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Na prstencovém okolí $P(0,\frac\pi2)$ je $\cos x>0$ a $\sin x\ne0$, takže
$$f(x)=\left(\sqrt{\cos x}\right)^{\operatorname{cotg}^2x}=e^{g(x)},\qquad g(x)=\operatorname{cotg}^2x\cdot\log\sqrt{\cos x}=\frac{\cos^2x}{\sin^2x}\cdot\frac12\log(\cos x).$$
Základ $\to1$, exponent $\to\infty$: typ $1^\infty$.` },
    { t: 'Rozklad $g$ na známé limity', b: String.raw`Pro $x\in P(0,\frac\pi2)$ ($\cos x\ne1$):
$$g(x)=\underbrace{\frac12\cos^2x}_{(1)}\cdot\underbrace{\frac{x^2}{\sin^2x}}_{(2)}\cdot\underbrace{\frac{\cos x-1}{x^2}}_{(3)}\cdot\underbrace{\frac{\log(\cos x)}{\cos x-1}}_{(4)}.$$` },
    { t: 'Jednotlivé limity', b: String.raw`<ul>
<li>(1) $\frac12\cos^2x\to\frac12$ – spojitost $\cos$.</li>
<li>(2) $\frac{x^2}{\sin^2x}=\left(\frac{\sin x}{x}\right)^{-2}\to1$ – základní limita a aritmetika limit.</li>
<li>(3) $\frac{\cos x-1}{x^2}\to-\frac12$ – známá limita.</li>
<li>(4) <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$, vnitřní $y=\cos x\to1$ a pro $x\in P(0,\frac\pi2)$ je $\cos x\ne1$. Tedy $\frac{\log(\cos x)}{\cos x-1}\to1$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit $\lim g(x)=\frac12\cdot1\cdot\left(-\frac12\right)\cdot1=-\frac14$. Protože $\exp$ je spojitá v $-\frac14$,
$$\lim_{x\to0}\left(\sqrt{\cos x}\right)^{\operatorname{cotg}^2x}=e^{-1/4}.$$` },
  ],
  scoring: 'úprava pomocí exponenciální funkce 2 b, úprava $g(x)$ 6 b, ověření VLSF ve (4) 2 b, dopočet 2 b.',
  graphs: [{
    title: 'Graf $f(x)=(\\sqrt{\\cos x})^{\\operatorname{cotg}^2x}$',
    x: [-1.5, 1.5], y: [0.5, 1.05],
    fns: [{ f: x => Math.pow(sqrt(cos(x)), 1 / (tg(x) ** 2)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-0.25), label: 'L = e^(−1/4)' }],
    points: [{ x: 0, y: Math.exp(-0.25), open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 13, level: 2,
  task: String.raw`Spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\begin{cases}\dfrac{e^x-\cos x}{x}, & x\in\mathbb R\setminus\{0\};\\[2mm] 1, & x=0.\end{cases}$$`,
  answer: String.raw`$f$ je spojitá a diferencovatelná na $\mathbb R$: $f'(x)=\dfrac{xe^x+x\sin x-e^x+\cos x}{x^2}$ pro $x\ne0$, $f'(0)=1$ ($f'_+(0)=f'_-(0)=1$).`,
  hint: String.raw`Mimo nulu derivujte podíl. V nule nejprve ověřte spojitost, pak spočtěte $\lim_{x\to0}f'(x)$ (věta o limitě derivace) nebo derivaci z definice.`,
  tags: ['věta o limitě derivace', 'derivace z definice', 'spojitost', 'l\'Hospitalovo pravidlo'],
  steps: [
    { t: 'Derivace pro $x\\ne0$', b: String.raw`Na $\mathbb R\setminus\{0\}$ je $f$ podíl diferencovatelných funkcí:
$$f'(x)=\frac{(e^x+\sin x)\,x-(e^x-\cos x)\cdot1}{x^2}=\frac{xe^x+x\sin x-e^x+\cos x}{x^2}.$$
Zde $f'(x)=f'_+(x)=f'_-(x)$.` },
    { t: 'Spojitost v nule', b: String.raw`
$$\lim_{x\to0}\frac{e^x-\cos x}{x}=\lim_{x\to0}\left(\frac{e^x-1}{x}+\frac{1-\cos x}{x^2}\cdot x\right)=1+\frac12\cdot0=1=f(0).$$
$f$ je tedy spojitá v $0$ – to je předpoklad věty o limitě derivace.` },
    { t: 'Limita derivace v nule', b: String.raw`Typ $\frac00$, l'Hospitalovo pravidlo (podíl derivací existuje na prstencovém okolí):
$$\lim_{x\to0}\frac{xe^x+x\sin x-e^x+\cos x}{x^2}\overset{l'H}{=}\lim_{x\to0}\frac{e^x+xe^x+\sin x+x\cos x-e^x-\sin x}{2x}=\lim_{x\to0}\frac{xe^x+x\cos x}{2x}=\lim_{x\to0}\frac{e^x+\cos x}{2}=1.$$
(Alternativně Taylorem: $e^x-\cos x=x+x^2+\frac{x^3}6+o(x^3)$, tedy $f(x)=1+x+\frac{x^2}6+o(x^2)$ a z definice $\frac{f(x)-1}{x}\to1$.)` },
    { t: 'Závěr – věta o limitě derivace', b: String.raw`$f$ je spojitá v $0$ a $\lim_{x\to0}f'(x)=1$, proto podle věty o limitě derivace $f'_+(0)=f'_-(0)=f'(0)=1$.
<br>$f$ má tedy vlastní derivaci v každém bodě $\mathbb R$.` },
  ],
  scoring: '$x\\ne0$: 3 b, spojitost v 0: 3 b, výpočet limity $f\'$: 4 b, výpočet $f\'(0)$: 3 b.',
  graphs: [{
    title: 'Graf $f(x)=\\frac{e^x-\\cos x}{x}$ a $f\'(x)$',
    x: [-4, 2.5], y: [-1, 5],
    fns: [
      { f: x => (x === 0 ? 1 : (exp(x) - cos(x)) / x), label: '$f(x)$', plain: 'f' },
      { f: x => (Math.abs(x) < 1e-4 ? 1 + x / 3 : (x * exp(x) + x * sin(x) - exp(x) + cos(x)) / (x * x)), label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [{ x: 0, y: 1, label: "f(0)=1, f'(0)=1" }],
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\operatorname{arctg}\left(\frac{x^2}{x+2}\right).$$
<ol type="a">
<li>Nalezněte intervaly monotonie $f$.</li>
<li>Určete obor hodnot funkce $f$.</li>
<li>Rozhodněte, zda je $f$ konkávní na intervalu $[10,\infty)$.</li>
</ol>`,
  answer: String.raw`(a) $f$ je rostoucí na $(-\infty,-4]$ a na $[0,\infty)$, klesající na $[-4,-2)$ a na $(-2,0]$.
(b) $H_f=\left(-\frac\pi2,\operatorname{arctg}(-8)\right]\cup\left[0,\frac\pi2\right)$.
(c) Ano, $f''<0$ na $[10,\infty)$.`,
  hint: String.raw`$f'(x)=\frac{x(x+4)}{(x+2)^2+x^4}$. Pro obor hodnot spočtěte limity v $\pm\infty$ a jednostranné limity v $-2$ a využijte monotonii a spojitost na jednotlivých intervalech.`,
  tags: ['monotonie', 'obor hodnot', 'konkávnost', 'arctg'],
  steps: [
    { t: 'Definiční obor a spojitost', b: String.raw`$D_f=\mathbb R\setminus\{-2\}=(-\infty,-2)\cup(-2,\infty)$, $f$ je na $D_f$ spojitá (složení spojitých funkcí).` },
    { t: '(a) První derivace', b: String.raw`Pro $x\in D_f$:
$$f'(x)=\frac{1}{1+\left(\frac{x^2}{x+2}\right)^2}\cdot\frac{2x(x+2)-x^2}{(x+2)^2}=\frac{x^2+4x}{(x+2)^2+x^4}=\frac{x(x+4)}{(x+2)^2+x^4}.$$
Jmenovatel je kladný na $D_f$, znaménko určuje $x(x+4)$:
$f'>0$ na $(-\infty,-4)\cup(0,\infty)$, $f'<0$ na $(-4,-2)\cup(-2,0)$.` },
    { t: '(a) Intervaly monotonie', b: String.raw`Díky spojitosti můžeme přidat krajní body ležící v $D_f$:
<b>$f$ je rostoucí na $(-\infty,-4]$ a na $[0,\infty)$, klesající na $[-4,-2)$ a na $(-2,0]$.</b>
(Pozor: na sjednocení $(-4,-2)\cup(-2,0)$ klesající není – v $-2$ funkce „skáče“ nahoru.) Lokální maximum v $-4$: $f(-4)=\operatorname{arctg}\frac{16}{-2}=\operatorname{arctg}(-8)\approx-1{,}446$; lokální minimum v $0$: $f(0)=0$.` },
    { t: '(b) Limity', b: String.raw`
$\frac{x^2}{x+2}\to+\infty$ pro $x\to+\infty$ a $x\to-2^+$, $\frac{x^2}{x+2}\to-\infty$ pro $x\to-\infty$ a $x\to-2^-$. Ze spojitosti arctg v nevlastních bodech (VOLSF):
$$\lim_{x\to-\infty}f=-\frac\pi2,\quad\lim_{x\to+\infty}f=\frac\pi2,\quad\lim_{x\to-2^+}f=\frac\pi2,\quad\lim_{x\to-2^-}f=-\frac\pi2.$$` },
    { t: '(b) Obor hodnot', b: String.raw`Ze spojitosti a ryzí monotonie na jednotlivých intervalech:
<ul><li>$f((-\infty,-4])=(-\frac\pi2,\operatorname{arctg}(-8)]$,</li>
<li>$f([-4,-2))=(-\frac\pi2,\operatorname{arctg}(-8)]$,</li>
<li>$f((-2,0])=[0,\frac\pi2)$, $\;f([0,\infty))=[0,\frac\pi2)$.</li></ul>
Tedy $$H_f=\left(-\frac\pi2,\operatorname{arctg}(-8)\right]\cup\left[0,\frac\pi2\right).$$` },
    { t: '(c) Druhá derivace', b: String.raw`Označme $N(x)=(x+2)^2+x^4=x^4+x^2+4x+4$. Podle vzorce pro derivaci podílu:
$$f''(x)=\frac{(2x+4)N(x)-(x^2+4x)(2x+4+4x^3)}{N(x)^2}.$$
Roznásobením čitatele:
$$(2x+4)(x^4+x^2+4x+4)-(x^2+4x)(4x^3+2x+4)=-2x^5-12x^4+8x+16.$$
Pro $x\ge10$ je $-2x^5-12x^4\le-20x-12x$ (neboť $x^4\ge x$, $x^5\ge10x$), tedy čitatel $\le-24x+16<0$. Proto $f''<0$ na $[10,\infty)$, a protože $f'$ je spojitá na $[10,\infty)$, <b>$f$ je (ryze) konkávní na $[10,\infty)$</b>.` },
  ],
  scoring: '(a) 4 b (−1 za chybějící spojitost, −1 za chybějící $\\mathbb R\\setminus\\{-2\\}$), (b) 4 b, (c) 5 b.',
  graphs: [{
    title: 'Graf $f(x)=\\operatorname{arctg}\\frac{x^2}{x+2}$',
    x: [-14, 14], y: [-1.8, 1.8],
    fns: [{ f: x => arctg(x * x / (x + 2)), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ y: PI / 2 }, { y: -PI / 2 }],
    points: [
      { x: -4, y: arctg(-8), label: 'lok. max −4' },
      { x: 0, y: 0, label: 'lok. min 0' },
      { x: -2, y: PI / 2, open: true }, { x: -2, y: -PI / 2, open: true },
    ],
    note: 'Vodorovné asymptoty $y=\\frac{\\pi}{2}$ v $+\\infty$ a $y=-\\frac{\\pi}{2}$ v $-\\infty$; v bodě $-2$ skok z $-\\frac{\\pi}{2}$ na $\\frac{\\pi}{2}$.',
  }],
},
]);
