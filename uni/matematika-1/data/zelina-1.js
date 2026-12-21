addSource({
  id: 'zelina-1',
  name: 'Zelina – řešené limity (sada 1)',
  lecturer: 'sbírka',
  year: '—',
  file: 'resene_limity_zelina_1.pdf',
}, [
{
  id: 'zelina-1-1', n: 1, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}a_n,\quad\text{kde } a_1=\sin(\pi/3),\ a_{n+1}=\sin a_n.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rekurentní posloupnost: ukažte, že je kladná a klesající (protože $\sin t< t$ pro $t>0$), tedy konverguje. Limita pak musí splňovat $L=\sin L$.`,
  tags: ['rekurentní posloupnost', 'monotonie', 'omezenost', 'spojitost'],
  steps: [
    { t: 'Omezenost', b: String.raw`Indukcí ukážeme $0< a_n\le\frac{\sqrt3}{2}<\frac{\pi}{2}$.
Pro $n=1$ platí $a_1=\frac{\sqrt3}2$. Je-li $a_n\in\left(0,\frac{\sqrt3}{2}\right]\subset\left(0,\frac\pi2\right)$, pak $a_{n+1}=\sin a_n\in(0,1)$ a navíc $\sin a_n< a_n\le\frac{\sqrt3}2$. Tedy $0< a_{n+1}\le\frac{\sqrt3}{2}$.` },
    { t: 'Monotonie', b: String.raw`Pro každé $t>0$ platí $\sin t< t$. Protože $a_n>0$, je
$$a_{n+1}=\sin a_n< a_n,$$
posloupnost je <b>ostře klesající</b>.` },
    { t: 'Existence limity', b: String.raw`Posloupnost je klesající a zdola omezená nulou, proto má vlastní limitu $L\in\left[0,\frac{\sqrt3}2\right]$.` },
    { t: 'Výpočet limity', b: String.raw`Přejdeme k limitě v rovnosti $a_{n+1}=\sin a_n$. Vlevo je vybraná posloupnost, tedy $a_{n+1}\to L$; vpravo díky spojitosti funkce $\sin$ (Heine) $\sin a_n\to\sin L$. Proto
$$L=\sin L.$$
Funkce $h(t)=t-\sin t$ má $h(0)=0$ a $h'(t)=1-\cos t>0$ na $\left(0,\frac\pi2\right]$, takže na $\left(0,\frac{\sqrt3}{2}\right]$ je $h>0$. Jediné řešení v $\left[0,\frac{\sqrt3}2\right]$ je $L=0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=0.$$
(Konvergence je pomalá, lze ukázat $a_n\approx\sqrt{3/n}$.)` },
  ],
  graphs: [{
    title: 'Členy $a_{n+1}=\\sin a_n$ a limita $0$',
    x: [0, 61], y: [0, 0.95],
    seq: { a: n => { let a = Math.sin(Math.PI / 3); for (let i = 1; i < n; i++) a = Math.sin(a); return a; }, from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  id: 'zelina-1-2', n: 2, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{2\sqrt{1+x}-3\sqrt[3]{1+x}+\cos x}{x^2}.$$`,
  answer: String.raw`$-\dfrac{5}{12}$`,
  hint: String.raw`Typ $\frac00$. Buď dvakrát l'Hospitalovo pravidlo, nebo Taylorovy rozvoje $\sqrt{1+x}$, $\sqrt[3]{1+x}$ a $\cos x$ do řádu $x^2$.`,
  tags: ['l\'Hospitalovo pravidlo', 'Taylorův polynom', 'typ 0/0'],
  steps: [
    { t: 'Typ limity', b: String.raw`Čitatel v $0$: $2-3+1=0$, jmenovatel $0$. Jde o typ $\frac00$. Funkce čitatele i jmenovatele mají na okolí nuly derivace všech řádů.` },
    { t: 'První l\'Hospital', b: String.raw`
$$\frac{\left(2\sqrt{1+x}-3\sqrt[3]{1+x}+\cos x\right)'}{(x^2)'}=\frac{(1+x)^{-1/2}-(1+x)^{-2/3}-\sin x}{2x}.$$
Čitatel v $0$ je $1-1-0=0$, jmenovatel $0$ – opět typ $\frac00$.` },
    { t: 'Druhý l\'Hospital', b: String.raw`
$$\lim_{x\to0}\frac{-\frac12(1+x)^{-3/2}+\frac23(1+x)^{-5/3}-\cos x}{2}=\frac{-\frac12+\frac23-1}{2}=\frac{-\frac56}{2}=-\frac5{12}.$$
Tato limita existuje (výraz je spojitý v $0$), proto podle l'Hospitalova pravidla existuje i předchozí limita a je rovna $-\frac5{12}$; totéž pak platí pro původní limitu.` },
    { t: 'Kontrola Taylorem', b: String.raw`$\sqrt{1+x}=1+\frac x2-\frac{x^2}8+o(x^2)$, $\sqrt[3]{1+x}=1+\frac x3-\frac{x^2}9+o(x^2)$, $\cos x=1-\frac{x^2}2+o(x^2)$. Čitatel:
$$2+x-\tfrac{x^2}{4}-3-x+\tfrac{x^2}{3}+1-\tfrac{x^2}{2}+o(x^2)=-\tfrac{5}{12}x^2+o(x^2).$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0}\frac{2\sqrt{1+x}-3\sqrt[3]{1+x}+\cos x}{x^2}=-\frac5{12}.$$` },
  ],
  graphs: [{
    title: 'Graf výrazu v okolí nuly',
    x: [-0.9, 1.5], y: [-0.6, 0],
    fns: [{ f: x => (2 * sqrt(1 + x) - 3 * cbrt(1 + x) + cos(x)) / (x * x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -5 / 12, label: 'L = −5/12' }],
    points: [{ x: 0, y: -5 / 12, open: true }],
  }],
},
{
  id: 'zelina-1-3', n: 3, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\frac{1^x+2^x+3^x}{3}\right)^{1/x}.$$`,
  answer: String.raw`$\sqrt[3]{6}$`,
  hint: String.raw`Typ $1^\infty$: přepište na $e^{\frac1x\log g(x)}$ a použijte $\frac{\log y}{y-1}\to1$ a $\frac{a^x-1}{x}\to\log a$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis', b: String.raw`Označme $g(x)=\frac{1+2^x+3^x}{3}>0$. Pak
$$\left(g(x)\right)^{1/x}=\exp\left(\frac{\log g(x)}{x}\right),$$
$g(x)\to1$, exponent je typu $\frac00$ – jde o typ $1^\infty$.` },
    { t: 'Rozklad exponentu', b: String.raw`Pro $x\ne0$ (kde $g(x)\ne1$):
$$\frac{\log g(x)}{x}=\frac{\log g(x)}{g(x)-1}\cdot\frac{g(x)-1}{x},\qquad \frac{g(x)-1}{x}=\frac13\left(\frac{2^x-1}{x}+\frac{3^x-1}{x}\right).$$` },
    { t: 'VOLSF pro logaritmus', b: String.raw`Vnější funkce $f(y)=\frac{\log y}{y-1}$, $\lim_{y\to1}f(y)=1$; vnitřní $g(x)\to1$. Podmínka (P): funkce $2^x,3^x$ jsou rostoucí, takže pro $x>0$ je $g(x)>1$ a pro $x<0$ je $g(x)<1$; na $P(0,\delta)$ je tedy $g(x)\ne1$. Podle VOLSF $\frac{\log g(x)}{g(x)-1}\to1$.` },
    { t: 'Známé limity', b: String.raw`$\frac{a^x-1}{x}=\log a\cdot\frac{e^{x\log a}-1}{x\log a}\to\log a$ (VOLSF se známou limitou $\frac{e^z-1}{z}\to1$). Tedy
$$\frac{g(x)-1}{x}\to\frac{\log2+\log3}{3}=\frac{\log6}{3}.$$` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot\frac{\log 6}{3}$ a díky spojitosti $\exp$:
$$\lim_{x\to0}\left(\frac{1^x+2^x+3^x}{3}\right)^{1/x}=e^{\frac13\log6}=\sqrt[3]{6}.$$` },
  ],
  graphs: [{
    title: 'Graf $\\left(\\frac{1+2^x+3^x}{3}\\right)^{1/x}$',
    x: [-2, 2], y: [1, 2.5],
    fns: [{ f: x => Math.pow((1 + Math.pow(2, x) + Math.pow(3, x)) / 3, 1 / x), label: '$g(x)^{1/x}$', plain: 'f' }],
    hlines: [{ y: Math.cbrt(6), label: '∛6' }],
    points: [{ x: 0, y: Math.cbrt(6), open: true }],
  }],
},
{
  id: 'zelina-1-4', n: 4, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\left(\frac{1+\operatorname{tg}x}{1+\sin x}\right)^{1/x^3}.$$`,
  answer: String.raw`$\sqrt{e}$`,
  hint: String.raw`Typ $1^\infty$. Po odečtení jedničky dostanete $\frac{\operatorname{tg}x-\sin x}{1+\sin x}=\frac{\sin x(1-\cos x)}{\cos x(1+\sin x)}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`Označme $g(x)=\frac{1+\operatorname{tg}x}{1+\sin x}$. Pro $x\in(0,\frac\pi2)$ je $g(x)>0$ a
$$g(x)^{1/x^3}=\exp\left(\frac{\log g(x)}{x^3}\right).$$
$g(x)\to1$, exponent je typu $\frac00$.` },
    { t: 'Rozklad exponentu', b: String.raw`
$$\frac{\log g(x)}{x^3}=\frac{\log g(x)}{g(x)-1}\cdot\frac{g(x)-1}{x^3},\qquad g(x)-1=\frac{\operatorname{tg}x-\sin x}{1+\sin x}=\frac{\sin x\,(1-\cos x)}{\cos x\,(1+\sin x)}.$$` },
    { t: 'VOLSF', b: String.raw`Na $(0,\frac\pi2)$ je $\operatorname{tg}x>\sin x$ (protože $0<\cos x<1$), tedy $g(x)>1$, $g(x)\ne1$. Podle VOLSF s vnější $\lim_{y\to1}\frac{\log y}{y-1}=1$ je $\frac{\log g(x)}{g(x)-1}\to1$.` },
    { t: 'Známé limity', b: String.raw`
$$\frac{g(x)-1}{x^3}=\frac{\sin x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac{1}{\cos x\,(1+\sin x)}\to1\cdot\frac12\cdot1=\frac12.$$` },
    { t: 'Závěr', b: String.raw`Exponent $\to\frac12$, ze spojitosti $\exp$:
$$\lim_{x\to0+}\left(\frac{1+\operatorname{tg}x}{1+\sin x}\right)^{1/x^3}=e^{1/2}=\sqrt e.$$` },
  ],
  graphs: [{
    title: 'Graf $\\left(\\frac{1+\\operatorname{tg}x}{1+\\sin x}\\right)^{1/x^3}$ pro $x>0$',
    x: [0, 1.2], y: [1, 2],
    fns: [{ f: x => x > 0 ? Math.pow((1 + tg(x)) / (1 + sin(x)), 1 / (x * x * x)) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.sqrt(Math.E), label: '√e' }],
    points: [{ x: 0, y: Math.sqrt(Math.E), open: true }],
  }],
},
{
  id: 'zelina-1-5', n: 5, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\sqrt{\log\left(1+\frac3x\right)}\,\bigl(\log\left(1+x^3\right)\bigr)^2.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Typ $0\cdot\infty$. $\log(1+\frac3x)\approx\frac3x$, zatímco $\log(1+x^3)=3\log x+\log(1+x^{-3})$. Pak rozhodne růstová škála: $\log^2x\ll\sqrt x$.`,
  tags: ['typ 0·∞', 'VOLSF', 'růstová škála'],
  steps: [
    { t: 'Úprava', b: String.raw`Pro $x>0$:
$$\sqrt{\log\left(1+\tfrac3x\right)}=\sqrt{\frac{\log(1+\frac3x)}{\frac3x}}\cdot\frac{\sqrt3}{\sqrt x},\qquad \log(1+x^3)=3\log x+\log\left(1+\tfrac1{x^3}\right).$$` },
    { t: 'První činitel (VOLSF)', b: String.raw`Vnitřní $g(x)=\frac3x\to0$, $g(x)\ne0$ na $(0,\infty)$; vnější $\frac{\log(1+y)}{y}\to1$ pro $y\to0$. Podle VOLSF $\frac{\log(1+3/x)}{3/x}\to1$ a ze spojitosti odmocniny i jeho odmocnina $\to1$.` },
    { t: 'Zbylý součin', b: String.raw`
$$\frac{\sqrt3}{\sqrt x}\left(3\log x+\log(1+x^{-3})\right)^2=\sqrt3\left(\frac{3\log x}{x^{1/4}}+\frac{\log(1+x^{-3})}{x^{1/4}}\right)^2.$$
Podle růstové škály $\frac{\log x}{x^{1/4}}\to0$; dále $\log(1+x^{-3})\to0$ a $x^{-1/4}\to0$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit:
$$\lim_{x\to+\infty}\sqrt{\log\left(1+\tfrac3x\right)}\,\bigl(\log(1+x^3)\bigr)^2=1\cdot\sqrt3\,(0+0)^2=0.$$` },
  ],
  graphs: [{
    title: 'Graf funkce – pomalý pokles k nule (rozhoduje $\\log^2x\\ll\\sqrt x$)',
    x: [0, 2000000], y: [0, 40],
    fns: [{ f: x => Math.sqrt(Math.log1p(3 / x)) * Math.pow(Math.log1p(x * x * x), 2), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  id: 'zelina-1-6', n: 6, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}n^{5/2}\arcsin\left(\sqrt{n^5+1}-\sqrt{n^5-1}\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Rozdíl odmocnin rozšiřte: $\sqrt{n^5+1}-\sqrt{n^5-1}=\frac{2}{\sqrt{n^5+1}+\sqrt{n^5-1}}\to0$ a použijte $\frac{\arcsin y}{y}\to1$.`,
  tags: ['rozšíření odmocnin', 'Heine', 'známé limity'],
  steps: [
    { t: 'Rozšíření rozdílu odmocnin', b: String.raw`
$$y_n:=\sqrt{n^5+1}-\sqrt{n^5-1}=\frac{(n^5+1)-(n^5-1)}{\sqrt{n^5+1}+\sqrt{n^5-1}}=\frac{2}{\sqrt{n^5+1}+\sqrt{n^5-1}}.$$
Zřejmě $y_n>0$ a $y_n\to0$ (pro $n\ge2$ je $y_n<1$, takže $\arcsin y_n$ je definován).` },
    { t: 'Rozklad', b: String.raw`
$$n^{5/2}\arcsin y_n=\frac{\arcsin y_n}{y_n}\cdot n^{5/2}y_n.$$` },
    { t: 'Známá limita (Heine)', b: String.raw`$\lim_{y\to0}\frac{\arcsin y}{y}=1$; protože $y_n\to0$ a $y_n\ne0$, podle Heineovy věty $\frac{\arcsin y_n}{y_n}\to1$.` },
    { t: 'Druhý činitel', b: String.raw`
$$n^{5/2}y_n=\frac{2n^{5/2}}{n^{5/2}\left(\sqrt{1+n^{-5}}+\sqrt{1-n^{-5}}\right)}=\frac{2}{\sqrt{1+n^{-5}}+\sqrt{1-n^{-5}}}\to\frac{2}{1+1}=1.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}n^{5/2}\arcsin\left(\sqrt{n^5+1}-\sqrt{n^5-1}\right)=1\cdot1=1.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1$',
    x: [1, 31], y: [0.9, 1.1],
    seq: { a: n => Math.pow(n, 2.5) * arcsin(2 / (Math.sqrt(Math.pow(n, 5) + 1) + Math.sqrt(Math.pow(n, 5) - 1))), from: 2, to: 30, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'zelina-1-7', n: 7, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{\cos(\sin x)-1}{\log\sqrt{1+x^2}}.$$`,
  answer: String.raw`$-1$`,
  hint: String.raw`Rozložte na $\frac{\cos(\sin x)-1}{\sin^2x}\cdot\frac{\sin^2x}{x^2}\cdot\frac{x^2}{\log\sqrt{1+x^2}}$ a použijte VOLSF.`,
  tags: ['VOLSF', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Rozklad', b: String.raw`Pro $x\ne0$ blízko $0$ ($\sin x\ne0$), s využitím $\log\sqrt{1+x^2}=\frac12\log(1+x^2)$:
$$\frac{\cos(\sin x)-1}{\log\sqrt{1+x^2}}=\frac{\cos(\sin x)-1}{\sin^2x}\cdot\left(\frac{\sin x}{x}\right)^2\cdot\frac{2x^2}{\log(1+x^2)}.$$` },
    { t: 'První činitel – VOLSF', b: String.raw`Vnější $f(y)=\frac{\cos y-1}{y^2}\to-\frac12$ pro $y\to0$, vnitřní $\sin x\to0$. Podmínka (P): $\sin$ je rostoucí na $\left[-\frac\pi2,\frac\pi2\right]$, takže na $P(0,\frac\pi2)$ je $\sin x\ne0$. Tedy $\frac{\cos(\sin x)-1}{\sin^2x}\to-\frac12$.` },
    { t: 'Ostatní činitele', b: String.raw`$\frac{\sin x}{x}\to1$. Dále $\frac{\log(1+x^2)}{x^2}\to1$ podle VOLSF (vnitřní $x^2\to0$, $x^2\ne0$ na $P(0,1)$; vnější $\frac{\log(1+y)}y\to1$), tedy převrácená hodnota $\frac{x^2}{\log(1+x^2)}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0}\frac{\cos(\sin x)-1}{\log\sqrt{1+x^2}}=\left(-\frac12\right)\cdot1\cdot2\cdot1=-1.$$` },
  ],
  graphs: [{
    title: 'Graf $\\frac{\\cos(\\sin x)-1}{\\log\\sqrt{1+x^2}}$',
    x: [-2.5, 2.5], y: [-1.2, 0],
    fns: [{ f: x => (cos(sin(x)) - 1) / ln(sqrt(1 + x * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -1, label: 'L = −1' }],
    points: [{ x: 0, y: -1, open: true }],
  }],
},
{
  id: 'zelina-1-8', n: 8, cat: 'fce', level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\frac{e^x+\frac{2\log(\cos x)}{x^2}}{\sqrt x}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Rozdělte čitatel na $(e^x-1)+\left(1+\frac{2\log\cos x}{x^2}\right)$. Druhá závorka je řádu $x^2$ (Taylor: $\log\cos x=-\frac{x^2}2-\frac{x^4}{12}+o(x^4)$).`,
  tags: ['Taylorův polynom', 'typ 0/0', 'aritmetika limit'],
  note: 'V ručně psaném řešení zdroje je tento příklad nedořešený (otazník); výsledek 0 ověřen numericky.',
  steps: [
    { t: 'Typ limity', b: String.raw`$e^x\to1$ a $\frac{2\log\cos x}{x^2}\to2\cdot\left(-\frac12\right)=-1$ (známá limita $\frac{\log\cos x}{x^2}=\frac{\log\cos x}{\cos x-1}\cdot\frac{\cos x-1}{x^2}\to-\frac12$). Čitatel tedy $\to0$, jmenovatel $\to0$: typ $\frac00$. Musíme zjistit, jak rychle jde čitatel k nule.` },
    { t: 'Rozdělení čitatele', b: String.raw`
$$\frac{e^x+\frac{2\log\cos x}{x^2}}{\sqrt x}=\underbrace{\frac{e^x-1}{\sqrt x}}_{A(x)}+\underbrace{\frac{x^2+2\log\cos x}{x^{5/2}}}_{B(x)}.$$` },
    { t: 'První část', b: String.raw`$A(x)=\frac{e^x-1}{x}\cdot\sqrt x\to1\cdot0=0$.` },
    { t: 'Druhá část – Taylorův rozvoj', b: String.raw`$\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4)$, $\log(1+u)=u-\frac{u^2}{2}+o(u^2)$. Pro $u=\cos x-1=-\frac{x^2}2+\frac{x^4}{24}+o(x^4)$:
$$\log\cos x=-\frac{x^2}{2}+\frac{x^4}{24}-\frac{x^4}{8}+o(x^4)=-\frac{x^2}2-\frac{x^4}{12}+o(x^4).$$
Tedy $x^2+2\log\cos x=-\frac{x^4}{6}+o(x^4)$ a
$$B(x)=\frac{-\frac{x^4}6+o(x^4)}{x^{5/2}}=x^{3/2}\left(-\frac16+\frac{o(x^4)}{x^4}\right)\to0.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0+}\frac{e^x+\frac{2\log(\cos x)}{x^2}}{\sqrt x}=0+0=0.$$` },
  ],
  graphs: [{
    title: 'Graf výrazu pro $x>0$ (chová se jako $\\sqrt x$)',
    x: [0, 1.5], y: [0, 2],
    fns: [{ f: x => x > 0.0005 ? (Math.exp(x) + 2 * Math.log(Math.cos(x)) / (x * x)) / Math.sqrt(x) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 0, label: 'L = 0' }],
    points: [{ x: 0, y: 0, open: true }],
  }],
},
{
  id: 'zelina-1-9', n: 9, cat: 'fce', level: 3,
  task: String.raw`Pro která $\alpha\in\mathbb R$ existuje vlastní limita
$$\lim_{x\to0+}\frac{\log\left(\sqrt{1+x^2}-x^\alpha\right)}{x^\alpha}\ ?$$`,
  answer: String.raw`Právě pro $\alpha\in(0,2]$: limita je $-1$ pro $0<\alpha<2$ a $-\frac12$ pro $\alpha=2$. Pro $\alpha>2$ je limita $+\infty$, pro $\alpha=0$ je $-\infty$, pro $\alpha<0$ výraz není na pravém okolí nuly definován.`,
  hint: String.raw`Pro $\alpha>0$ označte $u(x)=\sqrt{1+x^2}-1-x^\alpha\to0$ a použijte $\frac{\log(1+u)}{u}\to1$. Pak stačí spočítat $\frac{u(x)}{x^\alpha}$, kde $\sqrt{1+x^2}-1=\frac{x^2}{\sqrt{1+x^2}+1}$.`,
  tags: ['limita s parametrem', 'VOLSF', 'rozšíření odmocnin'],
  note: 'V ručně psaném řešení zdroje je tento příklad nedořešený (otazník).',
  steps: [
    { t: 'Případ α < 0', b: String.raw`Pak $x^\alpha\to+\infty$ pro $x\to0+$, zatímco $\sqrt{1+x^2}\to1$. Na nějakém pravém okolí nuly je tedy $\sqrt{1+x^2}-x^\alpha<0$ a logaritmus není definován – limita nemá smysl.` },
    { t: 'Případ α = 0', b: String.raw`$x^0=1$, výraz je $\log\left(\sqrt{1+x^2}-1\right)$. Argument $\to0+$, proto limita je $-\infty$ – není vlastní.` },
    { t: 'Případ α > 0: rozklad', b: String.raw`Označme $u(x)=\sqrt{1+x^2}-1-x^\alpha\to0$. Pak
$$\frac{\log(1+u(x))}{x^\alpha}=\frac{\log(1+u(x))}{u(x)}\cdot\frac{u(x)}{x^\alpha},\qquad
\frac{u(x)}{x^\alpha}=\frac{x^{2-\alpha}}{\sqrt{1+x^2}+1}-1,$$
kde jsme použili $\sqrt{1+x^2}-1=\frac{x^2}{\sqrt{1+x^2}+1}$.` },
    { t: 'Limita podílu u(x)/x^α', b: String.raw`
<ul>
<li>$0<\alpha<2$: $x^{2-\alpha}\to0$, tedy $\frac{u}{x^\alpha}\to-1$.</li>
<li>$\alpha=2$: $\frac{u}{x^\alpha}=\frac1{\sqrt{1+x^2}+1}-1\to\frac12-1=-\frac12$.</li>
<li>$\alpha>2$: $x^{2-\alpha}\to+\infty$, tedy $\frac{u}{x^\alpha}\to+\infty$.</li>
</ul>
Ve všech případech má $\frac{u}{x^\alpha}$ nenulovou limitu, proto je $u(x)\ne0$ na nějakém $P_+(0,\delta)$ – to je podmínka (P) pro VOLSF.` },
    { t: 'VOLSF a závěr', b: String.raw`Podle VOLSF (vnější $\frac{\log(1+y)}{y}\to1$, vnitřní $u(x)\to0$, $u\ne0$) je $\frac{\log(1+u)}{u}\to1$. Tedy
$$\lim_{x\to0+}\frac{\log(\sqrt{1+x^2}-x^\alpha)}{x^\alpha}=\begin{cases}-1,&0<\alpha<2,\\-\frac12,&\alpha=2,\\+\infty,&\alpha>2.\end{cases}$$
<b>Vlastní limita existuje právě pro $\alpha\in(0,2]$.</b>` },
  ],
  graphs: [{
    title: 'Výraz pro různá $\\alpha$ (vpravo od nuly)',
    x: [0, 1], y: [-1.5, 1.5],
    fns: [
      { f: x => x > 0 ? Math.log(Math.sqrt(1 + x * x) - Math.pow(x, 0.5)) / Math.pow(x, 0.5) : NaN, label: '$\\alpha=1/2$', plain: 'α=1/2' },
      { f: x => x > 0 ? Math.log(Math.sqrt(1 + x * x) - x) / x : NaN, label: '$\\alpha=1$', plain: 'α=1' },
      { f: x => x > 0 ? Math.log(Math.sqrt(1 + x * x) - x * x) / (x * x) : NaN, label: '$\\alpha=2$', plain: 'α=2' },
      { f: x => x > 0 ? Math.log(Math.sqrt(1 + x * x) - x * x * x) / (x * x * x) : NaN, label: '$\\alpha=3$', plain: 'α=3' },
    ],
    hlines: [{ y: -1, label: '−1' }, { y: -0.5, label: '−1/2' }],
  }],
},
{
  id: 'zelina-1-10', n: 10, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{\log(x^2+e^x)}{\log(x^4+e^{2x})}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Oba logaritmy převeďte pomocí $\frac{\log y}{y-1}\to1$ na podíl $\frac{x^2+e^x-1}{x^4+e^{2x}-1}$ a ten vydělte $x$.`,
  tags: ['VOLSF', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Rozklad', b: String.raw`Označme $g(x)=x^2+e^x$, $h(x)=x^4+e^{2x}$; obě $\to1$. Pro $x\ne0$ blízko nuly:
$$\frac{\log g(x)}{\log h(x)}=\frac{\log g(x)}{g(x)-1}\cdot\frac{h(x)-1}{\log h(x)}\cdot\frac{g(x)-1}{h(x)-1}.$$` },
    { t: 'Podmínka (P)', b: String.raw`$(g-1)'(x)=2x+e^x$ je v $0$ rovno $1>0$ a je spojitá, tedy kladná na okolí $0$; $g-1$ je tam ostře rostoucí s jediným nulovým bodem $x=0$. Proto $g(x)\ne1$ na $P(0,\delta)$. Stejně $(h-1)'(x)=4x^3+2e^{2x}>0$ blízko $0$, tedy $h(x)\ne1$ na $P(0,\delta)$.` },
    { t: 'VOLSF', b: String.raw`S vnější funkcí $\frac{\log y}{y-1}\to1$ ($y\to1$) dostaneme $\frac{\log g(x)}{g(x)-1}\to1$ a $\frac{\log h(x)}{h(x)-1}\to1$, tedy i převrácená hodnota $\to1$.` },
    { t: 'Zbylý podíl', b: String.raw`Čitatel i jmenovatel vydělíme $x$:
$$\frac{g(x)-1}{h(x)-1}=\frac{x+\frac{e^x-1}{x}}{x^3+2\cdot\frac{e^{2x}-1}{2x}}\to\frac{0+1}{0+2\cdot1}=\frac12.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0}\frac{\log(x^2+e^x)}{\log(x^4+e^{2x})}=1\cdot1\cdot\frac12=\frac12.$$` },
  ],
  graphs: [{
    title: 'Graf podílu logaritmů',
    x: [-0.5, 1.5], y: [0, 1],
    fns: [{ f: x => ln(x * x + exp(x)) / ln(x ** 4 + exp(2 * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
    points: [{ x: 0, y: 0.5, open: true }],
  }],
},
{
  id: 'zelina-1-11', n: 11, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to2}\frac{2^{2^x}-2^{x^2}}{2^x-x^2}.$$`,
  answer: String.raw`$16\log2$`,
  hint: String.raw`Vytkněte $2^{x^2}$: čitatel je $2^{x^2}\left(e^{(2^x-x^2)\log2}-1\right)$ a použijte $\frac{e^y-1}{y}\to1$.`,
  tags: ['VOLSF', 'známé limity', 'exponenciála'],
  steps: [
    { t: 'Úprava čitatele', b: String.raw`
$$2^{2^x}-2^{x^2}=2^{x^2}\left(2^{2^x-x^2}-1\right)=2^{x^2}\left(e^{(2^x-x^2)\log2}-1\right).$$
Označme $y(x)=(2^x-x^2)\log2$. Pak
$$\frac{2^{2^x}-2^{x^2}}{2^x-x^2}=2^{x^2}\cdot\frac{e^{y(x)}-1}{y(x)}\cdot\log2.$$` },
    { t: 'Podmínka (P)', b: String.raw`$y(x)\to(4-4)\log2=0$. Funkce $\varphi(x)=2^x-x^2$ má $\varphi(2)=0$ a $\varphi'(2)=4\log2-4<0$, takže je na okolí bodu $2$ ostře klesající a na $P(2,\delta)$ nenulová. (To je zároveň podmínka, aby byl výraz vůbec definován.)` },
    { t: 'VOLSF', b: String.raw`Vnější $\frac{e^z-1}{z}\to1$ pro $z\to0$, vnitřní $y(x)\to0$, $y(x)\ne0$ na $P(2,\delta)$. Tedy $\frac{e^{y(x)}-1}{y(x)}\to1$.` },
    { t: 'Závěr', b: String.raw`Ze spojitosti $2^{x^2}\to2^4=16$:
$$\lim_{x\to2}\frac{2^{2^x}-2^{x^2}}{2^x-x^2}=16\cdot1\cdot\log2=16\log2\approx11{,}09.$$` },
  ],
  graphs: [{
    title: 'Graf podílu v okolí bodu $2$',
    x: [1.5, 2.5], y: [0, 50],
    fns: [{ f: x => (Math.pow(2, Math.pow(2, x)) - Math.pow(2, x * x)) / (Math.pow(2, x) - x * x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 16 * Math.LN2, label: '16 log 2' }],
    points: [{ x: 2, y: 16 * Math.LN2, open: true }],
  }],
},
{
  id: 'zelina-1-12', n: 12, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\frac{\arcsin x}{x}\right)^{1/x^2}.$$`,
  answer: String.raw`$e^{1/6}$`,
  hint: String.raw`Typ $1^\infty$. Potřebujete $\lim\frac{\arcsin x-x}{x^3}=\frac16$ (l'Hospital nebo Taylor $\arcsin x=x+\frac{x^3}6+o(x^3)$).`,
  tags: ['typ 1^∞', 'VOLSF', 'l\'Hospitalovo pravidlo'],
  steps: [
    { t: 'Přepis', b: String.raw`Označme $g(x)=\frac{\arcsin x}{x}$; $g(x)\to1$. Pak
$$g(x)^{1/x^2}=\exp\left(\frac{\log g(x)}{g(x)-1}\cdot\frac{\arcsin x-x}{x^3}\right),$$
neboť $\frac{g(x)-1}{x^2}=\frac{\arcsin x-x}{x^3}$.` },
    { t: 'VOLSF', b: String.raw`Pro $t\in(0,1)$ je $\arcsin t>t$, a protože $\arcsin$ je lichá, je $g(x)>1$ pro všechna $x\in(-1,1)\setminus\{0\}$. Podmínka (P) platí a podle VOLSF $\frac{\log g(x)}{g(x)-1}\to1$.` },
    { t: 'Limita (arcsin x − x)/x³', b: String.raw`Typ $\frac00$, l'Hospital:
$$\lim_{x\to0}\frac{\frac1{\sqrt{1-x^2}}-1}{3x^2}\overset{\text{l'H}}{=}\lim_{x\to0}\frac{x(1-x^2)^{-3/2}}{6x}=\frac16.$$
(Poslední limita existuje, proto existují i předchozí.) Případně: $\frac{(1-x^2)^{-1/2}-1}{3x^2}\to\frac{1}{3}\cdot\frac12$ ze známé limity $\frac{(1+y)^a-1}{y}\to a$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to\frac16$, ze spojitosti $\exp$:
$$\lim_{x\to0}\left(\frac{\arcsin x}{x}\right)^{1/x^2}=e^{1/6}.$$` },
  ],
  graphs: [{
    title: 'Graf $\\left(\\frac{\\arcsin x}{x}\\right)^{1/x^2}$',
    x: [-1, 1], y: [1, 1.7],
    fns: [{ f: x => Math.pow(arcsin(x) / x, 1 / (x * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(1 / 6), label: 'e^{1/6}' }],
    points: [{ x: 0, y: Math.exp(1 / 6), open: true }],
  }],
},
{
  id: 'zelina-1-13', n: 13, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to2}\left(3-x\right)^{\frac{1}{\sin(\pi x/2)}}.$$`,
  answer: String.raw`$e^{2/\pi}$`,
  hint: String.raw`Substituce $t=x-2$: $\sin\frac{\pi x}{2}=-\sin\frac{\pi t}{2}$ a $\log(3-x)=\log(1-t)$.`,
  tags: ['typ 1^∞', 'substituce', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`$(3-x)^{\frac1{\sin(\pi x/2)}}=\exp\left(\frac{\log(3-x)}{\sin(\pi x/2)}\right)$. Základ $\to1$, exponent $\frac00$ – typ $1^\infty$.` },
    { t: 'Posun do nuly', b: String.raw`Položme $t=x-2\to0$ ($t\ne0$). Pak $3-x=1-t$ a $\sin\frac{\pi x}{2}=\sin\left(\pi+\frac{\pi t}2\right)=-\sin\frac{\pi t}{2}$. Exponent je
$$\frac{\log(1-t)}{-\sin\frac{\pi t}2}=\frac{\log(1-t)}{-t}\cdot\frac{\frac{\pi t}2}{\sin\frac{\pi t}2}\cdot\frac{2}{\pi}.$$` },
    { t: 'Známé limity', b: String.raw`$\frac{\log(1-t)}{-t}\to1$ (VOLSF s vnitřní $-t\ne0$) a $\frac{\frac{\pi t}2}{\sin\frac{\pi t}2}\to1$ (VOLSF, $\frac{\pi t}{2}\ne0$). Exponent $\to\frac2\pi$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to2}(3-x)^{\frac{1}{\sin(\pi x/2)}}=e^{2/\pi}\approx1{,}89.$$` },
  ],
  graphs: [{
    title: 'Graf $(3-x)^{1/\\sin(\\pi x/2)}$',
    x: [1.2, 2.8], y: [1, 6],
    fns: [{ f: x => Math.pow(3 - x, 1 / sin(Math.PI * x / 2)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(2 / Math.PI), label: 'e^{2/π}' }],
    points: [{ x: 2, y: Math.exp(2 / Math.PI), open: true }],
  }],
},
{
  id: 'zelina-1-14', n: 14, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(\sqrt[3]{2n+a}-\sqrt[3]{2n+b}\right)\cdot\sqrt[3]{(n+1)(3n+2)},\qquad a,b\in\mathbb R,\ a>0,\ b>0.$$`,
  answer: String.raw`$\dfrac{a-b}{3}\sqrt[3]{\dfrac34}$`,
  hint: String.raw`Rozdíl třetích odmocnin rozšiřte vzorcem $A-B=\frac{A^3-B^3}{A^2+AB+B^2}$ a vytkněte $n^{2/3}$.`,
  tags: ['rozšíření odmocnin', 'parametr', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření', b: String.raw`S $A=\sqrt[3]{2n+a}$, $B=\sqrt[3]{2n+b}$:
$$A-B=\frac{A^3-B^3}{A^2+AB+B^2}=\frac{a-b}{\sqrt[3]{(2n+a)^2}+\sqrt[3]{(2n+a)(2n+b)}+\sqrt[3]{(2n+b)^2}}.$$` },
    { t: 'Vytknutí', b: String.raw`Ve jmenovateli vytkneme $n^{2/3}$, v odmocnině $\sqrt[3]{(n+1)(3n+2)}=n^{2/3}\sqrt[3]{(1+\frac1n)(3+\frac2n)}$. Mocniny $n^{2/3}$ se zkrátí:
$$\frac{(a-b)\sqrt[3]{(1+\frac1n)(3+\frac2n)}}{\sqrt[3]{(2+\frac an)^2}+\sqrt[3]{(2+\frac an)(2+\frac bn)}+\sqrt[3]{(2+\frac bn)^2}}.$$` },
    { t: 'Limita', b: String.raw`Ze spojitosti třetí odmocniny a aritmetiky limit:
$$\to\frac{(a-b)\sqrt[3]3}{3\sqrt[3]{4}}=\frac{a-b}{3}\sqrt[3]{\frac34}.$$
(Pro $a=b$ je posloupnost nulová a výsledek $0$ souhlasí.)` },
  ],
  graphs: [{
    title: 'Členy pro $a=3,\\ b=1$; limita $\\frac23\\sqrt[3]{3/4}$',
    x: [0, 61], y: [0.5, 0.65],
    seq: { a: n => (cbrt(2 * n + 3) - cbrt(2 * n + 1)) * cbrt((n + 1) * (3 * n + 2)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 2 / 3 * cbrt(0.75), label: 'L ≈ 0,606' }],
  }],
},
{
  id: 'zelina-1-15', n: 15, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\left(1-\sqrt{\arcsin x}\right)^{\frac{1}{\sqrt[4]{1-\cos x}}}.$$`,
  answer: String.raw`$e^{-\sqrt[4]{2}}$`,
  hint: String.raw`Typ $1^\infty$. $\sqrt{\arcsin x}\approx\sqrt x$ a $\sqrt[4]{1-\cos x}\approx\sqrt[4]{x^2/2}=\sqrt x/\sqrt[4]2$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`Pro malá $x>0$ je $0<\sqrt{\arcsin x}<1$, a
$$\left(1-\sqrt{\arcsin x}\right)^{\frac1{\sqrt[4]{1-\cos x}}}=\exp\left(\frac{\log(1-\sqrt{\arcsin x})}{\sqrt[4]{1-\cos x}}\right).$$` },
    { t: 'Rozklad exponentu', b: String.raw`
$$\frac{\log(1-\sqrt{\arcsin x})}{\sqrt[4]{1-\cos x}}=\frac{\log(1-\sqrt{\arcsin x})}{-\sqrt{\arcsin x}}\cdot(-1)\cdot\sqrt{\frac{\arcsin x}{x}}\cdot\sqrt[4]{\frac{x^2}{1-\cos x}}.$$` },
    { t: 'VOLSF pro logaritmus', b: String.raw`Vnitřní $y(x)=-\sqrt{\arcsin x}\to0$ a na $(0,1)$ je $\arcsin x>0$, tedy $y(x)\ne0$; vnější $\frac{\log(1+y)}{y}\to1$. Tedy první zlomek $\to1$.` },
    { t: 'Ostatní činitele', b: String.raw`$\frac{\arcsin x}{x}\to1$, ze spojitosti odmocniny $\sqrt{\cdot}\to1$. $\frac{1-\cos x}{x^2}\to\frac12$, tedy $\frac{x^2}{1-\cos x}\to2$ a $\sqrt[4]{\cdot}\to\sqrt[4]2$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to-\sqrt[4]{2}$, tedy
$$\lim_{x\to0+}\left(1-\sqrt{\arcsin x}\right)^{\frac{1}{\sqrt[4]{1-\cos x}}}=e^{-\sqrt[4]2}\approx0{,}304.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x>0$',
    x: [0, 0.8], y: [0, 0.5],
    fns: [{ f: x => x > 0 ? Math.pow(1 - Math.sqrt(arcsin(x)), 1 / Math.pow(1 - cos(x), 0.25)) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-Math.pow(2, 0.25)), label: 'e^{−∜2}' }],
    points: [{ x: 0, y: Math.exp(-Math.pow(2, 0.25)), open: true }],
  }],
},
{
  id: 'zelina-1-16', n: 16, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\frac{2^x+3^x}{2}\right)^{1/\sin x}.$$`,
  answer: String.raw`$\sqrt6$`,
  hint: String.raw`Typ $1^\infty$; v exponentu $\frac{\log g}{g-1}\cdot\frac{x}{\sin x}\cdot\frac12\left(\frac{2^x-1}{x}+\frac{3^x-1}{x}\right)$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`$g(x)=\frac{2^x+3^x}{2}\to1$, $\;g(x)^{1/\sin x}=\exp\left(\frac{\log g(x)}{\sin x}\right)$.` },
    { t: 'Rozklad exponentu', b: String.raw`
$$\frac{\log g(x)}{\sin x}=\frac{\log g(x)}{g(x)-1}\cdot\frac{x}{\sin x}\cdot\frac12\left(\frac{2^x-1}{x}+\frac{3^x-1}{x}\right).$$` },
    { t: 'VOLSF', b: String.raw`$g$ je ostře rostoucí (součet rostoucích funkcí) a $g(0)=1$, takže $g(x)\ne1$ pro $x\ne0$. Podle VOLSF $\frac{\log g}{g-1}\to1$. Dále $\frac{a^x-1}{x}=\log a\cdot\frac{e^{x\log a}-1}{x\log a}\to\log a$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot1\cdot\frac{\log2+\log3}{2}=\frac{\log 6}{2}$, tedy
$$\lim_{x\to0}\left(\frac{2^x+3^x}{2}\right)^{1/\sin x}=e^{\frac12\log6}=\sqrt6.$$` },
  ],
  graphs: [{
    title: 'Graf $\\left(\\frac{2^x+3^x}{2}\\right)^{1/\\sin x}$',
    x: [-1.5, 1.5], y: [1, 4.5],
    fns: [{ f: x => Math.pow((Math.pow(2, x) + Math.pow(3, x)) / 2, 1 / sin(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.sqrt(6), label: '√6' }],
    points: [{ x: 0, y: Math.sqrt(6), open: true }],
  }],
},
{
  id: 'zelina-1-17', n: 17, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(1+\log\left(1+\frac1n\right)\right)^{\sqrt{n^2+1}}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`Typ $1^\infty$; exponent rozložte na $\frac{\log(1+y_n)}{y_n}\cdot\frac{\log(1+1/n)}{1/n}\cdot\frac{\sqrt{n^2+1}}{n}$, kde $y_n=\log(1+\frac1n)$.`,
  tags: ['typ 1^∞', 'Heine', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`Označme $y_n=\log\left(1+\frac1n\right)$; $y_n>0$, $y_n\to0$. Pak
$$\left(1+y_n\right)^{\sqrt{n^2+1}}=\exp\left(\sqrt{n^2+1}\,\log(1+y_n)\right).$$` },
    { t: 'Rozklad exponentu', b: String.raw`
$$\sqrt{n^2+1}\,\log(1+y_n)=\frac{\log(1+y_n)}{y_n}\cdot\frac{\log(1+\frac1n)}{\frac1n}\cdot\sqrt{1+\frac1{n^2}}.$$` },
    { t: 'Limity činitelů', b: String.raw`Podle Heineovy věty a známé limity $\lim_{y\to0}\frac{\log(1+y)}{y}=1$: protože $y_n\to0$, $y_n\ne0$, je $\frac{\log(1+y_n)}{y_n}\to1$; protože $\frac1n\to0$, je i $\frac{\log(1+1/n)}{1/n}\to1$. Konečně $\sqrt{1+n^{-2}}\to1$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to1$, ze spojitosti $\exp$ v bodě $1$:
$$\lim_{n\to\infty}\left(1+\log\left(1+\tfrac1n\right)\right)^{\sqrt{n^2+1}}=e.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $e$',
    x: [0, 61], y: [2, 2.8],
    seq: { a: n => Math.pow(1 + Math.log1p(1 / n), Math.sqrt(n * n + 1)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: Math.E, label: 'e' }],
  }],
},
{
  id: 'zelina-1-18', n: 18, cat: 'posl', level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\sqrt{n^2+1}\left(\frac\pi2-\operatorname{arctg}n\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Pro $n>0$ platí $\frac\pi2-\operatorname{arctg}n=\operatorname{arctg}\frac1n$.`,
  tags: ['typ ∞·0', 'Heine', 'známé limity'],
  steps: [
    { t: 'Úprava', b: String.raw`Pro $t>0$ platí $\operatorname{arctg}t+\operatorname{arctg}\frac1t=\frac\pi2$. Proto
$$\sqrt{n^2+1}\left(\frac\pi2-\operatorname{arctg}n\right)=\sqrt{1+\frac1{n^2}}\cdot\frac{\operatorname{arctg}\frac1n}{\frac1n}.$$` },
    { t: 'Limity', b: String.raw`$\sqrt{1+n^{-2}}\to1$. Známá limita $\lim_{y\to0}\frac{\operatorname{arctg}y}{y}=1$ a Heineova věta (s $y_n=\frac1n\to0$, $y_n\ne0$) dávají $\frac{\operatorname{arctg}(1/n)}{1/n}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\sqrt{n^2+1}\left(\frac\pi2-\operatorname{arctg}n\right)=1.$$
(Ve zdroji je řešeno l'Hospitalovým pravidlem po přechodu k funkci – výsledek stejný.)` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1$',
    x: [0, 41], y: [0.9, 1.15],
    seq: { a: n => Math.sqrt(n * n + 1) * Math.atan(1 / n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'zelina-1-19', n: 19, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\log\left(10^{n^2}+10^n+n^2\right)\sin\left(\frac{2n}{n^3+n}\right).$$`,
  answer: String.raw`$2\log10$`,
  hint: String.raw`V logaritmu vytkněte $10^{n^2}$, sinus nahraďte pomocí $\frac{\sin y}{y}\to1$ s $y_n=\frac{2}{n^2+1}$.`,
  tags: ['vytknutí nejrychleji rostoucího členu', 'Heine', 'známé limity'],
  steps: [
    { t: 'Logaritmus', b: String.raw`Vytkneme nejrychleji rostoucí člen:
$$\log\left(10^{n^2}+10^n+n^2\right)=n^2\log10+\log\left(1+10^{n-n^2}+n^2\,10^{-n^2}\right).$$
Označme $c_n=\log(1+10^{n-n^2}+n^210^{-n^2})$; z růstové škály a spojitosti $\log$ je $c_n\to\log1=0$.` },
    { t: 'Sinus', b: String.raw`$\frac{2n}{n^3+n}=\frac{2}{n^2+1}=:y_n\to0$, $y_n>0$. Podle Heineovy věty $\frac{\sin y_n}{y_n}\to1$, tedy $\sin y_n=y_n\cdot\frac{\sin y_n}{y_n}$.` },
    { t: 'Roznásobení', b: String.raw`
$$\log(\dots)\sin y_n=\frac{\sin y_n}{y_n}\cdot\left(\log10\cdot\frac{2n^2}{n^2+1}+c_n\cdot\frac2{n^2+1}\right).$$
$\frac{2n^2}{n^2+1}\to2$, $c_n\cdot\frac{2}{n^2+1}\to0\cdot0=0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\log\left(10^{n^2}+10^n+n^2\right)\sin\frac{2n}{n^3+n}=1\cdot(2\log10+0)=2\log10\approx4{,}605.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2\\log10$',
    x: [0, 41], y: [2, 5],
    seq: { a: n => (n * n * Math.LN10 + Math.log1p(Math.pow(10, n - n * n) + n * n * Math.pow(10, -n * n))) * Math.sin(2 / (n * n + 1)), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 2 * Math.LN10, label: '2 log 10' }],
  }],
},
{
  id: 'zelina-1-20', n: 20, cat: 'fce', level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\left(\frac{2\sqrt{x+1}+\sqrt x}{\sqrt{x+15}+2\sqrt x}\right)^{x}.$$`,
  answer: String.raw`$e^{-13/6}$`,
  hint: String.raw`Typ $1^\infty$. Spočtěte $\lim x(g(x)-1)$: čitatel $g-1$ zapište jako $2(\sqrt{x+1}-\sqrt x)-(\sqrt{x+15}-\sqrt x)$ a oba rozdíly rozšiřte.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'VOLSF'],
  note: 'V ručně psaném řešení zdroje je tento příklad nedořešený (otazník); výsledek e^{−13/6} ověřen numericky.',
  steps: [
    { t: 'Základ', b: String.raw`$g(x)=\frac{2\sqrt{x+1}+\sqrt x}{\sqrt{x+15}+2\sqrt x}=\frac{2\sqrt{1+1/x}+1}{\sqrt{1+15/x}+2}\to\frac33=1$. Typ $1^\infty$:
$$g(x)^x=\exp\left(\frac{\log g(x)}{g(x)-1}\cdot x\,(g(x)-1)\right).$$` },
    { t: 'Rozdíl g − 1', b: String.raw`
$$g(x)-1=\frac{2\sqrt{x+1}-\sqrt{x+15}-\sqrt x}{\sqrt{x+15}+2\sqrt x}=\frac{2(\sqrt{x+1}-\sqrt x)-(\sqrt{x+15}-\sqrt x)}{\sqrt{x+15}+2\sqrt x}$$
$$=\frac{\frac{2}{\sqrt{x+1}+\sqrt x}-\frac{15}{\sqrt{x+15}+\sqrt x}}{\sqrt{x+15}+2\sqrt x}.$$` },
    { t: 'Limita x(g − 1)', b: String.raw`Rozdělíme $x=\sqrt x\cdot\sqrt x$:
$$x(g(x)-1)=\left(\frac{2}{\sqrt{1+\frac1x}+1}-\frac{15}{\sqrt{1+\frac{15}x}+1}\right)\cdot\frac{1}{\sqrt{1+\frac{15}x}+2}\to\left(1-\frac{15}2\right)\cdot\frac13=-\frac{13}{6}.$$` },
    { t: 'VOLSF pro logaritmus', b: String.raw`Protože $x(g(x)-1)\to-\frac{13}6<0$, je $g(x)<1$, tedy $g(x)\ne1$, pro všechna dost velká $x$. Podle VOLSF ($\frac{\log y}{y-1}\to1$ pro $y\to1$) je $\frac{\log g(x)}{g(x)-1}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}\left(\frac{2\sqrt{x+1}+\sqrt x}{\sqrt{x+15}+2\sqrt x}\right)^{x}=e^{-13/6}\approx0{,}1146.$$` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $e^{-13/6}$',
    x: [0, 300], y: [0, 1.05],
    fns: [{ f: x => Math.pow((2 * sqrt(x + 1) + sqrt(x)) / (sqrt(x + 15) + 2 * sqrt(x)), x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-13 / 6), label: 'e^{−13/6}' }],
  }],
},
{
  id: 'zelina-1-21', n: 21, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{(n^2+1)^{100}-(n+2)^{200}+400n^{199}}{1+2+3+\dots+n^{99}}.$$`,
  answer: String.raw`$-159\,000$`,
  hint: String.raw`Jmenovatel je $\frac{n^{99}(n^{99}+1)}{2}$. V čitateli se $n^{200}$ i $n^{199}$ odečtou – rozhoduje koeficient u $n^{198}$ (binomická věta).`,
  tags: ['binomická věta', 'polynomy', 'aritmetický součet'],
  steps: [
    { t: 'Jmenovatel', b: String.raw`Součet aritmetické posloupnosti $1+2+\dots+m=\frac{m(m+1)}2$ s $m=n^{99}$:
$$1+2+\dots+n^{99}=\frac{n^{99}(n^{99}+1)}{2}=\frac{n^{198}}{2}\left(1+\frac1{n^{99}}\right).$$` },
    { t: 'Čitatel – binomická věta', b: String.raw`
$$(n^2+1)^{100}=n^{200}+100n^{198}+P_1(n),\qquad (n+2)^{200}=n^{200}+400n^{199}+\binom{200}{2}4\,n^{198}+P_2(n),$$
kde $P_1,P_2$ jsou polynomy stupně nejvýše $197$ (resp. $196$). Protože $\binom{200}2=\frac{200\cdot199}{2}=19\,900$, je
$$\text{čitatel}=100n^{198}-79\,600\,n^{198}+P_1(n)-P_2(n)=-79\,500\,n^{198}+P(n),\quad \deg P\le197.$$` },
    { t: 'Podíl', b: String.raw`Vydělíme čitatel i jmenovatel $n^{198}$:
$$\frac{-79\,500+\frac{P(n)}{n^{198}}}{\frac12\left(1+n^{-99}\right)}\to\frac{-79\,500+0}{\frac12}=-159\,000.$$
($\frac{P(n)}{n^{198}}\to0$, protože $\deg P<198$.)` },
  ],
  graphs: [{
    title: 'Členy pro $n=300,\\dots,1500$ (počítáno přesně) – pomalá konvergence k $-159\\,000$',
    x: [290, 1510], y: [-300000, -100000],
    seq: { a: n => { const N = BigInt(n); const num = (N * N + 1n) ** 100n - (N + 2n) ** 200n + 400n * N ** 199n; const den = (N ** 99n) * (N ** 99n + 1n) / 2n; return Number(num * 1000000n / den) / 1e6; }, from: 300, to: 1500, label: '$a_n$' },
    hlines: [{ y: -159000, label: 'L = −159 000' }],
  }],
},
{
  id: 'zelina-1-23', n: 23, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\sqrt{\cos x}\right)^{\operatorname{tg}^2\left(x-\frac\pi2\right)}.$$`,
  answer: String.raw`$e^{-1/4}$`,
  hint: String.raw`$\operatorname{tg}\left(x-\frac\pi2\right)=-\operatorname{cotg}x$, takže exponent je $\frac{\cos^2x}{\sin^2x}$. Pak typ $1^\infty$.`,
  tags: ['typ 1^∞', 'goniometrické vzorce', 'VOLSF'],
  steps: [
    { t: 'Úprava exponentu', b: String.raw`$\operatorname{tg}\left(x-\frac\pi2\right)=\frac{\sin(x-\pi/2)}{\cos(x-\pi/2)}=\frac{-\cos x}{\sin x}$, tedy $\operatorname{tg}^2\left(x-\frac\pi2\right)=\frac{\cos^2x}{\sin^2x}$. Pro $0<|x|<\frac\pi2$:
$$\left(\sqrt{\cos x}\right)^{\frac{\cos^2x}{\sin^2x}}=\exp\left(\frac{\cos^2x}{\sin^2x}\cdot\frac12\log\cos x\right).$$` },
    { t: 'Rozklad exponentu', b: String.raw`
$$\frac{\cos^2x\,\log\cos x}{2\sin^2x}=\frac{\cos^2x}{2}\cdot\frac{\log\cos x}{\cos x-1}\cdot\frac{\cos x-1}{x^2}\cdot\frac{x^2}{\sin^2x}.$$` },
    { t: 'Limity činitelů', b: String.raw`$\frac{\cos^2x}2\to\frac12$. VOLSF: vnitřní $\cos x\to1$ a $\cos x\ne1$ na $P(0,2\pi)$, vnější $\frac{\log y}{y-1}\to1$; tedy $\frac{\log\cos x}{\cos x-1}\to1$. Dále $\frac{\cos x-1}{x^2}\to-\frac12$ a $\frac{x^2}{\sin^2x}\to1$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to\frac12\cdot1\cdot\left(-\frac12\right)\cdot1=-\frac14$, tedy
$$\lim_{x\to0}\left(\sqrt{\cos x}\right)^{\operatorname{tg}^2(x-\frac\pi2)}=e^{-1/4}.$$` },
  ],
  graphs: [{
    title: 'Graf $(\\sqrt{\\cos x})^{\\operatorname{cotg}^2x}$',
    x: [-1.5, 1.5], y: [0.6, 1],
    fns: [{ f: x => Math.pow(Math.sqrt(cos(x)), Math.pow(tg(x - Math.PI / 2), 2)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-0.25), label: 'e^{−1/4}' }],
    points: [{ x: 0, y: Math.exp(-0.25), open: true }],
  }],
},
{
  id: 'zelina-1-24', n: 24, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\frac{(\sqrt e)^{\sin x}-\cos\left(\sqrt x\right)}{\log^2\left(1+\sqrt x\right)}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Jmenovatel se chová jako $x$. Čitatel rozdělte na $\left(e^{\frac{\sin x}{2}}-1\right)+\left(1-\cos\sqrt x\right)$ a každou část vydělte $x$.`,
  tags: ['VOLSF', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Rozklad', b: String.raw`$(\sqrt e)^{\sin x}=e^{\frac{\sin x}2}$. Pro malá $x>0$:
$$\frac{e^{\frac{\sin x}{2}}-\cos\sqrt x}{\log^2(1+\sqrt x)}=\left(\frac{\sqrt x}{\log(1+\sqrt x)}\right)^2\cdot\left(\frac{e^{\frac{\sin x}2}-1}{x}+\frac{1-\cos\sqrt x}{x}\right).$$` },
    { t: 'Jmenovatel (VOLSF)', b: String.raw`Vnitřní $\sqrt x\to0$, $\sqrt x\ne0$ pro $x>0$; vnější $\frac{\log(1+y)}{y}\to1$. Tedy $\frac{\log(1+\sqrt x)}{\sqrt x}\to1$ a druhá mocnina převrácené hodnoty $\to1$.` },
    { t: 'První sčítanec', b: String.raw`
$$\frac{e^{\frac{\sin x}2}-1}{x}=\frac{e^{\frac{\sin x}2}-1}{\frac{\sin x}{2}}\cdot\frac{\sin x}{x}\cdot\frac12\to1\cdot1\cdot\frac12.$$
(VOLSF: $\frac{\sin x}2\to0$ a $\sin x\ne0$ na $P(0,\pi)$, vnější $\frac{e^z-1}z\to1$.)` },
    { t: 'Druhý sčítanec', b: String.raw`$\frac{1-\cos\sqrt x}{x}=\frac{1-\cos\sqrt x}{(\sqrt x)^2}\to\frac12$ podle VOLSF s vnitřní $\sqrt x\to0$, $\sqrt x\ne0$, a vnější $\frac{1-\cos y}{y^2}\to\frac12$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0+}\frac{(\sqrt e)^{\sin x}-\cos\sqrt x}{\log^2(1+\sqrt x)}=1\cdot\left(\frac12+\frac12\right)=1.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x>0$',
    x: [0, 2], y: [0.9, 2],
    fns: [{ f: x => x > 0 ? (Math.exp(sin(x) / 2) - cos(Math.sqrt(x))) / Math.pow(Math.log1p(Math.sqrt(x)), 2) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    points: [{ x: 0, y: 1, open: true }],
  }],
},
{
  id: 'zelina-1-26', n: 26, cat: 'fce', level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\frac{2-2\cos(x)}{\sin(x^2)}\right)^{1/x^2}.$$`,
  answer: String.raw`$e^{-1/12}$`,
  hint: String.raw`Typ $1^\infty$. Klíčová je limita $\frac{2-2\cos x-\sin x^2}{x^4}$ – Taylor do řádu $x^4$ (nebo opakovaný l'Hospital).`,
  tags: ['typ 1^∞', 'Taylorův polynom', 'VOLSF'],
  steps: [
    { t: 'Základ', b: String.raw`$g(x)=\frac{2-2\cos x}{\sin x^2}=2\cdot\frac{1-\cos x}{x^2}\cdot\frac{x^2}{\sin x^2}\to2\cdot\frac12\cdot1=1$. Typ $1^\infty$:
$$g(x)^{1/x^2}=\exp\left(\frac{\log g(x)}{g(x)-1}\cdot\frac{g(x)-1}{x^2}\right).$$` },
    { t: 'Rozdíl g − 1', b: String.raw`
$$\frac{g(x)-1}{x^2}=\frac{2-2\cos x-\sin x^2}{x^2\sin x^2}=\frac{2-2\cos x-\sin x^2}{x^4}\cdot\frac{x^2}{\sin x^2}.$$` },
    { t: 'Taylorův rozvoj', b: String.raw`$2-2\cos x=2\left(\frac{x^2}{2}-\frac{x^4}{24}+o(x^4)\right)=x^2-\frac{x^4}{12}+o(x^4)$ a $\sin x^2=x^2+o(x^4)$ (další člen je $-\frac{x^6}{6}$). Tedy
$$\frac{2-2\cos x-\sin x^2}{x^4}=\frac{-\frac{x^4}{12}+o(x^4)}{x^4}\to-\frac1{12}.$$
Proto $\frac{g(x)-1}{x^2}\to-\frac1{12}$. (Zdroj tuto limitu počítá čtyřnásobným l'Hospitalem.)` },
    { t: 'VOLSF pro logaritmus', b: String.raw`Protože $\frac{g(x)-1}{x^2}\to-\frac1{12}\ne0$, je $g(x)\ne1$ na nějakém $P(0,\delta)$. Podle VOLSF $\frac{\log g(x)}{g(x)-1}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0}\left(\frac{2-2\cos x}{\sin x^2}\right)^{1/x^2}=e^{-1/12}\approx0{,}920.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.5, 1.5], y: [0.8, 1.6],
    fns: [{ f: x => Math.pow((2 - 2 * cos(x)) / sin(x * x), 1 / (x * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-1 / 12), label: 'e^{−1/12}' }],
    points: [{ x: 0, y: Math.exp(-1 / 12), open: true }],
  }],
},
{
  id: 'zelina-1-27', n: 27, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(\sin\frac1n\right)\cdot\frac{(n+1)^{n+2}}{(n+2)^{n+1}}.$$`,
  answer: String.raw`$\dfrac1e$`,
  hint: String.raw`$\frac{(n+1)^{n+2}}{(n+2)^{n+1}}=(n+1)\left(1-\frac1{n+2}\right)^{n+1}$.`,
  tags: ['typ 1^∞', 'Heine', 'známé limity'],
  steps: [
    { t: 'Úprava', b: String.raw`
$$\sin\frac1n\cdot\frac{(n+1)^{n+2}}{(n+2)^{n+1}}=\underbrace{\frac{\sin\frac1n}{\frac1n}\cdot\frac{n+1}{n}}_{A_n}\cdot\underbrace{\left(\frac{n+1}{n+2}\right)^{n+1}}_{B_n}.$$` },
    { t: 'Limita A_n', b: String.raw`Heine + $\frac{\sin y}{y}\to1$: $\frac{\sin(1/n)}{1/n}\to1$; $\frac{n+1}{n}\to1$. Tedy $A_n\to1$.` },
    { t: 'Limita B_n', b: String.raw`$B_n=\left(1-\frac1{n+2}\right)^{n+1}=\exp\left((n+1)\log\left(1-\tfrac1{n+2}\right)\right)$ a
$$(n+1)\log\left(1-\tfrac1{n+2}\right)=\frac{\log(1-\frac1{n+2})}{-\frac1{n+2}}\cdot\left(-\frac{n+1}{n+2}\right)\to1\cdot(-1)=-1.$$
Tedy $B_n\to e^{-1}$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\sin\frac1n\cdot\frac{(n+1)^{n+2}}{(n+2)^{n+1}}=1\cdot\frac1e=\frac1e.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1/e$',
    x: [0, 61], y: [0.3, 0.8],
    seq: { a: n => Math.sin(1 / n) * (n + 1) * Math.pow((n + 1) / (n + 2), n + 1), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 1 / Math.E, label: '1/e' }],
  }],
},
{
  id: 'zelina-1-28', n: 28, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu v závislosti na parametru $\alpha\in\mathbb R$:
$$\lim_{n\to\infty}\left(\sqrt{\log(n+1)}-\sqrt{\log n}\right)\cdot n^\alpha.$$`,
  answer: String.raw`$0$ pro $\alpha\le1$, $\;+\infty$ pro $\alpha>1$.`,
  hint: String.raw`Rozšiřte rozdíl odmocnin: dostanete $\frac{\log(1+\frac1n)}{\sqrt{\log(n+1)}+\sqrt{\log n}}\,n^\alpha$, a $\log(1+\frac1n)\approx\frac1n$.`,
  tags: ['limita s parametrem', 'rozšíření odmocnin', 'růstová škála'],
  note: 'V ručně psaném řešení zdroje je tento příklad nedořešený (otazník).',
  steps: [
    { t: 'Rozšíření', b: String.raw`
$$\sqrt{\log(n+1)}-\sqrt{\log n}=\frac{\log(n+1)-\log n}{\sqrt{\log(n+1)}+\sqrt{\log n}}=\frac{\log(1+\frac1n)}{\sqrt{\log(n+1)}+\sqrt{\log n}}.$$
Tedy
$$a_n=\frac{\log(1+\frac1n)}{\frac1n}\cdot\frac{n^{\alpha-1}}{\sqrt{\log(n+1)}+\sqrt{\log n}}.$$
První zlomek $\to1$ (Heine, známá limita).` },
    { t: 'Případ α ≤ 1', b: String.raw`$0< n^{\alpha-1}\le1$ je omezená, zatímco jmenovatel $\sqrt{\log(n+1)}+\sqrt{\log n}\to+\infty$. Druhý zlomek je součin omezené posloupnosti a posloupnosti jdoucí k nule, tedy $\to0$. Limita je $0$ (i pro $\alpha=1$!).` },
    { t: 'Případ α > 1', b: String.raw`$\sqrt{\log(n+1)}+\sqrt{\log n}\le2\sqrt{\log(2n)}$, proto
$$\frac{n^{\alpha-1}}{\sqrt{\log(n+1)}+\sqrt{\log n}}\ge\frac{n^{\alpha-1}}{2\sqrt{\log 2n}}\to+\infty$$
podle růstové škály ($\log^{1/2}n\ll n^{\beta}$ pro $\beta>0$). Limita je $+\infty$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(\sqrt{\log(n+1)}-\sqrt{\log n}\right)n^\alpha=\begin{cases}0,&\alpha\le1,\\+\infty,&\alpha>1.\end{cases}$$` },
  ],
  graphs: [{
    title: 'Spojitá verze $(\\sqrt{\\log(x+1)}-\\sqrt{\\log x})\\,x^\\alpha$ pro tři hodnoty $\\alpha$',
    x: [1, 300], y: [0, 3.5],
    fns: [
      { f: x => (Math.sqrt(Math.log(x + 1)) - Math.sqrt(Math.log(x))) * Math.pow(x, 0.5), label: '$\\alpha=1/2$', plain: 'α=1/2' },
      { f: x => (Math.sqrt(Math.log(x + 1)) - Math.sqrt(Math.log(x))) * x, label: '$\\alpha=1$', plain: 'α=1' },
      { f: x => (Math.sqrt(Math.log(x + 1)) - Math.sqrt(Math.log(x))) * Math.pow(x, 1.5), label: '$\\alpha=3/2$', plain: 'α=3/2' },
    ],
    hlines: [{ y: 0, label: '0' }],
  }],
},
{
  id: 'zelina-1-29', n: 29, cat: 'fce', level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to\frac{3\pi}{2}}\frac{\sin(\sin(\cos x))\,\cos x}{\cos\left(\frac\pi2\sin x\right)}.$$`,
  answer: String.raw`$\dfrac4\pi$`,
  hint: String.raw`Substituce $t=x-\frac{3\pi}2$: $\cos x=\sin t$, $\sin x=-\cos t$ a $\cos\left(\frac\pi2\cos t\right)=\sin\left(\frac\pi2(1-\cos t)\right)$.`,
  tags: ['VOLSF', 'substituce', 'goniometrické vzorce'],
  steps: [
    { t: 'Rozklad', b: String.raw`Na $P\left(\frac{3\pi}{2},\pi\right)$ je $\cos x\ne0$, a tedy i $\sin(\cos x)\ne0$ (neboť $0<|\cos x|\le1<\pi$):
$$\frac{\sin(\sin(\cos x))\cos x}{\cos(\frac\pi2\sin x)}=\frac{\sin(\sin(\cos x))}{\sin(\cos x)}\cdot\frac{\sin(\cos x)}{\cos x}\cdot\frac{\cos^2x}{\cos(\frac\pi2\sin x)}.$$` },
    { t: 'První dva činitele (VOLSF)', b: String.raw`$\cos x\to0$ a $\cos x\ne0$ na prstencovém okolí, tedy $\frac{\sin(\cos x)}{\cos x}\to1$. Dále $\sin(\cos x)\to0$, nenulové, tedy $\frac{\sin(\sin(\cos x))}{\sin(\cos x)}\to1$.` },
    { t: 'Substituce', b: String.raw`$t=x-\frac{3\pi}{2}\to0$: $\cos x=\sin t$, $\sin x=-\cos t$, a
$$\cos\left(\tfrac\pi2\sin x\right)=\cos\left(\tfrac\pi2\cos t\right)=\sin\left(\tfrac\pi2-\tfrac\pi2\cos t\right)=\sin\left(\tfrac\pi2(1-\cos t)\right).$$
Tedy s $w=\frac\pi2(1-\cos t)\to0$ ($w\ne0$ pro $0<|t|<2\pi$):
$$\frac{\cos^2x}{\cos(\frac\pi2\sin x)}=\frac{\sin^2t}{t^2}\cdot\frac{t^2}{1-\cos t}\cdot\frac{w}{\sin w}\cdot\frac2\pi\to1\cdot2\cdot1\cdot\frac2\pi=\frac4\pi.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to\frac{3\pi}2}\frac{\sin(\sin(\cos x))\cos x}{\cos(\frac\pi2\sin x)}=1\cdot1\cdot\frac4\pi=\frac4\pi.$$
(Zdroj počítá poslední podíl l'Hospitalovým pravidlem – výsledek stejný.)` },
  ],
  graphs: [{
    title: 'Graf v okolí bodu $3\\pi/2$',
    x: [3.3, 6.1], y: [0.6, 1.4],
    fns: [{ f: x => Math.abs(x - 1.5 * Math.PI) < 1e-3 ? NaN : sin(sin(cos(x))) * cos(x) / cos(Math.PI / 2 * sin(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 4 / Math.PI, label: '4/π' }],
    points: [{ x: 1.5 * Math.PI, y: 4 / Math.PI, open: true }],
  }],
},
{
  id: 'zelina-1-30', n: 30, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{\sin(1/3n)}{\log\left(1-n+\sqrt{n^2+1}\right)}.$$`,
  answer: String.raw`$\dfrac23$`,
  hint: String.raw`$\sqrt{n^2+1}-n=\frac{1}{\sqrt{n^2+1}+n}=:y_n\to0^+$, takže jmenovatel je $\log(1+y_n)\approx y_n\approx\frac1{2n}$.`,
  tags: ['rozšíření odmocnin', 'Heine', 'známé limity'],
  note: 'Rozpor se zdrojem: ručně psané řešení uvádí −2/3 (chyba ve znaménku při úpravě argumentu logaritmu). Argument 1−n+√(n²+1) je větší než 1, logaritmus i sinus jsou kladné, správně je +2/3 (ověřeno numericky).',
  steps: [
    { t: 'Úprava jmenovatele', b: String.raw`
$$1-n+\sqrt{n^2+1}=1+y_n,\qquad y_n:=\sqrt{n^2+1}-n=\frac{1}{\sqrt{n^2+1}+n}.$$
Zřejmě $y_n>0$ a $y_n\to0$. Pozor na znaménko: argument logaritmu je <b>větší</b> než $1$, jmenovatel je kladný.` },
    { t: 'Rozklad', b: String.raw`
$$\frac{\sin\frac1{3n}}{\log(1+y_n)}=\frac{\sin\frac1{3n}}{\frac1{3n}}\cdot\frac{y_n}{\log(1+y_n)}\cdot\frac{\frac1{3n}}{y_n}.$$` },
    { t: 'Limity', b: String.raw`Heine + známé limity: $\frac{\sin(1/3n)}{1/3n}\to1$, $\frac{\log(1+y_n)}{y_n}\to1$ (protože $y_n\to0$, $y_n\ne0$). A
$$\frac{\frac1{3n}}{y_n}=\frac{\sqrt{n^2+1}+n}{3n}=\frac{\sqrt{1+n^{-2}}+1}{3}\to\frac23.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\frac{\sin(1/3n)}{\log(1-n+\sqrt{n^2+1})}=\frac23.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2/3$ (kladná!)',
    x: [0, 51], y: [0.6, 1],
    seq: { a: n => Math.sin(1 / (3 * n)) / Math.log1p(1 / (Math.sqrt(n * n + 1) + n)), from: 1, to: 50, label: '$a_n$' },
    hlines: [{ y: 2 / 3, label: 'L = 2/3' }],
  }],
},
{
  id: 'zelina-1-31', n: 31, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\bigl[(x+2)\log(x+1)-(x+3)\log(x+2)+\log x\bigr].$$`,
  answer: String.raw`$-1$`,
  hint: String.raw`Přeskupte: $(x+2)\bigl[\log(x+1)-\log(x+2)\bigr]+\bigl[\log x-\log(x+2)\bigr]$.`,
  tags: ['typ ∞−∞', 'logaritmus', 'známé limity'],
  steps: [
    { t: 'Přeskupení', b: String.raw`Z $(x+3)\log(x+2)=(x+2)\log(x+2)+\log(x+2)$:
$$(x+2)\log(x+1)-(x+3)\log(x+2)+\log x=(x+2)\log\frac{x+1}{x+2}+\log\frac{x}{x+2}.$$` },
    { t: 'První člen', b: String.raw`$\frac{x+1}{x+2}=1-\frac1{x+2}$. S $y=-\frac1{x+2}\to0$, $y\ne0$:
$$(x+2)\log\left(1-\tfrac1{x+2}\right)=-\frac{\log(1+y)}{y}\to-1$$
podle VOLSF (vnější $\frac{\log(1+y)}{y}\to1$).` },
    { t: 'Druhý člen', b: String.raw`$\frac{x}{x+2}\to1$ a $\log$ je spojitý v $1$, tedy $\log\frac{x}{x+2}\to0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}\bigl[(x+2)\log(x+1)-(x+3)\log(x+2)+\log x\bigr]=-1+0=-1.$$` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $-1$',
    x: [0.1, 30], y: [-3, 0],
    fns: [{ f: x => (x + 2) * ln(x + 1) - (x + 3) * ln(x + 2) + ln(x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -1, label: 'L = −1' }],
  }],
},
{
  id: 'zelina-1-32', n: 32, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu v závislosti na $k\in\mathbb Z$:
$$\lim_{x\to\frac\pi4}\frac{\sin\left(\pi\left(x-\frac\pi4\right)\right)}{\cos2x}\cdot\left(x-\frac\pi4\right)^k.$$`,
  answer: String.raw`$k=0$: $-\frac\pi2$; $\;k\ge1$: $0$; $\;k\le-1$ sudé: $-\infty$; $\;k\le-1$ liché: limita neexistuje ($-\infty$ zprava, $+\infty$ zleva).`,
  hint: String.raw`Substituce $t=x-\frac\pi4$: $\cos 2x=\cos\left(2t+\frac\pi2\right)=-\sin2t$. Zlomek pak jde k $-\frac\pi2$ a o výsledku rozhoduje $t^k$.`,
  tags: ['limita s parametrem', 'substituce', 'jednostranné limity'],
  steps: [
    { t: 'Substituce', b: String.raw`$t=x-\frac\pi4\to0$, $t\ne0$. Pak $\cos2x=\cos\left(2t+\frac\pi2\right)=-\sin2t$ a
$$\frac{\sin(\pi t)}{-\sin 2t}\,t^k=-\frac{\sin\pi t}{\pi t}\cdot\frac{2t}{\sin2t}\cdot\frac\pi2\cdot t^k.$$` },
    { t: 'Limita zlomku', b: String.raw`Známé limity (VOLSF, $\pi t\ne0$, $2t\ne0$): $\frac{\sin\pi t}{\pi t}\to1$, $\frac{2t}{\sin 2t}\to1$. Tedy zlomek $\to-\frac\pi2\ne0$ a výsledek závisí na $\lim t^k$.` },
    { t: 'Rozbor podle k', b: String.raw`
<ul>
<li>$k=0$: $t^0=1$, limita $=-\frac\pi2$.</li>
<li>$k\ge1$: $t^k\to0$, limita $=-\frac\pi2\cdot0=0$.</li>
<li>$k\le-1$ sudé: $t^k=\frac{1}{t^{|k|}}\to+\infty$, limita $=-\infty$.</li>
<li>$k\le-1$ liché: $t^k\to+\infty$ pro $t\to0+$ a $t^k\to-\infty$ pro $t\to0-$; jednostranné limity jsou $-\infty$ a $+\infty$, oboustranná limita <b>neexistuje</b>.</li>
</ul>` },
  ],
  graphs: [{
    title: 'Výraz pro $k=-2,-1,0,1$',
    x: [Math.PI / 4 - 0.7, Math.PI / 4 + 0.7], y: [-6, 4],
    fns: [
      { f: x => sin(Math.PI * (x - Math.PI / 4)) / cos(2 * x), label: '$k=0$', plain: 'k=0' },
      { f: x => sin(Math.PI * (x - Math.PI / 4)) / cos(2 * x) * (x - Math.PI / 4), label: '$k=1$', plain: 'k=1' },
      { f: x => sin(Math.PI * (x - Math.PI / 4)) / cos(2 * x) / (x - Math.PI / 4), label: '$k=-1$', plain: 'k=−1' },
      { f: x => sin(Math.PI * (x - Math.PI / 4)) / cos(2 * x) / Math.pow(x - Math.PI / 4, 2), label: '$k=-2$', plain: 'k=−2' },
    ],
    hlines: [{ y: -Math.PI / 2, label: '−π/2' }],
    points: [{ x: Math.PI / 4, y: -Math.PI / 2, open: true }, { x: Math.PI / 4, y: 0, open: true }],
  }],
},
{
  id: 'zelina-1-33', n: 33, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(2e^{\frac{4x}{x+1}}-1\right)^{\frac{x^2+1}{3x}}.$$`,
  answer: String.raw`$e^{8/3}$`,
  hint: String.raw`Typ $1^\infty$; $g(x)-1=2\left(e^{\frac{4x}{x+1}}-1\right)$ a použijte $\frac{e^y-1}{y}\to1$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`$g(x)=2e^{\frac{4x}{x+1}}-1\to2-1=1$ a na okolí nuly je $g(x)>0$. Typ $1^\infty$:
$$g(x)^{\frac{x^2+1}{3x}}=\exp\left(\frac{\log g(x)}{g(x)-1}\cdot\frac{x^2+1}{3}\cdot\frac{g(x)-1}{x}\right).$$` },
    { t: 'Podíl (g − 1)/x', b: String.raw`S $y(x)=\frac{4x}{x+1}\to0$:
$$\frac{g(x)-1}{x}=\frac{2\left(e^{y(x)}-1\right)}{x}=2\cdot\frac{e^{y(x)}-1}{y(x)}\cdot\frac{4}{x+1}.$$
$y(x)=0\iff x=0$, takže na $P(0,1)$ je $y(x)\ne0$ a podle VOLSF $\frac{e^{y}-1}{y}\to1$. Tedy $\frac{g(x)-1}{x}\to2\cdot1\cdot4=8$.` },
    { t: 'VOLSF pro logaritmus', b: String.raw`$g(x)=1\iff e^{y(x)}=1\iff x=0$, takže $g(x)\ne1$ na $P(0,1)$ a $\frac{\log g(x)}{g(x)-1}\to1$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to1\cdot\frac13\cdot8=\frac83$, tedy
$$\lim_{x\to0}\left(2e^{\frac{4x}{x+1}}-1\right)^{\frac{x^2+1}{3x}}=e^{8/3}\approx14{,}39.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-0.1, 1], y: [0, 40],
    fns: [{ f: x => Math.pow(2 * Math.exp(4 * x / (x + 1)) - 1, (x * x + 1) / (3 * x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(8 / 3), label: 'e^{8/3}' }],
    points: [{ x: 0, y: Math.exp(8 / 3), open: true }],
  }],
},
{
  id: 'zelina-1-34', n: 34, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to\pi}\left(-\cos x\right)^{\operatorname{cotg}^2x}.$$`,
  answer: String.raw`$e^{-1/2}$`,
  hint: String.raw`Typ $1^\infty$. Využijte $\sin^2x=(1-\cos x)(1+\cos x)$.`,
  tags: ['typ 1^∞', 'VOLSF', 'goniometrické vzorce'],
  steps: [
    { t: 'Přepis', b: String.raw`Blízko $\pi$ je $-\cos x>0$, $-\cos x\to1$:
$$(-\cos x)^{\operatorname{cotg}^2x}=\exp\left(\frac{\cos^2x}{\sin^2x}\log(-\cos x)\right).$$` },
    { t: 'Rozklad', b: String.raw`
$$\frac{\cos^2x\,\log(-\cos x)}{\sin^2x}=\cos^2x\cdot\frac{\log(-\cos x)}{-\cos x-1}\cdot\frac{-(1+\cos x)}{(1-\cos x)(1+\cos x)}=\cos^2x\cdot\frac{\log(-\cos x)}{-\cos x-1}\cdot\frac{-1}{1-\cos x}.$$
(Na $P(\pi,\pi)$ je $1+\cos x\ne0$, krácení je tedy v pořádku.)` },
    { t: 'Limity', b: String.raw`$\cos^2x\to1$; VOLSF: $-\cos x\to1$ a $-\cos x\ne1$ na $P(\pi,\pi)$, tedy $\frac{\log(-\cos x)}{-\cos x-1}\to1$; $\frac{-1}{1-\cos x}\to-\frac12$ (spojitost).` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to\pi}(-\cos x)^{\operatorname{cotg}^2x}=e^{-1/2}=\frac1{\sqrt e}.$$` },
  ],
  graphs: [{
    title: 'Graf $(-\\cos x)^{\\operatorname{cotg}^2x}$ v okolí $\\pi$',
    x: [Math.PI - 1.4, Math.PI + 1.4], y: [0, 1],
    fns: [{ f: x => Math.pow(-cos(x), Math.pow(cotg(x), 2)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-0.5), label: 'e^{−1/2}' }],
    points: [{ x: Math.PI, y: Math.exp(-0.5), open: true }],
  }],
},
{
  id: 'zelina-1-35', n: 35, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(\frac\pi2-\operatorname{arctg}5n\right)\operatorname{cotg}\frac3n.$$`,
  answer: String.raw`$\dfrac1{15}$`,
  hint: String.raw`$\frac\pi2-\operatorname{arctg}5n=\operatorname{arctg}\frac1{5n}$ a $\operatorname{cotg}\frac3n=\frac1{\operatorname{tg}(3/n)}$.`,
  tags: ['typ 0·∞', 'Heine', 'známé limity'],
  steps: [
    { t: 'Úprava', b: String.raw`Pro $t>0$ je $\frac\pi2-\operatorname{arctg}t=\operatorname{arctg}\frac1t$. Pro $n\ge2$ je $0<\frac3n<\frac\pi2$ a
$$\left(\frac\pi2-\operatorname{arctg}5n\right)\operatorname{cotg}\frac3n=\frac{\operatorname{arctg}\frac1{5n}}{\frac1{5n}}\cdot\frac{\frac3n}{\operatorname{tg}\frac3n}\cdot\frac{\frac1{5n}}{\frac3n}.$$` },
    { t: 'Limity', b: String.raw`Heine + známé limity $\frac{\operatorname{arctg}y}{y}\to1$, $\frac{\operatorname{tg}y}{y}\to1$: první dva zlomky $\to1$. Třetí je konstantní: $\frac{1/(5n)}{3/n}=\frac1{15}$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(\frac\pi2-\operatorname{arctg}5n\right)\operatorname{cotg}\frac3n=\frac1{15}.$$
(Zdroj počítá l'Hospitalem po přechodu k funkci – stejný výsledek.)` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1/15$',
    x: [0, 61], y: [0, 0.08],
    seq: { a: n => Math.atan(1 / (5 * n)) / Math.tan(3 / n), from: 2, to: 60, label: '$a_n$' },
    hlines: [{ y: 1 / 15, label: '1/15' }],
  }],
},
{
  id: 'zelina-1-36', n: 36, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to1-}\frac{\sqrt{e^2-e^{2x}}}{\arccos x}.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`$\sqrt{e^2-e^{2x}}=e\sqrt{1-e^{2x-2}}$ a srovnejte s $\sqrt{2-2x}$. Pro $\arccos x$ použijte substituci $x=\cos t$: $2-2\cos t=4\sin^2\frac t2$.`,
  tags: ['VOLSF', 'substituce', 'jednostranná limita'],
  steps: [
    { t: 'Rozklad', b: String.raw`Pro $x\in(-1,1)$:
$$\frac{\sqrt{e^2-e^{2x}}}{\arccos x}=e\cdot\sqrt{\frac{1-e^{2x-2}}{2-2x}}\cdot\frac{\sqrt{2-2x}}{\arccos x}.$$` },
    { t: 'Prostřední činitel', b: String.raw`S $y=2x-2\to0-$, $y\ne0$: $\frac{1-e^{y}}{-y}=\frac{e^y-1}{y}\to1$ (VOLSF). Ze spojitosti odmocniny $\sqrt{\cdot}\to1$.` },
    { t: 'Poslední činitel', b: String.raw`Položme $t=\arccos x$; pro $x\to1-$ je $t\to0+$, $t\ne0$, a $x=\cos t$. Pak
$$\frac{\sqrt{2-2\cos t}}{t}=\frac{\sqrt{4\sin^2\frac t2}}{t}=\frac{\sin\frac t2}{\frac t2}\to1.$$
(Substituce je oprávněná podle VOLSF: $\arccos$ je spojitá a prostá.)` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to1-}\frac{\sqrt{e^2-e^{2x}}}{\arccos x}=e\cdot1\cdot1=e.$$` },
  ],
  graphs: [{
    title: 'Graf $\\frac{\\sqrt{e^2-e^{2x}}}{\\arccos x}$',
    x: [-1, 1], y: [0, 3.2],
    fns: [{ f: x => Math.sqrt(Math.E * Math.E - Math.exp(2 * x)) / arccos(x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.E, label: 'e' }],
    points: [{ x: 1, y: Math.E, open: true }],
  }],
},
{
  id: 'zelina-1-37', n: 37, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(1-\frac{\operatorname{arctg}n}{\sqrt{2n^2+1}}\right)^{n/3}.$$`,
  answer: String.raw`$e^{-\frac{\pi}{6\sqrt2}}$`,
  hint: String.raw`Typ $1^\infty$ s $y_n=\frac{\operatorname{arctg}n}{\sqrt{2n^2+1}}\to0$; pak $\frac n3\,y_n\to\frac{\pi}{6\sqrt2}$.`,
  tags: ['typ 1^∞', 'Heine', 'známé limity'],
  steps: [
    { t: 'Přepis', b: String.raw`$y_n=\frac{\operatorname{arctg}n}{\sqrt{2n^2+1}}\in(0,1)$, $y_n\to0$ (čitatel omezený, jmenovatel $\to\infty$).
$$(1-y_n)^{n/3}=\exp\left(\frac{\log(1-y_n)}{-y_n}\cdot\left(-\frac n3\,y_n\right)\right).$$` },
    { t: 'Limity', b: String.raw`Heine: $\frac{\log(1-y_n)}{-y_n}\to1$ ($-y_n\to0$, nenulové). Dále
$$\frac n3\,y_n=\frac13\cdot\operatorname{arctg}n\cdot\frac{1}{\sqrt{2+n^{-2}}}\to\frac13\cdot\frac\pi2\cdot\frac1{\sqrt2}=\frac{\pi}{6\sqrt2}.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(1-\frac{\operatorname{arctg}n}{\sqrt{2n^2+1}}\right)^{n/3}=e^{-\frac{\pi}{6\sqrt2}}\approx0{,}691.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $e^{-\\pi/(6\\sqrt2)}$',
    x: [0, 81], y: [0.6, 0.85],
    seq: { a: n => Math.pow(1 - Math.atan(n) / Math.sqrt(2 * n * n + 1), n / 3), from: 1, to: 80, label: '$a_n$' },
    hlines: [{ y: Math.exp(-Math.PI / (6 * Math.SQRT2)), label: 'L ≈ 0,691' }],
  }],
},
{
  id: 'zelina-1-38', n: 38, cat: 'fce', level: 3,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to1}\frac{(x-1)^2}{\log(\cos(\pi2^x))}.$$`,
  answer: String.raw`$-\dfrac{1}{2\pi^2\log^22}$`,
  hint: String.raw`$\log g\approx g-1$ pro $g=\cos(\pi2^x)\to1$. Pak $\cos(\pi2^x)-1=\cos w-1$ s $w=\pi(2^x-2)$ (perioda $2\pi$) a $\frac{w}{x-1}\to2\pi\log2$.`,
  tags: ['VOLSF', 'známé limity', 'goniometrie'],
  steps: [
    { t: 'Rozklad', b: String.raw`Označme $g(x)=\cos(\pi2^x)\to\cos2\pi=1$. Pak
$$\frac{(x-1)^2}{\log g(x)}=\frac{g(x)-1}{\log g(x)}\cdot\frac{(x-1)^2}{g(x)-1}.$$` },
    { t: 'Podmínka (P)', b: String.raw`$\cos(\pi u)=1$ právě pro sudá celá $u$. Funkce $2^x$ je rostoucí a spojitá, pro $x\in P(1,\delta)$ (malé $\delta$) leží $2^x$ v $(2-\varepsilon,2+\varepsilon)\setminus\{2\}$, tedy $g(x)\ne1$. Podle VOLSF $\frac{\log g}{g-1}\to1$, tedy i převrácená hodnota.` },
    { t: 'Podíl (g − 1)/(x − 1)²', b: String.raw`Díky periodicitě $\cos(\pi2^x)=\cos\left(\pi(2^x-2)\right)$. S $w(x)=\pi(2^x-2)\to0$, $w\ne0$ na $P(1,\delta)$:
$$\frac{g(x)-1}{(x-1)^2}=\frac{\cos w-1}{w^2}\cdot\left(\frac{w}{x-1}\right)^2,\qquad \frac{w}{x-1}=2\pi\cdot\frac{2^{x-1}-1}{x-1}\to2\pi\log2.$$
Tedy $\frac{g-1}{(x-1)^2}\to-\frac12\cdot4\pi^2\log^22=-2\pi^2\log^22$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to1}\frac{(x-1)^2}{\log(\cos(\pi2^x))}=1\cdot\frac{1}{-2\pi^2\log^22}=-\frac1{2\pi^2\log^22}\approx-0{,}1054.$$
(Zdroj počítá l'Hospitalem dvakrát – stejný výsledek.)` },
  ],
  graphs: [{
    title: 'Graf v okolí bodu $1$',
    x: [0.65, 1.28], y: [-0.2, 0],
    fns: [{ f: x => (x - 1) * (x - 1) / Math.log(Math.cos(Math.PI * Math.pow(2, x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -1 / (2 * Math.PI * Math.PI * Math.LN2 * Math.LN2), label: 'L ≈ −0,105' }],
    points: [{ x: 1, y: -1 / (2 * Math.PI * Math.PI * Math.LN2 * Math.LN2), open: true }],
  }],
},
{
  id: 'zelina-1-39', n: 39, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{\sqrt{\log(n^2+4)-\log(n^2)}}{\operatorname{arccotg}n}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Čitatel je $\sqrt{\log(1+\frac4{n^2})}\approx\frac2n$, jmenovatel $\operatorname{arccotg}n=\operatorname{arctg}\frac1n\approx\frac1n$.`,
  tags: ['Heine', 'známé limity', 'logaritmus'],
  steps: [
    { t: 'Úprava', b: String.raw`$\log(n^2+4)-\log n^2=\log\left(1+\frac4{n^2}\right)$ a pro $n>0$ je $\operatorname{arccotg}n=\operatorname{arctg}\frac1n$. Tedy
$$\frac{\sqrt{\log(1+\frac4{n^2})}}{\operatorname{arctg}\frac1n}=\sqrt{\frac{\log(1+\frac4{n^2})}{\frac4{n^2}}}\cdot\frac{\frac2n}{\operatorname{arctg}\frac1n}.$$` },
    { t: 'Limity', b: String.raw`Heine + známé limity: $\frac{\log(1+4/n^2)}{4/n^2}\to1$, odmocnina $\to1$ (spojitost); $\frac{2/n}{\operatorname{arctg}(1/n)}=2\cdot\frac{1/n}{\operatorname{arctg}(1/n)}\to2$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\frac{\sqrt{\log(n^2+4)-\log(n^2)}}{\operatorname{arccotg}n}=1\cdot2=2.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2$',
    x: [0, 51], y: [1.5, 2.2],
    seq: { a: n => Math.sqrt(Math.log1p(4 / (n * n))) / Math.atan(1 / n), from: 1, to: 50, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  id: 'zelina-1-40', n: 40, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\left(\frac{x}{1-e^{-x}}\right)^{\frac1{\sqrt{1-\cos x}}}.$$`,
  answer: String.raw`$e^{\sqrt2/2}$`,
  hint: String.raw`Typ $1^\infty$; $g(x)-1=\frac{x-1+e^{-x}}{1-e^{-x}}$ a $\lim\frac{e^{-x}-1+x}{x^2}=\frac12$.`,
  tags: ['typ 1^∞', 'VOLSF', 'l\'Hospitalovo pravidlo'],
  steps: [
    { t: 'Přepis', b: String.raw`$g(x)=\frac{x}{1-e^{-x}}\to1$ (převrácená známá limita). Typ $1^\infty$:
$$\exp\left(\frac{\log g(x)}{g(x)-1}\cdot\frac{g(x)-1}{\sqrt{1-\cos x}}\right),\qquad g(x)-1=\frac{x-1+e^{-x}}{1-e^{-x}}.$$` },
    { t: 'Rozklad', b: String.raw`
$$\frac{g(x)-1}{\sqrt{1-\cos x}}=\frac{e^{-x}-1+x}{x^2}\cdot\frac{x}{1-e^{-x}}\cdot\sqrt{\frac{x^2}{1-\cos x}}.$$` },
    { t: 'Limity činitelů', b: String.raw`$\frac{e^{-x}-1+x}{x^2}\overset{\text{l'H}}{=}\frac{-e^{-x}+1}{2x}\to\frac12$ (poslední je známá limita $\frac{1-e^{-x}}{x}\to1$); $\frac{x}{1-e^{-x}}\to1$; $\sqrt{\frac{x^2}{1-\cos x}}\to\sqrt2$.` },
    { t: 'VOLSF', b: String.raw`Pro $x>0$ je $e^{-x}>1-x$, tedy $x-1+e^{-x}>0$ a $g(x)>1$. Podle VOLSF $\frac{\log g}{g-1}\to1$.` },
    { t: 'Závěr', b: String.raw`Exponent $\to\frac12\cdot1\cdot\sqrt2=\frac{\sqrt2}{2}$:
$$\lim_{x\to0+}\left(\frac{x}{1-e^{-x}}\right)^{\frac1{\sqrt{1-\cos x}}}=e^{\sqrt2/2}\approx2{,}028.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x>0$',
    x: [0, 3], y: [1.8, 2.3],
    fns: [{ f: x => x > 0 ? Math.pow(x / (1 - Math.exp(-x)), 1 / Math.sqrt(1 - cos(x))) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(Math.SQRT2 / 2), label: 'e^{√2/2}' }],
    points: [{ x: 0, y: Math.exp(Math.SQRT2 / 2), open: true }],
  }],
},
{
  id: 'zelina-1-42', n: 42, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}a_n,\quad\text{kde } a_1=4,\ a_{n+1}=3-\frac{2}{a_n}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Ukažte indukcí $a_n>2$ a že posloupnost klesá: $a_{n+1}-a_n=-\frac{(a_n-1)(a_n-2)}{a_n}$. Pevné body: $L=3-\frac2L$.`,
  tags: ['rekurentní posloupnost', 'monotonie', 'omezenost'],
  note: 'V ručně psaném řešení zdroje jsou jen vypočtené první členy (bez závěru).',
  steps: [
    { t: 'Omezenost zdola', b: String.raw`Indukcí: $a_1=4>2$. Je-li $a_n>2$, pak $\frac2{a_n}<1$ a $a_{n+1}=3-\frac2{a_n}>2$. Tedy $a_n>2$ pro všechna $n$.` },
    { t: 'Monotonie', b: String.raw`
$$a_{n+1}-a_n=3-\frac2{a_n}-a_n=-\frac{a_n^2-3a_n+2}{a_n}=-\frac{(a_n-1)(a_n-2)}{a_n}<0,$$
protože $a_n>2$. Posloupnost je <b>ostře klesající</b>.` },
    { t: 'Existence a hodnota limity', b: String.raw`Klesající a zdola omezená posloupnost má vlastní limitu $L\ge2$. Přechodem k limitě v rekurenci (aritmetika limit, $L\ne0$):
$$L=3-\frac2L\iff L^2-3L+2=0\iff L\in\{1,2\}.$$
Protože $L\ge2$, je $L=2$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}a_n=2.$$
(První členy: $4,\ \frac52,\ \frac{11}5,\ \frac{23}{11},\ \frac{47}{23},\dots$; obecně $a_n=\frac{3\cdot2^{n-1}-1}{3\cdot2^{n-2}-1}$, což lze ověřit indukcí.)` },
  ],
  graphs: [{
    title: 'Členy rekurentní posloupnosti a limita $2$',
    x: [0, 16], y: [1.8, 4.2],
    seq: { a: n => { let a = 4; for (let i = 1; i < n; i++) a = 3 - 2 / a; return a; }, from: 1, to: 15, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  id: 'zelina-1-43', n: 43, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\frac{\cos x}{\sqrt{1+3x^2}}\right)^{\frac{1}{\sin^2x}}.$$`,
  answer: String.raw`$e^{-2}$`,
  hint: String.raw`Typ $1^\infty$. $\cos x-\sqrt{1+3x^2}=(\cos x-1)-(\sqrt{1+3x^2}-1)$, každou závorku vydělte $x^2$.`,
  tags: ['typ 1^∞', 'VOLSF', 'rozšíření odmocnin'],
  steps: [
    { t: 'Přepis', b: String.raw`$g(x)=\frac{\cos x}{\sqrt{1+3x^2}}\to1$. Pro $x\ne0$ je $\cos x\le1<\sqrt{1+3x^2}$, tedy $g(x)<1$, $g(x)\ne1$ (podmínka P). Typ $1^\infty$:
$$g(x)^{\frac1{\sin^2x}}=\exp\left(\frac{\log g(x)}{g(x)-1}\cdot\frac{g(x)-1}{\sin^2x}\right).$$` },
    { t: 'Podíl (g − 1)/sin²x', b: String.raw`
$$\frac{g(x)-1}{\sin^2x}=\frac{x^2}{\sin^2x}\cdot\frac{1}{\sqrt{1+3x^2}}\cdot\left(\frac{\cos x-1}{x^2}-\frac{\sqrt{1+3x^2}-1}{x^2}\right).$$
$\frac{\cos x-1}{x^2}\to-\frac12$, $\;\frac{\sqrt{1+3x^2}-1}{x^2}=\frac{3}{\sqrt{1+3x^2}+1}\to\frac32$.
Tedy $\frac{g-1}{\sin^2x}\to1\cdot1\cdot\left(-\frac12-\frac32\right)=-2$.` },
    { t: 'VOLSF a závěr', b: String.raw`$\frac{\log g}{g-1}\to1$ podle VOLSF. Exponent $\to-2$:
$$\lim_{x\to0}\left(\frac{\cos x}{\sqrt{1+3x^2}}\right)^{\frac1{\sin^2x}}=e^{-2}.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.4, 1.4], y: [0, 0.25],
    fns: [{ f: x => Math.pow(cos(x) / Math.sqrt(1 + 3 * x * x), 1 / Math.pow(sin(x), 2)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-2), label: 'e^{−2}' }],
    points: [{ x: 0, y: Math.exp(-2), open: true }],
  }],
},
{
  id: 'zelina-1-45', n: 45, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\sqrt[n]{\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}}.$$`,
  answer: String.raw`$\dfrac{2}{\sqrt3}$`,
  hint: String.raw`Rozšiřte rozdíl odmocnin: dostanete $\frac{2^n}{\sqrt{3^n+2\cdot2^n}+\sqrt{3^n+2^n}}$. Pak vytkněte $3^{n/2}$ a použijte dva strážníky.`,
  tags: ['rozšíření odmocnin', 'n-tá odmocnina', 'dva strážníci'],
  steps: [
    { t: 'Rozšíření', b: String.raw`
$$\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}=\frac{2^n}{\sqrt{3^n+2\cdot2^n}+\sqrt{3^n+2^n}}=\frac{2^n}{3^{n/2}\,s_n},$$
kde $s_n=\sqrt{1+2\left(\frac23\right)^n}+\sqrt{1+\left(\frac23\right)^n}$.` },
    { t: 'Odmocnina', b: String.raw`
$$\sqrt[n]{\frac{2^n}{3^{n/2}s_n}}=\frac{2}{\sqrt3}\cdot\frac{1}{\sqrt[n]{s_n}}.$$` },
    { t: 'Dva strážníci', b: String.raw`$\left(\frac23\right)^n\le\frac23$, tedy $2\le s_n\le\sqrt{\frac73}+\sqrt{\frac53}=:c$. Proto
$$\sqrt[n]{2}\le\sqrt[n]{s_n}\le\sqrt[n]{c},$$
a protože $\sqrt[n]{a}\to1$ pro každé $a>0$, je podle věty o dvou strážnících $\sqrt[n]{s_n}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\sqrt[n]{\sqrt{3^n+2\cdot2^n}-\sqrt{3^n+2^n}}=\frac{2}{\sqrt3}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2/\\sqrt3$',
    x: [0, 61], y: [0.3, 1.3],
    seq: { a: n => (2 / Math.sqrt(3)) / Math.pow(Math.sqrt(1 + 2 * Math.pow(2 / 3, n)) + Math.sqrt(1 + Math.pow(2 / 3, n)), 1 / n), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 2 / Math.sqrt(3), label: '2/√3' }],
  }],
},
{
  id: 'zelina-1-46', n: 46, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to1}\frac{x^{2x}-1}{\log(x^3)+(x-1)^2}.$$`,
  answer: String.raw`$\dfrac23$`,
  hint: String.raw`$x^{2x}-1=e^{2x\log x}-1$. Čitatel i jmenovatel vydělte $x-1$ a použijte $\frac{\log x}{x-1}\to1$.`,
  tags: ['VOLSF', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Čitatel', b: String.raw`$x^{2x}-1=e^{2x\log x}-1$. S $y(x)=2x\log x\to0$ ($y\ne0$ pro $x\ne1$ blízko $1$):
$$\frac{x^{2x}-1}{x-1}=\frac{e^{y}-1}{y}\cdot2x\cdot\frac{\log x}{x-1}\to1\cdot2\cdot1=2.$$
(VOLSF s vnější $\frac{e^z-1}{z}\to1$; $\frac{\log x}{x-1}\to1$ je známá limita.)` },
    { t: 'Jmenovatel', b: String.raw`
$$\frac{\log(x^3)+(x-1)^2}{x-1}=3\cdot\frac{\log x}{x-1}+(x-1)\to3.$$` },
    { t: 'Závěr', b: String.raw`Podíl obou výrazů (jmenovatel má nenulovou limitu):
$$\lim_{x\to1}\frac{x^{2x}-1}{\log(x^3)+(x-1)^2}=\frac23.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí bodu $1$',
    x: [0.3, 2], y: [0, 5],
    fns: [{ f: x => (Math.pow(x, 2 * x) - 1) / (3 * Math.log(x) + (x - 1) * (x - 1)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 2 / 3, label: 'L = 2/3' }],
    points: [{ x: 1, y: 2 / 3, open: true }],
  }],
},
{
  id: 'zelina-1-47', n: 47, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(\sqrt{n^2+2n}-n\right)^{3n}.$$`,
  answer: String.raw`$e^{-3/2}$`,
  hint: String.raw`$\sqrt{n^2+2n}-n=\frac{2}{\sqrt{1+2/n}+1}\to1$ – typ $1^\infty$. Spočtěte $3n(b_n-1)$.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'Heine'],
  steps: [
    { t: 'Základ', b: String.raw`$b_n=\sqrt{n^2+2n}-n=\frac{2n}{\sqrt{n^2+2n}+n}=\frac{2}{\sqrt{1+\frac2n}+1}\to1$. Typ $1^\infty$:
$$b_n^{3n}=\exp\left(\frac{\log b_n}{b_n-1}\cdot3n(b_n-1)\right).$$` },
    { t: 'Rozdíl b_n − 1', b: String.raw`
$$b_n-1=\frac{1-\sqrt{1+\frac2n}}{\sqrt{1+\frac2n}+1}=\frac{-\frac2n}{\left(1+\sqrt{1+\frac2n}\right)^2},\qquad 3n(b_n-1)=\frac{-6}{\left(1+\sqrt{1+\frac2n}\right)^2}\to-\frac64=-\frac32.$$` },
    { t: 'Heine', b: String.raw`$b_n<1$ pro všechna $n$, $b_n\to1$, proto podle Heineovy věty $\frac{\log b_n}{b_n-1}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(\sqrt{n^2+2n}-n\right)^{3n}=e^{-3/2}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $e^{-3/2}$',
    x: [0, 61], y: [0.15, 0.45],
    seq: { a: n => Math.pow(2 / (Math.sqrt(1 + 2 / n) + 1), 3 * n), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: Math.exp(-1.5), label: 'e^{−3/2}' }],
  }],
},
{
  id: 'zelina-1-48', n: 48, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{\sqrt[3]{n^3+6n}-\sqrt[3]{n^3+7}}{\sqrt{n^2+4}-\sqrt{n^2+1}}.$$`,
  answer: String.raw`$\dfrac43$`,
  hint: String.raw`Rozšiřte čitatel ($A-B=\frac{A^3-B^3}{A^2+AB+B^2}$) i jmenovatel ($\sqrt a-\sqrt b=\frac{a-b}{\sqrt a+\sqrt b}$).`,
  tags: ['rozšíření odmocnin', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření', b: String.raw`S $A=\sqrt[3]{n^3+6n}$, $B=\sqrt[3]{n^3+7}$:
$$A-B=\frac{6n-7}{A^2+AB+B^2},\qquad \sqrt{n^2+4}-\sqrt{n^2+1}=\frac{3}{\sqrt{n^2+4}+\sqrt{n^2+1}}.$$
Tedy zlomek je
$$\frac{(6n-7)\left(\sqrt{n^2+4}+\sqrt{n^2+1}\right)}{3\left(A^2+AB+B^2\right)}.$$` },
    { t: 'Vytknutí', b: String.raw`Vytkneme $n$ ze závorky s odmocninami a $n^2$ z $A^2+AB+B^2$:
$$\frac{\left(6-\frac7n\right)\left(\sqrt{1+\frac4{n^2}}+\sqrt{1+\frac1{n^2}}\right)}{3\left(\sqrt[3]{1+\frac6{n^2}}^{\,2}+\sqrt[3]{1+\frac6{n^2}}\sqrt[3]{1+\frac7{n^3}}+\sqrt[3]{1+\frac7{n^3}}^{\,2}\right)}.$$` },
    { t: 'Závěr', b: String.raw`Ze spojitosti odmocnin a aritmetiky limit:
$$\lim_{n\to\infty}\ldots=\frac{6\cdot2}{3\cdot3}=\frac43.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $4/3$',
    x: [0, 81], y: [-0.2, 1.5],
    seq: { a: n => (cbrt(n ** 3 + 6 * n) - cbrt(n ** 3 + 7)) / (3 / (Math.sqrt(n * n + 4) + Math.sqrt(n * n + 1))), from: 1, to: 80, label: '$a_n$' },
    hlines: [{ y: 4 / 3, label: 'L = 4/3' }],
  }],
},
{
  id: 'zelina-1-49', n: 49, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\frac{\log(x^3-\operatorname{arctg}x)}{\log(x^2+\operatorname{arctg}x)}.$$`,
  answer: String.raw`$\dfrac32$`,
  hint: String.raw`Vytkněte uvnitř logaritmů $x^3$ resp. $x^2$ a vydělte $\log x$. (Zdroj používá dva strážníky s $\pm\frac\pi2$.)`,
  tags: ['logaritmus', 'vytknutí', 'dva strážníci'],
  steps: [
    { t: 'Vytknutí', b: String.raw`Pro $x>1$:
$$\log(x^3-\operatorname{arctg}x)=3\log x+\log\left(1-\frac{\operatorname{arctg}x}{x^3}\right),\qquad \log(x^2+\operatorname{arctg}x)=2\log x+\log\left(1+\frac{\operatorname{arctg}x}{x^2}\right).$$` },
    { t: 'Dělení log x', b: String.raw`
$$\frac{\log(x^3-\operatorname{arctg}x)}{\log(x^2+\operatorname{arctg}x)}=\frac{3+\frac{1}{\log x}\log\left(1-\frac{\operatorname{arctg}x}{x^3}\right)}{2+\frac1{\log x}\log\left(1+\frac{\operatorname{arctg}x}{x^2}\right)}.$$
$\operatorname{arctg}x$ je omezený ($|\operatorname{arctg} x|<\frac\pi2$), tedy $\frac{\operatorname{arctg}x}{x^3}\to0$, $\frac{\operatorname{arctg}x}{x^2}\to0$, logaritmy $\to\log1=0$ a $\frac1{\log x}\to0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to+\infty}\frac{\log(x^3-\operatorname{arctg}x)}{\log(x^2+\operatorname{arctg}x)}=\frac{3+0}{2+0}=\frac32.$$
Alternativa (zdroj): $\frac{\log(x^3-\frac\pi2)}{\log(x^2+\frac\pi2)}\le f(x)\le\frac{\log(x^3+\frac\pi2)}{\log(x^2-\frac\pi2)}$ a obě meze $\to\frac32$ (dva strážníci).` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $3/2$',
    x: [2, 300], y: [1, 1.6],
    fns: [{ f: x => ln(x ** 3 - arctg(x)) / ln(x * x + arctg(x)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 1.5, label: 'L = 3/2' }],
  }],
},
{
  id: 'zelina-1-50', n: 50, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{\sqrt[n]{2^n+3^n}}{\sqrt[2n]{4^n+\sqrt n}}.$$`,
  answer: String.raw`$\dfrac32$`,
  hint: String.raw`Vytkněte $3^n$ a $4^n$, zbylé odmocniny jdou k $1$ podle dvou strážníků.`,
  tags: ['n-tá odmocnina', 'dva strážníci', 'vytknutí'],
  steps: [
    { t: 'Vytknutí', b: String.raw`
$$\frac{\sqrt[n]{2^n+3^n}}{\sqrt[2n]{4^n+\sqrt n}}=\frac{3\sqrt[n]{1+\left(\frac23\right)^n}}{2\sqrt[2n]{1+\frac{\sqrt n}{4^n}}}.$$` },
    { t: 'Dva strážníci', b: String.raw`$1\le\sqrt[n]{1+(\frac23)^n}\le\sqrt[n]{\frac53}\to1$. Dále $\frac{\sqrt n}{4^n}\le\frac14$ (pro $n\ge1$), tedy $1\le\sqrt[2n]{1+\frac{\sqrt n}{4^n}}\le\sqrt[2n]{\frac54}\to1$. Obě odmocniny $\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\frac{\sqrt[n]{2^n+3^n}}{\sqrt[2n]{4^n+\sqrt n}}=\frac32.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $3/2$',
    x: [0, 41], y: [1.4, 2.4],
    seq: { a: n => 3 * Math.pow(1 + Math.pow(2 / 3, n), 1 / n) / (2 * Math.pow(1 + Math.sqrt(n) / Math.pow(4, n), 1 / (2 * n))), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1.5, label: 'L = 3/2' }],
  }],
},
{
  id: 'zelina-1-51', n: 51, cat: 'fce', level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\left(\frac{\log(\sin x+\cos x)}{\log(\cos x-\sin x)}\right)^3.$$`,
  answer: String.raw`$-1$`,
  hint: String.raw`Oba logaritmy nahraďte argumentem minus jedna ($\frac{\log(1+u)}{u}\to1$) a podíl $\frac{\sin x+\cos x-1}{\cos x-\sin x-1}$ vydělte $x$.`,
  tags: ['VOLSF', 'známé limity'],
  steps: [
    { t: 'Rozklad', b: String.raw`Označme $u(x)=\sin x+\cos x-1$, $v(x)=\cos x-\sin x-1$; obě $\to0$.
$$\frac{\log(1+u)}{\log(1+v)}=\frac{\log(1+u)}{u}\cdot\frac{v}{\log(1+v)}\cdot\frac{u}{v}.$$` },
    { t: 'Podíl u/v', b: String.raw`
$$\frac{u}{v}=\frac{\frac{\sin x}{x}+\frac{\cos x-1}{x}}{\frac{\cos x-1}{x}-\frac{\sin x}x}\to\frac{1+0}{0-1}=-1.$$
($\frac{\cos x-1}{x}=\frac{\cos x-1}{x^2}\cdot x\to0$.)` },
    { t: 'Podmínka (P) a VOLSF', b: String.raw`$\frac{u}{x}\to1$ a $\frac vx\to-1$, takže $u,v\ne0$ na nějakém $P(0,\delta)$. Podle VOLSF $\frac{\log(1+u)}{u}\to1$, $\frac{\log(1+v)}{v}\to1$.` },
    { t: 'Závěr', b: String.raw`Vnitřní podíl $\to-1$, ze spojitosti třetí mocniny:
$$\lim_{x\to0}\left(\frac{\log(\sin x+\cos x)}{\log(\cos x-\sin x)}\right)^3=(-1)^3=-1.$$` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-0.6, 0.7], y: [-3, 0],
    fns: [{ f: x => Math.pow(ln(sin(x) + cos(x)) / ln(cos(x) - sin(x)), 3), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -1, label: 'L = −1' }],
    points: [{ x: 0, y: -1, open: true }],
  }],
},
{
  id: 'zelina-1-55', n: 55, cat: 'fce', level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0}\frac{e^{\sin2x}-e^{\arcsin x}}{\operatorname{tg}x}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Vytkněte $e^{\arcsin x}$: čitatel je $e^{\arcsin x}\left(e^{\sin2x-\arcsin x}-1\right)$.`,
  tags: ['VOLSF', 'známé limity', 'typ 0/0'],
  steps: [
    { t: 'Úprava', b: String.raw`S $y(x)=\sin2x-\arcsin x\to0$:
$$\frac{e^{\sin2x}-e^{\arcsin x}}{\operatorname{tg}x}=e^{\arcsin x}\cdot\frac{e^{y(x)}-1}{y(x)}\cdot\frac{y(x)}{x}\cdot\frac{x}{\operatorname{tg}x}.$$` },
    { t: 'Podíl y/x', b: String.raw`$\frac{y(x)}{x}=2\cdot\frac{\sin2x}{2x}-\frac{\arcsin x}{x}\to2-1=1$. Protože limita je nenulová, je $y(x)\ne0$ na nějakém $P(0,\delta)$ – podmínka (P) pro VOLSF.` },
    { t: 'Závěr', b: String.raw`$e^{\arcsin x}\to1$, $\frac{e^y-1}{y}\to1$ (VOLSF), $\frac{x}{\operatorname{tg}x}\to1$:
$$\lim_{x\to0}\frac{e^{\sin2x}-e^{\arcsin x}}{\operatorname{tg}x}=1\cdot1\cdot1\cdot1=1.$$
(Zdroj: jedno použití l'Hospitalova pravidla, $\frac{2\cos2x\,e^{\sin2x}-\frac{e^{\arcsin x}}{\sqrt{1-x^2}}}{1/\cos^2x}\to2-1=1$.)` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1, 1], y: [-1.6, 1.2],
    fns: [{ f: x => (Math.exp(sin(2 * x)) - Math.exp(arcsin(x))) / tg(x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 1, label: 'L = 1' }],
    points: [{ x: 0, y: 1, open: true }],
  }],
},
{
  id: 'zelina-1-56', n: 56, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(1+\frac{1}{\sqrt{n^4+2n^3}-\sqrt{n^4+1}}\right)^n.$$`,
  answer: String.raw`$e$`,
  hint: String.raw`$d_n=\sqrt{n^4+2n^3}-\sqrt{n^4+1}=\frac{2n^3-1}{\sqrt{n^4+2n^3}+\sqrt{n^4+1}}\approx n$, takže jde o typ $\left(1+\frac1{d_n}\right)^n$ s $\frac{n}{d_n}\to1$.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'Heine'],
  steps: [
    { t: 'Rozšíření', b: String.raw`
$$d_n=\sqrt{n^4+2n^3}-\sqrt{n^4+1}=\frac{2n^3-1}{\sqrt{n^4+2n^3}+\sqrt{n^4+1}}>0,\qquad d_n\to+\infty.$$` },
    { t: 'Přepis', b: String.raw`S $y_n=\frac1{d_n}\to0+$:
$$\left(1+y_n\right)^n=\exp\left(\frac{\log(1+y_n)}{y_n}\cdot\frac{n}{d_n}\right).$$` },
    { t: 'Limity', b: String.raw`Heine: $\frac{\log(1+y_n)}{y_n}\to1$. A
$$\frac{n}{d_n}=\frac{n\left(\sqrt{n^4+2n^3}+\sqrt{n^4+1}\right)}{2n^3-1}=\frac{\sqrt{1+\frac2n}+\sqrt{1+\frac1{n^4}}}{2-\frac1{n^3}}\to\frac{2}{2}=1.$$` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(1+\frac{1}{\sqrt{n^4+2n^3}-\sqrt{n^4+1}}\right)^n=e^1=e.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $e$',
    x: [0, 61], y: [2, 4.5],
    seq: { a: n => Math.pow(1 + (Math.sqrt(n ** 4 + 2 * n ** 3) + Math.sqrt(n ** 4 + 1)) / (2 * n ** 3 - 1), n), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: Math.E, label: 'e' }],
  }],
},
{
  id: 'zelina-1-63', n: 63, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{(n+4)^{100}-(n+3)^{100}}{(n+2)^{100}-n^{100}}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Binomická věta: $n^{100}$ se odečte, rozhoduje koeficient u $n^{99}$.`,
  tags: ['binomická věta', 'polynomy'],
  steps: [
    { t: 'Binomická věta', b: String.raw`$(n+a)^{100}=n^{100}+100a\,n^{99}+P_a(n)$, kde $\deg P_a\le98$. Tedy
$$(n+4)^{100}-(n+3)^{100}=100n^{99}+P_4(n)-P_3(n),\qquad (n+2)^{100}-n^{100}=200n^{99}+P_2(n).$$` },
    { t: 'Dělení n⁹⁹', b: String.raw`
$$\frac{100+\frac{P_4(n)-P_3(n)}{n^{99}}}{200+\frac{P_2(n)}{n^{99}}}\to\frac{100+0}{200+0}=\frac12,$$
protože podíl polynomu stupně $\le98$ a $n^{99}$ jde k nule.` },
  ],
  graphs: [{
    title: 'Členy pro $n=200,\\dots,3000$ – pomalá konvergence k $1/2$',
    x: [190, 3010], y: [0, 1.8],
    seq: { a: n => (Math.pow(1 + 4 / n, 100) - Math.pow(1 + 3 / n, 100)) / (Math.pow(1 + 2 / n, 100) - 1), from: 200, to: 3000, label: '$a_n$' },
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
  }],
},
{
  id: 'zelina-1-64', n: 64, cat: 'fce', level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\frac{\sin\left(\sqrt{x+1}-\sqrt x\right)}{\sqrt{x+2}-\sqrt{x+1}}.$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Oba rozdíly odmocnin rozšiřte; argument sinu jde k nule, použijte $\frac{\sin y}{y}\to1$.`,
  tags: ['rozšíření odmocnin', 'VOLSF', 'známé limity'],
  steps: [
    { t: 'Rozšíření', b: String.raw`$y(x)=\sqrt{x+1}-\sqrt x=\frac{1}{\sqrt{x+1}+\sqrt x}\to0$, $y(x)>0$; $\sqrt{x+2}-\sqrt{x+1}=\frac{1}{\sqrt{x+2}+\sqrt{x+1}}$.` },
    { t: 'Rozklad', b: String.raw`
$$\frac{\sin y(x)}{\sqrt{x+2}-\sqrt{x+1}}=\frac{\sin y}{y}\cdot\frac{\sqrt{x+2}+\sqrt{x+1}}{\sqrt{x+1}+\sqrt x}=\frac{\sin y}{y}\cdot\frac{\sqrt{1+\frac2x}+\sqrt{1+\frac1x}}{\sqrt{1+\frac1x}+1}.$$` },
    { t: 'Závěr', b: String.raw`VOLSF ($y\ne0$): $\frac{\sin y}{y}\to1$; druhý zlomek $\to\frac22=1$:
$$\lim_{x\to+\infty}\frac{\sin(\sqrt{x+1}-\sqrt x)}{\sqrt{x+2}-\sqrt{x+1}}=1.$$` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $1$',
    x: [0, 30], y: [0.9, 1.7],
    fns: [{ f: x => sin(sqrt(x + 1) - sqrt(x)) / (sqrt(x + 2) - sqrt(x + 1)), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'zelina-1-65', n: 65, cat: 'posl', level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\sqrt[n]{n^2+n^3+n^4+2^n+3^n+4^n}.$$`,
  answer: String.raw`$4$`,
  hint: String.raw`Vytkněte $4^n$ (nejrychleji rostoucí člen) a použijte dva strážníky.`,
  tags: ['n-tá odmocnina', 'dva strážníci', 'růstová škála'],
  steps: [
    { t: 'Vytknutí', b: String.raw`
$$\sqrt[n]{n^2+n^3+n^4+2^n+3^n+4^n}=4\sqrt[n]{1+\frac{n^2}{4^n}+\frac{n^3}{4^n}+\frac{n^4}{4^n}+\left(\tfrac12\right)^n+\left(\tfrac34\right)^n}=4\sqrt[n]{c_n}.$$` },
    { t: 'Dva strážníci', b: String.raw`Pro $n\ge4$ je $n^4\le4^n$, a tedy i $n^2,n^3\le4^n$. Pak $1\le c_n\le6$ a
$$1\le\sqrt[n]{c_n}\le\sqrt[n]{6}\to1.$$
Podle věty o dvou strážnících $\sqrt[n]{c_n}\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\sqrt[n]{n^2+n^3+n^4+2^n+3^n+4^n}=4.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $4$',
    x: [0, 61], y: [3.5, 6],
    seq: { a: n => 4 * Math.pow((n * n + n ** 3 + n ** 4) / Math.pow(4, n) + Math.pow(0.5, n) + Math.pow(0.75, n) + 1, 1 / n), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 4, label: 'L = 4' }],
  }],
},
{
  id: 'zelina-1-67', n: 67, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{\log(n^2+n+1)-\log(n^2+n)}{\sqrt{n^4+2}-\sqrt{n^4+1}}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Čitatel je $\log\left(1+\frac{1}{n^2+n}\right)$, jmenovatel rozšiřte.`,
  tags: ['rozšíření odmocnin', 'Heine', 'známé limity'],
  steps: [
    { t: 'Úprava', b: String.raw`$\log(n^2+n+1)-\log(n^2+n)=\log(1+y_n)$, $y_n=\frac1{n^2+n}\to0+$. Jmenovatel: $\sqrt{n^4+2}-\sqrt{n^4+1}=\frac1{\sqrt{n^4+2}+\sqrt{n^4+1}}$.` },
    { t: 'Rozklad', b: String.raw`
$$\frac{\log(1+y_n)}{y_n}\cdot\frac{\sqrt{n^4+2}+\sqrt{n^4+1}}{n^2+n}=\frac{\log(1+y_n)}{y_n}\cdot\frac{\sqrt{1+\frac2{n^4}}+\sqrt{1+\frac1{n^4}}}{1+\frac1n}.$$` },
    { t: 'Závěr', b: String.raw`Heine: první zlomek $\to1$; druhý $\to\frac{2}{1}$:
$$\lim_{n\to\infty}\frac{\log(n^2+n+1)-\log(n^2+n)}{\sqrt{n^4+2}-\sqrt{n^4+1}}=2.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2$',
    x: [0, 41], y: [0.8, 2.2],
    seq: { a: n => Math.log1p(1 / (n * n + n)) * (Math.sqrt(n ** 4 + 2) + Math.sqrt(n ** 4 + 1)), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  id: 'zelina-1-68', n: 68, cat: 'posl', level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(n^4+(-1)^nn^2\right)\sin\left(\frac{n+1}{n^5}\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`$\sin y_n\approx y_n=\frac{n+1}{n^5}$; zbytek je $(1+\frac{(-1)^n}{n^2})(1+\frac1n)$.`,
  tags: ['Heine', 'známé limity', 'omezená krát nulová'],
  steps: [
    { t: 'Rozklad', b: String.raw`$y_n=\frac{n+1}{n^5}\to0$, $y_n>0$:
$$\left(n^4+(-1)^nn^2\right)\sin y_n=\frac{\sin y_n}{y_n}\cdot\left(1+\frac{(-1)^n}{n^2}\right)\left(1+\frac1n\right).$$` },
    { t: 'Limity', b: String.raw`Heine: $\frac{\sin y_n}{y_n}\to1$. $\frac{(-1)^n}{n^2}\to0$ (omezená krát jdoucí k nule), $\frac1n\to0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(n^4+(-1)^nn^2\right)\sin\frac{n+1}{n^5}=1\cdot1\cdot1=1.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1$',
    x: [0, 41], y: [0.8, 2.2],
    seq: { a: n => (n ** 4 + (n % 2 ? -1 : 1) * n * n) * Math.sin((n + 1) / n ** 5), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'zelina-1-69', n: 69, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(\log(n^6+5n^3+1)-\log(n^6+1)\right)\cdot\left(n^3+\cos n\right).$$`,
  answer: String.raw`$5$`,
  hint: String.raw`Rozdíl logaritmů je $\log\left(1+\frac{5n^3}{n^6+1}\right)$.`,
  tags: ['Heine', 'známé limity', 'omezená krát nulová'],
  steps: [
    { t: 'Úprava', b: String.raw`$y_n=\frac{5n^3}{n^6+1}\to0+$ a $\log(n^6+5n^3+1)-\log(n^6+1)=\log(1+y_n)$.
$$\log(1+y_n)(n^3+\cos n)=\frac{\log(1+y_n)}{y_n}\cdot\frac{5n^3(n^3+\cos n)}{n^6+1}=\frac{\log(1+y_n)}{y_n}\cdot\frac{5\left(1+\frac{\cos n}{n^3}\right)}{1+\frac1{n^6}}.$$` },
    { t: 'Limity', b: String.raw`Heine: první zlomek $\to1$. $\frac{\cos n}{n^3}\to0$ (omezená $\cos n$ krát $\frac1{n^3}\to0$).` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(\log(n^6+5n^3+1)-\log(n^6+1)\right)(n^3+\cos n)=1\cdot5=5.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $5$',
    x: [0, 41], y: [1, 5.5],
    seq: { a: n => Math.log1p(5 * n ** 3 / (n ** 6 + 1)) * (n ** 3 + Math.cos(n)), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 5, label: 'L = 5' }],
  }],
},
{
  id: 'zelina-1-71', n: 71, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{n\to\infty}\frac{(n+1)^5-n^5}{n^4\sqrt[n]{\log(n+1)}}\cdot\sin\left(n\frac\pi2\right).$$`,
  answer: String.raw`Limita neexistuje (podposloupnost $n=4k$ jde k $0$, podposloupnost $n=4k+1$ k $5$).`,
  hint: String.raw`Zlomek konverguje k $5$ (u $\sqrt[n]{\log(n+1)}$ použijte dva strážníky), ale $\sin\frac{n\pi}{2}$ nabývá periodicky hodnot $1,0,-1,0$.`,
  tags: ['vybraná posloupnost', 'limita neexistuje', 'dva strážníci', 'n-tá odmocnina'],
  note: 'V ručně psaném řešení zdroje je tento příklad nedořešený (otazník).',
  steps: [
    { t: 'Zlomek', b: String.raw`$(n+1)^5-n^5=5n^4+P(n)$, $\deg P\le3$, tedy $\frac{(n+1)^5-n^5}{n^4}=5+\frac{P(n)}{n^4}\to5$.` },
    { t: 'n-tá odmocnina z logaritmu', b: String.raw`Pro $n\ge2$ je $n+1\ge e$, tedy $1\le\log(n+1)\le n$ (protože $\log(n+1)\le n$ pro $n\ge1$). Pak
$$1\le\sqrt[n]{\log(n+1)}\le\sqrt[n]{n}\to1,$$
a podle dvou strážníků $\sqrt[n]{\log(n+1)}\to1$. Celý zlomek $b_n=\frac{(n+1)^5-n^5}{n^4\sqrt[n]{\log(n+1)}}\to5$.` },
    { t: 'Vybrané posloupnosti', b: String.raw`$\sin\frac{n\pi}{2}$ je $0$ pro sudá $n$, $1$ pro $n=4k+1$, $-1$ pro $n=4k+3$.
<ul><li>$n=4k$: $a_{4k}=b_{4k}\cdot0=0\to0$.</li>
<li>$n=4k+1$: $a_{4k+1}=b_{4k+1}\to5$.</li></ul>` },
    { t: 'Závěr', b: String.raw`Dvě vybrané posloupnosti mají různé limity ($0\ne5$), proto <b>limita neexistuje</b>. (Hromadné body jsou $-5,0,5$.)` },
  ],
  graphs: [{
    title: 'Členy posloupnosti: hromadné body $5$, $0$, $-5$',
    x: [0, 61], y: [-7, 7],
    seq: { a: n => n * (Math.pow(1 + 1 / n, 5) - 1) / Math.exp(Math.log(Math.log(n + 1)) / n) * [0, 1, 0, -1][n % 4], from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 5, label: '5' }, { y: 0, label: '0' }, { y: -5, label: '−5' }],
  }],
},
{
  id: 'zelina-1-72', n: 72, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to+\infty}\left(\sqrt{x^2+2x}-x\right)^x.$$`,
  answer: String.raw`$e^{-1/2}=\dfrac{1}{\sqrt e}$`,
  hint: String.raw`Typ $1^\infty$: $b(x)=\frac{2}{\sqrt{1+2/x}+1}$, spočtěte $\lim x(b(x)-1)$.`,
  tags: ['typ 1^∞', 'rozšíření odmocnin', 'VOLSF'],
  note: 'Rozpor se zdrojem: ručně psané řešení uvádí √e (ztracené znaménko minus v x(b−1)). Správně je e^{−1/2} – základ je menší než 1, ověřeno numericky; srovnej s příkladem 47 (stejný základ, exponent 3n, výsledek e^{−3/2}).',
  steps: [
    { t: 'Základ', b: String.raw`$b(x)=\sqrt{x^2+2x}-x=\frac{2x}{\sqrt{x^2+2x}+x}=\frac{2}{\sqrt{1+\frac2x}+1}\to1$, a $b(x)<1$ pro $x>0$. Typ $1^\infty$:
$$b(x)^x=\exp\left(\frac{\log b(x)}{b(x)-1}\cdot x(b(x)-1)\right).$$` },
    { t: 'Limita x(b − 1)', b: String.raw`
$$b(x)-1=\frac{1-\sqrt{1+\frac2x}}{\sqrt{1+\frac2x}+1}=\frac{-\frac2x}{\left(1+\sqrt{1+\frac2x}\right)^2},\qquad x(b(x)-1)=\frac{-2}{\left(1+\sqrt{1+\frac2x}\right)^2}\to-\frac24=-\frac12.$$
Pozor na znaménko: základ je menší než $1$, exponent proto jde k zápornému číslu.` },
    { t: 'VOLSF a závěr', b: String.raw`$b(x)\ne1$, VOLSF: $\frac{\log b}{b-1}\to1$. Tedy
$$\lim_{x\to+\infty}\left(\sqrt{x^2+2x}-x\right)^x=e^{-1/2}.$$` },
  ],
  graphs: [{
    title: 'Graf funkce a limita $e^{-1/2}$',
    x: [0, 40], y: [0.5, 1.05],
    fns: [{ f: x => Math.pow(2 / (Math.sqrt(1 + 2 / x) + 1), x), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.exp(-0.5), label: 'e^{−1/2}' }],
  }],
},
{
  id: 'zelina-1-73', n: 73, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(\sin^2\left(n+\frac1n\right)+\cos^2n\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`$\cos^2n=1-\sin^2n$ a $\sin^2a-\sin^2b=\sin(a-b)\sin(a+b)$.`,
  tags: ['goniometrické vzorce', 'omezená krát nulová'],
  note: 'V ručně psaném řešení zdroje je tento příklad nedořešený (otazník).',
  steps: [
    { t: 'Úprava', b: String.raw`$\cos^2n=1-\sin^2n$, tedy
$$\sin^2\left(n+\tfrac1n\right)+\cos^2n=1+\sin^2\left(n+\tfrac1n\right)-\sin^2n.$$` },
    { t: 'Rozdíl čtverců sinů', b: String.raw`Platí $\sin^2a-\sin^2b=(\sin a-\sin b)(\sin a+\sin b)=\sin(a-b)\sin(a+b)$ (součtové vzorce). S $a=n+\frac1n$, $b=n$:
$$\sin^2\left(n+\tfrac1n\right)-\sin^2n=\sin\frac1n\cdot\sin\left(2n+\frac1n\right).$$` },
    { t: 'Limita', b: String.raw`$\sin\frac1n\to0$ a $\left|\sin\left(2n+\frac1n\right)\right|\le1$ je omezená. Součin omezené a nulové posloupnosti jde k $0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\left(\sin^2\left(n+\frac1n\right)+\cos^2n\right)=1+0=1.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1$',
    x: [0, 61], y: [0.6, 1.4],
    seq: { a: n => Math.pow(Math.sin(n + 1 / n), 2) + Math.pow(Math.cos(n), 2), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'zelina-1-75', n: 75, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{\sqrt{n^8+n^3}-n^4}{\sqrt[3]{n^6+5n^3}-n^2}.$$`,
  answer: String.raw`$\dfrac{3}{10}$`,
  hint: String.raw`Čitatel rozšiřte o $\sqrt{n^8+n^3}+n^4$, jmenovatel o $A^2+An^2+n^4$ ($A=\sqrt[3]{n^6+5n^3}$).`,
  tags: ['rozšíření odmocnin', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření', b: String.raw`
$$\sqrt{n^8+n^3}-n^4=\frac{n^3}{\sqrt{n^8+n^3}+n^4},\qquad A-n^2=\frac{5n^3}{A^2+An^2+n^4},\quad A=\sqrt[3]{n^6+5n^3}.$$` },
    { t: 'Podíl', b: String.raw`
$$\frac{n^3}{\sqrt{n^8+n^3}+n^4}\cdot\frac{A^2+An^2+n^4}{5n^3}=\frac15\cdot\frac{\sqrt[3]{1+\frac5{n^3}}^{\,2}+\sqrt[3]{1+\frac5{n^3}}+1}{\sqrt{1+\frac1{n^5}}+1}.$$
(Vytkli jsme $n^4$ v čitateli i jmenovateli.)` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\frac{\sqrt{n^8+n^3}-n^4}{\sqrt[3]{n^6+5n^3}-n^2}=\frac15\cdot\frac{3}{2}=\frac{3}{10}.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $3/10$',
    x: [0, 41], y: [0.2, 0.4],
    seq: { a: n => (n ** 3 / (Math.sqrt(n ** 8 + n ** 3) + n ** 4)) / (5 * n ** 3 / (Math.pow(cbrt(n ** 6 + 5 * n ** 3), 2) + cbrt(n ** 6 + 5 * n ** 3) * n * n + n ** 4)), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 0.3, label: 'L = 3/10' }],
  }],
},
{
  id: 'zelina-1-76', n: 76, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu nebo dokažte, že neexistuje:
$$\lim_{x\to0}\frac{\sqrt{e^{(x^6)}-1}}{x\log(\cos x)}.$$`,
  answer: String.raw`Limita neexistuje: limita zprava je $-2$, zleva $2$.`,
  hint: String.raw`$\sqrt{e^{x^6}-1}\approx\sqrt{x^6}=|x|^3$, kdežto $x\log\cos x\approx-\frac{x^3}{2}$. Rozhoduje $\frac{|x|^3}{x^3}=\operatorname{sgn}x$.`,
  tags: ['jednostranné limity', 'limita neexistuje', 'VOLSF'],
  steps: [
    { t: 'Rozklad', b: String.raw`Pro $0<|x|<\frac\pi2$:
$$\frac{\sqrt{e^{x^6}-1}}{x\log\cos x}=\sqrt{\frac{e^{x^6}-1}{x^6}}\cdot\frac{\cos x-1}{\log\cos x}\cdot\frac{x^2}{\cos x-1}\cdot\frac{\sqrt{x^6}}{x^3}.$$` },
    { t: 'Limity prvních činitelů', b: String.raw`VOLSF: $\frac{e^{x^6}-1}{x^6}\to1$ ($x^6\ne0$), odmocnina $\to1$; $\frac{\cos x-1}{\log\cos x}\to1$ ($\cos x\ne1$ na $P(0,2\pi)$); $\frac{x^2}{\cos x-1}\to-2$.` },
    { t: 'Rozhodující činitel', b: String.raw`$\sqrt{x^6}=|x|^3$, tedy $\frac{\sqrt{x^6}}{x^3}=\operatorname{sgn}x$: pro $x>0$ je $1$, pro $x<0$ je $-1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0+}=1\cdot1\cdot(-2)\cdot1=-2,\qquad\lim_{x\to0-}=1\cdot1\cdot(-2)\cdot(-1)=2.$$
Jednostranné limity jsou různé, oboustranná limita <b>neexistuje</b>.` },
  ],
  graphs: [{
    title: 'Graf funkce – skok mezi $2$ a $-2$',
    x: [-1.2, 1.2], y: [-3, 3],
    fns: [{ f: x => Math.sqrt(Math.exp(x ** 6) - 1) / (x * Math.log(Math.cos(x))), label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: 2, label: 'zleva 2' }, { y: -2, label: 'zprava −2' }],
    points: [{ x: 0, y: 2, open: true }, { x: 0, y: -2, open: true }],
  }],
},
{
  id: 'zelina-1-77', n: 77, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\left(\sqrt[n]{n^n+n}-n\right).$$`,
  answer: String.raw`$0$`,
  hint: String.raw`$\sqrt[n]{n^n+n}=n\left(1+n^{1-n}\right)^{1/n}$ a pro $t\ge0$ platí $(1+t)^{1/n}\le1+\frac tn$ (Bernoulliho nerovnost).`,
  tags: ['dva strážníci', 'Bernoulliho nerovnost', 'n-tá odmocnina'],
  steps: [
    { t: 'Vytknutí', b: String.raw`
$$\sqrt[n]{n^n+n}-n=n\left(\sqrt[n]{1+n^{1-n}}-1\right).$$` },
    { t: 'Odhad', b: String.raw`Dolní odhad: $\sqrt[n]{1+n^{1-n}}\ge1$, tedy výraz $\ge0$.
Horní odhad: podle Bernoulliho nerovnosti $\left(1+\frac tn\right)^n\ge1+t$, tedy $\sqrt[n]{1+t}\le1+\frac tn$ pro $t\ge0$. S $t=n^{1-n}$:
$$0\le n\left(\sqrt[n]{1+n^{1-n}}-1\right)\le n\cdot\frac{n^{1-n}}{n}=n^{1-n}=\frac{1}{n^{n-1}}.$$` },
    { t: 'Dva strážníci', b: String.raw`$\frac1{n^{n-1}}\le\frac1n\to0$ pro $n\ge2$. Podle věty o dvou strážnících
$$\lim_{n\to\infty}\left(\sqrt[n]{n^n+n}-n\right)=0.$$
(Zdroj postupuje přes vzorec $a^n-b^n=(a-b)\sum a^{n-1-i}b^i$ – stejný výsledek.)` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $0$',
    x: [0, 16], y: [0, 1.1],
    seq: { a: n => n * Math.expm1(Math.log1p(Math.pow(n, 1 - n)) / n), from: 1, to: 15, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  id: 'zelina-1-79', n: 79, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{\left(1+\frac1n\right)^{120}-\left(1+\frac2n\right)^{80}}{\left(1-\frac1n\right)^{100}+\left(1+\frac3n\right)^{100}-2}.$$`,
  answer: String.raw`$-\dfrac15$`,
  hint: String.raw`Typ $\frac00$. Vynásobte čitatel i jmenovatel $n$ a použijte $\lim_{y\to0}\frac{(1+y)^m-1}{y}=m$.`,
  tags: ['binomická věta', 'Heine', 'známé limity'],
  steps: [
    { t: 'Známá limita', b: String.raw`$\lim_{y\to0}\frac{(1+y)^m-1}{y}=m$ (derivace funkce $t^m$ v bodě $1$, nebo binomická věta). Podle Heineovy věty pro $y_n=\frac an\to0$:
$$n\left[\left(1+\tfrac an\right)^m-1\right]=a\cdot\frac{(1+\frac an)^m-1}{\frac an}\to a\,m.$$` },
    { t: 'Čitatel', b: String.raw`
$$n\cdot\text{čitatel}=n\left[\left(1+\tfrac1n\right)^{120}-1\right]-n\left[\left(1+\tfrac2n\right)^{80}-1\right]\to120-160=-40.$$` },
    { t: 'Jmenovatel', b: String.raw`
$$n\cdot\text{jmenovatel}=n\left[\left(1-\tfrac1n\right)^{100}-1\right]+n\left[\left(1+\tfrac3n\right)^{100}-1\right]\to-100+300=200.$$` },
    { t: 'Závěr', b: String.raw`Zlomek je podílem obou (jmenovatel má nenulovou limitu):
$$\lim_{n\to\infty}\ldots=\frac{-40}{200}=-\frac15.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $-1/5$',
    x: [0, 401], y: [-0.5, 0],
    seq: { a: n => (Math.pow(1 + 1 / n, 120) - Math.pow(1 + 2 / n, 80)) / (Math.pow(1 - 1 / n, 100) + Math.pow(1 + 3 / n, 100) - 2), from: 5, to: 400, label: '$a_n$' },
    hlines: [{ y: -0.2, label: 'L = −1/5' }],
  }],
},
{
  id: 'zelina-1-80', n: 80, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\frac{e^x-e^{\sqrt x}}{1-\cos\sqrt x}\cdot\sqrt x.$$`,
  answer: String.raw`$-2$`,
  hint: String.raw`Jmenovatel $1-\cos\sqrt x\approx\frac x2$. Čitatel rozdělte na $(e^x-1)-(e^{\sqrt x}-1)$.`,
  tags: ['VOLSF', 'známé limity'],
  steps: [
    { t: 'Rozklad', b: String.raw`
$$\frac{(e^x-e^{\sqrt x})\sqrt x}{1-\cos\sqrt x}=\frac{x}{1-\cos\sqrt x}\cdot\frac{(e^x-1)-(e^{\sqrt x}-1)}{\sqrt x}=\frac{x}{1-\cos\sqrt x}\left(\frac{e^x-1}{x}\sqrt x-\frac{e^{\sqrt x}-1}{\sqrt x}\right).$$` },
    { t: 'Limity', b: String.raw`VOLSF s $\sqrt x\to0$, $\sqrt x\ne0$: $\frac{1-\cos\sqrt x}{(\sqrt x)^2}\to\frac12$, tedy $\frac{x}{1-\cos\sqrt x}\to2$; $\frac{e^{\sqrt x}-1}{\sqrt x}\to1$. Dále $\frac{e^x-1}{x}\sqrt x\to1\cdot0=0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0+}\frac{e^x-e^{\sqrt x}}{1-\cos\sqrt x}\sqrt x=2\cdot(0-1)=-2.$$` },
  ],
  graphs: [{
    title: 'Graf funkce pro $x>0$',
    x: [0, 2], y: [-4, 0],
    fns: [{ f: x => x > 0 ? (Math.exp(x) - Math.exp(Math.sqrt(x))) / (1 - cos(Math.sqrt(x))) * Math.sqrt(x) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: -2, label: 'L = −2' }],
    points: [{ x: 0, y: -2, open: true }],
  }],
},
{
  id: 'zelina-1-81', n: 81, cat: 'posl', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{n\to\infty}\frac{(\log(n^2))^2}{\sqrt{n+5\log^2n}-\sqrt{n+2\log^2n}}\cdot\frac{1}{\sqrt n}.$$`,
  answer: String.raw`$\dfrac83$`,
  hint: String.raw`$(\log n^2)^2=4\log^2n$; rozdíl odmocnin rozšiřte, $\log^2n$ se zkrátí. Zbývá $\frac{\log^2n}{n}\to0$.`,
  tags: ['rozšíření odmocnin', 'růstová škála'],
  steps: [
    { t: 'Rozšíření', b: String.raw`
$$\sqrt{n+5\log^2n}-\sqrt{n+2\log^2n}=\frac{3\log^2n}{\sqrt{n+5\log^2n}+\sqrt{n+2\log^2n}}.$$
S $(\log n^2)^2=4\log^2n$ (pro $n\ge2$ je $\log n\ne0$):
$$\frac{4\log^2n\left(\sqrt{n+5\log^2n}+\sqrt{n+2\log^2n}\right)}{3\log^2n\cdot\sqrt n}=\frac43\left(\sqrt{1+\frac{5\log^2n}{n}}+\sqrt{1+\frac{2\log^2n}{n}}\right).$$` },
    { t: 'Růstová škála', b: String.raw`$\frac{\log^2n}{n}\to0$ (logaritmus roste pomaleji než libovolná kladná mocnina). Ze spojitosti odmocniny obě odmocniny $\to1$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\ldots=\frac43\cdot2=\frac83.$$
Konvergence je velmi pomalá, protože $\frac{\log^2n}{n}$ klesá pomalu.` },
  ],
  graphs: [{
    title: 'Členy posloupnosti – pomalá konvergence k $8/3$',
    x: [0, 1001], y: [2.5, 4],
    seq: { a: n => Math.pow(Math.log(n * n), 2) / (Math.sqrt(n + 5 * Math.log(n) ** 2) - Math.sqrt(n + 2 * Math.log(n) ** 2)) / Math.sqrt(n), from: 2, to: 1000, label: '$a_n$' },
    hlines: [{ y: 8 / 3, label: 'L = 8/3' }],
  }],
},
{
  id: 'zelina-1-82', n: 82, cat: 'fce', level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0+}\frac{\arccos\left(e^{-x}\right)}{\sqrt x}.$$`,
  answer: String.raw`$\sqrt2$`,
  hint: String.raw`Pro $y\in[0,1]$ je $\arccos y=\arcsin\sqrt{1-y^2}$. Pak $\frac{\arcsin u}{u}\to1$ a $\frac{1-e^{-2x}}{x}\to2$.`,
  tags: ['VOLSF', 'známé limity', 'cyklometrické funkce'],
  steps: [
    { t: 'Převod na arcsin', b: String.raw`Pro $y\in[0,1]$ leží $\arccos y\in[0,\frac\pi2]$ a $\sin(\arccos y)=\sqrt{1-y^2}$, tedy $\arccos y=\arcsin\sqrt{1-y^2}$. S $y=e^{-x}\in(0,1)$ pro $x>0$ a $u(x)=\sqrt{1-e^{-2x}}$:
$$\frac{\arccos(e^{-x})}{\sqrt x}=\frac{\arcsin u(x)}{u(x)}\cdot\sqrt{\frac{1-e^{-2x}}{x}}.$$` },
    { t: 'Limity', b: String.raw`$u(x)\to0$ a $u(x)>0$ pro $x>0$, podle VOLSF $\frac{\arcsin u}{u}\to1$. Dále $\frac{1-e^{-2x}}{x}=2\cdot\frac{e^{-2x}-1}{-2x}\to2$ a ze spojitosti odmocniny $\sqrt{\cdot}\to\sqrt2$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{x\to0+}\frac{\arccos(e^{-x})}{\sqrt x}=1\cdot\sqrt2=\sqrt2.$$
(Zdroj používá l'Hospitalovo pravidlo – stejný výsledek.)` },
  ],
  graphs: [{
    title: 'Graf $\\frac{\\arccos(e^{-x})}{\\sqrt x}$ pro $x>0$',
    x: [0, 3], y: [0.5, 1.6],
    fns: [{ f: x => x > 0 ? arccos(Math.exp(-x)) / Math.sqrt(x) : NaN, label: '$f(x)$', plain: 'f' }],
    hlines: [{ y: Math.SQRT2, label: '√2' }],
    points: [{ x: 0, y: Math.SQRT2, open: true }],
  }],
},
]);
