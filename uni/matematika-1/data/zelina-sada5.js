addSource({
  id: 'zelina-sada5',
  name: 'Zelina – řešené zkouškové limity (sada 5)',
  lecturer: 'sbírka',
  year: '—',
  file: 'Řešené zkouškové limity funkcí – Zelinova Sada 5.pdf',
}, [
{
  id: 'zelina-sada5-9a', n: 1, cat: 'fce', level: 2,
  task: String.raw`Určete limitu (Zelina, sada V, příklad 9a – zkouškové příklady):
$$\lim_{x\to0}\left(1+\cos x-\cos^2 x\right)^{\frac{1}{\sqrt{1+x^2}-\sqrt{1-x^2}}}.$$`,
  answer: String.raw`$\sqrt e=e^{1/2}$`,
  hint: String.raw`Typ $1^\infty$: přepište na $e^{(\dots)}$, logaritmus rozšiřte na známou limitu $\frac{\ln(1+u)}{u}$ a rozdíl odmocnin ve jmenovateli rozšiřte součtem odmocnin.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'rozšíření odmocnin'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Základ $1+\cos x-\cos^2x\to1$ a exponent $\to+\infty$ (jmenovatel $\sqrt{1+x^2}-\sqrt{1-x^2}\to0^+$), jde tedy o typ $1^\infty$. Pro $0<|x|<1$ je základ kladný, a proto
$$\left(1+\cos x-\cos^2 x\right)^{\frac{1}{\sqrt{1+x^2}-\sqrt{1-x^2}}}=\exp\!\left(\frac{\ln(1+u(x))}{\sqrt{1+x^2}-\sqrt{1-x^2}}\right),\qquad u(x)=\cos x-\cos^2x=\cos x\,(1-\cos x).$$
Stačí spočítat limitu exponentu.` },
    { t: 'Rozšíření na známé limity', b: String.raw`Rozdíl odmocnin rozšíříme součtem: $\sqrt{1+x^2}-\sqrt{1-x^2}=\dfrac{(1+x^2)-(1-x^2)}{\sqrt{1+x^2}+\sqrt{1-x^2}}=\dfrac{2x^2}{\sqrt{1+x^2}+\sqrt{1-x^2}}$. Exponent pak přepíšeme jako součin
$$\frac{\ln(1+u)}{u}\cdot\cos x\cdot\frac{1-\cos x}{x^2}\cdot\frac{\sqrt{1+x^2}+\sqrt{1-x^2}}{2}.$$
(Na $P(0,\tfrac\pi2)$ je $u(x)\neq0$, protože $\cos x\in(0,1)$, takže dělit $u$ smíme.)` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to0}\frac{\ln(1+u(x))}{u(x)}=1$ podle <b>VOLSF</b>: vnější $\lim_{u\to0}\frac{\ln(1+u)}{u}=1$, vnitřní $u(x)\to0$ a $u(x)\ne0$ na $P(0,\tfrac\pi2)$.</li>
<li>$\cos x\to1$ (spojitost).</li>
<li>$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$ – známá limita.</li>
<li>$\dfrac{\sqrt{1+x^2}+\sqrt{1-x^2}}{2}\to\dfrac{1+1}{2}=1$ (spojitost odmocniny).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit exponent $\to1\cdot1\cdot\frac12\cdot1=\frac12$ a ze spojitosti $\exp$ v bodě $\frac12$:
$$\lim_{x\to0}\left(1+\cos x-\cos^2 x\right)^{\frac{1}{\sqrt{1+x^2}-\sqrt{1-x^2}}}=e^{1/2}=\sqrt e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly, limita $\\sqrt e\\approx1{,}649$',
    x: [-1, 1], y: [0.9, 2],
    fns: [{ f: x => Math.pow(1 + cos(x) - cos(x) ** 2, 1 / (sqrt(1 + x * x) - sqrt(1 - x * x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.sqrt(Math.E), label: 'L = √e' }],
    points: [{ x: 0, y: Math.sqrt(Math.E), open: true }],
  }],
},
{
  id: 'zelina-sada5-9b', n: 2, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to\frac{\pi}{4}}\left(2\sin^2 x\right)^{\frac{1}{\sin x-\cos x}}.$$`,
  answer: String.raw`$e^{\sqrt2}$`,
  hint: String.raw`Typ $1^\infty$. Všimněte si, že $2\sin^2x-1=\sin^2x-\cos^2x=(\sin x-\cos x)(\sin x+\cos x)$.`,
  tags: ['typ 1^∞', 'VOLSF', 'goniometrické úpravy'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Základ $2\sin^2x\to2\cdot\frac12=1$, exponent má jmenovatel $\sin x-\cos x\to0$: typ $1^\infty$. Pro $x$ blízko $\frac\pi4$ je $2\sin^2x>0$, tedy
$$\left(2\sin^2x\right)^{\frac{1}{\sin x-\cos x}}=\exp\!\left(\frac{\ln(2\sin^2x)}{\sin x-\cos x}\right).$$` },
    { t: 'Klíčová úprava', b: String.raw`Protože $\sin^2x+\cos^2x=1$, je
$$2\sin^2x-1=2\sin^2x-(\sin^2x+\cos^2x)=\sin^2x-\cos^2x=(\sin x-\cos x)(\sin x+\cos x).$$
Na $P(\tfrac\pi4,\tfrac\pi4)$ je $2\sin^2x\ne1$ (rovnost nastává jen pro $x=\frac\pi4+k\frac\pi2$), takže smíme rozšířit:
$$\frac{\ln(2\sin^2x)}{\sin x-\cos x}=\frac{\ln(2\sin^2x)}{2\sin^2x-1}\cdot\frac{(\sin x-\cos x)(\sin x+\cos x)}{\sin x-\cos x}=\frac{\ln(2\sin^2x)}{2\sin^2x-1}\cdot(\sin x+\cos x).$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\displaystyle\lim_{x\to\pi/4}\frac{\ln(2\sin^2x)}{2\sin^2x-1}=1$ podle <b>VOLSF</b>: vnější $\lim_{y\to1}\frac{\ln y}{y-1}=1$, vnitřní $y=2\sin^2x\to1$ a $y\ne1$ na $P(\frac\pi4,\frac\pi4)$.</li>
<li>$\sin x+\cos x\to\frac{\sqrt2}2+\frac{\sqrt2}2=\sqrt2$ (spojitost).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot\sqrt2=\sqrt2$, spojitost $\exp$ dává
$$\lim_{x\to\frac{\pi}{4}}\left(2\sin^2 x\right)^{\frac{1}{\sin x-\cos x}}=e^{\sqrt2}\approx4{,}113.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí $\\pi/4$, limita $e^{\\sqrt2}$',
    x: [0.3, 1.5], y: [0, 8],
    fns: [{ f: x => Math.pow(2 * sin(x) ** 2, 1 / (sin(x) - cos(x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(Math.SQRT2), label: 'L = e^√2' }],
    points: [{ x: Math.PI / 4, y: Math.exp(Math.SQRT2), open: true }],
  }],
},
{
  id: 'zelina-sada5-9c', n: 3, cat: 'fce', level: 2,
  task: String.raw`Určete limitu (kde $\log$ značí přirozený logaritmus):
$$\lim_{x\to0_+}\frac{x^{4x}+(4x)^x-2}{(2x)^x-1}.$$`,
  answer: String.raw`$5$`,
  hint: String.raw`Napište mocniny jako $e^{4x\ln x}$, $e^{x\ln(4x)}$, $e^{x\ln(2x)}$, rozdělte čitatel na dva rozdíly „$e^{(\cdot)}-1$“ a vše vydělte $x\ln x$.`,
  tags: ['známé limity', 'VOLSF', 'x ln x → 0', 'exponenciála'],
  steps: [
    { t: 'Přepis mocnin', b: String.raw`Pro $x>0$: $x^{4x}=e^{4x\ln x}$, $(4x)^x=e^{x\ln(4x)}$, $(2x)^x=e^{x\ln(2x)}$. Protože $\lim_{x\to0_+}x\ln x=0$ (růstová škála), všechny tři exponenty jdou k $0$ a mocniny k $1$ – jde o typ $\frac00$. Čitatel rozdělíme:
$$\frac{x^{4x}+(4x)^x-2}{(2x)^x-1}=\frac{\left(e^{4x\ln x}-1\right)+\left(e^{x\ln(4x)}-1\right)}{e^{x\ln(2x)}-1}.$$` },
    { t: 'Rozšíření na známé limity', b: String.raw`Čitatel i jmenovatel vydělíme $x\ln x\ne0$ (pro $x\in(0,1)$) a použijeme $\ln(4x)=\ln x+\ln4$, $\ln(2x)=\ln x+\ln2$:
$$=\frac{\dfrac{e^{4x\ln x}-1}{4x\ln x}\cdot4+\dfrac{e^{x\ln(4x)}-1}{x\ln(4x)}\cdot\left(1+\dfrac{\ln4}{\ln x}\right)}{\dfrac{e^{x\ln(2x)}-1}{x\ln(2x)}\cdot\left(1+\dfrac{\ln2}{\ln x}\right)}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>Podle <b>VOLSF</b> s vnější limitou $\lim_{y\to0}\frac{e^y-1}{y}=1$ jdou všechny tři zlomky typu $\frac{e^{y}-1}{y}$ k $1$. Vnitřní funkce $4x\ln x$, $x\ln(4x)$, $x\ln(2x)$ jdou k $0$ a na $P_+(0,\tfrac14)$ jsou nenulové (nulové jsou jen v $x=1,\tfrac14,\tfrac12$).</li>
<li>$\ln x\to-\infty$, proto $\dfrac{\ln4}{\ln x}\to0$ a $\dfrac{\ln2}{\ln x}\to0$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (jmenovatel má limitu $1\ne0$):
$$\lim_{x\to0_+}\frac{x^{4x}+(4x)^x-2}{(2x)^x-1}=\frac{1\cdot4+1\cdot1}{1\cdot1}=5.$$
Pozn.: konvergence je velmi pomalá (chyba je řádu $\frac{1}{|\ln x|}$), proto se graf k hodnotě $5$ blíží jen zvolna.` },
  ],
  graphs: [{
    title: 'Graf funkce na $(0;0{,}45)$, limita $5$ (pomalá konvergence)',
    x: [0, 0.45], y: [3, 10],
    fns: [{ f: x => (Math.pow(x, 4 * x) + Math.pow(4 * x, x) - 2) / (Math.pow(2 * x, x) - 1), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 5, label: 'L = 5' }],
    points: [{ x: 0, y: 5, open: true }],
  }],
},
{
  id: 'zelina-sada5-9d', n: 4, cat: 'fce', level: 2,
  task: String.raw`Určete limitu (kde $\log$ značí přirozený logaritmus):
$$\lim_{x\to0}\frac{\sqrt{\cos x}-\sqrt[3]{1+\sin^2 x}}{\log(\cos x)}.$$`,
  answer: String.raw`$\dfrac76$`,
  hint: String.raw`Odečtěte a přičtěte $1$ v čitateli a zlomek rozdělte na dva; každý převeďte na známé limity $\frac{(1+y)^a-1}{y}\to a$, $\frac{\ln(1+y)}{y}\to1$.`,
  tags: ['známé limity', 'VOLSF', 'rozdělení zlomku'],
  steps: [
    { t: 'Rozdělení zlomku', b: String.raw`Čitatel i jmenovatel jdou k $0$ (typ $\frac00$). Přičteme a odečteme $1$:
$$\frac{\sqrt{\cos x}-\sqrt[3]{1+\sin^2 x}}{\ln(\cos x)}=\underbrace{\frac{\sqrt{\cos x}-1}{\ln(\cos x)}}_{A(x)}-\underbrace{\frac{\sqrt[3]{1+\sin^2 x}-1}{\ln(\cos x)}}_{B(x)}.$$
Pokud obě části mají vlastní limitu, je limita rozdílu rozdílem limit. Na $P(0,\tfrac\pi2)$ je $\cos x\in(0,1)$, tedy $\ln\cos x\ne0$.` },
    { t: 'První část', b: String.raw`Označme $y=\cos x-1$; $y\to0$ a $y\ne0$ na $P(0,\tfrac\pi2)$. Pak
$$A(x)=\frac{\sqrt{1+y}-1}{y}\cdot\frac{y}{\ln(1+y)}\;\xrightarrow{\text{VOLSF}}\;\frac12\cdot1=\frac12,$$
kde jsme použili známé limity $\lim_{y\to0}\frac{(1+y)^{1/2}-1}{y}=\frac12$ a $\lim_{y\to0}\frac{\ln(1+y)}{y}=1$.` },
    { t: 'Druhá část', b: String.raw`Rozšíříme:
$$B(x)=\frac{\sqrt[3]{1+\sin^2x}-1}{\sin^2x}\cdot\frac{\sin^2x}{x^2}\cdot\frac{x^2}{\cos x-1}\cdot\frac{\cos x-1}{\ln(\cos x)}.$$
<ul>
<li>$\frac{\sqrt[3]{1+s}-1}{s}\to\frac13$ (VOLSF, $s=\sin^2x\to0$, $s\ne0$ na $P(0,\pi)$),</li>
<li>$\left(\frac{\sin x}{x}\right)^2\to1$, $\ \frac{x^2}{\cos x-1}\to-2$ (známá limita $\frac{1-\cos x}{x^2}\to\frac12$),</li>
<li>$\frac{\cos x-1}{\ln(\cos x)}\to1$ jako v předchozím kroku.</li>
</ul>
Tedy $B(x)\to\frac13\cdot1\cdot(-2)\cdot1=-\frac23$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0}\frac{\sqrt{\cos x}-\sqrt[3]{1+\sin^2 x}}{\ln(\cos x)}=\frac12-\left(-\frac23\right)=\frac76.$$
(V ručním řešení se postupuje přes vzorec $a-b=\frac{a^6-b^6}{a^5+\dots+b^5}$; výsledek je stejný.)` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly, limita $7/6$',
    x: [-1.4, 1.4], y: [0.4, 1.4],
    fns: [{ f: x => (sqrt(cos(x)) - cbrt(1 + sin(x) ** 2)) / ln(cos(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 7 / 6, label: 'L = 7/6' }],
    points: [{ x: 0, y: 7 / 6, open: true }],
  }],
},
{
  id: 'zelina-sada5-9e', n: 5, cat: 'fce', level: 3,
  task: String.raw`Určete limitu:
$$\lim_{x\to0_+}\left(\frac{1+\sqrt{\operatorname{tg} x}}{\cos\sqrt x}\right)^{\frac{\sqrt{1-\sqrt{\sin x}}-\sqrt{1+\sqrt{\operatorname{tg} x}}}{x}}.$$`,
  answer: String.raw`$e^{-1}=\dfrac1e$`,
  hint: String.raw`Typ $1^\infty$. Logaritmus základu se chová jako $\sqrt x$ a exponent jako $-\frac{1}{\sqrt x}$; obojí ukažte rozšířením (rozdíl odmocnin v exponentu rozšiřte součtem).`,
  tags: ['typ 1^∞', 'VOLSF', 'rozšíření odmocnin', 'známé limity'],
  steps: [
    { t: 'Přepis a rozdělení na dva činitele', b: String.raw`Základ $B(x)=\frac{1+\sqrt{\operatorname{tg}x}}{\cos\sqrt x}\to1$, exponent $E(x)\to-\infty$ (viz dále): typ $1^\infty$. Pro malá $x>0$ je $B(x)>0$ a
$$B(x)^{E(x)}=\exp\big(\ln B(x)\cdot E(x)\big)=\exp\!\left(\frac{\ln B(x)}{\sqrt x}\cdot\sqrt x\,E(x)\right).$$
Spočteme zvlášť limity obou činitelů.` },
    { t: 'Logaritmus základu', b: String.raw`$\ln B(x)=\ln\left(1+\sqrt{\operatorname{tg}x}\right)-\ln\cos\sqrt x$, tedy
$$\frac{\ln B(x)}{\sqrt x}=\frac{\ln\left(1+\sqrt{\operatorname{tg}x}\right)}{\sqrt{\operatorname{tg}x}}\cdot\sqrt{\frac{\operatorname{tg}x}{x}}-\frac{\ln\cos\sqrt x}{\cos\sqrt x-1}\cdot\frac{\cos\sqrt x-1}{(\sqrt x)^2}\cdot\sqrt x.$$
<ul>
<li>$\frac{\ln(1+v)}{v}\to1$ pro $v=\sqrt{\operatorname{tg}x}\to0^+$ (VOLSF, $v\ne0$), $\ \frac{\operatorname{tg}x}{x}\to1$ a odmocnina je spojitá, první člen $\to1$;</li>
<li>druhý člen $\to1\cdot\left(-\frac12\right)\cdot0=0$ (VOLSF s $\frac{\ln y}{y-1}\to1$, $y=\cos\sqrt x\ne1$ pro $0< x<4\pi^2$; známá limita $\frac{\cos t-1}{t^2}\to-\frac12$ pro $t=\sqrt x$).</li>
</ul>
Tedy $\dfrac{\ln B(x)}{\sqrt x}\to1$.` },
    { t: 'Exponent', b: String.raw`Rozdíl odmocnin rozšíříme součtem:
$$\sqrt x\,E(x)=\frac{\sqrt{1-\sqrt{\sin x}}-\sqrt{1+\sqrt{\operatorname{tg}x}}}{\sqrt x}=\frac{(1-\sqrt{\sin x})-(1+\sqrt{\operatorname{tg}x})}{\sqrt x\left(\sqrt{1-\sqrt{\sin x}}+\sqrt{1+\sqrt{\operatorname{tg}x}}\right)}
=-\frac{\sqrt{\frac{\sin x}{x}}+\sqrt{\frac{\operatorname{tg}x}{x}}}{\sqrt{1-\sqrt{\sin x}}+\sqrt{1+\sqrt{\operatorname{tg}x}}}.$$
Ze známých limit $\frac{\sin x}{x}\to1$, $\frac{\operatorname{tg}x}{x}\to1$ a spojitosti odmocniny: $\sqrt x\,E(x)\to-\dfrac{1+1}{1+1}=-1$. (Odtud také $E(x)\to-\infty$.)` },
    { t: 'Závěr', b: String.raw`Exponent $\frac{\ln B}{\sqrt x}\cdot\sqrt xE\to1\cdot(-1)=-1$ a ze spojitosti $\exp$:
$$\lim_{x\to0_+}\left(\frac{1+\sqrt{\operatorname{tg} x}}{\cos\sqrt x}\right)^{\frac{\sqrt{1-\sqrt{\sin x}}-\sqrt{1+\sqrt{\operatorname{tg} x}}}{x}}=e^{-1}=\frac1e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce na $(0;1)$, limita $1/e$',
    x: [0, 1], y: [0, 0.5],
    fns: [{ f: x => Math.pow((1 + sqrt(tg(x))) / cos(sqrt(x)), (sqrt(1 - sqrt(sin(x))) - sqrt(1 + sqrt(tg(x)))) / x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 1 / Math.E, label: 'L = 1/e' }],
    points: [{ x: 0, y: 1 / Math.E, open: true }],
  }],
},
{
  id: 'zelina-sada5-9f', n: 6, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to0}\left(\cos x+\frac{1}{\cos x}-1\right)^{\frac{1}{\sin(x^4)}}.$$`,
  answer: String.raw`$e^{1/4}=\sqrt[4]{e}$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna je $\cos x+\frac1{\cos x}-2=\frac{(\cos x-1)^2}{\cos x}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Základ $\to1+1-1=1$, exponent $\frac{1}{\sin x^4}\to+\infty$: typ $1^\infty$. Označme
$$u(x)=\cos x+\frac1{\cos x}-2=\frac{\cos^2x-2\cos x+1}{\cos x}=\frac{(\cos x-1)^2}{\cos x}.$$
Na $P(0,\tfrac\pi2)$ je $u(x)>0$. Pak $\left(1+u\right)^{\frac{1}{\sin x^4}}=\exp\!\left(\frac{\ln(1+u)}{\sin x^4}\right)$.` },
    { t: 'Rozklad exponentu', b: String.raw`$$\frac{\ln(1+u)}{\sin x^4}=\frac{\ln(1+u)}{u}\cdot\left(\frac{\cos x-1}{x^2}\right)^{2}\cdot\frac{1}{\cos x}\cdot\frac{x^4}{\sin x^4}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\frac{\ln(1+u)}{u}\to1$ podle VOLSF ($u\to0$, $u\ne0$ na $P(0,\frac\pi2)$);</li>
<li>$\frac{\cos x-1}{x^2}\to-\frac12$, tedy druhá mocnina $\to\frac14$;</li>
<li>$\frac{1}{\cos x}\to1$;</li>
<li>$\frac{x^4}{\sin x^4}\to1$ podle VOLSF (vnější $\frac{t}{\sin t}\to1$, $t=x^4\ne0$ pro $x\ne0$).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot\frac14\cdot1\cdot1=\frac14$, a tedy
$$\lim_{x\to0}\left(\cos x+\frac{1}{\cos x}-1\right)^{\frac{1}{\sin(x^4)}}=e^{1/4}=\sqrt[4]{e}\approx1{,}284.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly, limita $\\sqrt[4]{e}$',
    x: [-1, 1], y: [1, 1.6],
    fns: [{ f: x => Math.pow(cos(x) + 1 / cos(x) - 1, 1 / sin(x ** 4)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(0.25), label: 'L = e^{1/4}' }],
    points: [{ x: 0, y: Math.exp(0.25), open: true }],
  }],
},
{
  id: 'zelina-sada5-9g', n: 7, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to0}\left(\frac{4^{\operatorname{tg} x}+\cos x}{2}\right)^{\operatorname{cotg} x}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna je $\frac{(4^{\operatorname{tg}x}-1)+(\cos x-1)}{2}$; vydělte $\operatorname{tg}x$ (to je totéž jako násobit $\operatorname{cotg}x$).`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`Základ $\to\frac{1+1}{2}=1$ a $\operatorname{cotg}x\to\pm\infty$: typ $1^\infty$. Označme
$$u(x)=\frac{4^{\operatorname{tg}x}+\cos x}{2}-1=\frac{\left(4^{\operatorname{tg}x}-1\right)+\left(\cos x-1\right)}{2}.$$
Pak výraz je $\exp\!\big(\operatorname{cotg}x\cdot\ln(1+u)\big)=\exp\!\left(\dfrac{\ln(1+u)}{u}\cdot\dfrac{u}{\operatorname{tg}x}\right)$.
Zde potřebujeme $u\ne0$ na prstencovém okolí: pro malé $x>0$ je $4^{\operatorname{tg}x}-1\approx x\ln4$, kdežto $\cos x-1\approx-\frac{x^2}{2}$, takže $u>0$; pro $x<0$ jsou oba sčítance záporné, $u<0$. (To plyne i z toho, že $\frac{u}{\operatorname{tg}x}\to\ln2\ne0$, viz níže.)` },
    { t: 'Limita podílu u/tg x', b: String.raw`$$\frac{u}{\operatorname{tg}x}=\frac12\left(\frac{4^{\operatorname{tg}x}-1}{\operatorname{tg}x}+\frac{\cos x-1}{x^2}\cdot\frac{x}{\operatorname{tg}x}\cdot x\right).$$
<ul>
<li>$\frac{4^{t}-1}{t}\to\ln4$ pro $t=\operatorname{tg}x\to0$ (VOLSF, $t\ne0$ na $P(0,\frac\pi2)$; známá limita $\frac{a^t-1}{t}\to\ln a$);</li>
<li>$\frac{\cos x-1}{x^2}\to-\frac12$, $\ \frac{x}{\operatorname{tg}x}\to1$, $\ x\to0$, druhý člen $\to0$.</li>
</ul>
Tedy $\frac{u}{\operatorname{tg}x}\to\frac{\ln4}{2}=\ln2$.` },
    { t: 'Závěr', b: String.raw`$\frac{\ln(1+u)}{u}\to1$ (VOLSF), exponent $\to\ln2$, a tedy
$$\lim_{x\to0}\left(\frac{4^{\operatorname{tg} x}+\cos x}{2}\right)^{\operatorname{cotg} x}=e^{\ln2}=2.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly, limita $2$',
    x: [-1, 1], y: [1, 3],
    fns: [{ f: x => Math.pow((Math.pow(4, tg(x)) + cos(x)) / 2, cotg(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 2, label: 'L = 2' }],
    points: [{ x: 0, y: 2, open: true }],
  }],
},
{
  id: 'zelina-sada5-9h', n: 8, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to\frac{\pi}{6}}\left(2\sin x\right)^{\frac{2}{\pi-6x}}.$$`,
  answer: String.raw`$e^{-\frac{\sqrt3}{3}}=e^{-1/\sqrt3}$`,
  hint: String.raw`Typ $1^\infty$. Substituujte $y=x-\frac\pi6$ a použijte součtový vzorec pro $\sin\left(y+\frac\pi6\right)$.`,
  tags: ['typ 1^∞', 'substituce', 'VOLSF', 'součtové vzorce'],
  steps: [
    { t: 'Přepis', b: String.raw`$2\sin x\to2\cdot\frac12=1$, exponent $\frac{2}{\pi-6x}\to\pm\infty$: typ $1^\infty$. Blízko $\frac\pi6$ je $2\sin x>0$, takže
$$(2\sin x)^{\frac{2}{\pi-6x}}=\exp\!\left(\frac{\ln(2\sin x)}{2\sin x-1}\cdot\frac{2(2\sin x-1)}{\pi-6x}\right).$$
(Na $P(\frac\pi6,\frac\pi3)$ je $2\sin x\ne1$.) První zlomek $\to1$ podle VOLSF (vnější $\frac{\ln y}{y-1}\to1$, vnitřní $y=2\sin x\to1$, $y\ne1$).` },
    { t: 'Substituce y = x − π/6', b: String.raw`Druhý zlomek je funkce $g(x)$; podle VOLSF (vnitřní $x-\frac\pi6$ je prostá, nenabývá $0$ na prstencovém okolí) je $\lim_{x\to\pi/6}g(x)=\lim_{y\to0}g(y+\frac\pi6)$. Platí $\pi-6x=-6y$ a
$$2\sin\!\left(y+\tfrac\pi6\right)-1=2\sin y\cos\tfrac\pi6+2\cos y\sin\tfrac\pi6-1=\sqrt3\sin y+(\cos y-1).$$` },
    { t: 'Výpočet', b: String.raw`$$\frac{2\left(\sqrt3\sin y+\cos y-1\right)}{-6y}=-\frac13\left(\sqrt3\,\frac{\sin y}{y}+\frac{\cos y-1}{y^2}\cdot y\right)\xrightarrow{y\to0}-\frac13\left(\sqrt3\cdot1+\left(-\tfrac12\right)\cdot0\right)=-\frac{\sqrt3}{3}.$$` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot\left(-\frac{\sqrt3}{3}\right)$, spojitost $\exp$:
$$\lim_{x\to\frac{\pi}{6}}\left(2\sin x\right)^{\frac{2}{\pi-6x}}=e^{-\frac{\sqrt3}{3}}=e^{-1/\sqrt3}\approx0{,}561.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí $\\pi/6$, limita $e^{-1/\\sqrt3}$',
    x: [0.1, 1.2], y: [0, 1],
    fns: [{ f: x => Math.pow(2 * sin(x), 2 / (PI - 6 * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-1 / Math.sqrt(3)), label: 'L = e^{-1/√3}' }],
    points: [{ x: Math.PI / 6, y: Math.exp(-1 / Math.sqrt(3)), open: true }],
  }],
},
{
  id: 'zelina-sada5-9i', n: 9, cat: 'fce', level: 2,
  task: String.raw`Určete limitu (kde $\log$ značí přirozený logaritmus):
$$\lim_{x\to+\infty}\left(\frac{\log(x+1)}{\log(x-1)}\right)^{x\log x}.$$`,
  answer: String.raw`$e^2$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna je $\frac{\ln(x+1)-\ln(x-1)}{\ln(x-1)}=\frac{\ln\left(1+\frac{2}{x-1}\right)}{\ln(x-1)}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'limita v nekonečnu'],
  steps: [
    { t: 'Přepis', b: String.raw`Pro $x>2$ je $\ln(x-1)>0$ a podíl logaritmů $\to1$ (viz níže), exponent $x\ln x\to+\infty$: typ $1^\infty$. Označme
$$u(x)=\frac{\ln(x+1)}{\ln(x-1)}-1=\frac{\ln\frac{x+1}{x-1}}{\ln(x-1)}=\frac{\ln\left(1+\frac{2}{x-1}\right)}{\ln(x-1)}>0.$$
Výraz je $\exp\big(x\ln x\cdot\ln(1+u)\big)=\exp\!\left(\frac{\ln(1+u)}{u}\cdot u\cdot x\ln x\right)$.` },
    { t: 'Rozklad', b: String.raw`$$u\cdot x\ln x=\frac{\ln\left(1+\frac{2}{x-1}\right)}{\frac{2}{x-1}}\cdot\frac{2x}{x-1}\cdot\frac{\ln x}{\ln(x-1)}.$$
<ul>
<li>$\frac{\ln(1+t)}{t}\to1$ pro $t=\frac{2}{x-1}\to0^+$ (VOLSF, $t\ne0$);</li>
<li>$\frac{2x}{x-1}\to2$;</li>
<li>$\frac{\ln x}{\ln(x-1)}=\frac{\ln x}{\ln x+\ln\left(1-\frac1x\right)}=\frac{1}{1+\frac{\ln(1-1/x)}{\ln x}}\to\frac{1}{1+\frac{0}{+\infty}}=1$.</li>
</ul>
Tedy $u\,x\ln x\to2$, speciálně $u\to0$ (protože $x\ln x\to\infty$), a $\frac{\ln(1+u)}{u}\to1$ podle VOLSF ($u>0$).` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}\left(\frac{\ln(x+1)}{\ln(x-1)}\right)^{x\ln x}=e^{1\cdot2}=e^2\approx7{,}389.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro velká $x$, limita $e^2$',
    x: [2.5, 80], y: [0, 12],
    fns: [{ f: x => Math.pow(ln(x + 1) / ln(x - 1), x * ln(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(2), label: 'L = e²' }],
  }],
},
{
  id: 'zelina-sada5-9j', n: 10, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to\frac{\pi}{3}}\left(2\cos x\right)^{\frac{\sqrt3}{\pi-3x}}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`Typ $1^\infty$, substituce $y=x-\frac\pi3$ a součtový vzorec pro $\cos\left(y+\frac\pi3\right)$. Pozor na znaménka.`,
  tags: ['typ 1^∞', 'substituce', 'VOLSF', 'součtové vzorce'],
  steps: [
    { t: 'Přepis', b: String.raw`$2\cos x\to2\cdot\frac12=1$, exponent $\to\pm\infty$: typ $1^\infty$. Blízko $\frac\pi3$ je $2\cos x>0$ a $2\cos x\ne1$ na $P(\frac\pi3,\frac\pi3)$:
$$(2\cos x)^{\frac{\sqrt3}{\pi-3x}}=\exp\!\left(\frac{\ln(2\cos x)}{2\cos x-1}\cdot\frac{\sqrt3\,(2\cos x-1)}{\pi-3x}\right).$$
První zlomek $\to1$ podle VOLSF (vnější $\frac{\ln y}{y-1}\to1$).` },
    { t: 'Substituce y = x − π/3', b: String.raw`$\pi-3x=-3y$ a
$$2\cos\!\left(y+\tfrac\pi3\right)-1=2\cos y\cdot\tfrac12-2\sin y\cdot\tfrac{\sqrt3}{2}-1=(\cos y-1)-\sqrt3\sin y.$$
Tedy
$$\frac{\sqrt3\,(2\cos x-1)}{\pi-3x}=\frac{\sqrt3\left((\cos y-1)-\sqrt3\sin y\right)}{-3y}=-\frac{\sqrt3}{3}\left(\frac{\cos y-1}{y^2}\cdot y-\sqrt3\,\frac{\sin y}{y}\right).$$` },
    { t: 'Limita a závěr', b: String.raw`Pro $y\to0$: závorka $\to\left(-\frac12\right)\cdot0-\sqrt3\cdot1=-\sqrt3$, tedy exponent $\to-\frac{\sqrt3}{3}\cdot(-\sqrt3)=1$ a
$$\lim_{x\to\frac{\pi}{3}}\left(2\cos x\right)^{\frac{\sqrt3}{\pi-3x}}=e^1=e.$$
Kontrola znaménka: pro $x>\frac\pi3$ je $2\cos x<1$ (logaritmus záporný) a $\pi-3x<0$, takže součin je kladný – exponent opravdu jde ke kladnému číslu.` },
  ],
  note: 'V ručně psaném řešení je chyba ve znaménku a uvedený výsledek je $1/e$. Správně je $e$ (ověřeno numericky: pro $x=\\pi/3\\pm10^{-8}$ vychází $2{,}71828\\ldots$).',
  graphs: [{
    title: 'Graf funkce v okolí $\\pi/3$, limita $e$',
    x: [0.5, 1.5], y: [0, 8],
    fns: [{ f: x => Math.pow(2 * cos(x), Math.sqrt(3) / (PI - 3 * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.E, label: 'L = e' }],
    points: [{ x: Math.PI / 3, y: Math.E, open: true }],
  }],
},
{
  id: 'zelina-sada5-9k', n: 11, cat: 'fce', level: 3,
  task: String.raw`Určete limitu:
$$\lim_{x\to1}\frac{4^{2^x}-16}{\sqrt{1-\cos(2\pi x)}}.$$`,
  answer: String.raw`Limita neexistuje: $\lim\limits_{x\to1_\pm}=\pm\dfrac{32\sqrt2\,\ln^2 2}{\pi}\approx\pm6{,}921$.`,
  hint: String.raw`$1-\cos(2\pi x)=2\sin^2(\pi x)$, takže jmenovatel je $\sqrt2\,|\sin(\pi x)|$ – absolutní hodnota rozliší limitu zprava a zleva.`,
  tags: ['jednostranné limity', 'známé limity', 'VOLSF', 'neexistence limity'],
  steps: [
    { t: 'Úprava jmenovatele', b: String.raw`Typ $\frac00$. Ze vzorce $1-\cos2t=2\sin^2t$:
$$\sqrt{1-\cos(2\pi x)}=\sqrt2\,|\sin(\pi x)|=\sqrt2\,\big|\sin(\pi(x-1))\big|,$$
neboť $\sin(\pi x)=-\sin(\pi x-\pi)$. Absolutní hodnota napovídá, že bude třeba počítat jednostranné limity.` },
    { t: 'Úprava čitatele', b: String.raw`$4^{2^x}-16=16\left(4^{2^x-2}-1\right)$ a $2^x-2=2\left(2^{x-1}-1\right)$. Tedy
$$4^{2^x}-16=16\cdot\frac{4^{2^x-2}-1}{2^x-2}\cdot2\cdot\frac{2^{x-1}-1}{x-1}\cdot(x-1).$$
Podle VOLSF a známé limity $\frac{a^t-1}{t}\to\ln a$: $\frac{4^{2^x-2}-1}{2^x-2}\to\ln4=2\ln2$ (vnitřní $t=2^x-2\to0$, $t\ne0$ pro $x\ne1$) a $\frac{2^{x-1}-1}{x-1}\to\ln2$.` },
    { t: 'Složení zlomku', b: String.raw`$$\frac{4^{2^x}-16}{\sqrt{1-\cos(2\pi x)}}=\frac{32}{\sqrt2\,\pi}\cdot\frac{4^{2^x-2}-1}{2^x-2}\cdot\frac{2^{x-1}-1}{x-1}\cdot\frac{\pi|x-1|}{|\sin(\pi(x-1))|}\cdot\frac{x-1}{|x-1|}.$$
Čtvrtý činitel $\to1$ (známá limita $\frac{\sin t}{t}\to1$, $t=\pi(x-1)$). Poslední činitel je $\operatorname{sgn}(x-1)$: zprava $=1$, zleva $=-1$.` },
    { t: 'Jednostranné limity a závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to1_\pm}\frac{4^{2^x}-16}{\sqrt{1-\cos(2\pi x)}}=\pm\frac{32}{\sqrt2\,\pi}\cdot2\ln2\cdot\ln2=\pm\frac{64\ln^22}{\sqrt2\,\pi}=\pm\frac{32\sqrt2\ln^22}{\pi}.$$
Jednostranné limity jsou různé, proto <b>limita v bodě $1$ neexistuje</b>.` },
  ],
  note: 'Ruční řešení (přes l\'Hospitala) uvádí $\\pm\\frac{16}{\\pi}\\sqrt2\\log^22$ a samo poznamenává, že Zelina má $\\pm\\frac{32}{\\pi}\\sqrt2\\log^22$. Správně je $\\pm\\frac{32\\sqrt2\\ln^22}{\\pi}\\approx\\pm6{,}921$ (ověřeno numericky), v ručním řešení se ztratil faktor 2 (derivace $2^x$ dává $2^x\\ln2$, $4^{2^x}$ dává $4^{2^x}\\ln4\\cdot2^x\\ln 2$, kde $\\ln4=2\\ln2$).',
  graphs: [{
    title: 'Graf funkce v okolí $1$: jednostranné limity $\\pm6{,}92$',
    x: [0.5, 1.5], y: [-15, 30],
    fns: [{ f: x => (Math.pow(4, Math.pow(2, x)) - 16) / sqrt(1 - cos(2 * PI * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 32 * Math.SQRT2 * Math.LN2 ** 2 / Math.PI, label: 'zprava' }, { y: -32 * Math.SQRT2 * Math.LN2 ** 2 / Math.PI, label: 'zleva' }],
    points: [{ x: 1, y: 32 * Math.SQRT2 * Math.LN2 ** 2 / Math.PI, open: true }, { x: 1, y: -32 * Math.SQRT2 * Math.LN2 ** 2 / Math.PI, open: true }],
  }],
},
{
  id: 'zelina-sada5-9l', n: 12, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to1}\left(\frac{x+\frac1x}{2}\right)^{\operatorname{cotg}^2(\pi x)}.$$`,
  answer: String.raw`$e^{\frac{1}{2\pi^2}}$`,
  hint: String.raw`Typ $1^\infty$. $\frac{x+1/x}{2}-1=\frac{(x-1)^2}{2x}$ a $\operatorname{cotg}$ je $\pi$-periodický, takže $\operatorname{cotg}(\pi x)=\operatorname{cotg}(\pi(x-1))$.`,
  tags: ['typ 1^∞', 'VOLSF', 'periodicita', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`Základ $\to1$, $\operatorname{cotg}^2(\pi x)\to+\infty$: typ $1^\infty$. Označme
$$u(x)=\frac{x+\frac1x}{2}-1=\frac{x^2-2x+1}{2x}=\frac{(x-1)^2}{2x},$$
pro $x>0$, $x\ne1$ je $u>0$. Výraz je $\exp\!\left(\frac{\ln(1+u)}{u}\cdot u\cdot\operatorname{cotg}^2(\pi x)\right)$.` },
    { t: 'Periodicita a známé limity', b: String.raw`Protože $\operatorname{cotg}$ má periodu $\pi$, je $\operatorname{cotg}(\pi x)=\operatorname{cotg}(\pi(x-1))=\dfrac{1}{\operatorname{tg}(\pi(x-1))}$. Tedy
$$u\cdot\operatorname{cotg}^2(\pi x)=\frac{1}{2x}\cdot\frac{(x-1)^2}{\operatorname{tg}^2(\pi(x-1))}=\frac{1}{2x\pi^2}\cdot\left(\frac{\pi(x-1)}{\operatorname{tg}(\pi(x-1))}\right)^{2}.$$
Podle VOLSF (vnější $\frac{t}{\operatorname{tg}t}\to1$, vnitřní $t=\pi(x-1)\ne0$) jde závorka k $1$, tedy $u\operatorname{cotg}^2(\pi x)\to\frac{1}{2\pi^2}$.` },
    { t: 'Závěr', b: String.raw`$\frac{\ln(1+u)}{u}\to1$ (VOLSF, $u\to0$, $u\ne0$). Proto
$$\lim_{x\to1}\left(\frac{x+\frac1x}{2}\right)^{\operatorname{cotg}^2(\pi x)}=e^{\frac{1}{2\pi^2}}\approx1{,}052.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí $1$, limita $e^{1/(2\\pi^2)}$',
    x: [0.55, 1.45], y: [0.98, 1.12],
    fns: [{ f: x => Math.pow((x + 1 / x) / 2, cotg(PI * x) ** 2), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(1 / (2 * Math.PI ** 2)), label: 'L ≈ 1,052' }],
    points: [{ x: 1, y: Math.exp(1 / (2 * Math.PI ** 2)), open: true }],
  }],
},
{
  id: 'zelina-sada5-9m', n: 13, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to+\infty}\left(\frac{2}{\pi}\operatorname{arctg} x\right)^{\frac{\pi}{x\cdot\operatorname{arccotg}^2 x}}.$$`,
  answer: String.raw`$e^{-2}$`,
  hint: String.raw`Typ $1^\infty$. Použijte $\operatorname{arctg}x+\operatorname{arccotg}x=\frac\pi2$ a pro $x>0$ $\operatorname{arccotg}x=\operatorname{arctg}\frac1x$.`,
  tags: ['typ 1^∞', 'VOLSF', 'cyklometrické funkce', 'limita v nekonečnu'],
  steps: [
    { t: 'Přepis', b: String.raw`$\frac2\pi\operatorname{arctg}x\to1$, $\operatorname{arccotg}x\to0^+$, takže exponent $\to+\infty$ (viz níže): typ $1^\infty$. Díky $\operatorname{arctg}x=\frac\pi2-\operatorname{arccotg}x$ je
$$u(x):=\frac2\pi\operatorname{arctg}x-1=-\frac2\pi\operatorname{arccotg}x\ (<0),$$
a výraz je $\exp\!\left(\frac{\ln(1+u)}{u}\cdot u\cdot\frac{\pi}{x\operatorname{arccotg}^2x}\right)$.` },
    { t: 'Zjednodušení', b: String.raw`$$u\cdot\frac{\pi}{x\operatorname{arccotg}^2x}=-\frac2\pi\operatorname{arccotg}x\cdot\frac{\pi}{x\operatorname{arccotg}^2x}=\frac{-2}{x\operatorname{arccotg}x}.$$` },
    { t: 'Limita x·arccotg x', b: String.raw`Pro $x>0$ je $\operatorname{arccotg}x=\operatorname{arctg}\frac1x$, tedy
$$\lim_{x\to+\infty}x\operatorname{arccotg}x=\lim_{x\to+\infty}\frac{\operatorname{arctg}\frac1x}{\frac1x}=1$$
podle VOLSF (vnější $\lim_{t\to0}\frac{\operatorname{arctg}t}{t}=1$, vnitřní $t=\frac1x\to0$, $t\ne0$). Proto exponent $\frac{\ln(1+u)}{u}\cdot\frac{-2}{x\operatorname{arccotg}x}\to1\cdot(-2)$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}\left(\frac{2}{\pi}\operatorname{arctg} x\right)^{\frac{\pi}{x\operatorname{arccotg}^2 x}}=e^{-2}\approx0{,}135.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro velká $x$, limita $e^{-2}$',
    x: [1, 40], y: [0, 0.2],
    fns: [{ f: x => Math.pow(2 / PI * arctg(x), PI / (x * arccotg(x) ** 2)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-2), label: 'L = e^{-2}' }],
  }],
},
{
  id: 'zelina-sada5-9n', n: 14, cat: 'fce', level: 3,
  task: String.raw`Určete limitu:
$$\lim_{x\to0}\frac{2^{\cos x}-2\cdot3^{\sin^2 x}}{\operatorname{arctg}\left(\operatorname{cotg}(x^2)\right)-\frac{\pi}{2}}.$$`,
  answer: String.raw`$\ln18$`,
  hint: String.raw`Pro $y\in(0,\pi)$ platí $\operatorname{arctg}(\operatorname{cotg}y)=\frac\pi2-y$, takže jmenovatel je přesně $-x^2$. V čitateli vytkněte $2$ a odečtěte/přičtěte $1$.`,
  tags: ['cyklometrické funkce', 'známé limity', 'VOLSF', 'a^x − 1'],
  steps: [
    { t: 'Jmenovatel', b: String.raw`Pro $y\in(0,\pi)$ je $\frac\pi2-y\in\left(-\frac\pi2,\frac\pi2\right)$ a $\operatorname{tg}\left(\frac\pi2-y\right)=\operatorname{cotg}y$. Protože $\operatorname{arctg}$ je inverzní k $\operatorname{tg}$ na $\left(-\frac\pi2,\frac\pi2\right)$, platí $\operatorname{arctg}(\operatorname{cotg}y)=\frac\pi2-y$. Pro $0<|x|<\sqrt\pi$ je $x^2\in(0,\pi)$, a tedy
$$\operatorname{arctg}\left(\operatorname{cotg}(x^2)\right)-\frac\pi2=-x^2.$$` },
    { t: 'Čitatel', b: String.raw`$$2^{\cos x}-2\cdot3^{\sin^2x}=2\left(2^{\cos x-1}-1\right)-2\left(3^{\sin^2x}-1\right).$$
Celý zlomek je tedy
$$\frac{2^{\cos x}-2\cdot3^{\sin^2 x}}{-x^2}=-2\,\frac{2^{\cos x-1}-1}{\cos x-1}\cdot\frac{\cos x-1}{x^2}+2\,\frac{3^{\sin^2x}-1}{\sin^2x}\cdot\frac{\sin^2x}{x^2}.$$
(Na $P(0,\pi)$ je $\cos x-1\ne0$ a $\sin^2x\ne0$.)` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$\frac{2^{t}-1}{t}\to\ln2$ pro $t=\cos x-1\to0$ a $\frac{3^{s}-1}{s}\to\ln3$ pro $s=\sin^2x\to0$ (VOLSF + známá limita $\frac{a^t-1}{t}\to\ln a$);</li>
<li>$\frac{\cos x-1}{x^2}\to-\frac12$, $\ \frac{\sin^2x}{x^2}\to1$.</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to0}\frac{2^{\cos x}-2\cdot3^{\sin^2 x}}{\operatorname{arctg}\left(\operatorname{cotg}(x^2)\right)-\frac{\pi}{2}}=-2\ln2\cdot\left(-\tfrac12\right)+2\ln3=\ln2+\ln9=\ln18\approx2{,}890.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly, limita $\\ln18$',
    x: [-1.5, 1.5], y: [2, 3.2],
    fns: [{ f: x => (Math.pow(2, cos(x)) - 2 * Math.pow(3, sin(x) ** 2)) / (arctg(cotg(x * x)) - PI / 2), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.log(18), label: 'L = ln 18' }],
    points: [{ x: 0, y: Math.log(18), open: true }],
  }],
},
{
  id: 'zelina-sada5-9o', n: 15, cat: 'fce', level: 2,
  task: String.raw`Určete limitu (kde $\log$ značí přirozený logaritmus):
$$\lim_{x\to0_+}\left(\left(\operatorname{tg} x\right)^{\sin x}\right)^{\frac{1}{\arcsin x\cdot\log x}}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`Celý výraz je $\exp\!\left(\frac{\sin x}{\arcsin x}\cdot\frac{\ln\operatorname{tg}x}{\ln x}\right)$; ve druhém zlomku napište $\ln\operatorname{tg}x=\ln x+\ln\frac{\operatorname{tg}x}{x}$.`,
  tags: ['exponenciála', 'známé limity', 'logaritmus'],
  steps: [
    { t: 'Přepis', b: String.raw`Pro $x\in(0,1)$ je $\operatorname{tg}x>0$ a
$$\left(\left(\operatorname{tg} x\right)^{\sin x}\right)^{\frac{1}{\arcsin x\ln x}}=\exp\!\left(\frac{\sin x\,\ln\operatorname{tg}x}{\arcsin x\,\ln x}\right)=\exp\!\left(\frac{\sin x}{\arcsin x}\cdot\frac{\ln\operatorname{tg}x}{\ln x}\right).$$` },
    { t: 'První činitel', b: String.raw`$\dfrac{\sin x}{\arcsin x}=\dfrac{\sin x}{x}\cdot\dfrac{x}{\arcsin x}\to1\cdot1=1$ (známé limity).` },
    { t: 'Druhý činitel', b: String.raw`$\ln\operatorname{tg}x=\ln\left(x\cdot\frac{\operatorname{tg}x}{x}\right)=\ln x+\ln\frac{\operatorname{tg}x}{x}$, tedy
$$\frac{\ln\operatorname{tg}x}{\ln x}=1+\frac{\ln\frac{\operatorname{tg}x}{x}}{\ln x}.$$
Čitatel zlomku $\to\ln1=0$ (spojitost $\ln$ v bodě $1$ a $\frac{\operatorname{tg}x}{x}\to1$), jmenovatel $\ln x\to-\infty$, takže zlomek $\to0$ a druhý činitel $\to1$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot1=1$, spojitost $\exp$:
$$\lim_{x\to0_+}\left(\left(\operatorname{tg} x\right)^{\sin x}\right)^{\frac{1}{\arcsin x\,\ln x}}=e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce na $(0;0{,}95)$, limita $e$',
    x: [0, 0.95], y: [0, 4],
    fns: [{ f: x => Math.exp(sin(x) * ln(tg(x)) / (arcsin(x) * ln(x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.E, label: 'L = e' }],
    points: [{ x: 0, y: Math.E, open: true }],
  }],
},
{
  id: 'zelina-sada5-9p', n: 16, cat: 'fce', level: 3,
  task: String.raw`Určete limitu:
$$\lim_{x\to0}\frac{\arcsin x-\sin x}{e^x-x-\cos x-x^2}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Čitatel i jmenovatel se chovají jako násobek $x^3$. Použijte Taylorovy rozvoje do řádu $3$ (nebo třikrát l'Hospitalovo pravidlo).`,
  tags: ['Taylorův polynom', "l'Hospitalovo pravidlo", 'typ 0/0'],
  steps: [
    { t: 'Typ limity', b: String.raw`Čitatel $\to0-0=0$, jmenovatel $\to1-0-1-0=0$: typ $\frac00$. Známé limity zde přímo nestačí, protože členy řádu $x$ a $x^2$ se navzájem vyruší – potřebujeme znát chování až do řádu $x^3$.` },
    { t: 'Taylorovy rozvoje v nule', b: String.raw`$$\arcsin x=x+\frac{x^3}{6}+o(x^3),\qquad \sin x=x-\frac{x^3}{6}+o(x^3),$$
$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3),\qquad \cos x=1-\frac{x^2}{2}+o(x^3).$$` },
    { t: 'Dosazení', b: String.raw`Čitatel: $\arcsin x-\sin x=\frac{x^3}{6}+\frac{x^3}{6}+o(x^3)=\frac{x^3}{3}+o(x^3)$.<br>
Jmenovatel: $e^x-x-\cos x-x^2=\left(1+x+\frac{x^2}{2}+\frac{x^3}{6}\right)-x-\left(1-\frac{x^2}{2}\right)-x^2+o(x^3)=\frac{x^3}{6}+o(x^3)$.<br>
Po vydělení $x^3$:
$$\frac{\arcsin x-\sin x}{e^x-x-\cos x-x^2}=\frac{\frac13+\frac{o(x^3)}{x^3}}{\frac16+\frac{o(x^3)}{x^3}}\to\frac{1/3}{1/6}=2.$$` },
    { t: "Alternativa: l'Hospitalovo pravidlo", b: String.raw`Po třech použitích (vždy typ $\frac00$, derivace jmenovatele je na prstencovém okolí nenulová): třetí derivace čitatele v $0$ je $(\arcsin)'''(0)-(\sin)'''(0)=1-(-1)=2$, třetí derivace jmenovatele $e^x-\sin x\big|_{x=0}=1$. Výsledek opět $\frac21=2$.` },
  ],
  note: 'V ručně psaném řešení tento příklad vyřešen není („nevím“). Výsledek $2$ je ověřen symbolicky (sympy) i numericky.',
  graphs: [{
    title: 'Graf funkce v okolí nuly, limita $2$',
    x: [-1, 1], y: [0, 5],
    fns: [{ f: x => (arcsin(x) - sin(x)) / (exp(x) - x - cos(x) - x * x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 2, label: 'L = 2' }],
    points: [{ x: 0, y: 2, open: true }],
  }],
},
{
  id: 'zelina-sada5-9q', n: 17, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to0_+}\left(1-\sqrt{\arcsin x}\right)^{\frac{1}{\sqrt[4]{1-\cos x}}}.$$`,
  answer: String.raw`$e^{-\sqrt[4]{2}}$`,
  hint: String.raw`Typ $1^\infty$. Logaritmus se chová jako $-\sqrt{\arcsin x}\approx-\sqrt x$ a $\sqrt[4]{1-\cos x}\approx\sqrt[4]{x^2/2}=\sqrt x/\sqrt[4]2$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`Pro malé $x>0$ je $0<\sqrt{\arcsin x}<1$, základ $\to1$ a exponent $\to+\infty$: typ $1^\infty$. Označme $v=\sqrt{\arcsin x}$ ($v\to0^+$, $v\ne0$). Pak
$$\left(1-v\right)^{\frac{1}{\sqrt[4]{1-\cos x}}}=\exp\!\left(\frac{\ln(1-v)}{-v}\cdot\frac{-v}{\sqrt[4]{1-\cos x}}\right).$$` },
    { t: 'Rozklad', b: String.raw`$$\frac{v}{\sqrt[4]{1-\cos x}}=\frac{\sqrt{\arcsin x}}{\sqrt x}\cdot\frac{\sqrt x}{\sqrt[4]{1-\cos x}}=\sqrt{\frac{\arcsin x}{x}}\cdot\sqrt[4]{\frac{x^2}{1-\cos x}}.$$
<ul>
<li>$\frac{\arcsin x}{x}\to1$, $\ \frac{x^2}{1-\cos x}\to2$ (známé limity) a odmocniny jsou spojité, tedy zlomek $\to1\cdot\sqrt[4]2$;</li>
<li>$\frac{\ln(1-v)}{-v}\to1$ podle VOLSF (vnější $\frac{\ln(1+t)}{t}\to1$, $t=-v\ne0$).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot(-1)\cdot\sqrt[4]2=-\sqrt[4]2$, tedy
$$\lim_{x\to0_+}\left(1-\sqrt{\arcsin x}\right)^{\frac{1}{\sqrt[4]{1-\cos x}}}=e^{-\sqrt[4]{2}}\approx0{,}304.$$` },
  ],
  graphs: [{
    title: 'Graf funkce na $(0;0{,}8)$, limita $e^{-\\sqrt[4]2}$',
    x: [0, 0.8], y: [0, 0.4],
    fns: [{ f: x => Math.pow(1 - sqrt(arcsin(x)), 1 / Math.pow(1 - cos(x), 0.25)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-Math.pow(2, 0.25)), label: 'L ≈ 0,304' }],
    points: [{ x: 0, y: Math.exp(-Math.pow(2, 0.25)), open: true }],
  }],
},
{
  id: 'zelina-sada5-9r', n: 18, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to0_+}\frac{\sqrt[3]{x^3\cos x}-x}{x\cdot\cos\left(\operatorname{arctg}\left(\frac{1}{x^2}\right)\right)}.$$`,
  answer: String.raw`$-\dfrac16$`,
  hint: String.raw`Použijte $\cos(\operatorname{arctg}t)=\frac{1}{\sqrt{1+t^2}}$; v čitateli vytkněte $x$.`,
  tags: ['cyklometrické funkce', 'známé limity', 'VOLSF'],
  steps: [
    { t: 'Jmenovatel', b: String.raw`Pro každé $t\in\mathbb R$ je $\alpha=\operatorname{arctg}t\in\left(-\frac\pi2,\frac\pi2\right)$, kde $\cos\alpha>0$, a z $1+\operatorname{tg}^2\alpha=\frac{1}{\cos^2\alpha}$ plyne $\cos(\operatorname{arctg}t)=\frac{1}{\sqrt{1+t^2}}$. Pro $t=\frac1{x^2}$:
$$x\cos\left(\operatorname{arctg}\tfrac{1}{x^2}\right)=\frac{x}{\sqrt{1+x^{-4}}}=\frac{x^3}{\sqrt{x^4+1}}.$$` },
    { t: 'Čitatel', b: String.raw`$\sqrt[3]{x^3\cos x}-x=x\left(\sqrt[3]{\cos x}-1\right)$. Celý zlomek je tedy
$$\frac{x\left(\sqrt[3]{\cos x}-1\right)\sqrt{x^4+1}}{x^3}=\frac{\sqrt[3]{1+y}-1}{y}\cdot\frac{\cos x-1}{x^2}\cdot\sqrt{x^4+1},\qquad y=\cos x-1.$$` },
    { t: 'Dílčí limity a závěr', b: String.raw`<ul>
<li>$\frac{\sqrt[3]{1+y}-1}{y}\to\frac13$ podle VOLSF ($y=\cos x-1\to0$, $y\ne0$ na $P(0,2\pi)$);</li>
<li>$\frac{\cos x-1}{x^2}\to-\frac12$; $\ \sqrt{x^4+1}\to1$.</li>
</ul>
$$\lim_{x\to0_+}\frac{\sqrt[3]{x^3\cos x}-x}{x\cos\left(\operatorname{arctg}\frac{1}{x^2}\right)}=\frac13\cdot\left(-\frac12\right)\cdot1=-\frac16.$$
Kontrola znaménka: pro malé $x>0$ je $\sqrt[3]{\cos x}<1$, čitatel je záporný a jmenovatel kladný.` },
  ],
  note: 'Ruční řešení uvádí $\\frac16$ (chyba ve znaménku). Správně je $-\\frac16$ – čitatel je pro malá $x>0$ záporný, jmenovatel kladný; ověřeno numericky.',
  graphs: [{
    title: 'Graf funkce na $(0;1{,}5)$, limita $-1/6$',
    x: [0, 1.5], y: [-0.7, 0.1],
    fns: [{ f: x => (cbrt(x ** 3 * cos(x)) - x) / (x * cos(arctg(1 / (x * x)))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -1 / 6, label: 'L = −1/6' }],
    points: [{ x: 0, y: -1 / 6, open: true }],
  }],
},
{
  id: 'zelina-sada5-9s', n: 19, cat: 'fce', level: 2,
  task: String.raw`Určete limitu:
$$\lim_{x\to+\infty}\left(\cos\frac1x-\sin\frac{1}{x^2}\right)^{\frac{1}{\sqrt{x^2+\operatorname{arccotg} x}-x}}.$$`,
  answer: String.raw`$e^{-3}$`,
  hint: String.raw`Typ $1^\infty$. Základ minus jedna se chová jako $-\frac{3}{2x^2}$; rozdíl odmocnin v exponentu rozšiřte součtem a použijte $x\operatorname{arccotg}x\to1$.`,
  tags: ['typ 1^∞', 'VOLSF', 'rozšíření odmocnin', 'limita v nekonečnu'],
  steps: [
    { t: 'Přepis', b: String.raw`Základ $\to\cos0-\sin0=1$, jmenovatel exponentu $\to0^+$ (viz níže): typ $1^\infty$. Označme
$$u(x)=\left(\cos\tfrac1x-1\right)-\sin\tfrac1{x^2}.$$
Pro $x>1$ jsou oba sčítance záporné, tedy $u<0$, $u\ne0$. Exponent rozšíříme:
$$\frac{1}{\sqrt{x^2+\operatorname{arccotg}x}-x}=\frac{\sqrt{x^2+\operatorname{arccotg}x}+x}{\operatorname{arccotg}x}.$$
Výraz je $\exp\!\left(\frac{\ln(1+u)}{u}\cdot x^2u\cdot\frac{\sqrt{x^2+\operatorname{arccotg}x}+x}{x^2\operatorname{arccotg}x}\right)$.` },
    { t: 'Limita x²·u', b: String.raw`Se substitucí $t=\frac1x\to0^+$ (VOLSF):
$$x^2u=\frac{\cos\frac1x-1}{\frac1{x^2}}-\frac{\sin\frac1{x^2}}{\frac1{x^2}}\to-\frac12-1=-\frac32.$$
(Známé limity $\frac{\cos t-1}{t^2}\to-\frac12$, $\frac{\sin s}{s}\to1$.)` },
    { t: 'Limita zbylého zlomku', b: String.raw`$$\frac{\sqrt{x^2+\operatorname{arccotg}x}+x}{x^2\operatorname{arccotg}x}=\frac{\sqrt{1+\frac{\operatorname{arccotg}x}{x^2}}+1}{x\operatorname{arccotg}x}\to\frac{1+1}{1}=2,$$
neboť $\operatorname{arccotg}x\to0$ a $x\operatorname{arccotg}x=\frac{\operatorname{arctg}(1/x)}{1/x}\to1$ (pro $x>0$ je $\operatorname{arccotg}x=\operatorname{arctg}\frac1x$; VOLSF).` },
    { t: 'Závěr', b: String.raw`$\frac{\ln(1+u)}{u}\to1$ (VOLSF), exponent $\to1\cdot\left(-\frac32\right)\cdot2=-3$:
$$\lim_{x\to+\infty}\left(\cos\frac1x-\sin\frac{1}{x^2}\right)^{\frac{1}{\sqrt{x^2+\operatorname{arccotg} x}-x}}=e^{-3}\approx0{,}0498.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro velká $x$, limita $e^{-3}$',
    x: [2, 40], y: [0, 0.07],
    fns: [{ f: x => Math.pow(cos(1 / x) - sin(1 / (x * x)), 1 / (sqrt(x * x + arccotg(x)) - x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-3), label: 'L = e^{-3}' }],
  }],
},
{
  id: 'zelina-sada5-9t', n: 20, cat: 'fce', level: 3,
  task: String.raw`Určete limitu (kde $\log$ značí přirozený logaritmus):
$$\lim_{x\to1}\left(\log x-\cos(\pi\sqrt x)\right)^{\frac{1}{\operatorname{arctg} x-\operatorname{arccotg} x}}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`Typ $1^\infty$. Jmenovatel exponentu je $2\left(\operatorname{arctg}x-\frac\pi4\right)$; ukažte, že základ minus jedna i jmenovatel se chovají jako $x-1$.`,
  tags: ['typ 1^∞', 'VOLSF', 'cyklometrické funkce', "l'Hospitalovo pravidlo"],
  steps: [
    { t: 'Přepis', b: String.raw`Základ $\to\ln1-\cos\pi=0+1=1$; $\operatorname{arctg}x-\operatorname{arccotg}x=2\operatorname{arctg}x-\frac\pi2\to0$: typ $1^\infty$. Označme
$$u(x)=\ln x-\cos(\pi\sqrt x)-1,\qquad d(x)=\operatorname{arctg}x-\operatorname{arccotg}x=2\left(\operatorname{arctg}x-\tfrac\pi4\right).$$
Výraz je $\exp\!\left(\frac{\ln(1+u)}{u}\cdot\frac{u}{d}\right)$; ukážeme $\frac{u}{x-1}\to1$ a $\frac{d}{x-1}\to1$.` },
    { t: 'Základ: u/(x−1)', b: String.raw`Protože $\cos\theta=-\cos(\theta-\pi)$, je $-\cos(\pi\sqrt x)-1=-\left(1-\cos w\right)$ s $w=\pi(\sqrt x-1)$. Tedy
$$\frac{u}{x-1}=\frac{\ln x}{x-1}-\frac{1-\cos w}{w^2}\cdot\frac{\pi^2(\sqrt x-1)^2}{x-1}=\frac{\ln x}{x-1}-\frac{1-\cos w}{w^2}\cdot\pi^2\frac{\sqrt x-1}{\sqrt x+1}.$$
$\frac{\ln x}{x-1}\to1$ (známá limita), $\frac{1-\cos w}{w^2}\to\frac12$ (VOLSF, $w\to0$, $w\ne0$ pro $x\ne1$) a $\frac{\sqrt x-1}{\sqrt x+1}\to0$. Tedy $\frac{u}{x-1}\to1$; speciálně $u\ne0$ na nějakém prstencovém okolí $1$.` },
    { t: 'Jmenovatel: d/(x−1)', b: String.raw`Pro $x>0$ platí $\operatorname{arctg}x-\operatorname{arctg}1=\operatorname{arctg}\frac{x-1}{1+x}$ (vzorec pro rozdíl arkustangent, $ab>-1$). S $z=\frac{x-1}{x+1}\to0$, $z\ne0$:
$$\frac{d}{x-1}=2\cdot\frac{\operatorname{arctg}z}{z}\cdot\frac{1}{x+1}\to2\cdot1\cdot\frac12=1.$$
(Alternativně l'Hospitalem, jak je v ručním řešení: $\frac{(\ln x-\cos\pi\sqrt x-1)'}{(2\operatorname{arctg}x-\frac\pi2)'}=\frac{\frac1x+\sin(\pi\sqrt x)\frac{\pi}{2\sqrt x}}{\frac{2}{1+x^2}}\to\frac{1+0}{1}=1$.)` },
    { t: 'Závěr', b: String.raw`$\frac ud=\frac{u/(x-1)}{d/(x-1)}\to1$, $\frac{\ln(1+u)}{u}\to1$ (VOLSF), tedy exponent $\to1$ a
$$\lim_{x\to1}\left(\ln x-\cos(\pi\sqrt x)\right)^{\frac{1}{\operatorname{arctg} x-\operatorname{arccotg} x}}=e.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí $1$, limita $e$',
    x: [0.7, 1.5], y: [0, 7],
    fns: [{ f: x => Math.pow(ln(x) - cos(PI * sqrt(x)), 1 / (arctg(x) - arccotg(x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.E, label: 'L = e' }],
    points: [{ x: 1, y: Math.E, open: true }],
  }],
},
{
  id: 'zelina-sada5-9u', n: 21, cat: 'fce', level: 3,
  task: String.raw`Určete limitu (kde $\log$ značí přirozený logaritmus):
$$\lim_{x\to0_+}\frac{\cos\left(\log(x^3+x)\right)-\cos\left(\log(2x^3+x)\right)}{\sqrt{\arcsin x}\,\operatorname{arctg}(\sin x)}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rozdíl kosinů převeďte na součin sinů; jeden sinus je omezený (jeho argument jde k $-\infty$), druhý je malý řádu $x^2$. Pak dva strážníci.`,
  tags: ['dva strážníci', 'omezená krát nulová', 'součtové vzorce', 'známé limity'],
  steps: [
    { t: 'Rozdíl kosinů', b: String.raw`Označme $A=\ln(x^3+x)$, $B=\ln(2x^3+x)$. Obě jdou k $-\infty$, takže $\cos A$ ani $\cos B$ limitu nemají – nelze počítat po částech. Použijeme
$$\cos A-\cos B=-2\sin\frac{A+B}{2}\,\sin\frac{A-B}{2},\qquad A-B=\ln\frac{x^3+x}{2x^3+x}=\ln\frac{1+x^2}{1+2x^2}.$$
Protože $|\sin t|\le1$ a $|\sin t|\le|t|$, je
$$\left|\cos A-\cos B\right|\le2\cdot1\cdot\frac{|A-B|}{2}=\left|\ln\frac{1+x^2}{1+2x^2}\right|.$$` },
    { t: 'Odhad – horní strážník', b: String.raw`Jmenovatel je pro $x\in(0,1)$ kladný. Tedy
$$0\le\left|f(x)\right|\le g(x):=\frac{\left|\ln\left(1-\frac{x^2}{1+2x^2}\right)\right|}{\sqrt{\arcsin x}\,\operatorname{arctg}(\sin x)}.$$
(Použili jsme $\frac{1+x^2}{1+2x^2}=1-\frac{x^2}{1+2x^2}$.)` },
    { t: 'Limita horního strážníka', b: String.raw`Označme $t=-\frac{x^2}{1+2x^2}\to0$, $t\ne0$. Pak
$$g(x)=\left|\frac{\ln(1+t)}{t}\right|\cdot\frac{x^2}{1+2x^2}\cdot\frac{1}{\sqrt{\frac{\arcsin x}{x}}\sqrt x\cdot\frac{\operatorname{arctg}(\sin x)}{\sin x}\cdot\frac{\sin x}{x}\cdot x}
=\left|\frac{\ln(1+t)}{t}\right|\cdot\frac{1}{1+2x^2}\cdot\frac{\sqrt x}{\sqrt{\frac{\arcsin x}{x}}\cdot\frac{\operatorname{arctg}(\sin x)}{\sin x}\cdot\frac{\sin x}{x}}.$$
Všechny zlomky jdou k $1$ (známé limity, VOLSF) a $\sqrt x\to0$, tedy $g(x)\to1\cdot1\cdot\frac{0}{1}=0$.` },
    { t: 'Závěr – dva strážníci', b: String.raw`Z $0\le|f(x)|\le g(x)$ a $g(x)\to0$ plyne podle <b>věty o dvou strážnících</b> $|f(x)|\to0$, a tedy
$$\lim_{x\to0_+}\frac{\cos\left(\ln(x^3+x)\right)-\cos\left(\ln(2x^3+x)\right)}{\sqrt{\arcsin x}\,\operatorname{arctg}(\sin x)}=0.$$
(V ručním řešení je stejný závěr získán větou „omezená krát jdoucí k nule“: výraz je $\sqrt x\cdot(\text{omezená funkce})$.)` },
  ],
  graphs: [{
    title: 'Graf funkce na $(0;0{,}3)$ – osciluje, ale amplituda klesá jako $\\sqrt x$',
    x: [0, 0.3], y: [-0.5, 0.3],
    fns: [
      { f: x => (cos(ln(x ** 3 + x)) - cos(ln(2 * x ** 3 + x))) / (sqrt(arcsin(x)) * arctg(sin(x))), label: '$f(x)$', plain: 'f' },
      { f: x => sqrt(x), label: '$\\pm\\sqrt x$', plain: '±√x', dash: true, color: 1 },
      { f: x => -sqrt(x), label: '', plain: '−√x', dash: true, color: 1 },
    ],
    hlines: [{ y: 0, label: 'L = 0' }],
    points: [{ x: 0, y: 0, open: true }],
  }],
},
]);
