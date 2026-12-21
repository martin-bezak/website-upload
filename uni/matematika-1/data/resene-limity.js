addSource({
  id: 'resene-limity',
  name: 'Řešené limity posloupností (sbírka)',
  lecturer: 'sbírka',
  year: '—',
  file: 'resene limity.pdf',
}, [
{
  id: 'resene-limity-6', n: 6, cat: 'posl', level: 1,
  task: String.raw`Určete
$$\lim_{n\to\infty}\left(\frac{1^2}{n^3}+\frac{3^2}{n^3}+\dots+\frac{(2n-1)^2}{n^3}\right).$$`,
  answer: String.raw`$\dfrac43$`,
  hint: String.raw`Sečtěte $\sum_{i=1}^n(2i-1)^2$ pomocí vzorců pro $\sum i^2$ a $\sum i$, pak je to podíl polynomů.`,
  tags: ['součet řady', 'vzorce pro součty', 'aritmetika limit'],
  steps: [
    { t: 'Součet čtverců lichých čísel', b: String.raw`Všechny zlomky mají stejný jmenovatel, takže je potřeba sečíst $1^2+3^2+\dots+(2n-1)^2=\sum_{i=1}^n(2i-1)^2$. Roznásobíme a použijeme $\sum_{i=1}^n i^2=\frac{n(n+1)(2n+1)}6$, $\sum_{i=1}^n i=\frac{n(n+1)}2$:
$$\sum_{i=1}^n(4i^2-4i+1)=4\,\frac{n(n+1)(2n+1)}{6}-4\,\frac{n(n+1)}{2}+n=\frac{n(2n-1)(2n+1)}{3}.$$
(Kontrola pro $n=2$: $1+9=10=\frac{2\cdot3\cdot5}{3}$.)` },
    { t: 'Úprava členu posloupnosti', b: String.raw`$$a_n=\frac{n(2n-1)(2n+1)}{3n^3}=\frac{(2n-1)(2n+1)}{3n^2}=\frac{\left(2-\frac1n\right)\left(2+\frac1n\right)}{3}.$$
Zde je důležité, že počet sčítanců roste s $n$ – nelze tedy použít „limita součtu = součet limit“ (každý sčítanec $\to0$, ale výsledek není $0$).` },
    { t: 'Závěr', b: String.raw`Protože $\frac1n\to0$, z aritmetiky limit
$$\lim_{n\to\infty}a_n=\frac{2\cdot2}{3}=\frac43.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $4/3$',
    x: [0, 41], y: [0.8, 1.5],
    seq: { a: n => { let s = 0; for (let i = 1; i <= n; i++) s += (2 * i - 1) ** 2; return s / n ** 3; }, from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 4 / 3, label: 'L = 4/3' }],
  }],
},
{
  id: 'resene-limity-11', n: 11, cat: 'posl', level: 1,
  task: String.raw`Určete
$$\lim_{n\to\infty}\frac{\sqrt{n+2}-\sqrt n}{\sqrt{n+2}-\sqrt{n+1}}.$$`,
  answer: String.raw`$2$`,
  hint: String.raw`Čitatel i jmenovatel rozšiřte příslušným součtem odmocnin ($a-b=\frac{a^2-b^2}{a+b}$).`,
  tags: ['rozšíření odmocnin', 'aritmetika limit'],
  steps: [
    { t: 'Rozšíření', b: String.raw`Čitatel i jmenovatel jsou typu $\infty-\infty$ (oba jdou k $0$). Použijeme $\sqrt a-\sqrt b=\frac{a-b}{\sqrt a+\sqrt b}$:
$$\sqrt{n+2}-\sqrt n=\frac{2}{\sqrt{n+2}+\sqrt n},\qquad \sqrt{n+2}-\sqrt{n+1}=\frac{1}{\sqrt{n+2}+\sqrt{n+1}}.$$
Tedy
$$a_n=2\,\frac{\sqrt{n+2}+\sqrt{n+1}}{\sqrt{n+2}+\sqrt n}.$$` },
    { t: 'Vytknutí √n', b: String.raw`$$a_n=2\,\frac{\sqrt n\left(\sqrt{1+\frac2n}+\sqrt{1+\frac1n}\right)}{\sqrt n\left(\sqrt{1+\frac2n}+1\right)}=2\,\frac{\sqrt{1+\frac2n}+\sqrt{1+\frac1n}}{\sqrt{1+\frac2n}+1}.$$` },
    { t: 'Závěr', b: String.raw`$\sqrt{1+\frac kn}\to1$ (spojitost odmocniny, příp. dva strážníci $1\le\sqrt{1+\frac kn}\le1+\frac kn$). Z aritmetiky limit
$$\lim_{n\to\infty}a_n=2\cdot\frac{1+1}{1+1}=2.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $2$',
    x: [0, 61], y: [1.9, 3],
    seq: { a: n => (sqrt(n + 2) - sqrt(n)) / (sqrt(n + 2) - sqrt(n + 1)), from: 1, to: 60, label: '$a_n$' },
    hlines: [{ y: 2, label: 'L = 2' }],
  }],
},
{
  id: 'resene-limity-12', n: 12, cat: 'posl', level: 1,
  task: String.raw`Určete
$$\lim_{n\to\infty}n\left(\sqrt{n^2+1}-\sqrt{n^2-1}\right).$$`,
  answer: String.raw`$1$`,
  hint: String.raw`Rozšiřte součtem odmocnin a ve jmenovateli vytkněte $n$.`,
  tags: ['rozšíření odmocnin', 'typ ∞·0'],
  steps: [
    { t: 'Rozšíření', b: String.raw`Typ $\infty\cdot0$. Rozšíříme součtem odmocnin:
$$n\left(\sqrt{n^2+1}-\sqrt{n^2-1}\right)=\frac{n\big((n^2+1)-(n^2-1)\big)}{\sqrt{n^2+1}+\sqrt{n^2-1}}=\frac{2n}{\sqrt{n^2+1}+\sqrt{n^2-1}}.$$` },
    { t: 'Vytknutí n', b: String.raw`$$\frac{2n}{n\left(\sqrt{1+\frac1{n^2}}+\sqrt{1-\frac1{n^2}}\right)}=\frac{2}{\sqrt{1+\frac1{n^2}}+\sqrt{1-\frac1{n^2}}}.$$` },
    { t: 'Závěr', b: String.raw`Obě odmocniny jdou k $1$, jmenovatel k $2\ne0$, tedy z aritmetiky limit
$$\lim_{n\to\infty}n\left(\sqrt{n^2+1}-\sqrt{n^2-1}\right)=\frac{2}{1+1}=1.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1$',
    x: [0, 31], y: [0.9, 1.5],
    seq: { a: n => n * (sqrt(n * n + 1) - sqrt(n * n - 1)), from: 1, to: 30, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'resene-limity-13', n: 13, cat: 'posl', level: 2,
  task: String.raw`Určete $\displaystyle\lim_{n\to\infty}\frac{a^n}{n!}$ pro $a\in\mathbb R$.`,
  answer: String.raw`$0$ pro každé $a\in\mathbb R$`,
  hint: String.raw`Od indexu $n_0\ge|a|$ dál jsou všechny další činitele $\frac{|a|}{k}$ menší než $\frac{|a|}{n_0+1}<1$; odhadněte geometrickou posloupností a použijte dva strážníky.`,
  tags: ['faktoriál', 'dva strážníci', 'geometrická posloupnost', 'růstová škála'],
  steps: [
    { t: 'Stačí vyšetřit absolutní hodnotu', b: String.raw`Platí $b_n\to0\iff|b_n|\to0$. Budeme tedy počítat $\lim\frac{|a|^n}{n!}$. Pro $a=0$ je posloupnost nulová, dále nechť $a\ne0$.` },
    { t: 'Odhad shora', b: String.raw`Zvolme pevné $n_0\in\mathbb N$, $n_0\ge|a|$. Pro $n>n_0$:
$$\frac{|a|^n}{n!}=\frac{|a|^{n_0}}{n_0!}\cdot\frac{|a|}{n_0+1}\cdot\frac{|a|}{n_0+2}\cdots\frac{|a|}{n}\le\frac{|a|^{n_0}}{n_0!}\left(\frac{|a|}{n_0+1}\right)^{n-n_0},$$
protože každý z $n-n_0$ činitelů $\frac{|a|}{k}$ s $k\ge n_0+1$ je nejvýše $\frac{|a|}{n_0+1}$.` },
    { t: 'Dva strážníci', b: String.raw`$q:=\frac{|a|}{n_0+1}\in[0,1)$, takže $q^{n-n_0}\to0$ (geometrická posloupnost) a konstanta $\frac{|a|^{n_0}}{n_0!}$ na tom nic nemění. Máme
$$0\le\frac{|a|^n}{n!}\le\frac{|a|^{n_0}}{n_0!}\,q^{\,n-n_0}\to0,$$
podle věty o <b>dvou strážnících</b> $\frac{|a|^n}{n!}\to0$.` },
    { t: 'Závěr', b: String.raw`$$\lim_{n\to\infty}\frac{a^n}{n!}=0\quad\text{pro všechna }a\in\mathbb R.$$
To je součást růstové škály: $q^n\ll n!$ pro každé $q$.` },
  ],
  graphs: [{
    title: 'Členy $a_n=5^n/n!$ (volba $a=5$): nejprve rostou, pak jdou k $0$',
    x: [0, 31], y: [0, 30],
    seq: { a: n => { let r = 1; for (let k = 1; k <= n; k++) r *= 5 / k; return r; }, from: 1, to: 30, label: '$5^n/n!$' },
    hlines: [{ y: 0, label: 'L = 0' }],
  }],
},
{
  id: 'resene-limity-14', n: 14, cat: 'posl', level: 2,
  task: String.raw`Určete $\displaystyle\lim_{n\to\infty}\sqrt[n]{a^n+b^n+c^n}$, kde $a,b,c>0$.`,
  answer: String.raw`$\max\{a,b,c\}$`,
  hint: String.raw`Vytkněte největší z čísel; zbylá odmocnina je mezi $1$ a $\sqrt[n]3$.`,
  tags: ['dva strážníci', 'n-tá odmocnina', 'parametr'],
  steps: [
    { t: 'Vytknutí největšího členu', b: String.raw`Bez újmy na obecnosti $a\ge b$, $a\ge c$ (jinak čísla přejmenujeme), tj. $a=\max\{a,b,c\}$. Pak
$$\sqrt[n]{a^n+b^n+c^n}=a\sqrt[n]{1+\left(\tfrac ba\right)^n+\left(\tfrac ca\right)^n}.$$` },
    { t: 'Odhad odmocniny', b: String.raw`Protože $0<\frac ba\le1$ a $0<\frac ca\le1$, je $1\le1+\left(\frac ba\right)^n+\left(\frac ca\right)^n\le3$, a tedy
$$1\le\sqrt[n]{1+\left(\tfrac ba\right)^n+\left(\tfrac ca\right)^n}\le\sqrt[n]3.$$
Víme $\lim\sqrt[n]{3}=1$ (známá limita $\sqrt[n]{q}\to1$ pro $q>0$).` },
    { t: 'Závěr', b: String.raw`Podle <b>dvou strážníků</b> jde odmocnina k $1$ a z aritmetiky limit
$$\lim_{n\to\infty}\sqrt[n]{a^n+b^n+c^n}=a\cdot1=\max\{a,b,c\}.$$
Obecně: „$n$-tá odmocnina ze součtu $n$-tých mocnin vybírá největší z nich“ – velmi užitečné u zkouškových limit.` },
  ],
  graphs: [{
    title: 'Volba $a=3,b=2,c=1$: členy $\\sqrt[n]{3^n+2^n+1}$ jdou k $3$',
    x: [0, 41], y: [2.9, 6.2],
    seq: { a: n => 3 * Math.pow(1 + Math.pow(2 / 3, n) + Math.pow(1 / 3, n), 1 / n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 3, label: 'L = max = 3' }],
  }],
},
{
  id: 'resene-limity-15', n: 15, cat: 'posl', level: 2,
  task: String.raw`Určete $\displaystyle\lim_{n\to\infty}\frac{\sqrt[n]{a^n+b^n}}{\sqrt[n]{a^{2n}+b^{2n}}}$ pro $a,b>0$.`,
  answer: String.raw`$\min\left\{\dfrac1a,\dfrac1b\right\}=\dfrac{1}{\max\{a,b\}}$`,
  hint: String.raw`Jako v předchozím příkladu: v čitateli i jmenovateli vytkněte největší člen ($a^n$, resp. $a^{2n}$ pro $a\ge b$).`,
  tags: ['dva strážníci', 'n-tá odmocnina', 'parametr'],
  steps: [
    { t: 'Vytknutí', b: String.raw`BÚNO $a\ge b$. Pak
$$\frac{\sqrt[n]{a^n+b^n}}{\sqrt[n]{a^{2n}+b^{2n}}}=\frac{a\sqrt[n]{1+\left(\frac ba\right)^n}}{a^2\sqrt[n]{1+\left(\frac ba\right)^{2n}}}=\frac1a\cdot\frac{\sqrt[n]{1+\left(\frac ba\right)^n}}{\sqrt[n]{1+\left(\frac ba\right)^{2n}}}.$$` },
    { t: 'Limity odmocnin', b: String.raw`Protože $0<\frac ba\le1$:
$$1\le\sqrt[n]{1+\left(\tfrac ba\right)^n}\le\sqrt[n]2,\qquad 1\le\sqrt[n]{1+\left(\tfrac ba\right)^{2n}}\le\sqrt[n]2,$$
a $\sqrt[n]2\to1$. Podle <b>dvou strážníků</b> jdou obě odmocniny k $1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (jmenovatel má limitu $1\ne0$) je limita rovna $\frac1a$, kde $a=\max\{a,b\}$, tedy
$$\lim_{n\to\infty}\frac{\sqrt[n]{a^n+b^n}}{\sqrt[n]{a^{2n}+b^{2n}}}=\frac{1}{\max\{a,b\}}=\min\left\{\frac1a,\frac1b\right\}.$$` },
  ],
  graphs: [{
    title: 'Volba $a=2,b=3$: limita $\\min\\{1/2,1/3\\}=1/3$',
    x: [0, 41], y: [0.3, 0.42],
    seq: { a: n => (1 / 3) * Math.pow(1 + Math.pow(2 / 3, n), 1 / n) / Math.pow(1 + Math.pow(4 / 9, n), 1 / n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1 / 3, label: 'L = 1/3' }],
  }],
},
{
  id: 'resene-limity-16', n: 16, cat: 'posl', level: 2,
  task: String.raw`Určete
$$\lim_{n\to\infty}\sqrt[n]{\frac{1^n+2^n+\dots+n^n}{n}}.$$`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Odhadněte zdola: součet je alespoň největší sčítanec $n^n$.`,
  tags: ['odhad zdola', 'n-tá odmocnina', 'nevlastní limita'],
  steps: [
    { t: 'Odhad zdola', b: String.raw`Všechny sčítance jsou kladné, proto $1^n+2^n+\dots+n^n\ge n^n$ a (odmocnina je rostoucí)
$$a_n=\sqrt[n]{\frac{1^n+2^n+\dots+n^n}{n}}\ge\sqrt[n]{\frac{n^n}{n}}=\frac{n}{\sqrt[n]n}.$$` },
    { t: 'Limita dolního odhadu', b: String.raw`Známá limita $\sqrt[n]n\to1$, a $n\to+\infty$; podíl „$\frac{+\infty}{1}$“ není neurčitý výraz, z aritmetiky limit $\frac{n}{\sqrt[n]n}\to+\infty$.` },
    { t: 'Závěr', b: String.raw`Je-li $a_n\ge b_n$ a $b_n\to+\infty$, pak i $a_n\to+\infty$ (věta o limitě a uspořádání / „jeden strážník“). Tedy
$$\lim_{n\to\infty}\sqrt[n]{\frac{1^n+2^n+\dots+n^n}{n}}=+\infty.$$
(Ve skutečnosti $a_n\sim n$, protože shora $a_n\le\sqrt[n]{n^n}=n$.)` },
  ],
  graphs: [{
    title: 'Členy $a_n$ mezi $n/\\sqrt[n]{n}$ a $n$ – rostou nade všechny meze',
    x: [0, 41], y: [0, 42],
    seq: { a: n => { let s = 0; for (let k = 1; k <= n; k++) s += Math.pow(k / n, n); return n * Math.pow(s / n, 1 / n); }, from: 1, to: 40, label: '$a_n$' },
    fns: [{ f: x => x / Math.pow(x, 1 / x), label: '$n/\\sqrt[n]{n}$', plain: 'dolní odhad', dash: true, color: 1 }],
  }],
},
{
  id: 'resene-limity-17', n: 17, cat: 'posl', level: 2,
  task: String.raw`Určete
$$\lim_{n\to\infty}\frac{2^{n+1}\,\frac{n^2+\sqrt n}{(n+1)^3-n^3}+n^5\sqrt n}{3^n-2^n}.$$`,
  answer: String.raw`$0$`,
  hint: String.raw`V čitateli vytkněte $2^n$, ve jmenovateli $3^n$; zbude $\left(\frac23\right)^n$ krát omezený výraz. Použijte růstovou škálu $n^a\ll q^n$.`,
  tags: ['růstová škála', 'vytknutí', 'aritmetika limit'],
  steps: [
    { t: 'Vytknutí dominantních členů', b: String.raw`$$a_n=\frac{2^n\left(2\,\frac{n^2+\sqrt n}{(n+1)^3-n^3}+\frac{n^5\sqrt n}{2^n}\right)}{3^n\left(1-\left(\frac23\right)^n\right)}=\left(\frac23\right)^n\cdot\frac{2\,\frac{n^2+\sqrt n}{(n+1)^3-n^3}+\frac{n^5\sqrt n}{2^n}}{1-\left(\frac23\right)^n}.$$` },
    { t: 'Dílčí limity', b: String.raw`<ul>
<li>$(n+1)^3-n^3=3n^2+3n+1$, tedy $\dfrac{n^2+\sqrt n}{3n^2+3n+1}=\dfrac{1+n^{-3/2}}{3+\frac3n+\frac1{n^2}}\to\dfrac13$;</li>
<li>$\dfrac{n^5\sqrt n}{2^n}=\dfrac{n^{11/2}}{2^n}\to0$ podle růstové škály ($n^a\ll q^n$ pro $q>1$);</li>
<li>$\left(\frac23\right)^n\to0$ (geometrická posloupnost s kvocientem v $(-1,1)$).</li>
</ul>` },
    { t: 'Závěr', b: String.raw`Zlomek za $\left(\frac23\right)^n$ má limitu $\dfrac{2\cdot\frac13+0}{1-0}=\dfrac23$, tedy z aritmetiky limit
$$\lim_{n\to\infty}a_n=0\cdot\frac23=0.$$` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $0$',
    x: [0, 81], y: [0, 2.5],
    seq: { a: n => (2 * Math.pow(2 / 3, n) * (n * n + sqrt(n)) / (3 * n * n + 3 * n + 1) + Math.pow(n, 5.5) / Math.pow(3, n)) / (1 - Math.pow(2 / 3, n)), from: 1, to: 80, label: '$a_n$' },
    hlines: [{ y: 0, label: 'L = 0' }],
    note: 'Člen $n^{5}\\sqrt n/3^n$ nejprve roste (maximum kolem $n=5$), ale exponenciála nakonec vyhraje.',
  }],
},
{
  id: 'resene-limity-18', n: 18, cat: 'posl', level: 2,
  task: String.raw`Určete $\displaystyle\lim_{n\to\infty}\left(1-\frac{1}{n^2}\right)^{n}$.`,
  answer: String.raw`$1$`,
  hint: String.raw`Bernoulliho nerovnost $(1+x)^n\ge1+nx$ pro $x\ge-1$ dává dolní odhad, horní odhad je $1$.`,
  tags: ['Bernoulliho nerovnost', 'dva strážníci', 'typ 1^∞'],
  steps: [
    { t: 'Pozor na typ 1^∞', b: String.raw`Základ $\to1$ a exponent $\to\infty$ – výsledek není automaticky $1$ (srv. $(1+\frac1n)^n\to e$). Zde ale základ jde k $1$ „rychle“ ($\frac1{n^2}$), takže očekáváme $1$.` },
    { t: 'Odhady', b: String.raw`Horní: $0<1-\frac1{n^2}\le1$, tedy $\left(1-\frac1{n^2}\right)^n\le1$.<br>
Dolní: <b>Bernoulliho nerovnost</b> $(1+x)^n\ge1+nx$ pro $x\ge-1$ s $x=-\frac1{n^2}$:
$$\left(1-\frac1{n^2}\right)^n\ge1-\frac{n}{n^2}=1-\frac1n.$$` },
    { t: 'Závěr', b: String.raw`$1-\frac1n\le\left(1-\frac1{n^2}\right)^n\le1$ a $1-\frac1n\to1$. Podle <b>dvou strážníků</b>
$$\lim_{n\to\infty}\left(1-\frac{1}{n^2}\right)^{n}=1.$$
(Alternativně: $\exp\big(n\ln(1-\frac1{n^2})\big)$, kde $n\ln(1-\frac1{n^2})=\frac{\ln(1-1/n^2)}{-1/n^2}\cdot\left(-\frac1n\right)\to1\cdot0$.)` },
  ],
  graphs: [{
    title: 'Členy posloupnosti mezi strážníky $1-1/n$ a $1$',
    x: [0, 41], y: [0.7, 1.02],
    seq: { a: n => Math.pow(1 - 1 / (n * n), n), from: 2, to: 40, label: '$a_n$' },
    fns: [{ f: x => 1 - 1 / x, label: '$1-1/n$', plain: 'dolní strážník', dash: true, color: 1 }],
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'resene-limity-19', n: 19, cat: 'posl', level: 2,
  task: String.raw`Určete $\displaystyle\lim_{n\to\infty}\left(1+\frac{1}{n^2}\right)^{n}$.`,
  answer: String.raw`$1$`,
  hint: String.raw`Přepište $1+\frac1{n^2}=\left(\frac{n^2}{n^2+1}\right)^{-1}=\left(1-\frac{1}{n^2+1}\right)^{-1}$ a postupujte jako v příkladu s $\left(1-\frac1{n^2}\right)^n$.`,
  tags: ['Bernoulliho nerovnost', 'dva strážníci', 'typ 1^∞'],
  steps: [
    { t: 'Přepis', b: String.raw`$$\left(1+\frac1{n^2}\right)^n=\frac{1}{\left(\frac{n^2}{n^2+1}\right)^n}=\frac{1}{\left(1-\frac{1}{n^2+1}\right)^n}.$$` },
    { t: 'Limita jmenovatele', b: String.raw`Bernoulliho nerovnost s $x=-\frac1{n^2+1}\ge-1$:
$$1\ge\left(1-\frac{1}{n^2+1}\right)^n\ge1-\frac{n}{n^2+1}.$$
Protože $\frac{n}{n^2+1}=\frac{1/n}{1+1/n^2}\to0$, je dolní odhad $\to1$ a podle <b>dvou strážníků</b> jmenovatel $\to1$.` },
    { t: 'Závěr', b: String.raw`Z aritmetiky limit (limita jmenovatele $1\ne0$):
$$\lim_{n\to\infty}\left(1+\frac{1}{n^2}\right)^{n}=\frac11=1.$$
(Také přímo: $1\le\left(1+\frac1{n^2}\right)^n\le\left(1+\frac1{n^2}\right)^{n^2\cdot\frac1n}\le e^{1/n}\to1$.)` },
  ],
  graphs: [{
    title: 'Členy posloupnosti a limita $1$',
    x: [0, 41], y: [0.98, 1.3],
    seq: { a: n => Math.pow(1 + 1 / (n * n), n), from: 1, to: 40, label: '$a_n$' },
    hlines: [{ y: 1, label: 'L = 1' }],
  }],
},
{
  id: 'resene-limity-20', n: 20, cat: 'posl', level: 2,
  task: String.raw`Určete $\displaystyle\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^{n^2}$.`,
  answer: String.raw`$+\infty$`,
  hint: String.raw`Rozepište $n^2=(n+1)(n-1)+1$ a použijte $\left(1+\frac1n\right)^{n+1}>e$.`,
  tags: ['číslo e', 'odhad zdola', 'nevlastní limita', 'typ 1^∞'],
  steps: [
    { t: 'Rozklad exponentu', b: String.raw`Opět typ $1^\infty$, ale tentokrát exponent roste mnohem rychleji než $n$. Protože $n^2=1+(n+1)(n-1)$:
$$\left(1+\frac1n\right)^{n^2}=\left(1+\frac1n\right)\left[\left(1+\frac1n\right)^{n+1}\right]^{n-1}.$$` },
    { t: 'Odhad zdola', b: String.raw`Posloupnost $\left(1+\frac1n\right)^{n+1}$ je klesající s limitou $e$, proto $\left(1+\frac1n\right)^{n+1}>e$. Odtud
$$\left(1+\frac1n\right)^{n^2}\ge\left(1+\frac1n\right)e^{n-1}\ge e^{n-1}.$$` },
    { t: 'Závěr', b: String.raw`$e^{n-1}\to+\infty$ (geometrická posloupnost s kvocientem $e>1$), a tedy podle věty o limitě a uspořádání
$$\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^{n^2}=+\infty.$$
(Alternativně: $\left(1+\frac1n\right)^{n^2}=\exp\!\big(n\cdot n\ln(1+\tfrac1n)\big)$, kde $n\ln(1+\frac1n)\to1$, takže exponent $\to+\infty$.)` },
  ],
  graphs: [{
    title: 'Členy $a_n$ a dolní odhad $e^{n-1}$ – rostou nade všechny meze',
    x: [0, 9], y: [0, 2000],
    seq: { a: n => Math.pow(1 + 1 / n, n * n), from: 1, to: 8, label: '$a_n$' },
    fns: [{ f: x => Math.exp(x - 1), label: '$e^{n-1}$', plain: 'dolní odhad', dash: true, color: 1 }],
  }],
},
]);
