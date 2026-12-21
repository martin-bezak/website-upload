addSource({
  id: 'vlasak1819-B',
  name: 'Vlasák – ZS 2018/19, písemka B',
  lecturer: 'Vlasák',
  year: '2018/19',
  file: 'pisemky_vlasak_ZS_2018.pdf',
}, [
{
  n: 1, cat: 'posl', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu posloupnosti
$$\lim_{n\to\infty}\sqrt[n]{n^{4n}+(4n)^n}\left(\left(2+\frac1{n^2}\right)^{18}-\left(4+\frac4{n^2}\right)^{9}\right).$$`,
  answer: String.raw`$9\cdot2^{16}=589\,824$`,
  hint: String.raw`Všimněte si, že $\left(2+\frac1{n^2}\right)^{18}=\left(4+\frac4{n^2}+\frac1{n^4}\right)^9$, a použijte $A^9-B^9=(A-B)(A^8+A^7B+\dots+B^8)$. Z odmocniny vytkněte $n^4$.`,
  tags: ['n-tá odmocnina', 'dva strážníci', 'vzorec A^k−B^k', 'aritmetika limit'],
  steps: [
    { t: 'Rozbor typu', b: String.raw`První činitel roste do $+\infty$ (je $\ge n^4$), druhý jde k $4^9-4^9=0$. Jde o typ „$\infty\cdot0$“, musíme zjistit, jak rychle jde druhý činitel k nule.` },
    { t: 'Úprava druhého činitele', b: String.raw`Protože $\left(2+\frac1{n^2}\right)^2=4+\frac4{n^2}+\frac1{n^4}$, označme
$$A=4+\frac4{n^2}+\frac1{n^4},\qquad B=4+\frac4{n^2},\qquad A-B=\frac1{n^4}.$$
Pak druhý činitel je $A^9-B^9=(A-B)\left(A^8+A^7B+\dots+AB^7+B^8\right)=\dfrac1{n^4}\displaystyle\sum_{k=0}^{8}A^kB^{8-k}.$` },
    { t: 'Úprava odmocniny', b: String.raw`Vytkneme nejrychleji rostoucí člen $n^{4n}$:
$$\sqrt[n]{n^{4n}+(4n)^n}=n^4\sqrt[n]{1+\left(\frac{4}{n^3}\right)^{n}}.$$
Pro $n\ge2$ je $\frac4{n^3}\le\frac12$, tedy $0\le q_n:=\left(\frac4{n^3}\right)^n\le\left(\frac12\right)^n\to0$, a
$$1\le\sqrt[n]{1+q_n}\le1+q_n\to1.$$
Podle <b>věty o dvou strážnících</b> $\sqrt[n]{1+q_n}\to1$.` },
    { t: 'Složení a závěr', b: String.raw`Po vynásobení se $n^4$ a $\frac1{n^4}$ zkrátí:
$$a_n=\sqrt[n]{1+q_n}\cdot\sum_{k=0}^{8}A^kB^{8-k}.$$
$A\to4$, $B\to4$, takže každý z devíti sčítanců jde k $4^8$ (aritmetika limit). Celkem
$$\lim_{n\to\infty}a_n=1\cdot9\cdot4^8=9\cdot2^{16}=589\,824.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $9\\cdot 2^{16}$',
    x: [4, 61], y: [570000, 780000],
    seq: { a: n => { const A = 4 + 4 / n ** 2 + 1 / n ** 4, B = 4 + 4 / n ** 2; let s = 0; for (let k = 0; k <= 8; k++) s += Math.pow(A, k) * Math.pow(B, 8 - k);
      return Math.pow(1 + Math.pow(4 / n ** 3, n), 1 / n) * s; }, from: 6, to: 60, label: '$a_n$' },
    hlines: [{ y: 589824, label: 'L = 589 824' }],
    note: 'Členy počítány z ekvivalentního upraveného tvaru (bez odčítání blízkých čísel).',
  }],
},
{
  n: 2, cat: 'fce', points: 13, level: 2,
  task: String.raw`Spočtěte následující limitu funkce.
$$\lim_{x\to0}\left(\cos(x)+\frac1{\cos(x)}-1\right)^{\frac1{\sin(x^4)}}.$$`,
  answer: String.raw`$\sqrt[4]{e}$`,
  hint: String.raw`Typ $1^\infty$. Všimněte si, že $\cos x+\frac1{\cos x}-2=\frac{(1-\cos x)^2}{\cos x}$, což se chová jako $\frac{x^4}{4}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Označme $u(x)=\cos x+\frac1{\cos x}-2=\dfrac{\cos^2x-2\cos x+1}{\cos x}=\dfrac{(1-\cos x)^2}{\cos x}$. Na $P(0,\frac\pi2)$ je $u(x)>0$ a $u(x)\to0$; zároveň $\sin(x^4)\neq0$ pro $0<|x|<\sqrt[4]{\pi}$. Pak
$$\left(1+u(x)\right)^{\frac1{\sin x^4}}=\exp\left(\frac{\ln(1+u(x))}{u(x)}\cdot\frac{u(x)}{\sin(x^4)}\right).$$
Jde o typ $1^\infty$.` },
    { t: 'Limita $\\frac{\\ln(1+u)}{u}$', b: String.raw`Podle <b>VOLSF</b>: vnější $\lim_{y\to0}\frac{\ln(1+y)}{y}=1$, vnitřní $u(x)\to0$ a $u(x)\neq0$ na $P(0,\frac\pi2)$ (tam $\cos x\neq1$). Limita je $1$.` },
    { t: 'Limita $\\frac{u(x)}{\\sin(x^4)}$', b: String.raw`
$$\frac{u(x)}{\sin(x^4)}=\left(\frac{1-\cos x}{x^2}\right)^2\cdot\frac1{\cos x}\cdot\frac{x^4}{\sin(x^4)}\;\longrightarrow\;\left(\frac12\right)^2\cdot1\cdot1=\frac14,$$
neboť $\frac{1-\cos x}{x^2}\to\frac12$ (známá limita) a $\frac{x^4}{\sin x^4}\to1$ (VOLSF: $\frac{t}{\sin t}\to1$, $t=x^4\neq0$ pro $x\neq0$).` },
    { t: 'Závěr', b: String.raw`Exponent má limitu $1\cdot\frac14=\frac14$, exponenciála je spojitá, tedy
$$\lim_{x\to0}\left(\cos x+\frac1{\cos x}-1\right)^{\frac1{\sin(x^4)}}=e^{1/4}=\sqrt[4]{e}.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1, 1], y: [1.2, 1.5],
    fns: [{ f: x => Math.exp(Math.log1p(Math.pow(2 * Math.pow(sin(x / 2), 2), 2) / cos(x)) / sin(x ** 4)), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.exp(0.25), label: 'L = e^{1/4}' }],
    points: [{ x: 0, y: Math.exp(0.25), open: true }],
    note: 'Základ je počítán jako $1+\\frac{(1-\\cos x)^2}{\\cos x}$ (totožný výraz), aby nedošlo ke ztrátě přesnosti.',
  }],
},
{
  n: 3, cat: 'der', points: 11, level: 2,
  task: String.raw`Vyšetřete spojitost funkce $f$ a spočtěte derivaci, resp. jednostranné derivace, funkce $f$ ve všech bodech, kde existují.
$$f(x)=\sqrt[3]{3^{|x^2-1|}-3}.$$`,
  answer: String.raw`$f$ je spojitá na $\mathbb R$.
$$f'(x)=\frac{3^{|x^2-1|}\ln3\,\operatorname{sgn}(x^2-1)\,2x}{3\left(\sqrt[3]{3^{|x^2-1|}-3}\right)^2}\quad\text{pro } x\in\mathbb R\setminus\{0,\pm1,\pm\sqrt2\},$$
$f'(-\sqrt2)=-\infty$, $f'(\sqrt2)=+\infty$; $f'_-(\pm1)=-\frac{\sqrt[3]2}{3}\ln3$, $f'_+(\pm1)=\frac{\sqrt[3]2}{3}\ln3$; $f'_-(0)=+\infty$, $f'_+(0)=-\infty$. Tedy $f'(\pm1)$ a $f'(0)$ neexistují.`,
  hint: String.raw`Problémové body jsou tam, kde $x^2-1=0$ (absolutní hodnota) a kde je výraz pod třetí odmocninou nulový ($|x^2-1|=1$). Funkce je spojitá, takže jednostranné derivace jsou limity derivace.`,
  tags: ['absolutní hodnota', 'třetí odmocnina', 'nevlastní derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Spojitost', b: String.raw`$f$ je složením spojitých funkcí ($x^2-1$, $|\cdot|$, $3^{(\cdot)}$, $\sqrt[3]{\cdot}$ – třetí odmocnina je spojitá na celém $\mathbb R$), proto <b>je spojitá na $\mathbb R$</b>.` },
    { t: 'Problémové body', b: String.raw`<ul>
<li>$|x^2-1|$ není diferencovatelná tam, kde $x^2-1=0$: $x=\pm1$.</li>
<li>$\sqrt[3]{y}$ nemá vlastní derivaci v $y=0$: $3^{|x^2-1|}=3\iff|x^2-1|=1\iff x^2=2$ nebo $x^2=0$, tj. $x\in\{0,\pm\sqrt2\}$.</li>
</ul>` },
    { t: 'Derivace v ostatních bodech', b: String.raw`Pro $x\notin\{0,\pm1,\pm\sqrt2\}$ (užijeme $\left(|t|\right)'=\operatorname{sgn}t$ pro $t\neq0$):
$$f'(x)=\frac13\left(3^{|x^2-1|}-3\right)^{-2/3}\cdot3^{|x^2-1|}\ln3\cdot\operatorname{sgn}(x^2-1)\cdot2x=\frac{3^{|x^2-1|}\ln3\,\operatorname{sgn}(x^2-1)\,2x}{3\left(\sqrt[3]{3^{|x^2-1|}-3}\right)^2}.$$` },
    { t: 'Body $\\pm1$', b: String.raw`$f$ je spojitá, použijeme větu o limitě derivace. Pro $x\to\pm1$ je $3^{|x^2-1|}\to1$ a $\left(\sqrt[3]{1-3}\right)^2=\sqrt[3]4$.
<ul>
<li>$x\to1-$: $\operatorname{sgn}=-1$, $2x\to2$: $f'_-(1)=\dfrac{-2\ln3}{3\sqrt[3]4}=-\dfrac{\sqrt[3]2}{3}\ln3$; $x\to1+$: $f'_+(1)=\dfrac{\sqrt[3]2}{3}\ln3$.</li>
<li>$x\to-1-$: $x^2-1>0$, $\operatorname{sgn}=1$, $2x\to-2$: $f'_-(-1)=-\dfrac{\sqrt[3]2}{3}\ln3$; $x\to-1+$: $f'_+(-1)=\dfrac{\sqrt[3]2}{3}\ln3$.</li>
</ul>
Jednostranné derivace se liší, $f'(\pm1)$ neexistuje.` },
    { t: 'Body $0$ a $\\pm\\sqrt2$ (nevlastní derivace)', b: String.raw`Jmenovatel $3\left(\sqrt[3]{\cdot}\right)^2\to0^+$, rozhoduje znaménko čitatele.
<ul>
<li>$x\to0$: $\operatorname{sgn}(x^2-1)=-1$, čitatel $\to$ „$3\ln3\cdot(-1)\cdot2x$“, je kladný pro $x<0$ a záporný pro $x>0$: $f'_-(0)=+\infty$, $f'_+(0)=-\infty$ ($f'(0)$ neexistuje, graf má v $0$ „hrot“).</li>
<li>$x\to\sqrt2$: $\operatorname{sgn}=1$, čitatel $\to3\ln3\cdot2\sqrt2>0$ z obou stran: $f'(\sqrt2)=+\infty$.</li>
<li>$x\to-\sqrt2$: čitatel $\to-6\sqrt2\ln3<0$: $f'(-\sqrt2)=-\infty$.</li>
</ul>` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[3]{3^{|x^2-1|}-3}$',
    x: [-2.3, 2.3], y: [-1.8, 4],
    fns: [{ f: x => cbrt(Math.pow(3, abs(x * x - 1)) - 3), label: '$f(x)$', plain: 'f' }],
    points: [{ x: -1, y: cbrt(-2), label: 'zlom' }, { x: 1, y: cbrt(-2), label: 'zlom' }, { x: 0, y: 0, label: 'hrot' },
             { x: Math.SQRT2, y: 0, label: 'svislá tečna' }, { x: -Math.SQRT2, y: 0, label: 'svislá tečna' }],
  }],
},
{
  n: 4, cat: 'prub', points: 13, level: 2,
  task: String.raw`Uvažujte funkce
$$f(x)=\sqrt[3]{x^3+2x^2+x+1},\qquad g(x)=f|_{[0,+\infty)}(x).$$
Neboli funkce $g$ je restrikcí funkce $f$ na interval $[0,+\infty)$.<br>
(a) Určete intervaly monotonie funkce $g$.<br>
(b) Rozhodněte, zda existuje inverzní funkce k funkci $g$ a pokud ano, tak určete definiční obor $g^{-1}$.<br>
(c) Určete intervaly, na kterých je funkce $g$ konvexní. Určete intervaly, na kterých je funkce $g$ konkávní. Nalezněte inflexní body funkce $g$.`,
  answer: String.raw`(a) $g$ je rostoucí na $[0,+\infty)$.
(b) Inverzní funkce existuje, $D(g^{-1})=H(g)=[1,+\infty)$.
(c) Konvexní na $\left[0,\frac{7+\sqrt{69}}2\right]$, konkávní na $\left[\frac{7+\sqrt{69}}2,+\infty\right)$, inflexní bod $\frac{7+\sqrt{69}}2\approx7{,}65$.`,
  hint: String.raw`Pro $f=\sqrt[3]{p}$ je $f'=\frac{p'}{3\sqrt[3]{p^2}}$ a $f''=\frac{3pp''-2p'^2}{9\sqrt[3]{p^5}}$. Na $[0,\infty)$ je $p\ge1>0$.`,
  tags: ['průběh', 'třetí odmocnina', 'inverzní funkce', 'konvexita'],
  steps: [
    { t: '1. Definiční obor, spojitost', b: String.raw`Označme $p(x)=x^3+2x^2+x+1$. Pro $x\ge0$ je $p(x)\ge1>0$. Funkce $g$ je spojitá na $[0,\infty)$ a protože $p>0$, má tam derivace všech řádů (třetí odmocnina je diferencovatelná mimo $0$).` },
    { t: '2. (a) První derivace, monotonie', b: String.raw`
$$g'(x)=\frac{p'(x)}{3\sqrt[3]{p(x)^2}}=\frac{3x^2+4x+1}{3\sqrt[3]{(x^3+2x^2+x+1)^2}}.$$
Pro $x\ge0$ je $3x^2+4x+1\ge1>0$, tedy $g'>0$ (v bodě $0$ jde o derivaci zprava $g'_+(0)=\frac13$). <b>$g$ je rostoucí na $[0,+\infty)$.</b>` },
    { t: '3. (b) Inverzní funkce', b: String.raw`Ryze monotónní funkce je prostá, proto <b>inverzní funkce $g^{-1}$ existuje</b>. Její definiční obor je obor hodnot $g$. Protože $g$ je spojitá a rostoucí, $g(0)=1$ a $\lim_{x\to\infty}g(x)=\lim_{x\to\infty}x\sqrt[3]{1+\frac2x+\frac1{x^2}+\frac1{x^3}}=+\infty$, je
$$D(g^{-1})=H(g)=[1,+\infty).$$` },
    { t: '4. (c) Druhá derivace', b: String.raw`Pro $g=p^{1/3}$:
$$g''=\frac13p^{-2/3}p''-\frac29p^{-5/3}p'^2=\frac{3p\,p''-2p'^2}{9\sqrt[3]{p^5}}.$$
Dosadíme $p''=6x+4$:
$$3p\,p''=18x^4+48x^3+42x^2+30x+12,\qquad 2p'^2=18x^4+48x^3+44x^2+16x+2,$$
$$3p\,p''-2p'^2=-2x^2+14x+10=-2\left(x^2-7x-5\right).$$
Tedy $g''(x)=\dfrac{-2(x^2-7x-5)}{9\sqrt[3]{p(x)^5}}$, jmenovatel je kladný.` },
    { t: '5. (c) Konvexita, inflexe', b: String.raw`Kořeny $x^2-7x-5=0$ jsou $\frac{7\pm\sqrt{69}}{2}$; v $[0,\infty)$ leží jen $x_0=\frac{7+\sqrt{69}}2\approx7{,}653$.
<table class="sign"><tr><th>interval</th><th>$(0,x_0)$</th><th>$(x_0,\infty)$</th></tr>
<tr><td>$g''$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$g$</td><td>konvexní</td><td>konkávní</td></tr></table>
<b>$g$ je konvexní na $[0,x_0]$, konkávní na $[x_0,\infty)$, inflexní bod $x_0=\frac{7+\sqrt{69}}2$.</b>` },
  ],
  graphs: [{
    title: 'Graf $g(x)=\\sqrt[3]{x^3+2x^2+x+1}$, $x\\ge0$',
    x: [-0.5, 16], y: [0, 18],
    fns: [{ f: x => x >= 0 ? cbrt(x ** 3 + 2 * x ** 2 + x + 1) : NaN, label: '$g(x)$', plain: 'g' }],
    asymptotes: [{ k: 1, q: 2 / 3 }],
    points: [{ x: 0, y: 1, label: 'g(0)=1' }, { x: (7 + Math.sqrt(69)) / 2, y: cbrt(Math.pow((7 + Math.sqrt(69)) / 2, 3) + 2 * Math.pow((7 + Math.sqrt(69)) / 2, 2) + (7 + Math.sqrt(69)) / 2 + 1), label: 'inflexe' }],
    note: 'Přerušovaně asymptota $y=x+\\frac23$ v $+\\infty$ (nebyla požadována). Inflexe je nenápadná – zakřivení je velmi malé.',
  }],
},
]);
