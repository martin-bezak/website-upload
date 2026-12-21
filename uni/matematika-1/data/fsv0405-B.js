addSource({ id: 'fsv0405-B', name: 'ZS 2004/05 (IES FSV), verze B', lecturer: 'neuvedeno', year: '2004/05', file: 'Písemky_KubaCermak.pdf, s. 28–30' }, [
{
  n: 1, cat: 'posl', points: 15, level: 2,
  task: String.raw`Spočtěte limitu posloupnosti:
$$\lim_{n\to\infty}\left[\sqrt[4]{n^4+4n^3}-n\right]\qquad [\dots]\text{ znamená celou část.}$$`,
  answer: String.raw`$0$`,
  hint: String.raw`Neodhadujte vnitřek „zhruba“, ale přesně: ukažte, že $n<\sqrt[4]{n^4+4n^3}< n+1$ pro každé $n\in\mathbb N$. Pak víte celou část každého členu.`,
  tags: ['celá část', 'odhad', 'rozšíření odmocnin'],
  steps: [
    { t: 'Proč nestačí spočítat limitu vnitřku', b: String.raw`
Celá část není spojitá v celých číslech. Vnitřek $b_n=\sqrt[4]{n^4+4n^3}-n$ má limitu $1$ (viz krok 3) – a to je přesně bod nespojitosti funkce $[\,\cdot\,]$. Z limity vnitřku proto nic nevyvodíme (nelze použít VOLSF ani spojitost vnější funkce). Musíme zjistit, <b>z které strany</b> se $b_n$ k $1$ blíží, nejlépe přesnými nerovnostmi.` },
    { t: 'Odhad zdola i shora', b: String.raw`
Pro $n\in\mathbb N$ platí
$$n^4 < n^4+4n^3 < n^4+4n^3+6n^2+4n+1=(n+1)^4.$$
Protože $t\mapsto\sqrt[4]{t}$ je na $[0,\infty)$ rostoucí, dostáváme
$$n<\sqrt[4]{n^4+4n^3}< n+1,\qquad\text{tj.}\qquad 0< b_n<1 .$$` },
    { t: 'Celá část každého členu', b: String.raw`
Z $0< b_n<1$ plyne $[b_n]=0$ pro <b>všechna</b> $n\in\mathbb N$. Posloupnost $\left([b_n]\right)$ je tedy konstantní nulová a
$$\lim_{n\to\infty}\left[\sqrt[4]{n^4+4n^3}-n\right]=0.$$
(Pro zajímavost: rozšířením $a-b=\frac{a^4-b^4}{a^3+a^2b+ab^2+b^3}$ zjistíme $b_n=\frac{4n^3}{n^3(\dots)}\to\frac44=1$, tedy $b_n\to1^-$. Kdo by „spočítal“ $[\lim b_n]=[1]=1$, udělal by chybu.)` },
  ],
  note: 'Ručně psané řešení ve zdroji používá dva strážníky s chybně spočtenými limitami odhadů; výsledek 0 je ale správný (ověřeno numericky: $b_n\\in(0,1)$).',
  graphs: [{
    title: 'Vnitřek $b_n=\\sqrt[4]{n^4+4n^3}-n$ (roste k 1 zdola) a jeho celá část',
    x: [0, 41], y: [-0.2, 1.2],
    seq: { a: n => n * (Math.pow(1 + 4 / n, 0.25) - 1), from: 1, to: 40, label: '$b_n$' },
    hlines: [{ y: 1, label: 'lim b_n = 1' }, { y: 0, label: '[b_n] = 0 = L' }],
  }],
},
{
  n: 2, cat: 'fce', points: 15, level: 1,
  task: String.raw`Spočtěte limitu:
$$\lim_{x\to\pi}\frac{\log(\cos(\sin x))}{\log\left(1-\sin^2(\sin x)\right)}.$$`,
  answer: String.raw`$\dfrac12$`,
  hint: String.raw`Všimněte si, že $1-\sin^2 y=\cos^2 y$. Pak se dá logaritmus ve jmenovateli přímo upravit.`,
  tags: ['goniometrické vzorce', 'logaritmus', 'VOLSF'],
  steps: [
    { t: 'Typ limity', b: String.raw`Pro $x\to\pi$ je $\sin x\to0$, tedy $\cos(\sin x)\to1$ a $1-\sin^2(\sin x)\to1$. Čitatel i jmenovatel jdou k $\log1=0$ – typ $\frac00$.` },
    { t: 'Úprava jmenovatele', b: String.raw`
Pro každé $y$ je $1-\sin^2y=\cos^2y$. Pro $x\in P(\pi,\pi)$ je $\sin x\in[-1,1]\subset(-\frac\pi2,\frac\pi2)$, takže $\cos(\sin x)>0$ a
$$\log\left(1-\sin^2(\sin x)\right)=\log\left(\cos^2(\sin x)\right)=2\log(\cos(\sin x)).$$` },
    { t: 'Zkrácení', b: String.raw`
Na prstencovém okolí $P(\pi,\pi)$ je $\sin x\neq0$, tedy $0<\cos(\sin x)<1$ a $\log(\cos(\sin x))\neq0$. Můžeme zkrátit:
$$\frac{\log(\cos(\sin x))}{2\log(\cos(\sin x))}=\frac12\qquad\text{pro }x\in P(\pi,\pi).$$
Funkce je na prstencovém okolí $\pi$ konstantní, proto
$$\lim_{x\to\pi}\frac{\log(\cos(\sin x))}{\log(1-\sin^2(\sin x))}=\frac12.$$` },
    { t: 'Alternativa (postup ze studentského řešení)', b: String.raw`
Bez triku lze rozepsat na známé limity: s $y=\sin x\to0$ (VOLSF, $y\neq0$ na $P(\pi,\pi)$)
$$\frac{\log(\cos y)}{\cos y-1}\cdot\frac{\cos y-1}{y^2}\cdot\frac{y^2}{\sin^2y}\cdot\frac{-\sin^2 y}{\log(1-\sin^2y)}\cdot(-1)\to1\cdot\left(-\tfrac12\right)\cdot1\cdot1\cdot(-1)=\tfrac12.$$` },
  ],
  graphs: [{
    title: 'Funkce je na okolí $\\pi$ konstantní $1/2$',
    x: [2, 4.3], y: [0, 1],
    fns: [{ f: x => Math.log(cos(sin(x))) / Math.log(1 - sin(sin(x)) ** 2), label: '$g(x)$', plain: 'g' }],
    hlines: [{ y: 0.5, label: 'L = 1/2' }],
    points: [{ x: Math.PI, y: 0.5, open: true }],
  }],
},
{
  n: 3, cat: 'der', points: 10, level: 2,
  task: String.raw`Vyšetřete spojitost (včetně jednostranné spojitosti) a spočtěte derivaci funkce
$$f(x)=\left(1+\sqrt[3]{x}\right)^{\sqrt[3]{x^2}}$$
ve všech bodech, v nichž existuje (včetně jednostranných derivací, neexistuje-li oboustranná).`,
  answer: String.raw`$D_f=(-1,+\infty)$, $f$ je spojitá na $D_f$. Pro $x\in(-1,0)\cup(0,+\infty)$:
$f'(x)=\left(1+\sqrt[3]{x}\right)^{\sqrt[3]{x^2}}\left(\dfrac{2\log(1+\sqrt[3]{x})}{3\sqrt[3]{x}}+\dfrac{1}{3(1+\sqrt[3]{x})}\right)$; $f'(0)=1$.`,
  hint: String.raw`Přepište $f(x)=\exp\left(\sqrt[3]{x^2}\log(1+\sqrt[3]{x})\right)$. Vzorec pro $f'$ obsahuje $\frac1{\sqrt[3]{x}}$, proto bod $0$ spočtěte zvlášť z definice.`,
  tags: ['obecná mocnina', 'derivace z definice', 'VOLSF'],
  steps: [
    { t: 'Definiční obor a spojitost', b: String.raw`
Obecná mocnina $a^b$ je definována pro $a>0$: $f(x)=\exp\left(\sqrt[3]{x^2}\,\log(1+\sqrt[3]{x})\right)$. Podmínka $1+\sqrt[3]{x}>0\iff\sqrt[3]x>-1\iff x>-1$.
$$D_f=(-1,+\infty).$$
$f$ je složením spojitých funkcí ($\sqrt[3]{\cdot}$, $\log$, $\exp$, součin), tedy je <b>spojitá na celém $D_f$</b>. (V bodě $-1$ funkce není definována, jednostranná spojitost tam nemá smysl.)` },
    { t: 'Derivace mimo nulu', b: String.raw`
$\sqrt[3]{x}$ má derivaci $\frac{1}{3\sqrt[3]{x^2}}$ jen pro $x\ne0$. Pro $x\in(-1,0)\cup(0,\infty)$ podle věty o derivaci složené funkce a součinu:
$$f'(x)=f(x)\left(\frac23x^{-1/3}\log(1+\sqrt[3]x)+\sqrt[3]{x^2}\cdot\frac{1}{1+\sqrt[3]x}\cdot\frac{1}{3\sqrt[3]{x^2}}\right)
=\left(1+\sqrt[3]{x}\right)^{\sqrt[3]{x^2}}\left(\frac{2\log(1+\sqrt[3]{x})}{3\sqrt[3]{x}}+\frac{1}{3(1+\sqrt[3]{x})}\right).$$` },
    { t: 'Derivace v nule z definice', b: String.raw`
$f(0)=1^0=1$. Označme $u(x)=\sqrt[3]{x^2}\log(1+\sqrt[3]x)$; $u(x)\to0$ pro $x\to0$ a $u(x)\ne0$ na $P(0,1)$ ($x\neq0$ a $1+\sqrt[3]x\neq1$).
$$\frac{f(x)-f(0)}{x}=\frac{e^{u(x)}-1}{u(x)}\cdot\frac{\sqrt[3]{x^2}\log(1+\sqrt[3]x)}{x}=\frac{e^{u(x)}-1}{u(x)}\cdot\frac{\log(1+\sqrt[3]x)}{\sqrt[3]x}.$$
<ul>
<li>$\frac{e^{u}-1}{u}\to1$ podle VOLSF (vnější $\lim_{u\to0}\frac{e^u-1}{u}=1$, vnitřní $u(x)\to0$, $u\neq0$ na $P(0,1)$).</li>
<li>$\frac{\log(1+\sqrt[3]x)}{\sqrt[3]x}\to1$ podle VOLSF (vnější $\lim_{y\to0}\frac{\log(1+y)}{y}=1$, vnitřní $y=\sqrt[3]x\neq0$ na $P(0,1)$).</li>
</ul>
Z aritmetiky limit $f'(0)=1\cdot1=1$.` },
    { t: 'Závěr', b: String.raw`$f$ je spojitá na $(-1,\infty)$, má vlastní derivaci ve všech bodech $D_f$: vzorcem výše pro $x\ne0$ a $f'(0)=1$. (Pro kontrolu: v limitě $x\to0$ dává vzorec $1\cdot(\frac23+\frac13)=1$, což odpovídá větě o limitě derivace.)` },
  ],
  graphs: [{
    title: 'Graf $f(x)=(1+\\sqrt[3]{x})^{\\sqrt[3]{x^2}}$ a tečna v 0',
    x: [-1, 3], y: [0, 4],
    fns: [
      { f: x => (x > -1 ? Math.pow(1 + cbrt(x), cbrt(x) ** 2) : NaN), label: '$f(x)$', plain: 'f' },
      { f: x => 1 + x, label: 'tečna $y=1+x$', plain: 'tečna', dash: true },
    ],
    points: [{ x: 0, y: 1, label: "f'(0)=1" }, { x: -1, y: 0, open: true }],
  }],
},
{
  n: 4, cat: 'prub', points: 20, level: 2,
  task: String.raw`Vyšetřete průběh funkce
$$f(x)=\sqrt[5]{1-\sqrt{x+1}}.$$`,
  answer: String.raw`$D_f=[-1,+\infty)$, $f$ spojitá na $D_f$, $f(-1)=1$, $\lim_{x\to+\infty}f=-\infty$. $f$ je klesající na $D_f$, maximum $1$ v bodě $-1$, minimum nemá, $H_f=(-\infty,1]$. $f'_+(-1)=f'(0)=-\infty$. Konvexní na $[-1,-\frac{56}{81}]$ a na $[0,+\infty)$, konkávní na $[-\frac{56}{81},0]$, inflexní bod $-\frac{56}{81}$. Asymptoty nejsou.`,
  hint: String.raw`Pátá odmocnina je definovaná i pro záporná čísla, omezení dává jen $\sqrt{x+1}$. Problémové body pro derivaci jsou $-1$ (kraj $D_f$) a $0$ (výraz pod pátou odmocninou je nulový).`,
  tags: ['průběh', 'pátá odmocnina', 'nevlastní derivace'],
  steps: [
    { t: '1. Definiční obor, spojitost, symetrie', b: String.raw`
Lichá odmocnina je definovaná na $\mathbb R$, $\sqrt{x+1}$ vyžaduje $x\ge-1$: $D_f=[-1,+\infty)$. $f$ je spojitá na $D_f$ (složení spojitých funkcí). $D_f$ není symetrický, $f$ není sudá, lichá ani periodická.
Hodnoty: $f(-1)=1$, $f(0)=0$ (jediný nulový bod), $f>0$ na $[-1,0)$, $f<0$ na $(0,\infty)$.` },
    { t: '2. Limity v krajních bodech', b: String.raw`
$$\lim_{x\to+\infty}f(x)=-\infty,$$
neboť $1-\sqrt{x+1}\to-\infty$ a $\sqrt[5]{\cdot}$ je spojitá rostoucí s $\lim_{y\to-\infty}\sqrt[5]y=-\infty$ (VOLSF). V levém krajním bodě $-1$ je $f$ spojitá zprava, $f(-1)=1$.` },
    { t: '3. První derivace, monotonie, extrémy', b: String.raw`
Pro $x\in(-1,0)\cup(0,\infty)$ (kde $x+1>0$ a $1-\sqrt{x+1}\neq0$):
$$f'(x)=\frac15\left(1-\sqrt{x+1}\right)^{-4/5}\cdot\left(-\frac{1}{2\sqrt{x+1}}\right)=-\frac{1}{10\,\sqrt{x+1}\,\sqrt[5]{\left(1-\sqrt{x+1}\right)^4}}<0.$$
$f$ je spojitá na $[-1,\infty)$ a má zápornou derivaci všude kromě dvou bodů, proto je <b>klesající na celém $D_f$</b>.
Globální maximum $f(-1)=1$, minimum neexistuje (limita $-\infty$). Protože $f$ je spojitá, klesající, $f(-1)=1$ a $f\to-\infty$:
$$H_f=(-\infty,1].$$` },
    { t: '4. Derivace v bodech −1 a 0', b: String.raw`
$f$ je v obou bodech spojitá (v $-1$ zprava), proto podle věty o limitě derivace:
$$f'_+(-1)=\lim_{x\to-1^+}f'(x)=-\frac{1}{10\cdot0^+\cdot1}=-\infty,\qquad f'(0)=\lim_{x\to0}f'(x)=-\frac{1}{10\cdot1\cdot0^+}=-\infty.$$
V bodě $0$ má graf svislou tečnu, v $-1$ začíná se svislou tečnou.` },
    { t: '5. Druhá derivace, konvexita, inflexe', b: String.raw`
Pro $x\in(-1,0)\cup(0,\infty)$ po úpravě
$$f''(x)=\frac{5-9\sqrt{x+1}}{100\,(x+1)^{3/2}\,\sqrt[5]{\left(1-\sqrt{x+1}\right)^9}}.$$
Znaménko jmenovatele = znaménko $1-\sqrt{x+1}$: kladné na $(-1,0)$, záporné na $(0,\infty)$.
Čitatel: $5-9\sqrt{x+1}>0\iff x+1<\frac{25}{81}\iff x<-\frac{56}{81}$.
<table class="sign"><tr><th>interval</th><th>$(-1,-\frac{56}{81})$</th><th>$(-\frac{56}{81},0)$</th><th>$(0,\infty)$</th></tr>
<tr><td>čitatel</td><td>$+$</td><td>$-$</td><td>$-$</td></tr>
<tr><td>jmenovatel</td><td>$+$</td><td>$+$</td><td>$-$</td></tr>
<tr><td>$f''$</td><td>$+$</td><td>$-$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>konvexní</td><td>konkávní</td><td>konvexní</td></tr></table>
Inflexní bod: $x=-\frac{56}{81}$, $f(-\frac{56}{81})=\sqrt[5]{\frac49}\approx0{,}850$. V bodě $0$ se konvexita také mění, ale derivace je tam nevlastní (svislá tečna), proto ho (stejně jako oficiální řešení) za inflexní bod nepočítáme.` },
    { t: '6. Asymptoty', b: String.raw`
Svislé asymptoty nejsou ($f$ je spojitá na uzavřeném $D_f$). V $+\infty$:
$$\lim_{x\to\infty}\frac{f(x)}{x}=\lim_{x\to\infty}\frac{\sqrt[5]{1-\sqrt{x+1}}}{x}=0,$$
(čitatel roste jako $-x^{1/10}$), ale $\lim f(x)=-\infty$, takže asymptota v $+\infty$ <b>neexistuje</b>.` },
    { t: '7. Graf', b: 'Viz graf níže.' },
  ],
  graphs: [{
    title: 'Graf $f(x)=\\sqrt[5]{1-\\sqrt{x+1}}$',
    x: [-1.3, 8], y: [-1.6, 1.4],
    fns: [{ f: x => root(1 - sqrt(x + 1), 5), label: '$f(x)$', plain: 'f' }],
    points: [
      { x: -1, y: 1, label: 'max, svislá tečna' },
      { x: -56 / 81, y: Math.pow(4 / 9, 0.2), label: 'inflexe' },
      { x: 0, y: 0, label: 'svislá tečna' },
    ],
  }],
},
]);
