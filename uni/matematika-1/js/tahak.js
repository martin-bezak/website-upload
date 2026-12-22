// Stručný tahák: známé limity, věty a postupy pro 4 typy zkouškových úloh.
window.TAHAK = String.raw`
<div class="problem">
<h2>1. Limita posloupnosti</h2>
<p><b>Postup:</b> najdi nejrychleji rostoucí člen (podle růstové škály), vytkni ho v čitateli i jmenovateli, zbytek pošli do limity aritmetikou limit. Rozdíl odmocnin (typ $\infty-\infty$) nejdřív rozšiř.</p>
<ul>
<li><b>Růstová škála</b> ($a>0,\ q>1$): $\ \log n \ll n^a \ll q^n \ll n! \ll n^n$, tj. např. $\lim \frac{n^a}{q^n}=0$, $\lim\frac{q^n}{n!}=0$, $\lim\frac{n!}{n^n}=0$.</li>
<li><b>Rozšíření odmocnin:</b> $\sqrt a-\sqrt b=\dfrac{a-b}{\sqrt a+\sqrt b}$, $\ \sqrt[3]a-\sqrt[3]b=\dfrac{a-b}{\sqrt[3]{a^2}+\sqrt[3]{ab}+\sqrt[3]{b^2}}$.</li>
<li><b>Dva strážníci:</b> $a_n\le b_n\le c_n$, $\lim a_n=\lim c_n=L$ $\Rightarrow$ $\lim b_n=L$. Typicky pro $\sqrt[n]{\cdot}$ a pro omezené členy ($\sin n$, $(-1)^n$).</li>
<li><b>$n$-tá odmocnina:</b> $\lim\sqrt[n]{a}=1$ ($a>0$), $\lim\sqrt[n]{n}=1$, $\lim\sqrt[n]{n^k}=1$. Pro $\sqrt[n]{a_1^n+\dots+a_k^n}$ odhadni zdola největším členem a shora $k\cdot$největší člen: limita = největší $a_i$.</li>
<li><b>Omezená krát nulová:</b> $(b_n)$ omezená, $a_n\to0$ $\Rightarrow$ $a_nb_n\to0$.</li>
<li><b>Neexistence limity:</b> najdi dvě vybrané posloupnosti (např. sudé a liché $n$) s různými limitami.</li>
<li><b>Heine:</b> $\lim_{x\to\infty}f(x)=L$ $\Rightarrow$ $\lim f(n)=L$ — dovoluje použít známé limity funkcí, např. $n\left(e^{1/n}-1\right)\to1$, $n\sin\frac1n\to1$, $\left(1+\frac an\right)^n\to e^a$.</li>
<li><b>Neurčité výrazy:</b> $\infty-\infty$, $0\cdot\infty$, $\frac00$, $\frac\infty\infty$, $1^\infty$, $0^0$, $\infty^0$ — aritmetiku limit nelze použít přímo, nejdřív uprav.</li>
</ul>
</div>

<div class="problem">
<h2>2. Limita funkce</h2>
<p><b>Postup:</b> převeď výraz na součin/podíl <b>známých limit</b>, u každé ověř VOLSF, výsledek dej dohromady aritmetikou limit. Mocninu $f^g$ vždy přepiš jako $e^{g\ln f}$.</p>
<table class="sign">
<tr><th>známá limita ($x\to0$)</th><th>hodnota</th></tr>
<tr><td>$\dfrac{\sin x}{x},\ \dfrac{\operatorname{tg}x}{x},\ \dfrac{\arcsin x}{x},\ \dfrac{\operatorname{arctg}x}{x}$</td><td>$1$</td></tr>
<tr><td>$\dfrac{1-\cos x}{x^2}$</td><td>$\dfrac12$</td></tr>
<tr><td>$\dfrac{e^x-1}{x}$, $\ \dfrac{\ln(1+x)}{x}$</td><td>$1$</td></tr>
<tr><td>$\dfrac{a^x-1}{x}$</td><td>$\ln a$</td></tr>
<tr><td>$\dfrac{(1+x)^a-1}{x}$</td><td>$a$</td></tr>
<tr><td>$(1+x)^{1/x}$</td><td>$e$</td></tr>
<tr><td>$x^a\ln x$ ($x\to0^+$, $a>0$)</td><td>$0$</td></tr>
</table>
<ul>
<li><b>VOLSF</b> (věta o limitě složené funkce): $\lim_{x\to a}g(x)=b$, $\lim_{y\to b}f(y)=c$ a navíc platí <i>jedna</i> z podmínek:
 (P1) $g(x)\ne b$ na nějakém prstencovém okolí $a$, nebo (P2) $f$ je spojitá v $b$. Pak $\lim_{x\to a}f(g(x))=c$. <b>Na zkoušce je nutné podmínku explicitně ověřit.</b></li>
<li><b>Typ $1^\infty$:</b> $f^g=\exp(g\ln f)$, $\ \ln f = \dfrac{\ln(1+(f-1))}{f-1}\cdot(f-1)$, takže exponent se chová jako $g\,(f-1)$.</li>
<li><b>Rozdíl typu $e^A-e^B$:</b> vytkni $e^B$: $e^B\left(e^{A-B}-1\right)$ a použij $\frac{e^y-1}{y}\to1$.</li>
<li><b>Jednostranné limity:</b> u $\sqrt{\,}$, $\ln$, $\operatorname{sgn}$, $|\cdot|$, $\frac1x$ a $\operatorname{arctg}\frac1x$ rozliš $x\to a^+$ a $x\to a^-$.</li>
<li><b>l'Hospitalovo pravidlo</b> jen pokud ho zdroj/vyučující připouští; vždy ověř typ $\frac00$ / $\frac{\cdot}{\infty}$ a existenci limity podílu derivací.</li>
</ul>
</div>

<div class="problem">
<h2>3. Spojitost a derivace</h2>
<p><b>Postup:</b> (1) definiční obor; (2) na otevřených intervalech, kde je $f$ dána „hladkým“ vzorcem, je spojitá a derivuje se podle vzorců; (3) <b>problémové body</b> (napojení větví, nulové body uvnitř $|\cdot|$, $\operatorname{sgn}$, $\sqrt{\,}$, celé hodnoty u $[x]$, krajní body $D_f$ u $\arcsin$, $\sqrt{\,}$) řeš zvlášť.</p>
<ul>
<li><b>Spojitost v bodě $a$:</b> $\lim_{x\to a^\pm}f(x)=f(a)$ (obě strany zvlášť).</li>
<li><b>Derivace z definice:</b> $f'_\pm(a)=\lim_{h\to0^\pm}\dfrac{f(a+h)-f(a)}{h}$. Nespojitost v $a$ $\Rightarrow$ derivace neexistuje (jednostranná může být nevlastní).</li>
<li><b>Věta o limitě derivace:</b> je-li $f$ <i>spojitá zprava</i> v $a$ a existuje $\lim_{x\to a^+}f'(x)$, pak $f'_+(a)$ je rovna této limitě (obdobně zleva). Bez spojitosti ji použít nelze!</li>
<li>$f'(a)$ existuje $\iff$ $f'_+(a)=f'_-(a)$.</li>
<li><b>Typické triky:</b> $|g|$: v nulovém bodě $g$ s $g'(a)\ne0$ jsou jednostranné derivace $\pm|g'(a)|$; $\sqrt{g}$ v nulovém bodě $g$ dává typicky nevlastní derivaci; $\operatorname{sgn}g$ je konstantní na intervalech, kde $g$ nemění znaménko; $[g(x)]$ je po částech konstantní.</li>
</ul>
<table class="sign">
<tr><th>$f$</th><th>$f'$</th><th>$f$</th><th>$f'$</th></tr>
<tr><td>$x^a$</td><td>$ax^{a-1}$</td><td>$\operatorname{tg}x$</td><td>$\dfrac1{\cos^2x}$</td></tr>
<tr><td>$e^x$</td><td>$e^x$</td><td>$\operatorname{cotg}x$</td><td>$-\dfrac1{\sin^2x}$</td></tr>
<tr><td>$a^x$</td><td>$a^x\ln a$</td><td>$\arcsin x$</td><td>$\dfrac1{\sqrt{1-x^2}}$</td></tr>
<tr><td>$\ln|x|$</td><td>$\dfrac1x$</td><td>$\arccos x$</td><td>$-\dfrac1{\sqrt{1-x^2}}$</td></tr>
<tr><td>$\sin x$</td><td>$\cos x$</td><td>$\operatorname{arctg}x$</td><td>$\dfrac1{1+x^2}$</td></tr>
<tr><td>$\cos x$</td><td>$-\sin x$</td><td>$f^g$</td><td>$f^g\left(g'\ln f+g\frac{f'}{f}\right)$</td></tr>
</table>
</div>

<div class="problem">
<h2>4. Průběh funkce — kontrolní seznam</h2>
<ol>
<li>Definiční obor, spojitost, sudost/lichost/periodicita, případně průsečíky s osami.</li>
<li>Limity v krajních bodech definičního oboru (včetně jednostranných v bodech nespojitosti).</li>
<li>První derivace, kde existuje; <b>jednostranné derivace v problémových bodech</b> (body se $|\cdot|$, $\sqrt{\,}$ a $\sqrt[3]{\,}$ nuly, krajní body $D_f$).</li>
<li>Znaménko $f'$ → intervaly monotonie, lokální extrémy; porovnáním s limitami → globální extrémy.</li>
<li>Obor hodnot (spojitost + Darbouxova vlastnost na intervalech, hodnoty v extrémech, limity).</li>
<li>Druhá derivace → konvexita/konkávita, inflexní body.</li>
<li>Asymptoty: svislé (nevlastní jednostranná limita), v $\pm\infty$: $k=\lim\frac{f(x)}{x}$, $q=\lim(f(x)-kx)$, obě vlastní.</li>
<li>Graf — musí odpovídat všem výsledkům (limity, extrémy, konvexita, asymptoty, svislé tečny). „Svislá tečna“ je jen geometrický popis bodu, kde je funkce spojitá a derivace (třeba jen jednostranná) nevlastní, tj. ±∞. Podle definice tam tečna není.</li>
</ol>
</div>`;
