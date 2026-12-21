addSource({
  id: 'fsv0405-A',
  name: 'ZS 2004/05 (IES FSV), verze A',
  lecturer: 'neuvedeno',
  year: '2004/05',
  file: 'mi_a.pdf',
}, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\frac{\sqrt{n+\sin^2n}-\sqrt{n-\cos^2n}}{\sqrt{n+1}-\sqrt{n-1}}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Rozšiřte čitatel i jmenovatel součtem odmocnin; v čitateli vznikne $\sin^2n+\cos^2n=1$.`,
  tags: ['rozšíření odmocnin', 'aritmetika limit', 'omezená krát nulová'],
  steps: [
    { t: 'Rozšíření rozdílů odmocnin', b: String.raw`Čitatel i jmenovatel jsou typu „$\infty-\infty$“. Rozšíříme součty odmocnin:
$$\sqrt{n+\sin^2n}-\sqrt{n-\cos^2n}=\frac{(n+\sin^2n)-(n-\cos^2n)}{\sqrt{n+\sin^2n}+\sqrt{n-\cos^2n}}=\frac{1}{\sqrt{n+\sin^2n}+\sqrt{n-\cos^2n}},$$
$$\sqrt{n+1}-\sqrt{n-1}=\frac{2}{\sqrt{n+1}+\sqrt{n-1}}.$$` },
    { t: 'Složení zlomku', b: String.raw`
$$a_n=\frac{\sqrt{n+1}+\sqrt{n-1}}{2\left(\sqrt{n+\sin^2n}+\sqrt{n-\cos^2n}\right)}=\frac{\sqrt{1+\frac1n}+\sqrt{1-\frac1n}}{2\left(\sqrt{1+\frac{\sin^2n}{n}}+\sqrt{1-\frac{\cos^2n}{n}}\right)}$$
(vytkli jsme $\sqrt n$ a zkrátili).` },
    { t: 'Dílčí limity a závěr', b: String.raw`$\frac{\sin^2n}{n}\to0$ a $\frac{\cos^2n}{n}\to0$ (omezená posloupnost krát posloupnost jdoucí k nule), $\frac1n\to0$, a odmocnina je spojitá v bodě $1$. Z aritmetiky limit
$$\lim_{n\to\infty}a_n=\frac{1+1}{2(1+1)}=\frac12.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1/2$',
    x: [0, 101], y: [0.3, 0.7],
    seq: { a: n => (sqrt(n + 1) + sqrt(n - 1)) / (2 * (sqrt(n + sin(n) ** 2) + sqrt(n - cos(n) ** 2))), from: 1, to: 100, label: '$a_n$' },
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
    note: 'Členy počítány z rozšířeného (ekvivalentního) tvaru.',
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 2,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to0-}\left(\frac{(\cos x)^x+2^x}{2}\right)^{\frac1x}.$$`,
  answer: String.raw`$\sqrt2$`,
  hint: String.raw`Typ $1^\infty$. Základ zapište jako $1+u(x)$ s $u=\frac{(e^{x\ln\cos x}-1)+(2^x-1)}{2}$ a spočtěte $\lim\frac{u(x)}{x}$.`,
  tags: ['typ 1^∞', 'VOLSF', 'známé limity', 'spojitost exp'],
  steps: [
    { t: 'Přepis pomocí exponenciály', b: String.raw`Pro $x\in(-\frac\pi2,0)$ je $\cos x>0$, $(\cos x)^x=e^{x\ln\cos x}$ a základ je kladný. Označme
$$u(x)=\frac{(\cos x)^x+2^x}{2}-1=\frac{\left(e^{x\ln\cos x}-1\right)+\left(2^x-1\right)}{2}.$$
Pak $u(x)\to0$, $\frac1x\to-\infty$ (typ $1^\infty$) a
$$\left(1+u(x)\right)^{1/x}=\exp\left(\frac{\ln(1+u(x))}{x}\right).$$` },
    { t: 'Limita $u(x)/x$', b: String.raw`
$$\frac{u(x)}{x}=\frac12\left[\frac{e^{x\ln\cos x}-1}{x\ln\cos x}\cdot\ln\cos x+\frac{2^x-1}{x}\right].$$
<ul>
<li>$\frac{e^y-1}{y}\to1$ pro $y\to0$; vnitřní $y=x\ln\cos x\to0$ a $y\neq0$ na $(-\frac\pi2,0)$ (tam $\cos x\neq1$) – <b>VOLSF</b>, limita $1$. Navíc $\ln\cos x\to\ln1=0$ (spojitost).</li>
<li>$\frac{2^x-1}{x}=\ln2\cdot\frac{e^{x\ln2}-1}{x\ln2}\to\ln2$ (VOLSF).</li>
</ul>
Tedy $\lim_{x\to0-}\frac{u(x)}{x}=\frac12(1\cdot0+\ln2)=\frac{\ln2}{2}$.` },
    { t: 'Limita exponentu', b: String.raw`Protože $\frac{u(x)}x\to\frac{\ln 2}2\neq0$, je $u(x)\neq0$ na nějakém levém prstencovém okolí nuly, a tedy
$$\frac{\ln(1+u(x))}{x}=\frac{\ln(1+u(x))}{u(x)}\cdot\frac{u(x)}{x}\to1\cdot\frac{\ln2}2$$
(VOLSF s vnější $\frac{\ln(1+y)}y\to1$).` },
    { t: 'Závěr', b: String.raw`Ze spojitosti exponenciály
$$\lim_{x\to0-}\left(\frac{(\cos x)^x+2^x}{2}\right)^{1/x}=e^{\frac{\ln2}2}=\sqrt2.$$
(Stejný výpočet platí i zprava, oboustranná limita je také $\sqrt2$.)` },
  ],
  graphs: [{
    title: 'Graf funkce v okolí nuly',
    x: [-1.4, 1.4], y: [0.6, 2],
    fns: [{ f: x => Math.pow((Math.pow(cos(x), x) + Math.pow(2, x)) / 2, 1 / x), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: Math.SQRT2, label: 'L = √2' }],
    points: [{ x: 0, y: Math.SQRT2, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 1,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\min\{x^3,\,x\cdot|x|\}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$D_f=\mathbb R$, $f$ je spojitá na $\mathbb R$.
$f'(x)=3x^2$ pro $x\in(-\infty,-1)\cup(0,1)$, $f'(x)=-2x$ pro $x\in(-1,0)$, $f'(x)=2x$ pro $x\in(1,\infty)$, $f'(0)=0$; $f'_-(-1)=f'_-(1)=3$, $f'_+(-1)=f'_+(1)=2$ (v $\pm1$ derivace neexistuje).`,
  hint: String.raw`Rozlište $x\ge0$ ($x|x|=x^2$) a $x<0$ ($x|x|=-x^2$) a porovnejte s $x^3$.`,
  tags: ['minimum', 'absolutní hodnota', 'jednostranné derivace', 'věta o limitě derivace'],
  steps: [
    { t: 'Rozepsání funkce', b: String.raw`<ul>
<li>$x\ge0$: $x|x|=x^2$ a $x^3\le x^2\iff x\le1$.</li>
<li>$x<0$: $x|x|=-x^2$ a $x^3\le-x^2\iff x^2(x+1)\le0\iff x\le-1$.</li>
</ul>
$$f(x)=\begin{cases}x^3, & x\le-1,\\ -x^2, & -1\le x\le0,\\ x^3, & 0\le x\le1,\\ x^2, & x\ge1.\end{cases}$$` },
    { t: 'Spojitost', b: String.raw`$x^3$ a $x|x|$ jsou spojité na $\mathbb R$, minimum dvou spojitých funkcí je spojité ($\min\{a,b\}=\frac{a+b-|a-b|}2$). <b>$f$ je spojitá na $\mathbb R$.</b>` },
    { t: 'Derivace', b: String.raw`Na otevřených intervalech: $f'=3x^2$ na $(-\infty,-1)\cup(0,1)$, $f'=-2x$ na $(-1,0)$, $f'=2x$ na $(1,\infty)$.
V bodech $-1,0,1$ je $f$ spojitá, podle věty o limitě derivace:
<ul>
<li>$f'_-(-1)=\lim_{x\to-1^-}3x^2=3$, $f'_+(-1)=\lim_{x\to-1^+}(-2x)=2$ – derivace neexistuje.</li>
<li>$f'_-(0)=\lim_{x\to0^-}(-2x)=0$, $f'_+(0)=\lim_{x\to0^+}3x^2=0$ – $f'(0)=0$.</li>
<li>$f'_-(1)=3$, $f'_+(1)=2$ – derivace neexistuje.</li>
</ul>` },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\min\\{x^3,x|x|\\}$',
    x: [-1.8, 1.8], y: [-4, 3.2],
    fns: [{ f: x => min(x ** 3, x * abs(x)), label: '$f(x)$', plain: 'f' },
          { f: x => x ** 3, label: '$x^3$', plain: 'x^3', dash: true }, { f: x => x * abs(x), label: '$x|x|$', plain: 'x|x|', dash: true }],
    points: [{ x: -1, y: -1, label: 'zlom' }, { x: 0, y: 0, label: "f'(0)=0" }, { x: 1, y: 1, label: 'zlom' }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt[5]{3x^5+5x^3}.$$`,
  answer: String.raw`$D_f=\mathbb R$, $f$ je spojitá a lichá, $\lim_{x\to\pm\infty}f=\pm\infty$. Rostoucí na $\mathbb R$, extrémy nemá, $f'(0)=+\infty$, $H_f=\mathbb R$. Konkávní na $(-\infty,-1)$ a $(0,1)$, konvexní na $(-1,0)$ a $(1,+\infty)$, inflexní body $\pm1$. Asymptota v $\pm\infty$: $y=\sqrt[5]{3}\,x$.`,
  hint: String.raw`Pro $f=u^{1/5}$, $u=3x^5+5x^3$, je $f''=\frac{5uu''-4u'^2}{25\,u^{9/5}}$. Využijte lichost a pozor na bod $0$ (nevlastní derivace).`,
  tags: ['průběh', 'pátá odmocnina', 'lichá funkce', 'šikmá asymptota', 'nevlastní derivace'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`Lichá odmocnina je definovaná na celém $\mathbb R$: $D_f=\mathbb R$, $f$ je spojitá. $f(-x)=\sqrt[5]{-3x^5-5x^3}=-f(x)$, $f$ je <b>lichá</b>. Nulový bod: $x^3(3x^2+5)=0\iff x=0$; $f>0$ pro $x>0$.` },
    { t: '2. Limity', b: String.raw`$f(x)=x\sqrt[5]{3+\frac5{x^2}}$, tedy $\lim_{x\to+\infty}f=+\infty$, $\lim_{x\to-\infty}f=-\infty$.` },
    { t: '3. První derivace, monotonie', b: String.raw`Pro $x\neq0$ (tam $u=3x^5+5x^3\neq0$):
$$f'(x)=\frac{15x^4+15x^2}{5\sqrt[5]{(3x^5+5x^3)^4}}=\frac{3x^2(x^2+1)}{\sqrt[5]{(3x^5+5x^3)^4}}>0.$$
V bodě $0$ je $f$ spojitá a $\sqrt[5]{u^4}=|x|^{12/5}\sqrt[5]{(3x^2+5)^4}$, takže
$$\lim_{x\to0}f'(x)=\lim_{x\to0}\frac{3(x^2+1)}{|x|^{2/5}\sqrt[5]{(3x^2+5)^4}}=+\infty,$$
a podle věty o limitě derivace $f'(0)=+\infty$ (svislá tečna). <b>$f$ je rostoucí na $\mathbb R$</b>, lokální ani globální extrémy nemá. Je spojitá s limitami $\pm\infty$, proto <b>$H_f=\mathbb R$</b>.` },
    { t: '4. Druhá derivace, konvexita', b: String.raw`Pro $f=u^{1/5}$: $f''=\frac15u^{-4/5}u''-\frac4{25}u^{-9/5}u'^2=\dfrac{5uu''-4u'^2}{25\,u^{9/5}}$. S $u'=15x^4+15x^2$, $u''=60x^3+30x$:
$$5uu''-4u'^2=5(3x^5+5x^3)(60x^3+30x)-4(15x^4+15x^2)^2=150x^4(x^2-1),$$
$$f''(x)=\frac{6x^4(x^2-1)}{\sqrt[5]{(3x^5+5x^3)^9}}\qquad(x\neq0).$$
Znaménko jmenovatele je znaménko $x$.
<table class="sign"><tr><th>interval</th><th>$(-\infty,-1)$</th><th>$(-1,0)$</th><th>$(0,1)$</th><th>$(1,\infty)$</th></tr>
<tr><td>$x^2-1$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$\sqrt[5]{u^9}$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr>
<tr><td>$f''$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konkávní</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní body $\pm1$, $f(\pm1)=\pm\sqrt[5]8\approx\pm1{,}516$. (V $0$ se konvexita také mění, ale derivace je tam nevlastní – graf má svislou tečnu.)` },
    { t: '5. Asymptoty', b: String.raw`$$k=\lim_{x\to\pm\infty}\frac{f(x)}x=\lim\sqrt[5]{3+\tfrac5{x^2}}=\sqrt[5]3,$$
$$q=\lim_{x\to\pm\infty}\left(f(x)-\sqrt[5]3\,x\right)=\lim x\sqrt[5]3\left(\sqrt[5]{1+\tfrac5{3x^2}}-1\right)=\lim\sqrt[5]3\cdot\frac{\sqrt[5]{1+t}-1}{t}\cdot\frac5{3x}=\sqrt[5]3\cdot\frac15\cdot0=0,$$
kde $t=\frac5{3x^2}\to0$ a $\frac{(1+t)^{1/5}-1}{t}\to\frac15$ (derivace $t^{1/5}$ v bodě $1$, VOLSF). Asymptota v $+\infty$ i $-\infty$: <b>$y=\sqrt[5]3\,x$</b>.` },
    { t: '6. Graf', b: 'Viz graf níže: rostoucí lichá funkce se svislou tečnou v počátku, inflexemi v $\\pm1$ a asymptotou $y=\\sqrt[5]{3}\\,x$.' },
  ],
  note: 'Oficiální výsledky uvádějí konvexitu jen pro $x\\ge0$ („konkávní na $\\langle0,1\\rangle$, konvexní na $\\langle1,+\\infty)$, v bodě 1 je inflexní bod“); zbytek plyne z lichosti: inflexní bod je i $-1$.',
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[5]{3x^5+5x^3}$',
    x: [-3, 3], y: [-4, 4],
    fns: [{ f: x => root(3 * x ** 5 + 5 * x ** 3, 5), label: '$f(x)$', plain: 'f' }],
    asymptotes: [{ k: Math.pow(3, 0.2), q: 0 }],
    points: [{ x: 1, y: Math.pow(8, 0.2), label: 'inflexe' }, { x: -1, y: -Math.pow(8, 0.2), label: 'inflexe' }, { x: 0, y: 0, label: 'svislá tečna' }],
  }],
},
]);
