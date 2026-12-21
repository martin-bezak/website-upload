addSource({
  id: 'm1-2324-2',
  name: 'ZS 2023/24, 2. termín (11. 1. 2024)',
  lecturer: 'FSV 2023/24',
  year: '2023/24',
  file: 'M1_Pisemka_23_24_02_reseni.pdf',
}, [
{
  n: 1, cat: 'posl', points: 12, level: 1,
  task: String.raw`Spočtěte následující limitu posloupnosti.
$$\lim_{n\to\infty}\sqrt{n^2+1}\cdot\left(\frac{\pi}{2}-\operatorname{arctg}n\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Pro $y>0$ platí $\frac\pi2-\operatorname{arctg}y=\operatorname{arctg}\frac1y$. Pak použijte známou limitu $\frac{\operatorname{arctg}t}{t}\to1$ pro $t\to0$.`,
  tags: ['typ ∞·0', 'známé limity', 'Heineho věta', 'arctg'],
  steps: [
    { t: 'Typ limity', b: String.raw`$\sqrt{n^2+1}\to\infty$ a $\operatorname{arctg}n\to\frac\pi2$, tedy $\frac\pi2-\operatorname{arctg}n\to0$. Jde o typ „$\infty\cdot0$“, aritmetiku limit nelze použít přímo.` },
    { t: 'Úprava pomocí $\\operatorname{arctg}\\frac1n$', b: String.raw`Pro $y>0$ platí $\operatorname{arctg}y+\operatorname{arctg}\frac1y=\frac\pi2$ (derivace levé strany je $\frac{1}{1+y^2}-\frac{1}{y^2}\cdot\frac{1}{1+y^{-2}}=0$ a v $y=1$ je hodnota $\frac\pi4+\frac\pi4$). Proto
$$\sqrt{n^2+1}\left(\frac\pi2-\operatorname{arctg}n\right)=\sqrt{n^2+1}\;\operatorname{arctg}\frac1n=\underbrace{\frac{\sqrt{n^2+1}}{n}}_{=\sqrt{1+\frac1{n^2}}}\cdot\frac{\operatorname{arctg}\frac1n}{\frac1n}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\sqrt{1+\frac1{n^2}}\to\sqrt1=1$ (spojitost odmocniny).</li>
<li>Známá limita $\lim_{t\to0}\frac{\operatorname{arctg}t}{t}=1$. Posloupnost $t_n=\frac1n\to0$ a $t_n\ne0$, tedy podle <b>Heineho věty</b> $\frac{\operatorname{arctg}\frac1n}{\frac1n}\to1$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit je výsledek $1\cdot1=\mathbf{1}$.
<br><i>Postup v oficiálním řešení:</i> položí se $f(x)=\sqrt{x^2+1}\left(\frac\pi2-\operatorname{arctg}x\right)=\dfrac{\frac\pi2-\operatorname{arctg}x}{1/\sqrt{x^2+1}}$, na typ $\frac00$ se použije l'Hospitalovo pravidlo:
$\dfrac{-\frac{1}{1+x^2}}{-\frac12(x^2+1)^{-3/2}\cdot2x}=\dfrac{\sqrt{x^2+1}}{x}\to1$, a nakonec Heineho věta pro $x_n=n\to\infty$.` },
  ],
  graphs: [{
    title: 'Členy $a_n=\\sqrt{n^2+1}\\,(\\frac{\\pi}{2}-\\operatorname{arctg}n)$',
    x: [0, 41], y: [0.95, 1.15],
    seq: { a: n => Math.sqrt(n * n + 1) * Math.atan(1 / n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  n: 2, cat: 'fce', points: 12, level: 2,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to0}\frac{\frac{e^x-1}{x}\cos x-1-\sin\frac x2}{x^2}.$$`,
  answer: String.raw`$-\dfrac13$`,
  hint: String.raw`Čitatel rozepište tak, aby se objevily výrazy $\frac{e^x-1-x-\frac{x^2}2}{x^3}$, $\frac{\cos x-1}{x^2}$ a $\frac{\frac x2-\sin\frac x2}{x^2}$ – nebo rovnou Taylorovy rozvoje do řádu $2$.`,
  tags: ['Taylorův polynom', 'typ 0/0', 'známé limity', 'l\'Hospitalovo pravidlo'],
  steps: [
    { t: 'Typ limity', b: String.raw`$\frac{e^x-1}{x}\to1$, $\cos x\to1$, $\sin\frac x2\to0$, takže čitatel $\to1\cdot1-1-0=0$ a jmenovatel $\to0$: typ $\frac00$. Potřebujeme zjistit, jak rychle jde čitatel k nule – rozvineme ho do řádu $x^2$.` },
    { t: 'Taylorovy rozvoje', b: String.raw`
$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3)\ \Rightarrow\ \frac{e^x-1}{x}=1+\frac x2+\frac{x^2}{6}+o(x^2),$$
$$\cos x=1-\frac{x^2}{2}+o(x^2),\qquad \sin\frac x2=\frac x2+o(x^2)\ \ (\text{člen }x^2\text{ v rozvoji sinu není}).$$` },
    { t: 'Rozvoj čitatele', b: String.raw`
$$\frac{e^x-1}{x}\cos x=\Big(1+\frac x2+\frac{x^2}6\Big)\Big(1-\frac{x^2}2\Big)+o(x^2)=1+\frac x2+\frac{x^2}6-\frac{x^2}2+o(x^2)=1+\frac x2-\frac{x^2}3+o(x^2).$$
Tedy čitatel $=1+\frac x2-\frac{x^2}3-1-\frac x2+o(x^2)=-\frac{x^2}{3}+o(x^2)$.` },
    { t: 'Závěr', b: String.raw`
$$\frac{-\frac{x^2}3+o(x^2)}{x^2}=-\frac13+\frac{o(x^2)}{x^2}\to-\frac13.$$
<br><i>Bez Taylora (známé limity):</i> čitatel $=\Big(\frac{e^x-1-x-\frac{x^2}2}{x}\Big)\cos x+\big(1+\tfrac x2\big)(\cos x-1)+\big(\tfrac x2-\sin\tfrac x2\big)$, po vydělení $x^2$ jdou sčítance k $\frac16\cdot1$, $1\cdot(-\frac12)$ a $0$; součet $-\frac13$.
<br><i>Oficiální řešení</i> převede výraz na $\lim\frac{e^x\cos x-\cos x-x-x\sin\frac x2}{x^3}$ a dvakrát použije l'Hospitalovo pravidlo (typ $\frac00$), pak rozloží na známé limity $\frac{\sin x}{x}$, $\frac{\cos x-1}{x^2}$, $\frac{1-\cos\frac x2}{(x/2)^2}$ (VOLSF) – výsledek $-\frac13$.` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\frac{\\frac{e^x-1}{x}\\cos x-1-\\sin\\frac x2}{x^2}$',
    x: [-2, 2], y: [-1.2, 0.3],
    fns: [{ f: x => ((exp(x) - 1) / x * cos(x) - 1 - sin(x / 2)) / (x * x), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: -1 / 3, label: 'L = −1/3' }],
    points: [{ x: 0, y: -1 / 3, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 13, level: 2,
  task: String.raw`Spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\arcsin\left(\cos(x^2)\right).$$`,
  answer: String.raw`Pro $x\ne\pm\sqrt{k\pi}$ ($k\in\mathbb N$): $f'(x)=-2x\operatorname{sgn}\left(\sin x^2\right)$; $f'(0)=0$.
V bodech $\sqrt{k\pi}$: $f'_-=(-1)^k\,2\sqrt{k\pi}$, $f'_+=-(-1)^k\,2\sqrt{k\pi}$; v bodech $-\sqrt{k\pi}$: $f'_-=(-1)^k\,2\sqrt{k\pi}$, $f'_+=-(-1)^k\,2\sqrt{k\pi}$. Ve $\pm\sqrt{k\pi}$, $k\in\mathbb N$, derivace neexistuje.`,
  hint: String.raw`$\arcsin$ není diferencovatelný v $\pm1$, problémové jsou body $\cos(x^2)=\pm1$. Jinde zjednodušte $\sqrt{1-\cos^2(x^2)}=|\sin x^2|$; v problémových bodech použijte větu o limitě derivace.`,
  tags: ['derivace složené funkce', 'věta o limitě derivace', 'jednostranné derivace', 'arcsin'],
  steps: [
    { t: 'Definiční obor a problémové body', b: String.raw`$\cos(x^2)\in[-1,1]$, tedy $D_f=\mathbb R$ a $f$ je spojitá na $\mathbb R$ (složení spojitých funkcí). Funkce $\arcsin$ má derivaci $\frac1{\sqrt{1-y^2}}$ jen pro $y\in(-1,1)$, proto vzorec pro derivaci složené funkce nelze použít tam, kde $\cos(x^2)=\pm1$, tj.
$$x^2=k\pi\iff x=\pm\sqrt{k\pi},\quad k\in\mathbb N\cup\{0\}.$$
$f$ je sudá, takže stačí vyšetřit $x\ge0$ a výsledky přenést.` },
    { t: 'Derivace v ostatních bodech', b: String.raw`Pro $x\ne\pm\sqrt{k\pi}$:
$$f'(x)=\frac{1}{\sqrt{1-\cos^2(x^2)}}\cdot\left(-\sin(x^2)\right)\cdot2x=\frac{-2x\sin(x^2)}{|\sin(x^2)|}=-2x\operatorname{sgn}\left(\sin x^2\right).$$` },
    { t: 'Body $\\sqrt{k\\pi}$, $k\\in\\mathbb N$', b: String.raw`$f$ je v těchto bodech spojitá, můžeme tedy použít <b>větu o limitě derivace</b>: $f'_\pm(a)=\lim_{x\to a^\pm}f'(x)$, pokud limita existuje.
<ul><li>$k$ sudé: pro $x\to\sqrt{k\pi}^-$ je $x^2$ těsně pod $k\pi$, tedy $\sin x^2<0$ a $f'(x)=2x\to2\sqrt{k\pi}$; zprava $\sin x^2>0$, $f'(x)=-2x\to-2\sqrt{k\pi}$.</li>
<li>$k$ liché: naopak, $f'_-(\sqrt{k\pi})=-2\sqrt{k\pi}$, $f'_+(\sqrt{k\pi})=2\sqrt{k\pi}$.</li></ul>
Stručně $f'_-(\sqrt{k\pi})=(-1)^k2\sqrt{k\pi}\ne f'_+(\sqrt{k\pi})=-(-1)^k2\sqrt{k\pi}$, proto $f'(\sqrt{k\pi})$ neexistuje (graf má „zlom“).` },
    { t: 'Body $-\\sqrt{k\\pi}$', b: String.raw`Ze sudosti $f(x)=f(-x)$ plyne $f'_-(-a)=-f'_+(a)$ a $f'_+(-a)=-f'_-(a)$. Tedy
$$f'_-(-\sqrt{k\pi})=(-1)^k\,2\sqrt{k\pi},\qquad f'_+(-\sqrt{k\pi})=-(-1)^k\,2\sqrt{k\pi},$$
(pro $k$ sudé $2\sqrt{k\pi}$ a $-2\sqrt{k\pi}$, pro $k$ liché naopak). Derivace opět neexistuje.` },
    { t: 'Bod 0', b: String.raw`Pro $0<|x|<\sqrt\pi$ je $x^2\in(0,\pi)$, tedy $\sin x^2>0$ a $f'(x)=-2x\to0$ pro $x\to0^\pm$. Podle věty o limitě derivace $f'_+(0)=f'_-(0)=0$, tedy $f'(0)=0$.
(Opravdu: pro $t\in[0,\pi]$ je $\arcsin(\cos t)=\frac\pi2-t$, takže na okolí nuly $f(x)=\frac\pi2-x^2$.)` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\arcsin(\\cos x^2)$ a $f\'(x)$ (čárkovaně)',
    x: [-3.3, 3.3], y: [-4, 4],
    fns: [
      { f: x => arcsin(cos(x * x)), label: '$f(x)$', plain: 'f' },
      { f: x => -2 * x * sgn(sin(x * x)), label: "$f'(x)$", plain: "f'", dash: true },
    ],
    points: [
      { x: Math.sqrt(PI), y: -PI / 2, label: '√π' }, { x: -Math.sqrt(PI), y: -PI / 2 },
      { x: Math.sqrt(2 * PI), y: PI / 2, label: '√(2π)' }, { x: -Math.sqrt(2 * PI), y: PI / 2 },
      { x: Math.sqrt(3 * PI), y: -PI / 2, label: '√(3π)' }, { x: -Math.sqrt(3 * PI), y: -PI / 2 },
      { x: 0, y: PI / 2, label: "f'(0)=0" },
    ],
    note: 'V bodech $\\pm\\sqrt{k\\pi}$ má graf zlom: derivace $f\'$ tam skáče z $\\pm2\\sqrt{k\\pi}$ na $\\mp2\\sqrt{k\\pi}$.',
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 2,
  task: String.raw`Uvažujte funkci
$$f(x)=\sqrt[3]{2x^2-x^3}.$$
<ol type="a">
<li>Nalezněte body maxima a minima funkce $f$ na intervalu $[0,2]$, pokud existují.</li>
<li>Rozhodněte, zda je $f$ konkávní na intervalu $(0,2)$.</li>
<li>Spočtěte asymptotu funkce v $-\infty$.</li>
</ol>`,
  answer: String.raw`(a) Bod maxima na $[0,2]$: $\frac43$ (hodnota $\sqrt[3]{\frac{32}{27}}=\frac23\sqrt[3]4\approx1{,}058$); body minima: $0$ a $2$ (hodnota $0$).
(b) Ano, $f''(x)=\dfrac{-8x^2}{9\sqrt[3]{(2x^2-x^3)^5}}<0$ na $(0,2)$, $f$ je dokonce ryze konkávní.
(c) $y=-x+\frac23$.`,
  hint: String.raw`Mimo body $0$ a $2$ derivujte jako $(u)^{1/3}$. U asymptoty spočtěte $k=\lim\frac{f(x)}x$ a $q=\lim(f(x)-kx)$ – rozdíl $\sqrt[3]{A}-B$ rozšiřte vzorcem pro $a^3-b^3$.`,
  tags: ['třetí odmocnina', 'extrémy na intervalu', 'konkávnost', 'šikmá asymptota'],
  steps: [
    { t: 'Definiční obor a spojitost', b: String.raw`Třetí odmocnina je definovaná a spojitá na celém $\mathbb R$, proto $D_f=\mathbb R$ a $f$ je spojitá na $\mathbb R$. Výraz pod odmocninou $2x^2-x^3=x^2(2-x)$ je nulový v $0$ a $2$ – tam odmocnina není diferencovatelná, ostatní body jsou v pořádku.` },
    { t: '(a) První derivace a monotonie na $[0,2]$', b: String.raw`Pro $x\in\mathbb R\setminus\{0,2\}$:
$$f'(x)=\frac13\left(2x^2-x^3\right)^{-2/3}(4x-3x^2)=\frac{x(4-3x)}{3\sqrt[3]{(2x^2-x^3)^2}}.$$
Jmenovatel je kladný, znaménko určuje $x(4-3x)$: na $(0,\frac43)$ je $f'>0$, na $(\frac43,2)$ je $f'<0$.
Díky spojitosti $f$ v krajních bodech: <b>$f$ je rostoucí na $[0,\frac43]$ a klesající na $[\frac43,2]$</b>.` },
    { t: '(a) Extrémy na $[0,2]$', b: String.raw`$f(0)=f(2)=0$ a $f(\frac43)=\sqrt[3]{\frac{32}{9}-\frac{64}{27}}=\sqrt[3]{\frac{32}{27}}=\frac23\sqrt[3]{4}\approx1{,}058$.
Z monotonie: bod maxima $f$ na $[0,2]$ je $\frac43$, body minima jsou $0$ a $2$ (na $[0,2]$ je $2x^2-x^3=x^2(2-x)\ge0$, tedy $f\ge0$).
(Poznámka: $f'_\pm(0)=\pm\infty$ – hrot, a $f'(2)=-\infty$ – svislá tečna, protože $f(x)\approx\sqrt[3]{2}\,x^{2/3}$ u nuly a $f(x)\approx\sqrt[3]{4(2-x)}$ u dvojky.)` },
    { t: '(b) Druhá derivace a konkávnost', b: String.raw`Pro $x\ne0,2$:
$$f''(x)=\frac13\cdot\left(-\frac23\right)\left(2x^2-x^3\right)^{-5/3}(4x-3x^2)^2+\frac13\left(2x^2-x^3\right)^{-2/3}(4-6x)$$
$$=\frac{-2(4x-3x^2)^2+3(2x^2-x^3)(4-6x)}{9\sqrt[3]{(2x^2-x^3)^5}}.$$
Čitatel: $-2(16x^2-24x^3+9x^4)+3(8x^2-12x^3-4x^3+6x^4)=-32x^2+48x^3-18x^4+24x^2-48x^3+18x^4=-8x^2$. Tedy
$$f''(x)=\frac{-8x^2}{9\sqrt[3]{(2x^2-x^3)^5}}.$$
Na $(0,2)$ je $2x^2-x^3>0$, proto $f''<0$ a <b>$f$ je (ryze) konkávní na $(0,2)$</b>.` },
    { t: '(c) Asymptota v $-\\infty$: směrnice', b: String.raw`
$$k=\lim_{x\to-\infty}\frac{\sqrt[3]{2x^2-x^3}}{x}=\lim_{x\to-\infty}\sqrt[3]{\frac{2x^2-x^3}{x^3}}=\lim_{x\to-\infty}\sqrt[3]{\frac2x-1}=\sqrt[3]{-1}=-1$$
(liché odmocniny: $\frac{\sqrt[3]{A}}{x}=\sqrt[3]{\frac{A}{x^3}}$ platí i pro $x<0$; spojitost $\sqrt[3]{\cdot}$).` },
    { t: '(c) Absolutní člen', b: String.raw`Položme $a=\sqrt[3]{2x^2-x^3}$, $b=-x$. Pak $q=\lim(a-b)$ a $a-b=\frac{a^3-b^3}{a^2+ab+b^2}$:
$$q=\lim_{x\to-\infty}\frac{(2x^2-x^3)-(-x)^3}{\sqrt[3]{2x^2-x^3}^{\,2}-x\sqrt[3]{2x^2-x^3}+x^2}=\lim_{x\to-\infty}\frac{2x^2}{x^2\left(\sqrt[3]{\frac2x-1}^{\,2}-\sqrt[3]{\frac2x-1}+1\right)}=\frac{2}{1+1+1}=\frac23.$$
(Vytkli jsme $x^2$; $\sqrt[3]{2x^2-x^3}=x\sqrt[3]{\frac2x-1}$.) <b>Asymptota v $-\infty$: $y=-x+\frac23$.</b>` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{2x^2-x^3}$ s asymptotou $y=-x+\\frac23$',
    x: [-3.5, 4], y: [-3.5, 4.5],
    fns: [{ f: x => cbrt(2 * x * x - x ** 3), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: -1, q: 2 / 3 }],
    points: [
      { x: 4 / 3, y: cbrt(32 / 27), label: 'max 4/3' },
      { x: 0, y: 0, label: 'min (hrot)' },
      { x: 2, y: 0, label: 'min, svislá tečna' },
    ],
  }],
},
]);
