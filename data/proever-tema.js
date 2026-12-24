// Fem fulde prøveeksamener med hvert sit tema. Samme 14 slags opgaver, rækkefølge og point som i januar 2026,
// med ord og begreber fra årets pensum. Opgaverne er vores egne. tjek + test/log bliver kørt i test/test.mjs.
window.PROEVER_TEMA = (() => {
  const o = (n, p, emne, titel, ...dele) => ({ n, p, emne, titel, dele });
  const d = (p, opg, kode, facit, krit, mere) => Object.assign({ p, opg, kode, facit, krit, sprog: /<\/?\w+[^>]*>|color:|\{\s*(padding|margin)/.test(kode) && !/let |function /.test(kode) ? 'html' : '' }, mere);
  return [
{ id: 'D', titel: 'Biblioteket', om: 'Data som model, betingelser, ordbog og træer', opgaver: [
o(1, 5, 'typer', 'Værdier på lånerkortet',
  d(3, 'a. Hvad skriver programmet til konsollen? Forklar hvorfor for hver linje.', `let laante = "3";
console.log(laante + 2);
console.log(Number(laante) + 2);
console.log(laante === 3 || 5 > 4);`, `32
5
true

laante er en tekst. Når den ene side er tekst, sætter + de to sammen, så det bliver "32". Number laver teksten om til tallet 3, og så regner + rigtigt. I den sidste linje er laante === 3 falsk, fordi typerne er forskellige, men 5 > 4 er sandt, og || kræver kun én sand side.`, [[1, 'Linje 1 er rigtig og begrundet med tekst'], [1, 'Linje 2 er rigtig og begrundet med Number'], [1, 'Linje 3 er rigtig, og du forklarer både === og ||']], { log: '32\n5\ntrue' }),
  d(2, 'b. Forklar forskellen på et udtryk og en sætning. Find ét af hver i programmet.', '', `Et udtryk bliver til en værdi, for eksempel laante + 2 eller 5 > 4. En sætning er en instruktion, der får noget til at ske, for eksempel let laante = "3";. En sætning kan indeholde udtryk: console.log(laante + 2); er en sætning med et udtryk i.`, [[1, 'Forskellen er forklaret: værdi over for handling'], [1, 'Der er ét rigtigt eksempel på hver']])),
o(2, 5, 'loekker', 'Bøder dag for dag',
  d(5, 'Skriv værdien af boede efter hvert gennemløb, og hvad programmet skriver til konsollen. Forklar, hvad betingelsen i if gør.', `let boede = 0;
for (let dag = 1; dag <= 6; dag++) {
  if (dag > 2) {
    boede = boede + 5;
  }
}
console.log("Bøde: " + boede + " kr.");`, `Efter gennemløbene er boede 0, 0, 5, 10, 15 og 20.

Programmet skriver:
Bøde: 20 kr.

Løkken kører 6 gange, for dag 1 til og med 6. Betingelsen dag > 2 gør, at de første to dage er gratis. Der lægges altså kun 5 til på dag 3, 4, 5 og 6. console.log står efter løkken, så der kommer kun én linje.`, [[2, 'Rækken af værdier er rigtig'], [1, 'Outputtet er rigtigt'], [1, 'Du skriver, hvor mange gange løkken kører'], [1, 'Du forklarer, hvorfor de to første dage ikke tæller']], { log: 'Bøde: 20 kr.' })),
o(3, 10, 'funktioner', 'Forklar og design: hyldekoder',
  d(4, 'a. Hvad er en funktion, og hvad er forskellen på en parameter og et argument. Vis det med et eksempel. Forklar også, hvad en for-løkke er, og hvad dens tre dele gør.', '', `En funktion er et navngivet stykke kode, som man kan bruge igen. Den kan få input og sende et svar tilbage med return.

function dobbelt(tal) {
  return tal * 2;
}
console.log(dobbelt(4));

tal er parameteren: et navn i funktionen, der venter på en værdi. 4 er argumentet: den værdi, jeg giver med, når jeg kalder den.

En for-løkke gentager kode. for (let i = 0; i < 3; i++) har en start (i er 0), en betingelse, der tjekkes før hvert gennemløb (i < 3), og et skridt, der udføres efter hvert gennemløb (i++).`, [[1, 'Funktionen er forklaret med egne ord'], [1, 'Parameter og argument er skelnet rigtigt'], [1, 'Eksemplet er skrevet rigtigt'], [1, 'Løkkens tre dele er forklaret']]),
  d(6, 'b. Biblioteket laver hyldekoder af titler. Design en funktion hyldekode(titel), der fjerner alle mellemrum og sætter en bindestreg mellem de tegn, der er tilbage. "Op på" bliver til "O-p-p-å". Forklar din strategi. Fulde point kræver både forklaring og kode.', '', `Jeg går igennem teksten tegn for tegn og bygger et nyt resultat op. Er tegnet et mellemrum, springer jeg det over. Ellers sætter jeg det på. Er der allerede noget i resultatet, skal der en bindestreg foran. På den måde kommer der aldrig en bindestreg først eller sidst.

function hyldekode(titel) {
  let kode = "";
  for (let i = 0; i < titel.length; i++) {
    if (titel[i] !== " ") {
      if (kode !== "") {
        kode = kode + "-";
      }
      kode = kode + titel[i];
    }
  }
  return kode;
}`, [[2, 'Strategien er forklaret i ord, trin for trin'], [1, 'Funktionen har en parameter og returnerer et svar'], [1, 'Løkken når alle tegn'], [1, 'Mellemrum bliver sprunget over'], [1, 'Der er ingen bindestreg først eller sidst']], { tjek: 'function hyldekode(titel) {\n let kode = "";\n for (let i = 0; i < titel.length; i++) {\n if (titel[i] !== " ") {\n if (kode !== "") { kode = kode + "-"; }\n kode = kode + titel[i];\n }\n }\n return kode;\n}', test: [['hyldekode("Op på")', 'O-p-p-å'], ['hyldekode("")', ''], ['hyldekode(" a ")', 'a']] })),
o(4, 10, 'loekker', 'Forklar programmet: aflevering',
  d(6, 'a. Forklar, hvad programmet gør.', `let laaner = prompt("Hvad hedder du?");
let afleveret = [];
let bog = prompt("Hvilken bog afleverer du? (skriv 'færdig' for at stoppe)");

while (bog !== "færdig") {
  if (afleveret.includes(bog)) {
    console.log("Den har du allerede afleveret");
  } else {
    afleveret.push(bog);
  }
  bog = prompt("Flere? (skriv 'færdig' for at stoppe)");
}`, `Programmet registrerer de bøger, en låner afleverer.

Først spørger prompt om låneren og gemmer navnet. afleveret er et tomt array. Så spørges der efter den første bog.

while-løkken kører, så længe svaret ikke er "færdig". I hvert gennemløb undersøger includes, om bogen allerede er i arrayet. Er den det, får brugeren besked. Ellers bliver den lagt bagerst med push. Til sidst i løkken spørges der igen, og det er den linje, der gør, at løkken kan stoppe.

Skriver brugeren "færdig" med det samme, kører løkken nul gange, og arrayet er stadig tomt.`, [[1, 'Du siger i én sætning, hvad programmet er til'], [1, 'Du forklarer prompt og de tre variable'], [2, 'Du forklarer et gennemløb med både if og else'], [2, 'Du forklarer, hvornår løkken stopper, og hvorfor der spørges igen inde i den']]),
  d(4, 'b. Udvid programmet, så det til sidst takker låneren ved navn, skriver antallet af bøger og derefter titlerne, én på hver linje.', '', `Koden står efter løkken, så den kun kører én gang:

console.log("Tak, " + laaner + ". Du afleverede " + afleveret.length + " bøger:");
for (let i = 0; i < afleveret.length; i++) {
  console.log(afleveret[i]);
}

Jeg bruger afleveret.length til antallet og en for-løkke til at skrive titlerne, fordi jeg nu ved, hvor mange der er.`, [[1, 'Navnet bliver brugt'], [1, 'Antallet kommer fra length'], [1, 'En løkke skriver titlerne'], [1, 'Koden står efter while-løkken, og du siger hvorfor']])),
o(5, 10, 'html', 'Fem steder i koden',
  d(10, 'Fem steder i koden er mærket fra "sted 1" til "sted 5". Fortæl for hvert sted, hvad koden gør. Er mærket en kommentar, så gælder det linjen lige under. Sig også for sted 3 og 4, om elementet er inline eller block.', `<!DOCTYPE html>
<html>
<head>
   <title>sted 1</title>
   <style>
   /* sted 2 */
   .ledig { color: green; }
   </style>
</head>
<body>
   <h1>sted 3</h1>
   <p>Bogen er <span class="ledig">sted 4</span> i dag.</p>

   <script>
      // sted 5
      document.querySelector("h1").innerText = "Biblioteket";
   </script>
</body>
</html>`, `1: title er sidens titel. Den står på fanen i browseren og ikke på selve siden.
2: En CSS-regel. Selektoren .ledig vælger alle elementer med class="ledig", og deres tekst bliver grøn. Linjen over er en kommentar.
3: h1 er sidens vigtigste overskrift. Det er et block-element: Det begynder på en ny linje og fylder hele bredden.
4: span markerer en del af en tekst, så den kan styles. Her får den klassen ledig og bliver grøn. Det er et inline-element: Det står inde i linjen.
5: JavaScript. querySelector finder h1 i DOM, og innerText skifter teksten. Overskriften bliver altså til "Biblioteket", når scriptet har kørt.`, [[2, 'Nummer 1: titlen på fanen, og den hører til head'], [2, 'Nummer 2: både selektoren og virkningen'], [2, 'Nummer 3: overskrift og block'], [2, 'Nummer 4: del af tekst med en klasse og inline'], [2, 'Nummer 5: finder elementet og ændrer teksten']])),
o(6, 5, 'modeller', 'Data er en model',
  d(5, 'Et bibliotek gemmer en bog som { titel: "Dune", laant: true }. Forklar, hvad det betyder, at objektet er en model af bogen. Nævn to ting, modellen udelader, og en opgave, systemet derfor ikke kan løse.', '', `En model er en forenklet udgave af noget i verden. Objektet beskriver bogen med to egenskaber, og det er nok til at vise titlen og svare på, om den er hjemme.

Den udelader for eksempel, hvem der har lånt bogen, og hvornår den skal afleveres. Derfor kan systemet ikke sende en rykker. Det er et valg, og ikke en fejl i sig selv: Man skal beslutte, hvad der er vigtigt for opgaven. Det, systemet ikke registrerer, kan det heller ikke bruge.`, [[1, 'Du forklarer, at en model er en forenkling'], [1, 'Du siger, hvad egenskaberne kan bruges til'], [2, 'Du nævner to ting, der mangler'], [1, 'Du kobler det, der mangler, til en opgave, der ikke kan løses']])),
o(7, 5, 'css', 'Hvilken farve?',
  d(5, 'Hvilken skriftfarve får hvert af de to afsnit? Begrund dit svar.', `HTML:
   <p class="nyhed" id="top">Vi holder åbent i aften.</p>
   <p class="nyhed vigtig">Husk studiekortet.</p>

CSS:
   #top { color: purple; }
   .vigtig { color: red; }
   .nyhed { color: gray; }
   p { color: black; }`, `Det første afsnit bliver purple. Det rammes af #top, .nyhed og p. Et id er mere specifikt end en klasse, som er mere specifik end et element. Rækkefølgen i filen betyder derfor ikke noget her.

Det andet afsnit bliver gray. Det rammes af .vigtig, .nyhed og p. De to klasser er lige specifikke, og så vinder den regel, der står sidst i filen. Det er .nyhed.`, [[2, 'Første afsnit er rigtigt og begrundet med id'], [1, 'Andet afsnit er rigtigt'], [2, 'Du forklarer, at den sidste regel vinder, når to klasser er lige specifikke']])),
o(8, 5, 'dom', 'DOM på bibliotekets side',
  d(5, 'Forklar, hvad DOM er. Vis derefter, hvordan du finder ét element med document.getElementById() og flere med document.getElementsByClassName(), og gør noget med dem.', '', `DOM betyder Document Object Model. Når browseren læser HTML, laver den elementerne om til objekter, der ligger i et træ. JavaScript kan læse og ændre træet, og så ændrer siden sig. HTML-filen bliver ikke ændret.

document.getElementById("status").innerText = "Lukket";

let boeger = document.getElementsByClassName("bog");
for (let i = 0; i < boeger.length; i++) {
  boeger[i].innerText = boeger[i].innerText + " (lånt)";
}

Den første giver ét element, fordi et id er unikt. Den anden giver en samling, så jeg må gå igennem den med en løkke.`, [[2, 'DOM er forklaret som objekter i et træ, som JavaScript kan ændre'], [1, 'Eksemplet med id er rigtigt'], [1, 'Eksemplet med class er rigtigt, uden punktum i navnet'], [1, 'Du siger, at den ene giver ét element og den anden en samling']])),
o(9, 10, 'objekter', 'Byg en model: udlån',
  d(10, 'a. Skriv en funktion nyBog(titel, eksemplarer), der returnerer et objekt med titel, eksemplarer og laant, som begynder på 0. b. Skriv en funktion laan(bog), der lægger 1 til laant og returnerer true, hvis der er et eksemplar tilbage. Ellers ændrer den ingenting og returnerer false. c. Forklar, hvad der er bogens tilstand, og hvad der sker, når laan kaldes tre gange på en bog med to eksemplarer.', '', `function nyBog(titel, eksemplarer) {
  return { titel: titel, eksemplarer: eksemplarer, laant: 0 };
}

function laan(bog) {
  if (bog.laant < bog.eksemplarer) {
    bog.laant = bog.laant + 1;
    return true;
  }
  return false;
}

Tilstanden er værdierne lige nu, her især laant. titel ændrer sig ikke, men laant gør. Med to eksemplarer giver de tre kald true, true og false. Efter de to første er laant 2. Ved det tredje er 2 < 2 falsk, så objektet er uændret. Funktionen får selve objektet og ikke en kopi, så ændringen kan ses uden for funktionen.`, [[2, 'nyBog returnerer et objekt med alle tre egenskaber'], [1, 'laant begynder på 0'], [2, 'laan undersøger, om der er flere tilbage'], [2, 'laan ændrer objektet og returnerer true, ellers false'], [1, 'Du forklarer tilstand'], [2, 'De tre kald er rigtige: true, true, false']], { tjek: 'function nyBog(titel, eksemplarer) { return { titel: titel, eksemplarer: eksemplarer, laant: 0 }; }\nfunction laan(bog) { if (bog.laant < bog.eksemplarer) { bog.laant = bog.laant + 1; return true; } return false; }', test: [['(() => { let b = nyBog("Dune", 2); return [laan(b), laan(b), laan(b), b.laant]; })()', [true, true, false, 2]]] })),
o(10, 10, 'mfr', 'Uden løkker: sider i kurven',
  d(10, 'a. Beregn det samlede antal sider i de bøger, der er hjemme, uden at bruge for eller while. Brug filter, map og reduce. b. Skriv, hvad hvert mellemresultat indeholder. c. Hvad giver dit program, hvis ingen bøger er hjemme, og hvorfor?', `let boeger = [
  { titel: "Dune", sider: 600, hjemme: true },
  { titel: "Solaris", sider: 200, hjemme: false },
  { titel: "Coraline", sider: 180, hjemme: true }
];`, `let sum = boeger
  .filter(b => b.hjemme)
  .map(b => b.sider)
  .reduce((ialt, s) => ialt + s, 0);

filter beholder objekterne for Dune og Coraline. map henter sidetallene, så vi har [600, 180]. reduce lægger dem sammen fra 0: først 600, så 780.

Er ingen bøger hjemme, giver filter et tomt array, og reduce returnerer startværdien 0. Uden startværdien ville reduce fejle på et tomt array.`, [[2, 'filter vælger de rigtige bøger'], [2, 'map henter tallet fra hvert objekt'], [2, 'reduce lægger sammen med en startværdi'], [2, 'Mellemresultaterne er rigtige'], [2, 'Du forklarer det tomme tilfælde med startværdien']], { tjek: 'let boeger = [{ titel: "Dune", sider: 600, hjemme: true }, { titel: "Solaris", sider: 200, hjemme: false }, { titel: "Coraline", sider: 180, hjemme: true }];', test: [['boeger.filter(b => b.hjemme).map(b => b.sider).reduce((ialt, s) => ialt + s, 0)', 780]] })),
o(11, 5, 'vaekst', 'Store-O på hylderne',
  d(5, 'Giv den rigtige Store-O for hvert scenarie, og forklar kort. n er antallet af bøger. a. Bøgerne står ikke i orden, og du leder efter én titel. b. Bøgerne står efter titel, og du åbner altid midt i det, der er tilbage. c. Du vil finde to ens bøger ved at sammenligne hver bog med alle de andre.', '', `a. O(n). I værste fald må jeg se på alle bøger. Dobbelt så mange bøger giver dobbelt så meget arbejde.
b. O(log n). Det er binær søgning. Hvert kig halverer det, der er tilbage, så en fordobling koster kun ét kig mere.
c. O(n²). For hver bog går jeg igennem de andre. Det er en løkke i en løkke, og dobbelt så mange bøger giver cirka fire gange så meget arbejde.`, [[1, 'a er O(n) med begrundelse'], [2, 'b er O(log n), og du nævner halveringen'], [2, 'c er O(n²), og du nævner løkken i løkken']])),
o(12, 5, 'modeller', 'Fra array til ordbog',
  d(5, 'Skriv funktionen lavKatalog(rows). Den får et array af arrays. For hver bog laver den et objekt med nøglerne isbn, titel og aar og samler dem i ét objekt, hvor isbn er nøglen. Det returneres til sidst.', `let rows = [
  ["b1", "Dune", 1965],
  ["b2", "Solaris", 1961]
];`, `function lavKatalog(rows) {
  let katalog = {};
  for (let i = 0; i < rows.length; i++) {
    let r = rows[i];
    katalog[r[0]] = { isbn: r[0], titel: r[1], aar: r[2] };
  }
  return katalog;
}

katalog begynder som et tomt objekt. r er én række, og r[0] er nøglen. Den ligger i en variabel, og derfor bruger jeg kantede parenteser. Bagefter kan jeg slå en bog op direkte med katalog["b2"] uden at lede hele listen igennem.`, [[1, 'Du begynder med et tomt objekt'], [1, 'Løkken går igennem alle rækker'], [1, 'Hvert objekt får de tre rigtige egenskaber'], [1, 'isbn bliver nøgle med kantede parenteser'], [1, 'Resultatet returneres efter løkken']], { tjek: 'function lavKatalog(rows) { let katalog = {}; for (let i = 0; i < rows.length; i++) { let r = rows[i]; katalog[r[0]] = { isbn: r[0], titel: r[1], aar: r[2] }; } return katalog; }', test: [['lavKatalog([["b1", "Dune", 1965]])', { b1: { isbn: 'b1', titel: 'Dune', aar: 1965 } }], ['lavKatalog([])', {}]] })),
o(13, 5, 'algoritmer', 'Er det en algoritme?',
  d(5, 'En bibliotekar siger: "Tag en god bog fra hylden. Hvis den ikke passer til låneren, så tag en anden." a. Hvilke krav til en algoritme bryder instruktionen? Nævn mindst to, og begrund. b. Skriv en udgave, der er en algoritme.', '', `a. Den er ikke utvetydig, for "en god bog" og "passer til" kan forstås på mange måder. Den er heller ikke endelig, for der står ikke, hvad man gør, når der ikke er flere bøger, og man kan tage den samme igen. Input og output er heller ikke klart angivet.

b. Input: en endelig liste af bøger og et emne. Output: den første bog med emnet eller svaret "ingen fundet".
1. Begynd ved den første bog.
2. Er der ingen bog på pladsen, så svar "ingen fundet", og stop.
3. Har bogen emnet, så aflever den, og stop.
4. Gå til næste bog, og gentag fra trin 2.

Den stopper, fordi listen er endelig, og hver bog kun undersøges én gang.`, [[2, 'To krav er nævnt og begrundet, for eksempel utvetydighed og endelighed'], [1, 'Input og output er angivet'], [1, 'Trinnene kan følges uden at gætte'], [1, 'Du begrunder, at den stopper']])),
o(14, 10, 'rekursion', 'Rekursion: reoler i reoler',
  d(4, 'a. Hvad returnerer taelBoeger(reol)? Skriv, hvilke kald der sker, og hvad de returnerer.', `let reol = {
  boeger: 4,
  dele: [
    { boeger: 2, dele: [] },
    { boeger: 1, dele: [{ boeger: 5, dele: [] }] }
  ]
};

function taelBoeger(r) {
  let sum = r.boeger;
  for (let i = 0; i < r.dele.length; i++) {
    sum = sum + taelBoeger(r.dele[i]);
  }
  return sum;
}`, `Den returnerer 12.

Kaldet på hele reolen begynder med 4. Den første del har 2 bøger og ingen dele, så kaldet giver 2. Den anden del begynder med 1 og kalder videre på sin ene del, som giver 5. Den anden del giver altså 6. Til sidst er 4 + 2 + 6 = 12.`, [[1, 'Svaret er 12'], [2, 'De fire kald og deres returværdier er rigtige'], [1, 'Rækkefølgen giver mening: de inderste kald bliver færdige først']], { tjek: 'let reol = { boeger: 4, dele: [{ boeger: 2, dele: [] }, { boeger: 1, dele: [{ boeger: 5, dele: [] }] }] };\nfunction taelBoeger(r) { let sum = r.boeger; for (let i = 0; i < r.dele.length; i++) { sum = sum + taelBoeger(r.dele[i]); } return sum; }', test: [['taelBoeger(reol)', 12]] }),
  d(3, 'b. Hvor er stoptilfældet? Og hvorfor stopper funktionen altid på en reol som denne?', '', `Stoptilfældet er en reol uden dele. Så er dele.length 0, løkken kører nul gange, og funktionen returnerer sine egne bøger uden at kalde sig selv.

Den stopper, fordi hvert kald går ét niveau længere ned i træet, og træet har en bund. Hvis en del kunne indeholde en reol, den selv lå i, ville der være en kreds, og så ville den aldrig stoppe.`, [[2, 'Stoptilfældet er forklaret med den tomme dele'], [1, 'Du begrunder, at hvert kald får et mindre problem']]),
  d(3, 'c. Forklar, hvorfor data som disse kaldes et træ, og hvad roden og bladene er.', '', `Det er et træ, fordi hver del kun ligger ét sted, og der ikke er nogen kredse. Fra roden er der præcis én vej til hver del.

Roden er den yderste reol med 4 bøger. Bladene er delene uden egne dele: den med 2 bøger og den med 5.`, [[1, 'Ingen kredse og én vej til hver del'], [1, 'Roden er rigtig'], [1, 'Begge blade er rigtige']])),
] },
{ id: 'E', titel: 'Festivalen', om: 'Algoritmer, grådige valg og modeksempler', opgaver: [
o(1, 5, 'typer', 'Billetter og typer',
  d(2, 'a. Hvad skriver programmet til konsollen? Forklar hvorfor for hver linje.', `console.log(2 + 3 + "dage");
console.log("dag" + 2 + 3);
console.log(10 % 4 === 2 && !false);`, `5dage
dag23
true

Der regnes fra venstre. I den første linje er 2 + 3 to tal og giver 5, før teksten kommer på. I den anden kommer teksten først, så begge + sætter tekst sammen. I den sidste er resten af 10 delt med 4 lig 2, og !false er true, så begge sider af && er sande.`, [[1, 'Alle tre linjer er rigtige'], [1, 'Hver linje har en grund, og du nævner rækkefølgen fra venstre']], { log: '5dage\ndag23\ntrue' }),
  d(2, 'b. Hvilken datatype har hver af de fire variable?', `let navn = "Bølgen";
let kapacitet = 1200;
let udsolgt = false;
let scener = ["Nord", "Syd"];`, `navn er en tekst (string). kapacitet er et tal (number). udsolgt er en sandhedsværdi (boolean). scener er et array med to tekster. Et array regnes teknisk for et object i JavaScript.`, [[1, 'De tre enkle typer er rigtige'], [1, 'scener er et array, og du siger, hvad der er i det']]),
  d(1, 'c. Hvordan føjer du scenen "Skov" til listen, og hvad er scener[scener.length - 1] bagefter?', '', `scener.push("Skov");

Bagefter er der tre scener, og scener.length - 1 er 2. scener[2] er derfor "Skov", altså den sidste.`, [[1, 'push er brugt rigtigt, og svaret er "Skov"']])),
o(2, 5, 'loekker', 'Køen bliver kortere',
  d(5, 'Hvad skriver programmet til konsollen? Forklar, hvorfor det stopper dér, hvor det gør.', `let koe = 20;
let runde = 0;
while (koe > 3) {
  runde = runde + 1;
  koe = koe - 6;
  console.log("Runde " + runde + ": " + koe);
}
console.log("Åbent");`, `Runde 1: 14
Runde 2: 8
Runde 3: 2
Åbent

Betingelsen koe > 3 bliver tjekket før hvert gennemløb. Den er sand for 20, 14 og 8. I tredje runde bliver koe 2, og så er 2 > 3 falsk. Løkken stopper altså først, når betingelsen tjekkes igen, og derfor når den at skrive 2. "Åbent" står efter løkken og skrives én gang.`, [[2, 'De tre linjer med runder er rigtige'], [1, '"Åbent" kommer til sidst og kun én gang'], [2, 'Du forklarer, at betingelsen tjekkes før hvert gennemløb']], { log: 'Runde 1: 14\nRunde 2: 8\nRunde 3: 2\nÅbent' })),
o(3, 10, 'funktioner', 'Forklar og design: armbånd',
  d(4, 'a. Forklar forskellen på return og console.log, og vis begge dele i små funktioner. Hvad får man, hvis man gemmer svaret fra en funktion uden return?', '', `return sender en værdi tilbage til det sted, hvor funktionen blev kaldt, og stopper funktionen. console.log viser en værdi i konsollen, men giver den ikke videre til programmet.

function plus(a, b) {
  return a + b;
}
function visPlus(a, b) {
  console.log(a + b);
}
let x = plus(2, 3);
let y = visPlus(2, 3);

x er 5. visPlus skriver 5, men y bliver undefined, fordi funktionen ikke returnerer noget.`, [[1, 'return er forklaret rigtigt'], [1, 'console.log er forklaret rigtigt'], [1, 'Begge funktioner er skrevet rigtigt'], [1, 'Du svarer undefined og siger hvorfor']]),
  d(6, 'b. Hvert armbånd har en kode med tal og bogstaver, for eksempel "a7b2". Design en funktion tvaersum(kode), der lægger alle cifrene i koden sammen. "a7b2" giver 9. Forklar din strategi. Fulde point kræver både forklaring og kode.', '', `Jeg begynder med en sum på 0 og går igennem koden tegn for tegn. For hvert tegn undersøger jeg, om det er et ciffer, ved at se, om det findes i teksten "0123456789". Er det et ciffer, laver jeg det om til et tal med Number, før jeg lægger det til. Ellers ville + sætte tekst sammen.

function tvaersum(kode) {
  let sum = 0;
  for (let i = 0; i < kode.length; i++) {
    if ("0123456789".includes(kode[i])) {
      sum = sum + Number(kode[i]);
    }
  }
  return sum;
}`, [[2, 'Strategien er forklaret i ord'], [1, 'Summen begynder på 0 og returneres efter løkken'], [1, 'Løkken når alle tegn'], [1, 'Kun cifre tælles med'], [1, 'Cifferet bliver lavet om til et tal']], { tjek: 'function tvaersum(kode) { let sum = 0; for (let i = 0; i < kode.length; i++) { if ("0123456789".includes(kode[i])) { sum = sum + Number(kode[i]); } } return sum; }', test: [['tvaersum("a7b2")', 9], ['tvaersum("")', 0], ['tvaersum("abc")', 0]] })),
o(4, 10, 'betingelser', 'Forklar programmet: adgang',
  d(6, 'a. Forklar, hvad programmet gør, og hvad brugeren ser, hvis de skriver 17 og derefter ja.', `let alder = Number(prompt("Hvor gammel er du?"));
let voksen = prompt("Har du en voksen med? (ja/nej)");
let farve = "";

if (alder >= 18) {
  farve = "grønt";
} else if (alder >= 15 && voksen === "ja") {
  farve = "gult";
} else {
  farve = "intet";
}
alert("Du får " + farve + " armbånd");`, `Programmet bestemmer, hvilket armbånd en gæst får.

prompt giver altid tekst, så Number laver alderen om til et tal. farve begynder som en tom tekst og får en værdi i præcis én af de tre grene.

Er man mindst 18, får man grønt, og resten springes over. Ellers skal man både være mindst 15 og have en voksen med for at få gult. Alle andre får intet.

Skriver man 17 og ja, er 17 >= 18 falsk. 17 >= 15 er sandt, og svaret er "ja", så begge sider af && er sande. alert viser "Du får gult armbånd".`, [[1, 'Du siger, hvad programmet er til'], [1, 'Du forklarer, hvorfor Number er nødvendig'], [2, 'Du forklarer rækkefølgen af de tre grene'], [2, 'Svaret "Du får gult armbånd" er rigtigt og begrundet']]),
  d(4, 'b. Nævn fire aldre, du ville teste med, når der er en voksen med, og skriv, hvad du forventer. Forklar med begrebet grænsetilfælde.', '', `Jeg vælger 14, 15, 17 og 18 med svaret "ja".
14 giver intet, 15 giver gult, 17 giver gult, og 18 giver grønt.

Et grænsetilfælde er et input lige på kanten af en regel. Fejl sidder ofte dér, for eksempel hvis man har skrevet > i stedet for >=. Tester jeg kun 5 og 40, opdager jeg det ikke.`, [[2, 'Værdierne ligger lige på begge sider af 15 og 18'], [1, 'De forventede svar er rigtige'], [1, 'Grænsetilfælde er forklaret']])),
o(5, 10, 'html', 'Læs strukturen',
  d(4, 'a. Skriv elementernes træ fra body og nedefter.', `<body>
  <header>
    <h1>Bølgen</h1>
    <nav><a href="program.html">Program</a></nav>
  </header>
  <main>
    <section id="lineup">
      <h2>Navne</h2>
      <ul>
        <li class="navn">Maja</li>
        <li class="navn">Ravn</li>
      </ul>
    </section>
  </main>
</body>`, `body
├─ header
│  ├─ h1
│  └─ nav
│     └─ a
└─ main
   └─ section
      ├─ h2
      └─ ul
         ├─ li
         └─ li`, [[1, 'header og main er børn af body'], [1, 'a ligger i nav'], [1, 'h2 og ul ligger i section'], [1, 'De to li ligger i ul']]),
  d(4, 'b. Forklar forskellen på id="lineup" og class="navn" her, og hvad href gør.', '', `Et id er et navn, som kun ét element på siden må have. Der er kun én lineup. En class kan bruges på flere elementer, og her deler de to li den samme, så de kan styles ens og findes samlet.

href er en attribut på a. Den siger, hvilken side linket åbner, her program.html i samme mappe.`, [[2, 'id er unikt, og class kan deles'], [1, 'Du siger, hvad det kan bruges til'], [1, 'href er forklaret']]),
  d(2, 'c. Hvad fortæller header, nav og main, som tre div-elementer ikke ville fortælle?', '', `De er semantiske elementer. De siger, hvilken rolle indholdet har: toppen, navigationen og hovedindholdet. Det hjælper skærmlæsere, søgemaskiner og den, der skal læse koden. En div er bare en kasse uden betydning.`, [[1, 'Du bruger ordet semantisk eller forklarer rollen'], [1, 'Du nævner, hvem det hjælper']])),
o(6, 5, 'funktioner', 'Funktioner som sorte bokse',
  d(5, 'Programmet nedenfor kaldes, når nogen køber en billet. Forklar, hvad det betyder, at man kan se en funktion som en sort boks. Festivalen vil nu give 10 % rabat ved køb over 1000 kr. Hvor ville du ændre koden, og hvorfor er det en fordel, at programmet er delt op?', `function koebKlik() {
  let billet = findBillet();
  laegIKurv(billet);
  let ialt = beregnTotal(kurv);
  visKurv(kurv);
  visTotal(ialt);
}`, `En sort boks betyder, at jeg kan bruge funktionen uden at tænke på, hvad der sker inde i den. Jeg skal kun vide, hvad der går ind, og hvad der kommer ud. beregnTotal får kurven og giver et tal.

Rabatten hører til i beregnTotal, for det er en regel om prisen. Ingen af de andre funktioner skal ændres. visTotal skal stadig bare vise det tal, den får.

Det er en fordel, fordi hver funktion har ét ansvar. Man kan ændre ét sted, genbruge delene og tænke på én ting ad gangen. koebKlik kan næsten læses som en opskrift i almindelige ord.`, [[2, 'Sort boks er forklaret med input og output'], [1, 'Rabatten placeres i beregnTotal med en grund'], [2, 'Du nævner mindst to fordele, for eksempel ét ansvar, genbrug og overblik']])),
o(7, 5, 'css', 'Boksen om et kunstnernavn',
  d(5, 'a. Hvor bredt bliver elementet på skærmen fra kant til kant, altså med border, men uden margin? Vis regnestykket. b. Forklar forskellen på padding og margin. Regn med den almindelige box-model, hvor width kun er indholdet.', `CSS:
   .navn {
     width: 200px;
     padding: 15px;
     border: 2px solid black;
     margin: 10px;
   }`, `a. 200 + 15 + 15 + 2 + 2 = 234 px. Padding og border er på begge sider. Margin ligger uden for kanten og tæller ikke med.

b. Padding er plads inden for kanten, mellem indholdet og border. Har elementet en baggrundsfarve, dækker den også padding. Margin er plads uden for kanten og skaber afstand til de andre elementer.`, [[2, 'Svaret er 234, og regnestykket er vist'], [1, 'Du har begge sider med'], [2, 'Padding og margin er forklaret rigtigt']])),
o(8, 5, 'dom', 'En tæller med events',
  d(5, 'a. Hvad står der på siden efter tre klik? b. Hvornår bliver koden inde i funktionen udført? c. Forklar med ordet tilstand, hvad der sker med antal.', `let antal = 100;
let knap = document.getElementById("koeb");
let vis = document.getElementById("rest");

knap.addEventListener("click", function () {
  antal = antal - 1;
  vis.innerText = "Tilbage: " + antal;
});`, `a. Tilbage: 97

b. Den bliver ikke udført, når linjen læses. addEventListener gemmer funktionen og kalder den, hver gang der bliver klikket på knappen. Funktionen er en callback.

c. antal er en del af programmets tilstand, altså de værdier, programmet husker lige nu. Den er lavet uden for funktionen og bliver derfor husket mellem klikkene. Hvert klik ændrer tilstanden, og bagefter bliver siden opdateret, så brugeren kan se det.`, [[1, 'Svaret er 97'], [2, 'Du forklarer, at funktionen kaldes ved hvert klik og ikke før'], [2, 'Du bruger tilstand rigtigt og ser, at antal ligger uden for funktionen']])),
o(9, 10, 'objekter', 'Byg en model: programmet',
  d(10, 'Et program er et array af koncerter med navn, scene, start og slut, hvor tiderne er hele timer. a. Skriv en funktion paaScene(program, scene), der returnerer et array med navnene på de koncerter, der er på scenen. b. Skriv en funktion overlapper(a, b), der får to koncerter og returnerer true, hvis de overlapper i tid. En koncert må godt begynde, når en anden slutter. c. Nævn én ting, modellen ikke kan, og hvad du ville tilføje.', `let program = [
  { navn: "Maja", scene: "Nord", start: 18, slut: 20 },
  { navn: "Ravn", scene: "Syd", start: 19, slut: 21 },
  { navn: "Lo-Fi", scene: "Nord", start: 20, slut: 22 }
];`, `function paaScene(program, scene) {
  let navne = [];
  for (let i = 0; i < program.length; i++) {
    if (program[i].scene === scene) {
      navne.push(program[i].navn);
    }
  }
  return navne;
}

function overlapper(a, b) {
  return a.start < b.slut && b.start < a.slut;
}

To koncerter overlapper, når hver af dem begynder, før den anden slutter. Maja og Ravn overlapper. Maja og Lo-Fi gør ikke, fordi 20 < 20 er falsk.

Modellen kan for eksempel ikke vise en koncert, der begynder kl. 18.30, eller hvor lang tid det tager at gå mellem scenerne. Jeg kunne gemme tiderne i minutter og tilføje en afstand mellem scener.`, [[1, 'Du begynder med et tomt array og returnerer det efter løkken'], [2, 'Betingelsen sammenligner scenen'], [1, 'Det er navnet og ikke hele objektet, der lægges i'], [3, 'overlapper er rigtig, også når den ene slutter, idet den anden begynder'], [1, 'Du forklarer reglen med ord'], [2, 'Du nævner en mangel og en rimelig tilføjelse']], { tjek: 'function paaScene(program, scene) { let navne = []; for (let i = 0; i < program.length; i++) { if (program[i].scene === scene) { navne.push(program[i].navn); } } return navne; }\nfunction overlapper(a, b) { return a.start < b.slut && b.start < a.slut; }\nlet program = [{ navn: "Maja", scene: "Nord", start: 18, slut: 20 }, { navn: "Ravn", scene: "Syd", start: 19, slut: 21 }, { navn: "Lo-Fi", scene: "Nord", start: 20, slut: 22 }];', test: [['paaScene(program, "Nord")', ['Maja', 'Lo-Fi']], ['overlapper(program[0], program[1])', true], ['overlapper(program[0], program[2])', false], ['overlapper(program[2], program[1])', true]] })),
o(10, 10, 'mfr', 'Uden løkker: salg i boderne',
  d(6, 'a. Uden at bruge for eller while: Beregn, hvor meget boderne har tjent tilsammen. Brug map og reduce. Forklar, hvad callback-funktionen returnerer i hvert trin.', `let boder = [
  { navn: "Pizza", solgt: 40, pris: 60 },
  { navn: "Kaffe", solgt: 100, pris: 25 },
  { navn: "Is", solgt: 30, pris: 30 }
];`, `let ialt = boder
  .map(b => b.solgt * b.pris)
  .reduce((sum, x) => sum + x, 0);

I map får callbacken én bod ad gangen og returnerer, hvad den har tjent. Det giver [2400, 2500, 900]. I reduce får callbacken akkumulatoren sum og det næste tal og returnerer den nye sum: 2400, 4900 og til sidst 5800.`, [[2, 'map ganger antal og pris for hver bod'], [2, 'reduce lægger sammen fra 0'], [1, 'Svaret 5800 eller mellemresultaterne er rigtige'], [1, 'Du forklarer, hvad hver callback returnerer']], { tjek: 'let boder = [{ navn: "Pizza", solgt: 40, pris: 60 }, { navn: "Kaffe", solgt: 100, pris: 25 }, { navn: "Is", solgt: 30, pris: 30 }];', test: [['boder.map(b => b.solgt * b.pris).reduce((sum, x) => sum + x, 0)', 5800], ['boder.map(b => b.solgt > 35)', [true, true, false]], ['boder.filter(b => b.solgt > 35).length', 2]] }),
  d(4, 'b. Hvad giver boder.map(b => b.solgt > 35), og hvad giver boder.filter(b => b.solgt > 35)? Forklar forskellen.', '', `map giver [true, true, false]. Den gemmer callbackens svar, ét for hver bod.

filter giver et array med de to objekter for Pizza og Kaffe. Den bruger svaret til at vælge, hvilke elementer der skal med, og beholder elementerne, som de er.

Callbacken er den samme. Det er metoden, der bestemmer, hvad svaret bruges til.`, [[1, 'map er rigtig'], [1, 'filter er rigtig, og det er hele objekter'], [2, 'Du forklarer, at map gemmer svarene, og filter vælger med dem']])),
o(11, 5, 'vaekst', 'Når festivalen vokser',
  d(5, 'Et program tager 1 sekund for 1000 gæster. Hvor lang tid tager det cirka for 4000 gæster, hvis det er a. O(n), b. O(n²) og c. O(1)? Forklar hvert svar, og giv et eksempel på en opgave med hver.', '', `a. Cirka 4 sekunder. Arbejdet vokser i takt med antallet. Eksempel: tæl, hvor mange gæster der er over 18.
b. Cirka 16 sekunder. Fire gange så mange giver 4 · 4 gange så meget arbejde. Eksempel: sammenlign hver gæst med alle andre for at finde dubletter.
c. Stadig cirka 1 sekund. Arbejdet afhænger ikke af antallet. Eksempel: hent den første gæst i et array med gaester[0].`, [[1, 'a er 4 sekunder'], [1, 'b er 16 sekunder'], [1, 'c er uændret'], [2, 'De tre eksempler passer']])),
o(12, 5, 'modeller', 'Tæl gæster pr. land',
  d(5, 'Skriv funktionen taelLande(gaester). Den får et array af objekter med navn og land og returnerer et objekt, hvor hvert land er en nøgle, og værdien er antallet af gæster derfra.', `let gaester = [
  { navn: "Ida", land: "DK" },
  { navn: "Olof", land: "SE" },
  { navn: "Bo", land: "DK" }
];`, `function taelLande(gaester) {
  let antal = {};
  for (let i = 0; i < gaester.length; i++) {
    let land = gaester[i].land;
    if (antal[land] === undefined) {
      antal[land] = 0;
    }
    antal[land] = antal[land] + 1;
  }
  return antal;
}

For eksemplet giver den { DK: 2, SE: 1 }. Første gang et land kommer, findes nøglen ikke, så den sættes til 0. Jeg skriver antal[land] og ikke antal.land, fordi nøglen ligger i variablen land.`, [[1, 'Du begynder med et tomt objekt'], [1, 'Landet hentes fra hvert objekt'], [1, 'Et nyt land bliver håndteret'], [1, 'Nøglen skrives med kantede parenteser'], [1, 'Objektet returneres efter løkken']], { tjek: 'function taelLande(gaester) { let antal = {}; for (let i = 0; i < gaester.length; i++) { let land = gaester[i].land; if (antal[land] === undefined) { antal[land] = 0; } antal[land] = antal[land] + 1; } return antal; }', test: [['taelLande([{ navn: "Ida", land: "DK" }, { navn: "Olof", land: "SE" }, { navn: "Bo", land: "DK" }])', { DK: 2, SE: 1 }]] })),
o(13, 5, 'algoritmer', 'En grådig plan',
  d(5, 'Du vil se så mange hele koncerter som muligt uden overlap. Nogen foreslår: "Vælg altid den korteste koncert, du stadig kan nå." a. Brug listen til at vise, at forslaget kan fejle. b. Hvad kalder man sådan et eksempel, og hvad beviser det? c. Hvilken regel fra undervisningen virker bedre? Brug den på listen.', `A: kl. 12.00 til 14.00
B: kl. 13.45 til 14.15
C: kl. 14.00 til 16.00`, `a. Den korteste er B på 30 minutter. Den overlapper både A og C, så planen ender med én koncert. Men A og C passer sammen, fordi C begynder, når A slutter. Det giver to.

b. Det er et modeksempel. Et eneste gyldigt input, hvor reglen giver et forkert svar, er nok til at vise, at den ikke er en korrekt algoritme for problemet. Den kan stadig bruges som heuristik.

c. Vælg altid den, der slutter tidligst blandt dem, du kan nå. Først A, som slutter 14.00, så C. B begynder før 14.00 og er ude. Det giver to. Reglen er også grådig, men den efterlader mest mulig tid til resten.`, [[2, 'Du viser, at B giver én koncert, og at to er muligt'], [1, 'Modeksempel er forklaret'], [1, 'Reglen om tidligste slut er rigtig'], [1, 'Reglen er brugt på listen']])),
o(14, 10, 'grafer', 'Find vej mellem scenerne',
  d(3, 'a. Tegn grafen, og skriv, hvor mange knuder og kanter den har.', `let stier = {
  Nord: ["Mad", "Skov"],
  Mad: ["Nord", "Syd"],
  Skov: ["Nord", "Syd"],
  Syd: ["Mad", "Skov", "Camp"],
  Camp: ["Syd"]
};`, `Der er 5 knuder: Nord, Mad, Skov, Syd og Camp. Der er 5 kanter: Nord-Mad, Nord-Skov, Mad-Syd, Skov-Syd og Syd-Camp.

Hver sti står to gange i objektet, én gang fra hver ende, fordi man kan gå begge veje. 10 poster bliver altså til 5 kanter.`, [[1, '5 knuder'], [2, '5 kanter, og du forklarer, at hver står to gange']]),
  d(4, 'b. Søg fra Nord efter Camp i bredden: Besøg først alle, der er ét skridt væk, så alle, der er to skridt væk, og så videre. Skriv rækkefølgen og den korteste vej. Hvad skal programmet huske undervejs?', '', `Rækkefølgen er Nord, så Mad og Skov, så Syd og til sidst Camp. Camp er 3 skridt væk, for eksempel Nord, Mad, Syd, Camp. Vejen over Skov er lige så kort.

Programmet skal huske en kø med de steder, der venter, og hvilke steder der allerede er besøgt. Vil man have selve vejen, må det også huske, hvor man kom fra.`, [[2, 'Rækkefølgen går niveau for niveau'], [1, 'Den korteste vej er på 3 skridt'], [1, 'Du nævner køen og de besøgte']]),
  d(3, 'c. Hvad kan gå galt, hvis programmet ikke husker de besøgte steder? Er grafen et træ?', '', `Der er en kreds: Nord, Mad, Syd, Skov og tilbage til Nord. Uden at huske de besøgte kan programmet gå i ring, og så er endeligheden væk, hvis målet ikke findes.

Grafen er ikke et træ, netop fordi der er en kreds. Der er to veje fra Nord til Syd, og i et træ er der kun én.`, [[2, 'Du finder kredsen og forklarer, at søgningen kan gå i ring'], [1, 'Det er ikke et træ, og du siger hvorfor']])),
] },
{ id: 'F', titel: 'Cykelværkstedet', om: 'Fejlfinding, grænser, input og validering', opgaver: [
o(1, 5, 'typer', 'Priser fra en formular',
  d(3, 'a. Hvad skriver programmet til konsollen? Forklar hvorfor for hver linje.', `let pris = "150";
let antal = 2;
console.log(pris * antal);
console.log(pris + antal);
console.log(typeof (Number(pris) + antal));`, `300
1502
number

pris er en tekst. * findes kun for tal, så JavaScript laver selv "150" om til 150. + kan både lægge sammen og sætte tekst sammen, og når den ene side er tekst, sætter den sammen. Med Number bliver begge sider tal, og summen 152 er et tal. typeof skriver navnet på typen og ikke værdien.`, [[1, 'Linje 1 er rigtig, og du forklarer omregningen'], [1, 'Linje 2 er rigtig, og du forklarer +'], [1, 'Linje 3 er number og ikke 152']], { log: '300\n1502\nnumber' }),
  d(2, 'b. Forklar forskellen på =, === og >=. Giv et eksempel på hver.', '', `= giver en variabel en værdi: antal = 3;
=== undersøger, om to værdier er ens, også i type. Svaret er true eller false: antal === 3.
>= undersøger, om venstre side er større end eller lig med højre: antal >= 3.

Den første ændrer noget. De to andre stiller et spørgsmål.`, [[1, 'Forskellen på = og === er rigtig'], [1, '>= er rigtig, og der er eksempler']])),
o(2, 5, 'loekker', 'Hver tredje cykel',
  d(5, 'Hvad skriver programmet til konsollen? Skriv også, hvor mange gange løkken kører, og hvad der er i liste til sidst.', `let liste = [];
for (let nr = 10; nr > 0; nr = nr - 3) {
  if (nr % 2 === 0) {
    liste.push(nr);
  } else {
    console.log("Cykel " + nr + " venter");
  }
}
console.log(liste.length);`, `Cykel 7 venter
Cykel 1 venter
2

Løkken kører 4 gange med nr 10, 7, 4 og 1. Derefter bliver nr -2, og -2 > 0 er falsk. nr % 2 === 0 er sandt for lige tal, så 10 og 4 kommer i listen. Til sidst er liste [10, 4], og længden er 2.`, [[1, 'De fire værdier af nr er rigtige'], [2, 'Outputtet er rigtigt'], [1, 'Listen er [10, 4]'], [1, 'Du forklarer, hvad % 2 === 0 undersøger']], { log: 'Cykel 7 venter\nCykel 1 venter\n2' })),
o(3, 10, 'funktioner', 'Forklar og design: stelnumre',
  d(4, 'a. Forklar, hvad det betyder, at en variabel er lavet inde i en funktion. Brug programmet nedenfor. Hvad skriver det?', `let timer = 1;
function forlaeng(timer) {
  timer = timer + 2;
  return timer;
}
console.log(forlaeng(5));
console.log(timer);`, `7
1

Parameteren timer inde i funktionen er ikke den samme som variablen timer udenfor. Den findes kun, mens funktionen kører, og begynder med argumentet 5. Derfor returnerer kaldet 7.

Variablen udenfor er stadig 1. Vil man ændre den, må man gemme svaret: timer = forlaeng(timer);`, [[1, 'Outputtet 7 og 1 er rigtigt'], [2, 'Du forklarer, at parameteren er sin egen variabel, der kun findes i funktionen'], [1, 'Du viser, hvordan man får den nye værdi ud']], { log: '7\n1' }),
  d(6, 'b. Et stelnummer skal have præcis 6 tegn og begynde med "K". Design en funktion erGyldig(nr), der returnerer true eller false. Den skal også klare, at brugeren har skrevet mellemrum før eller efter eller brugt lille "k". Forklar din strategi, og skriv tre tests.', '', `Først rydder jeg op i input: trim fjerner mellemrum i enderne, og toUpperCase gør bogstaverne store. Begge metoder returnerer en ny tekst, så jeg skal gemme den. Så undersøger jeg de to krav og kræver, at begge er sande.

function erGyldig(nr) {
  let rent = nr.trim().toUpperCase();
  return rent.length === 6 && rent[0] === "K";
}

Tests:
erGyldig("K12345") skal give true.
erGyldig(" k12345 ") skal give true.
erGyldig("K1234") skal give false, fordi der kun er 5 tegn.`, [[1, 'Strategien er forklaret'], [1, 'Mellemrum i enderne bliver fjernet'], [1, 'Små og store bogstaver bliver håndteret'], [2, 'Begge krav undersøges, og svaret er en boolean'], [1, 'Tre tests med forventet svar, og mindst én giver false']], { tjek: 'function erGyldig(nr) { let rent = nr.trim().toUpperCase(); return rent.length === 6 && rent[0] === "K"; }', test: [['erGyldig("K12345")', true], ['erGyldig(" k12345 ")', true], ['erGyldig("K1234")', false], ['erGyldig("A12345")', false], ['erGyldig("")', false]] })),
o(4, 10, 'loekker', 'Tre fejl i kassen',
  d(6, 'a. Programmet skal lægge priserne sammen og give 10 % rabat, når summen er 500 eller mere. Det virker ikke. Find de tre fejl, og forklar, hvad hver af dem gør. Skriv for hver, om det er en syntaksfejl eller en logisk fejl.', `let priser = [200, 100, 200];
let sum = 0;

for (let i = 0; i <= priser.length; i++) {
  let sum = sum + priser[i];
}

if (sum > 500) {
  sum = sum * 0.9;
}
console.log(sum);`, `1. i <= priser.length går et skridt for langt. Det sidste indeks er 2, men løkken når 3, hvor priser[3] er undefined. Så bliver summen NaN. Det skal være i < priser.length.

2. let foran sum inde i løkken laver en ny variabel. Summen udenfor bliver aldrig ændret, og JavaScript stopper endda med en fejl, fordi den nye sum bruges, før den har fået en værdi. let skal væk.

3. sum > 500 giver ikke rabat ved præcis 500, og summen er netop 500 her. Det skal være sum >= 500.

Ingen af dem er syntaksfejl: Koden følger sprogets regler og kan læses. 1 og 3 er logiske fejl, for programmet gør noget andet, end vi vil. 2 er også tænkt forkert, men den viser sig som en fejlbesked, når programmet kører.`, [[2, 'Fejlen med <= er fundet og forklaret'], [1, 'Den ekstra let er fundet og forklaret'], [2, 'Fejlen ved præcis 500 er fundet og forklaret'], [1, 'Du skelner rigtigt mellem syntaksfejl og logiske fejl']]),
  d(4, 'b. Skriv det rettede program, og skriv, hvad det giver for listen. Hvorfor ville du ikke have opdaget den tredje fejl med priserne [300, 400]?', '', `let priser = [200, 100, 200];
let sum = 0;
for (let i = 0; i < priser.length; i++) {
  sum = sum + priser[i];
}
if (sum >= 500) {
  sum = sum * 0.9;
}
console.log(sum);

Det skriver 450. Med [300, 400] er summen 700, og både > og >= er sande. Fejlen viser sig kun på grænsen, og derfor skal man teste med præcis 500.`, [[2, 'Programmet er rettet alle tre steder'], [1, 'Svaret er 450'], [1, 'Du forklarer, at fejlen kun ses på grænsen']], { tjek: 'function koer() { let priser = [200, 100, 200]; let sum = 0; for (let i = 0; i < priser.length; i++) { sum = sum + priser[i]; } if (sum >= 500) { sum = sum * 0.9; } return sum; }', test: [['koer()', 450]] })),
o(5, 10, 'html', 'Formularen til reparationer',
  d(6, 'a. Forklar, hvad hver af de seks linjer mellem form-taggene gør. Hvad er forbindelsen mellem for og id?', `<form>
  <label for="cykel">Cyklens mærke</label>
  <input id="cykel" type="text">
  <label for="alder">Alder i år</label>
  <input id="alder" type="number">
  <button type="submit">Send</button>
  <p id="svar"></p>
</form>`, `Linje 1 er en tekst, der hører til et felt. for="cykel" peger på det element, der har id="cykel".
Linje 2 er et felt til tekst.
Linje 3 er teksten til det næste felt.
Linje 4 er et felt til tal.
Linje 5 er en knap, der sender formularen.
Linje 6 er et tomt afsnit, hvor JavaScript kan skrive et svar.

Når for og id er ens, hører de sammen. Klikker man på teksten, bliver feltet valgt, og en skærmlæser kan læse, hvad feltet er til.`, [[1, 'label er forklaret'], [2, 'De to felter og forskellen på type er forklaret'], [1, 'Knappen er forklaret'], [1, 'Det tomme afsnit har et formål'], [1, 'Forbindelsen mellem for og id er forklaret']]),
  d(4, 'b. En bruger skriver 12 i feltet alder. Hvad er document.getElementById("alder").value, og hvilken type er det? Hvorfor bruger man .value her og .innerText i afsnittet med id svar?', '', `Værdien er teksten "12", også selv om feltet har type="number". Vil man regne med den, skal man bruge Number.

.value er det, brugeren har skrevet i et felt. .innerText er den tekst, der står mellem start- og sluttag. Et input har intet indhold mellem tags, og et p har ingen value.`, [[1, 'Værdien er "12"'], [1, 'Det er en tekst, og Number er nødvendig'], [2, 'Forskellen på .value og .innerText er rigtig']])),
o(6, 5, 'html', 'Tre lag på samme side',
  d(5, 'På værkstedets side står der <p onclick="alert(1)" style="color: red">Akut</p>. Forklar princippet om at holde struktur, udseende og adfærd adskilt, og vis, hvordan linjen kan skrives om efter princippet.', '', `HTML beskriver strukturen, CSS udseendet og JavaScript adfærden. Hvert lag ligger for sig. Linjen blander alle tre.

HTML:
<p id="akut" class="vigtig">Akut</p>

CSS:
.vigtig { color: red; }

JavaScript:
document.getElementById("akut").addEventListener("click", function () {
  alert(1);
});

Så kan farven ændres ét sted for alle vigtige tekster, filerne er nemmere at læse, og flere kan arbejde på samme tid.`, [[1, 'De tre lag og deres opgaver er rigtige'], [1, 'Du ser, at linjen blander dem'], [2, 'Den nye udgave er delt i tre og virker'], [1, 'Du nævner en fordel']])),
o(7, 5, 'css', 'Hvem vinder?',
  d(5, 'Hvilken farve får hver af de tre tekster A, B og C? Begrund.', `HTML:
   <div class="ordre">
     <p>A</p>
     <p class="klar">B</p>
   </div>
   <p>C</p>

CSS:
   .ordre p { color: blue; }
   .klar { color: green; }
   p { color: gray; }`, `A er blue. .ordre p vælger alle p inde i et element med klassen ordre, og den er mere specifik end p.

B er også blue. .ordre p består af en klasse og et element, mens .klar kun er en klasse. Derfor vinder .ordre p, selv om .klar står senere i filen.

C er gray. Den ligger ikke i .ordre og har ingen klasse, så kun p rammer den.`, [[1, 'A er rigtig'], [2, 'B er rigtig og begrundet med klasse plus element'], [1, 'C er rigtig'], [1, 'Du forklarer mellemrummet i .ordre p som "inde i"']])),
o(8, 5, 'dom', 'Fra felt til side',
  d(5, 'Skriv JavaScript, der reagerer på klik på knappen. Er feltet tomt, skal der stå "Skriv et mærke" i afsnittet. Ellers skal der stå "Modtaget: " og det, brugeren har skrevet. Forklar rækkefølgen input, behandling og output i din kode.', `<input id="maerke" type="text">
<button id="send" type="button">Send</button>
<p id="svar"></p>`, `document.getElementById("send").addEventListener("click", function () {
  let maerke = document.getElementById("maerke").value.trim();
  let svar = document.getElementById("svar");
  if (maerke === "") {
    svar.innerText = "Skriv et mærke";
  } else {
    svar.innerText = "Modtaget: " + maerke;
  }
});

Input er værdien i feltet, som hentes, når der klikkes. Behandlingen er trim og betingelsen. Output er teksten, der bliver sat ind i afsnittet. Værdien skal hentes inde i funktionen. Henter man den udenfor, får man det, der stod, da siden blev åbnet, altså en tom tekst.`, [[1, 'Klik er forbundet med en funktion'], [1, 'Værdien hentes med .value inde i funktionen'], [1, 'Det tomme felt bliver håndteret'], [1, 'Svaret bliver skrevet i afsnittet'], [1, 'Input, behandling og output er udpeget']])),
o(9, 10, 'objekter', 'Byg en model: reparationer',
  d(10, 'a. Lav et objekt sag, der beskriver en reparation med kunde, en liste over dele med navn og pris og en status, der begynder som "venter". b. Skriv en funktion samletPris(sag), der lægger prisen på delene sammen og lægger 100 kr. til for arbejdet. c. Skriv en funktion afslut(sag), der sætter status til "klar", men kun hvis der er mindst én del. d. Forklar, hvorfor dele er et array, mens kunden er en enkelt værdi.', '', `let sag = {
  kunde: "Amal",
  dele: [
    { navn: "Kæde", pris: 180 },
    { navn: "Lygte", pris: 90 }
  ],
  status: "venter"
};

function samletPris(sag) {
  let sum = 100;
  for (let i = 0; i < sag.dele.length; i++) {
    sum = sum + sag.dele[i].pris;
  }
  return sum;
}

function afslut(sag) {
  if (sag.dele.length > 0) {
    sag.status = "klar";
  }
}

samletPris(sag) giver 370. En sag har altid én kunde, men antallet af dele kan være 0, 1 eller mange, og de skal behandles på samme måde. Det passer til et array, som man kan gå igennem med en løkke.`, [[1, 'Objektet har kunde, dele og status'], [1, 'dele er et array af objekter med navn og pris'], [1, 'Summen begynder rigtigt med de 100 kr.'], [2, 'Løkken lægger prisen fra hvert objekt til'], [1, 'Summen returneres efter løkken'], [2, 'afslut undersøger længden og ændrer status'], [2, 'Du begrunder valget af array']], { tjek: 'let sag = { kunde: "Amal", dele: [{ navn: "Kæde", pris: 180 }, { navn: "Lygte", pris: 90 }], status: "venter" };\nfunction samletPris(sag) { let sum = 100; for (let i = 0; i < sag.dele.length; i++) { sum = sum + sag.dele[i].pris; } return sum; }\nfunction afslut(sag) { if (sag.dele.length > 0) { sag.status = "klar"; } }', test: [['samletPris(sag)', 370], ['samletPris({ dele: [] })', 100], ['(() => { afslut(sag); let t = { dele: [], status: "venter" }; afslut(t); return [sag.status, t.status]; })()', ['klar', 'venter']]] })),
o(10, 10, 'mfr', 'Uden løkker: skriv løkken om',
  d(6, 'a. Skriv programmet om, så det giver det samme uden for og while. Forklar, hvilken del af løkken hver metode overtager.', `let cykler = [
  { ejer: "Bo", dage: 2 },
  { ejer: "Eva", dage: 9 },
  { ejer: "Ali", dage: 8 }
];
let rykkere = [];
for (let i = 0; i < cykler.length; i++) {
  if (cykler[i].dage > 7) {
    rykkere.push("Kære " + cykler[i].ejer);
  }
}`, `let rykkere = cykler
  .filter(c => c.dage > 7)
  .map(c => "Kære " + c.ejer);

filter overtager betingelsen i if og beholder Eva og Ali. map overtager det, der stod i push, og laver et objekt om til en tekst. Resultatet er ["Kære Eva", "Kære Ali"]. Gennemgangen af arrayet sker inde i metoderne, så jeg behøver hverken i eller et tomt array.`, [[2, 'filter har den rigtige betingelse'], [2, 'map laver den rigtige tekst'], [1, 'Resultatet er rigtigt'], [1, 'Du forklarer, hvad hver metode overtager']], { tjek: 'let cykler = [{ ejer: "Bo", dage: 2 }, { ejer: "Eva", dage: 9 }, { ejer: "Ali", dage: 8 }];', test: [['cykler.filter(c => c.dage > 7).map(c => "Kære " + c.ejer)', ['Kære Eva', 'Kære Ali']], ['cykler.reduce((stoerst, c) => c.dage > stoerst ? c.dage : stoerst, 0)', 9]] }),
  d(4, 'b. Find det største antal dage med reduce. Skriv akkumulatorens værdi efter hvert skridt.', '', `let laengst = cykler.reduce((stoerst, c) => {
  if (c.dage > stoerst) {
    return c.dage;
  }
  return stoerst;
}, 0);

Akkumulatoren begynder på 0 og bliver 2, 9 og 9. Resultatet er 9. Callbacken skal returnere noget i begge tilfælde. Glemmer man det sidste return, bliver akkumulatoren undefined.`, [[2, 'reduce returnerer det største i begge tilfælde'], [1, 'Der er en startværdi'], [1, 'Rækken 2, 9, 9 er rigtig']])),
o(11, 5, 'vaekst', 'Tæl skridtene',
  d(5, 'Hvor mange gange bliver console.log kørt i hvert program, når liste har n elementer? Skriv Store-O for hvert, og forklar, hvorfor man ikke skriver O(2n).', `// a
for (let i = 0; i < liste.length; i++) {
  console.log(liste[i]);
}
for (let i = 0; i < liste.length; i++) {
  console.log(liste[i]);
}

// b
for (let i = 0; i < liste.length; i++) {
  for (let j = 0; j < liste.length; j++) {
    console.log(liste[i], liste[j]);
  }
}`, `a. 2n gange, for de to løkker kører efter hinanden: n + n. Det er O(n).
b. n · n = n² gange, for den inderste løkke kører helt igennem for hvert skridt i den yderste. Det er O(n²).

Store-O beskriver, hvordan arbejdet vokser. 2n vokser stadig lineært: Dobbelt så stor liste giver dobbelt så meget arbejde. Faste tal som 2 bliver derfor udeladt.`, [[1, 'a er 2n gange'], [1, 'a er O(n)'], [1, 'b er n² gange og O(n²)'], [2, 'Du forklarer, at konstanten udelades, fordi væksten er den samme']])),
o(12, 5, 'modeller', 'Fra objekt til tekst og tilbage',
  d(5, 'a. Hvad er typen af a, b og c? b. Hvad skriver programmet? c. Forklar, hvad JSON er, og hvorfor man bruger det, når man gemmer eller sender data.', `let a = { model: "Trek", gear: 21 };
let b = JSON.stringify(a);
let c = JSON.parse(b);
c.gear = 7;
console.log(a.gear);
console.log(c.gear);
console.log(b.gear);`, `a. a er et objekt, b er en tekst, og c er et objekt.

b. 21
7
undefined

c er et nyt objekt, der er læst ud af teksten, så a bliver ikke ændret. b er en tekst og har ingen egenskab, der hedder gear.

c. JSON er et tekstformat, der ligner JavaScript-objekter. Filer og netværk sender tegn og ikke objekter. Derfor laver man data om til tekst med stringify og tilbage igen med parse. Formatet kan læses af mange sprog.`, [[1, 'De tre typer er rigtige'], [2, 'De tre linjer er rigtige'], [1, 'Du forklarer, at c er en ny kopi'], [1, 'JSON er forklaret som tekstformat til at gemme og sende']], { log: '21\n7\nundefined' })),
o(13, 5, 'algoritmer', 'Virker den for alle?',
  d(5, 'Programmet skal finde den billigste reparation. a. Det virker for [300, 120, 250]. Er det et bevis for, at det altid virker? b. Find et modeksempel, og skriv, hvad programmet svarer. c. Ret programmet, og begrund, at det nu er korrekt.', `function billigst(priser) {
  let mindst = 200;
  for (let i = 0; i < priser.length; i++) {
    if (priser[i] < mindst) {
      mindst = priser[i];
    }
  }
  return mindst;
}`, `a. Nej. En test viser kun, at det virker for netop det input. Der kan altid være et andet, hvor det fejler.

b. [300, 250]. Programmet svarer 200, men 200 er slet ikke i listen. Det rigtige svar er 250.

c. Begynd med let mindst = priser[0]; i stedet for 200. Efter hvert gennemløb er mindst den laveste af de priser, vi har set indtil nu. Når løkken er færdig, har vi set dem alle. Det kræver, at listen har mindst én pris, og det skal stå som en betingelse for input.`, [[1, 'Du siger nej med en grund'], [2, 'Modeksemplet er rigtigt, og svaret 200 er nævnt'], [1, 'Rettelsen er rigtig'], [1, 'Begrundelsen gælder for alle lister, og den tomme liste er nævnt']], { tjek: 'function gammel(priser) { let mindst = 200; for (let i = 0; i < priser.length; i++) { if (priser[i] < mindst) { mindst = priser[i]; } } return mindst; }\nfunction ny(priser) { let mindst = priser[0]; for (let i = 0; i < priser.length; i++) { if (priser[i] < mindst) { mindst = priser[i]; } } return mindst; }', test: [['gammel([300, 120, 250])', 120], ['gammel([300, 250])', 200], ['ny([300, 250])', 250]] })),
o(14, 10, 'betingelser', 'Fra regel til program',
  d(3, 'a. Værkstedet har disse regler: Akutte sager koster 200 kr. ekstra. Studerende får 50 kr. rabat, men ikke på akutte sager. Tegn et flowchart med to spørgsmål og et resultat for hver vej.', '', `Start med grundprisen.

Er sagen akut?
├─ ja: læg 200 til. Færdig.
└─ nej: Er kunden studerende?
   ├─ ja: træk 50 fra. Færdig.
   └─ nej: ingen ændring. Færdig.

Spørgsmålet om akut kommer først, fordi svaret afgør, om det andet overhovedet skal stilles.`, [[1, 'Der er to spørgsmål og tre veje'], [1, 'Akut kommer først'], [1, 'Hver vej ender med det rigtige resultat']]),
  d(4, 'b. Skriv en funktion pris(grund, akut, studerende), der følger dit flowchart. akut og studerende er booleans.', '', `function pris(grund, akut, studerende) {
  if (akut) {
    return grund + 200;
  } else if (studerende) {
    return grund - 50;
  } else {
    return grund;
  }
}

Jeg skriver if (akut) og ikke if (akut === true), for akut er allerede sand eller falsk.`, [[1, 'Tre parametre i den rigtige rækkefølge'], [2, 'Grenene følger flowchartet'], [1, 'Alle veje returnerer et tal']], { tjek: 'function pris(grund, akut, studerende) { if (akut) { return grund + 200; } else if (studerende) { return grund - 50; } else { return grund; } }', test: [['pris(300, true, true)', 500], ['pris(300, false, true)', 250], ['pris(300, false, false)', 300], ['pris(300, true, false)', 500]] }),
  d(3, 'c. Hvor mange forskellige kombinationer af akut og studerende skal du teste? Skriv det forventede svar for hver med grundprisen 300. Nævn også et input, reglerne ikke siger noget om.', '', `Der er 2 · 2 = 4 kombinationer:
akut og studerende: 500
akut og ikke studerende: 500
ikke akut og studerende: 250
ikke akut og ikke studerende: 300

Reglerne siger ikke, hvad der sker, når grundprisen er under 50. Så bliver prisen negativ for en studerende. Det er et valg, værkstedet skal træffe, og ikke noget, programmet kan regne ud.`, [[1, 'Fire kombinationer'], [1, 'De fire svar er rigtige'], [1, 'Du finder et hul i reglerne']])),
] },
{ id: 'G', titel: 'Musikappen', om: 'Lister, anbefalinger, HTML-tabeller og DOM', opgaver: [
o(1, 5, 'typer', 'Playlisten',
  d(2, 'a. Hvad skriver programmet til konsollen? Forklar.', `let sange = ["Blå", "Regn", "Hjem"];
console.log(sange.length);
console.log(sange[sange.length]);
console.log(sange[1].length);`, `3
undefined
4

Arrayet har 3 elementer med indeks 0, 1 og 2. sange[3] findes ikke, så svaret er undefined. sange[1] er teksten "Regn", og dens length er antallet af tegn, altså 4.`, [[1, 'Alle tre linjer er rigtige'], [1, 'Du forklarer indeks fra 0 og de to slags length']], { log: '3\nundefined\n4' }),
  d(2, 'b. Hvilken datatype har hvert af udtrykkene? 1. sange[0], 2. sange.length > 2, 3. sange.length, 4. { titel: "Blå" }', '', `1. Tekst (string).
2. Sandhedsværdi (boolean).
3. Tal (number).
4. Objekt (object).`, [[1, 'Mindst to er rigtige'], [1, 'Alle fire er rigtige']]),
  d(1, 'c. Hvordan ændrer du den første sang til "Sol"? Hvor mange elementer er der bagefter?', '', `sange[0] = "Sol";

Der er stadig 3. Man udskifter værdien på en plads og føjer ikke noget til.`, [[1, 'Indeks 0 er brugt, og antallet er 3']])),
o(2, 5, 'tekst', 'Titlen bagfra',
  d(5, 'Skriv værdien af ny efter hvert gennemløb, og hvad programmet skriver. Hvad er programmet til, og hvad ville der ske, hvis linjen i løkken var ny = titel[i] + ny?', `let titel = "Rav";
let ny = "";
for (let i = titel.length - 1; i >= 0; i--) {
  ny = ny + titel[i];
}
console.log(ny);`, `i er 2, 1 og 0. ny er "v", "va" og "vaR".

Programmet skriver:
vaR

Det vender teksten om. Med ny = titel[i] + ny ville hvert tegn blive sat foran. Så bliver ny "v", "av" og "Rav", altså den oprindelige tekst. Rækkefølgen omkring + betyder noget for tekst.`, [[2, 'De tre værdier er rigtige'], [1, 'Outputtet er rigtigt'], [1, 'Du siger, hvad programmet er til'], [1, 'Du forudser, at teksten bliver, som den var']], { log: 'vaR' })),
o(3, 10, 'funktioner', 'Forklar og design: korte titler',
  d(4, 'a. Forklar forskellen på en egenskab og en metode på en tekst. Hvad skriver programmet, og hvorfor er navn ikke ændret til sidst?', `let navn = "Den Blå Time";
console.log(navn.length);
console.log(navn.toLowerCase());
console.log(navn.slice(4, 7));
console.log(navn);`, `12
den blå time
Blå
Den Blå Time

length er en egenskab: en værdi, man læser, uden parenteser. toLowerCase og slice er metoder: funktioner, der hører til teksten og kaldes med parenteser. slice(4, 7) tager tegnene med indeks 4, 5 og 6.

Metoderne returnerer en ny tekst. Den gamle bliver ikke ændret. Vil man gemme svaret, skriver man navn = navn.toLowerCase();`, [[1, 'Forskellen på egenskab og metode er rigtig'], [2, 'De fire linjer er rigtige'], [1, 'Du forklarer, at tekst ikke bliver ændret']], { log: '12\nden blå time\nBlå\nDen Blå Time' }),
  d(6, 'b. Lange titler skal kortes af på skærmen. Design en funktion kort(titel, max). Er titlen højst max tegn, returneres den uændret. Ellers returneres de første max tegn efterfulgt af "...". Forklar din strategi, og nævn det grænsetilfælde, du ville teste.', '', `Der er to tilfælde, så jeg bruger en betingelse på længden. Kun i det ene skal der ske noget.

function kort(titel, max) {
  if (titel.length <= max) {
    return titel;
  }
  return titel.slice(0, max) + "...";
}

Efter det første return er funktionen færdig, så jeg behøver ikke else. Grænsen er en titel med præcis max tegn: kort("Regn", 4) skal give "Regn" og ikke "Regn...". Jeg ville også teste kort("Regnvejr", 4), der giver "Regn...".`, [[1, 'Strategien er forklaret'], [1, 'To parametre'], [1, 'Betingelsen bruger <= eller tilsvarende'], [2, 'Den lange titel bliver kortet rigtigt og får "..."'], [1, 'Grænsetilfældet er præcis max tegn']], { tjek: 'function kort(titel, max) { if (titel.length <= max) { return titel; } return titel.slice(0, max) + "..."; }', test: [['kort("Regn", 4)', 'Regn'], ['kort("Regnvejr", 4)', 'Regn...'], ['kort("", 3)', '']] })),
o(4, 10, 'arrays', 'Forklar programmet: hitlisten',
  d(6, 'a. Forklar, hvad programmet gør, og skriv, hvad det viser. Brug navnene på variablene i din forklaring.', `let titler = ["Blå", "Regn", "Hjem", "Sol"];
let afspillet = [40, 90, 15, 90];
let bedst = 0;

for (let i = 1; i < afspillet.length; i++) {
  if (afspillet[i] > afspillet[bedst]) {
    bedst = i;
  }
}
console.log(titler[bedst] + ": " + afspillet[bedst]);`, `Programmet finder den mest afspillede sang og viser titel og antal.

De to arrays hører sammen: Tallet på plads i i afspillet hører til titlen på plads i i titler. bedst gemmer et indeks og ikke en værdi. Den begynder på 0, fordi den første sang er den bedste, vi har set, før løkken begynder. Derfor kan løkken begynde på 1.

I hvert gennemløb sammenlignes sangen med den bedste indtil nu. For i = 1 er 90 > 40, så bedst bliver 1. For i = 2 sker der ingenting. For i = 3 er 90 > 90 falsk, så bedst er stadig 1.

Det viser:
Regn: 90`, [[1, 'Du siger, hvad programmet er til'], [1, 'Du ser, at de to arrays hører sammen'], [2, 'Du forklarer, at bedst er et indeks, og hvordan den ændres'], [1, 'Outputtet er rigtigt'], [1, 'Du forklarer, hvorfor den første af to lige vinder']], { log: 'Regn: 90' }),
  d(4, 'b. Lav de to arrays om til ét array af objekter, og skriv programmet om, så det giver det samme. Hvad er fordelen?', '', `let sange = [
  { titel: "Blå", antal: 40 },
  { titel: "Regn", antal: 90 },
  { titel: "Hjem", antal: 15 },
  { titel: "Sol", antal: 90 }
];
let bedst = sange[0];
for (let i = 1; i < sange.length; i++) {
  if (sange[i].antal > bedst.antal) {
    bedst = sange[i];
  }
}
console.log(bedst.titel + ": " + bedst.antal);

Fordelen er, at titel og antal altid følges ad. Med to arrays skal man huske at ændre begge, og sorterer man kun det ene, passer tallene ikke længere.`, [[1, 'Arrayet af objekter er rigtigt'], [2, 'Programmet bruger punktnotation og giver det samme'], [1, 'Fordelen er forklaret']], { log: '', tjek: 'let sange = [{ titel: "Blå", antal: 40 }, { titel: "Regn", antal: 90 }, { titel: "Hjem", antal: 15 }, { titel: "Sol", antal: 90 }];\nfunction koer() { let bedst = sange[0]; for (let i = 1; i < sange.length; i++) { if (sange[i].antal > bedst.antal) { bedst = sange[i]; } } return bedst.titel + ": " + bedst.antal; }', test: [['koer()', 'Regn: 90']] })),
o(5, 10, 'html', 'Fem steder i koden',
  d(10, 'Der står "hvad er dette" fem steder i koden. Forklar for hvert nummer, hvad der sker på det sted. Står teksten i en kommentar, så forklar linjen lige under. Afgør for nummer 1 og 3, om elementet er inline eller block.', `<!DOCTYPE html>
<html>
<head>
   <title>Musik</title>
   <link rel="stylesheet" href="stil.css">
</head>
<body>
   <p>Hør <a href="ny.html">sted 1</a> i dag.</p>
   <table>
      <tr><th>sted 2</th><th>Tid</th></tr>
      <tr><td>Regn</td><td>3:10</td></tr>
   </table>
   <ul id="koe">
      <li>sted 3</li>
   </ul>
   <img src="omslag.jpg" alt="sted 4">

   <!-- sted 5 -->
   <script src="app.js"></script>
</body>
</html>`, `1: Et link. a med href åbner siden ny.html, når man klikker på teksten. Det er inline, for det står inde i en linje i afsnittet.
2: En overskrift i en tabel. th står i en række, tr, og fortæller, hvad der er i kolonnen. td er de almindelige celler.
3: Et punkt på en liste uden numre. li ligger i ul og får sin egen linje, så det opfører sig som en blok.
4: En alternativ tekst til billedet. Den vises, hvis billedet ikke kan hentes, og bliver læst højt af en skærmlæser. Normalt ser man den ikke.
5: Et script fra en anden fil. Browseren henter app.js og kører koden. Den står nederst, så elementerne ovenover findes, når koden kører. Linjen med nummeret er en kommentar i HTML og vises ikke.`, [[2, 'Nummer 1: link, href og inline'], [2, 'Nummer 2: overskrift for en kolonne'], [2, 'Nummer 3: punkt på en liste med sin egen linje'], [2, 'Nummer 4: alternativ tekst og hvem den er til'], [2, 'Nummer 5: henter en fil og hvorfor den står nederst']])),
o(6, 5, 'modeller', 'Et teknisk valg er et designvalg',
  d(5, 'Musikappen anbefaler altid den sang, flest andre har spillet. Forklar, hvorfor det er en heuristik og ikke en algoritme for "den sang, brugeren vil være gladest for". Peg på en følge, valget har for brugerne eller kunstnerne.', '', `Reglen "vælg den mest spillede" er i sig selv en klar opskrift og kan skrives som et program. Men den garanterer ikke et rigtigt svar på det spørgsmål, vi egentlig stiller. At mange andre har spillet en sang, betyder ikke, at netop denne bruger vil være glad for den. Den er en tommelfingerregel, som ofte er god nok.

Følgen er, at populære sange bliver vist mere og derfor bliver spillet endnu mere. Nye og smalle kunstnere bliver sværere at finde. Udvikleren har altså valgt, hvad "god" betyder, ved at vælge, hvilke tal programmet kigger på.`, [[2, 'Du forklarer, at en heuristik ikke garanterer det rigtige svar'], [1, 'Du skelner mellem reglen og det problem, den skal løse'], [2, 'Du nævner en konkret følge og kobler den til valget']])),
o(7, 5, 'css', 'Specificitet i afspilleren',
  d(5, 'Hvilken farve får teksten i hver af de to knapper? Begrund dit svar, og forklar, hvad der sker, hvis den sidste regel bliver flyttet op som den første.', `HTML:
   <button class="spil">Spil</button>
   <button class="spil" id="stop">Stop</button>

CSS:
   .spil { color: white; }
   #stop { color: yellow; }
   .spil { color: black; }`, `Spil er black. To regler med samme selektor rammer knappen, og de er lige specifikke. Så vinder den sidste.

Stop er yellow. Et id er mere specifikt end en klasse, uanset rækkefølgen.

Flyttes den sidste regel op som den første, bliver white den sidste af de to med .spil. Så er Spil white, mens Stop stadig er yellow.`, [[2, 'Spil er black, fordi den sidste vinder'], [2, 'Stop er yellow, fordi id vinder'], [1, 'Du forudser ændringen rigtigt']])),
o(8, 5, 'dom', 'Tegn køen på siden',
  d(5, 'Forklar, hvad DOM er, og hvad funktionen gør. Hvad står der på siden bagefter? Hvad ville der ske, hvis linjen ul.innerHTML = "" manglede, og funktionen blev kaldt to gange?', `// På siden: <ul id="koe"></ul>
let koe = ["Blå", "Regn"];

function visKoe() {
  let ul = document.getElementById("koe");
  ul.innerHTML = "";
  for (let i = 0; i < koe.length; i++) {
    ul.innerHTML = ul.innerHTML + "<li>" + koe[i] + "</li>";
  }
}
visKoe();`, `DOM er browserens model af siden som et træ af objekter. JavaScript kan finde og ændre dem, og så ændrer siden sig.

Funktionen finder listen, tømmer den og lægger ét punkt ind for hver sang i arrayet. Bagefter er der to punkter: Blå og Regn.

Uden linjen, der tømmer listen, ville et nyt kald føje punkterne til igen, så der stod Blå, Regn, Blå, Regn. Arrayet ville stadig kun have to sange. Data i arrayet og visningen er to forskellige ting, og visningen skal bygges forfra, hver gang data ændrer sig.`, [[2, 'DOM er forklaret'], [1, 'Funktionen og resultatet er rigtige'], [2, 'Du forudser de dobbelte punkter og skelner mellem data og visning']])),
o(9, 10, 'objekter', 'Byg en model: en playliste',
  d(10, 'a. Lav et objekt liste med navn og et tomt array sange. b. Skriv en funktion tilfoej(liste, titel, sekunder), der lægger et objekt ind i sange, men ikke hvis titlen allerede er der. c. Skriv en funktion laengde(liste), der returnerer den samlede tid i hele minutter, rundet ned. d. Del b kan løses med en hjælpefunktion. Forklar, hvorfor det er en god idé.', '', `let liste = { navn: "Tur", sange: [] };

function findes(liste, titel) {
  for (let i = 0; i < liste.sange.length; i++) {
    if (liste.sange[i].titel === titel) {
      return true;
    }
  }
  return false;
}

function tilfoej(liste, titel, sekunder) {
  if (!findes(liste, titel)) {
    liste.sange.push({ titel: titel, sekunder: sekunder });
  }
}

function laengde(liste) {
  let sum = 0;
  for (let i = 0; i < liste.sange.length; i++) {
    sum = sum + liste.sange[i].sekunder;
  }
  return Math.floor(sum / 60);
}

findes løser et delproblem for sig. Så er tilfoej kort og kan læses næsten som en sætning, og findes kan bruges igen og testes alene. return false skal stå efter løkken, for først dér har vi set alle sange.`, [[1, 'Objektet har navn og et tomt array'], [2, 'Du undersøger, om titlen findes, i hele arrayet'], [1, 'return false står efter løkken, eller tilsvarende'], [2, 'Et objekt med titel og sekunder bliver lagt ind'], [2, 'laengde lægger sammen og regner om til hele minutter'], [2, 'Du begrunder hjælpefunktionen']], { tjek: 'let liste = { navn: "Tur", sange: [] };\nfunction findes(liste, titel) { for (let i = 0; i < liste.sange.length; i++) { if (liste.sange[i].titel === titel) { return true; } } return false; }\nfunction tilfoej(liste, titel, sekunder) { if (!findes(liste, titel)) { liste.sange.push({ titel: titel, sekunder: sekunder }); } }\nfunction laengde(liste) { let sum = 0; for (let i = 0; i < liste.sange.length; i++) { sum = sum + liste.sange[i].sekunder; } return Math.floor(sum / 60); }', test: [['(() => { tilfoej(liste, "Blå", 200); tilfoej(liste, "Blå", 200); tilfoej(liste, "Regn", 190); return [liste.sange.length, laengde(liste)]; })()', [2, 6]]] })),
o(10, 10, 'mfr', 'Uden løkker: kæden trin for trin',
  d(6, 'a. Hvad er værdien af trin1, trin2 og trin3? Forklar, hvad hver callback får ind, og hvad den returnerer.', `let sange = [
  { titel: "Blå", minutter: 3, favorit: true },
  { titel: "Regn", minutter: 5, favorit: false },
  { titel: "Hjem", minutter: 4, favorit: true }
];
let trin1 = sange.filter(s => s.favorit);
let trin2 = trin1.map(s => s.minutter * 60);
let trin3 = trin2.reduce((sum, t) => sum + t, 0);`, `trin1 er et array med de to objekter for Blå og Hjem.
trin2 er [180, 240].
trin3 er 420.

I filter får callbacken et objekt og returnerer en boolean. I map får den et objekt og returnerer et tal. I reduce får den summen indtil nu og næste tal og returnerer den nye sum: 180 og så 420.`, [[1, 'trin1 er to hele objekter'], [1, 'trin2 er rigtig'], [1, 'trin3 er rigtig'], [3, 'Input og returværdi er rigtig for hver af de tre callbacks']], { tjek: 'let sange = [{ titel: "Blå", minutter: 3, favorit: true }, { titel: "Regn", minutter: 5, favorit: false }, { titel: "Hjem", minutter: 4, favorit: true }];', test: [['sange.filter(s => s.favorit).map(s => s.minutter * 60)', [180, 240]], ['sange.filter(s => s.favorit).map(s => s.minutter * 60).reduce((a, b) => a + b, 0)', 420], ['sange.map(s => { s.titel; })', [undefined, undefined, undefined]], ['sange.map(s => s.titel).reduce((t, x) => t + x + " ", "")', 'Blå Regn Hjem ']] }),
  d(4, 'b. En anden studerende skriver sange.map(s => { s.titel; }) og får [undefined, undefined, undefined]. Forklar hvorfor, og ret det på to måder.', '', `Når der er krøllede parenteser om kroppen, er det en blok med sætninger. Så skal man selv skrive return. Uden return giver funktionen undefined, og map gemmer det for hvert element.

sange.map(s => s.titel)
sange.map(s => { return s.titel; })

Den første har ingen blok, og så returneres udtrykket af sig selv.`, [[2, 'Du forklarer blokken og det manglende return'], [2, 'Begge rettelser er rigtige']])),
o(11, 5, 'vaekst', 'Søg i et stort arkiv',
  d(5, 'Arkivet har 1 000 000 sange. a. Hvor mange sammenligninger kræver det i værste fald at gå listen igennem fra en ende? b. Cirka hvor mange kræver binær søgning? c. Hvad skal være opfyldt, for at binær søgning virker? d. Hvornår kan det alligevel være en dårlig idé at sortere først?', '', `a. 1 000 000. Det er O(n).
b. Cirka 20, fordi en million kan halveres cirka 20 gange, før der er én tilbage. Det er O(log n).
c. Listen skal være sorteret efter det, man leder efter. Ellers ved man ikke, hvilken halvdel man kan smide væk.
d. Sortering koster også arbejde. Skal man kun søge én gang, er det hurtigere bare at gå listen igennem. Skal man søge mange gange, betaler sorteringen sig.`, [[1, 'a er 1 000 000 og O(n)'], [2, 'b er cirka 20, og du nævner halvering'], [1, 'c er sorteret rækkefølge'], [1, 'd nævner, hvad sorteringen koster']])),
o(12, 5, 'modeller', 'Fra array til ordbog',
  d(5, 'Skriv funktionen grupper(rows). Den får et array af arrays med kunstner og titel og returnerer et objekt, hvor hver kunstner er en nøgle, og værdien er et array med kunstnerens titler.', `let rows = [
  ["Maja", "Blå"],
  ["Ravn", "Regn"],
  ["Maja", "Hjem"]
];`, `function grupper(rows) {
  let samlet = {};
  for (let i = 0; i < rows.length; i++) {
    let kunstner = rows[i][0];
    let titel = rows[i][1];
    if (samlet[kunstner] === undefined) {
      samlet[kunstner] = [];
    }
    samlet[kunstner].push(titel);
  }
  return samlet;
}

Eksemplet giver { Maja: ["Blå", "Hjem"], Ravn: ["Regn"] }. Første gang en kunstner kommer, skal der laves et tomt array, ellers er der ikke noget at bruge push på.`, [[1, 'Du begynder med et tomt objekt'], [1, 'rows[i][0] og rows[i][1] er brugt rigtigt'], [1, 'En ny kunstner får et tomt array'], [1, 'Titlen bliver lagt i det rigtige array'], [1, 'Resultatet returneres efter løkken']], { tjek: 'function grupper(rows) { let samlet = {}; for (let i = 0; i < rows.length; i++) { let k = rows[i][0]; let t = rows[i][1]; if (samlet[k] === undefined) { samlet[k] = []; } samlet[k].push(t); } return samlet; }', test: [['grupper([["Maja", "Blå"], ["Ravn", "Regn"], ["Maja", "Hjem"]])', { Maja: ['Blå', 'Hjem'], Ravn: ['Regn'] }]] })),
o(13, 5, 'algoritmer', 'Den perfekte rækkefølge',
  d(5, 'En dj vil finde den bedste rækkefølge til 25 sange ved at prøve alle rækkefølger. a. Hvor mange rækkefølger er der til 3, 4 og 5 sange? b. Hvorfor er planen håbløs med 25 sange, også på en meget hurtig computer? c. Hvad kan djen gøre i stedet, og hvad giver de afkald på?', '', `a. 3 · 2 · 1 = 6, 4 · 3 · 2 · 1 = 24 og 5 · 4 · 3 · 2 · 1 = 120.

b. For hver ny sang ganges antallet med et større og større tal. Med 25 sange er der cirka 15 kvadrillioner rækkefølger, et tal med 26 cifre. Selv med en milliard forsøg i sekundet ville det tage flere hundrede millioner år. En dobbelt så hurtig computer hjælper næsten ikke.

c. Brug en heuristik: Begynd med én sang, og vælg hele tiden den af de resterende, der passer bedst efter den forrige. Det er grådigt og hurtigt. Prisen er, at man ikke ved, om det er den bedste rækkefølge.`, [[1, '6, 24 og 120'], [2, 'Du forklarer, at antallet ganges op, og at en hurtigere computer ikke er nok'], [1, 'Du foreslår en brugbar heuristik'], [1, 'Du siger, at garantien for det bedste svar forsvinder']])),
o(14, 10, 'dom', 'Et helt lille program',
  d(6, 'Siden har et felt med id="felt", en knap med id="tilfoej" og en liste med id="koe". Når man klikker på knappen, skal sangen fra feltet lægges i et array og vises på listen. Er feltet tomt, skal der ikke ske noget. Bagefter skal feltet tømmes. a. Skriv JavaScript-koden.', '', `let koe = [];

function visKoe() {
  let ul = document.getElementById("koe");
  ul.innerHTML = "";
  for (let i = 0; i < koe.length; i++) {
    let li = document.createElement("li");
    li.innerText = koe[i];
    ul.appendChild(li);
  }
}

document.getElementById("tilfoej").addEventListener("click", function () {
  let felt = document.getElementById("felt");
  let titel = felt.value.trim();
  if (titel !== "") {
    koe.push(titel);
    felt.value = "";
    visKoe();
  }
});

Man kan også bygge punkterne med innerHTML.`, [[1, 'Arrayet er lavet uden for funktionen, så det bliver husket'], [1, 'Klik kalder en funktion'], [1, 'Feltet læses med .value og bliver tømt bagefter'], [1, 'Et tomt felt bliver sprunget over'], [2, 'Listen bliver tømt og bygget op af arrayet']]),
  d(4, 'b. Hvad er programmets tilstand? Og hvad sker der med køen, når brugeren genindlæser siden? Forklar, hvilken rolle JSON kunne spille, hvis køen skulle gemmes.', '', `Tilstanden er arrayet koe. Listen på siden er kun en visning af den.

Når siden genindlæses, begynder programmet forfra, og koe er igen et tomt array. Variabler ligger i hukommelsen og forsvinder.

For at gemme køen må den skrives et sted uden for programmet. Det kræver tekst, så man kan lave arrayet om med JSON.stringify(koe), gemme teksten og læse den igen med JSON.parse, når siden åbner.`, [[1, 'Tilstanden er arrayet og ikke listen på siden'], [1, 'Køen er væk efter genindlæsning, og du siger hvorfor'], [2, 'stringify og parse er placeret rigtigt']])),
] },
{ id: 'H', titel: 'Stationen', om: 'Maskinen, sortering, rekursion og grafer', opgaver: [
o(1, 5, 'typer', 'Afgange',
  d(3, 'a. Hvad skriver programmet til konsollen? Forklar hvorfor for hver linje.', `let spor = 4;
let ny = spor;
spor = spor + 1;
console.log(ny);
console.log("Spor " + spor);
console.log(spor !== ny && spor > 5);`, `4
Spor 5
false

ny får værdien 4 og ikke en forbindelse til spor. Når spor bliver 5, ændrer ny sig ikke. I den anden linje bliver tallet sat sammen med teksten. I den tredje er spor !== ny sandt, men 5 > 5 er falsk, og && kræver, at begge er sande.`, [[1, 'ny er stadig 4, og du siger hvorfor'], [1, 'Linje 2 er rigtig'], [1, 'Linje 3 er false og begrundet med begge sider']], { log: '4\nSpor 5\nfalse' }),
  d(2, 'b. Alt i en computer er gemt som bits. Hvad er tallet 1101 i det binære talsystem som almindeligt tal? Vis regnestykket. Hvad afgør, om de samme bits skal forstås som et tal eller et bogstav?', '', `1 · 8 + 1 · 4 + 0 · 2 + 1 · 1 = 13.

Bits har ingen betydning i sig selv. Programmet afgør, hvordan de skal læses. Datatypen siger, om de er et tal, og en tegnkodning siger, hvilket bogstav et bestemt mønster står for.`, [[1, '13 med regnestykke'], [1, 'Du forklarer, at aftalen eller typen giver betydningen']])),
o(2, 5, 'loekker', 'Tavlen med afgange',
  d(5, 'Hvad skriver programmet til konsollen? Forklar, hvad rest gør, og hvornår der kommer et komma.', `let tavle = "";
for (let i = 1; i <= 4; i++) {
  let minut = i * 15;
  let rest = minut % 60;
  tavle = tavle + rest;
  if (i < 4) {
    tavle = tavle + ", ";
  }
}
console.log(tavle);`, `15, 30, 45, 0

minut bliver 15, 30, 45 og 60. minut % 60 er resten, når man deler med 60, så 60 bliver til 0. Det passer til et ur, der begynder forfra. Kommaet kommer efter alle undtagen den sidste, fordi i < 4 er falsk, når i er 4.`, [[2, 'Outputtet er rigtigt, også det sidste 0'], [1, 'Du forklarer % som resten'], [2, 'Du forklarer kommaet med betingelsen']], { log: '15, 30, 45, 0' })),
o(3, 10, 'funktioner', 'Forklar og design: klokkeslæt',
  d(4, 'a. Forklar, hvad der sker i computeren, når programmet kalder afstand(3, 60). Brug ordene argument, parameter, return og værdi. Hvad er forskellen på at skrive afstand og afstand(3, 60)?', `function afstand(timer, fart) {
  let km = timer * fart;
  return km;
}
let tur = afstand(3, 60);`, `Kaldet sender argumenterne 3 og 60 ind i funktionen. Parameteren timer får værdien 3, og fart får værdien 60. Kroppen kører: km bliver 180. return sender værdien 180 tilbage, og funktionen er færdig. Derefter bliver 180 gemt i tur.

afstand uden parenteser er selve funktionen, altså en værdi, man kan give videre, for eksempel som callback. afstand(3, 60) er et kald, som udfører funktionen og bliver til dens returværdi.`, [[2, 'Alle fire ord er brugt rigtigt'], [1, 'tur bliver 180'], [1, 'Forskellen på funktion og kald er rigtig']], { tjek: 'function afstand(timer, fart) { let km = timer * fart; return km; }', test: [['afstand(3, 60)', 180]] }),
  d(6, 'b. Design en funktion klokken(minutter), der får minutter efter midnat og returnerer et klokkeslæt som tekst. 485 bliver til "08:05". Timer og minutter skal altid have to cifre. Forklar din strategi. Du må antage, at tallet er mellem 0 og 1439.', '', `Jeg deler problemet i to. Timerne er minutter delt med 60, rundet ned. Minutterne er resten. Begge skal have to cifre, så det laver jeg i en hjælpefunktion, der sætter et 0 foran, når tallet er under 10.

function toCifre(tal) {
  if (tal < 10) {
    return "0" + tal;
  }
  return "" + tal;
}

function klokken(minutter) {
  let timer = Math.floor(minutter / 60);
  let rest = minutter % 60;
  return toCifre(timer) + ":" + toCifre(rest);
}

For 485 er timer 8 og rest 5, altså "08:05".`, [[2, 'Strategien er forklaret, og problemet er delt op'], [1, 'Timerne er delt med 60 og rundet ned'], [1, 'Minutterne er resten'], [1, 'Der er altid to cifre'], [1, 'Funktionen returnerer teksten']], { tjek: 'function toCifre(tal) { if (tal < 10) { return "0" + tal; } return "" + tal; }\nfunction klokken(minutter) { let timer = Math.floor(minutter / 60); let rest = minutter % 60; return toCifre(timer) + ":" + toCifre(rest); }', test: [['klokken(485)', '08:05'], ['klokken(0)', '00:00'], ['klokken(1439)', '23:59']] })),
o(4, 10, 'arrays', 'Forklar programmet: byt om',
  d(6, 'a. Forklar, hvad programmet gør, og skriv rækkefølgen i tog efter hvert ombyt. Hvad er arrayet til sidst?', `let tog = [30, 10, 20];

for (let runde = 0; runde < tog.length - 1; runde++) {
  for (let i = 0; i < tog.length - 1; i++) {
    if (tog[i] > tog[i + 1]) {
      let gemt = tog[i];
      tog[i] = tog[i + 1];
      tog[i + 1] = gemt;
    }
  }
}`, `Programmet sorterer tallene fra mindst til størst. Det sammenligner to naboer ad gangen og bytter dem, hvis de står forkert. Den inderste løkke går igennem alle naboer, og den yderste gentager det, så hvert tal kan nå på plads.

Start: [30, 10, 20]
30 og 10 bytter: [10, 30, 20]
30 og 20 bytter: [10, 20, 30]
I næste runde er der ingen, der skal byttes.

Til sidst er arrayet [10, 20, 30]. Efter første runde er det største tal altid bagerst.`, [[1, 'Du siger, at det sorterer fra mindst til størst'], [2, 'De to ombyt er rigtige'], [1, 'Slutresultatet er rigtigt'], [2, 'Du forklarer rollen for den inderste og den yderste løkke']], { tjek: 'function sorter(tog) { for (let r = 0; r < tog.length - 1; r++) { for (let i = 0; i < tog.length - 1; i++) { if (tog[i] > tog[i + 1]) { let g = tog[i]; tog[i] = tog[i + 1]; tog[i + 1] = g; } } } return tog; }', test: [['sorter([30, 10, 20])', [10, 20, 30]]] }),
  d(4, 'b. Hvorfor er variablen gemt nødvendig? Og hvorfor står der tog.length - 1 i den inderste løkke? Hvad skal ændres, for at sortere fra størst til mindst?', '', `Uden gemt ville tog[i] = tog[i + 1] overskrive det første tal, og så ville begge pladser have den samme værdi. gemt husker det, mens vi bytter.

Vi kigger på både i og i + 1. Når i er det sidste indeks, findes i + 1 ikke. Derfor stopper vi én før.

For at sortere den anden vej skal > laves om til < i betingelsen.`, [[2, 'gemt er forklaret med overskrivning'], [1, 'length - 1 er forklaret med naboen i + 1'], [1, 'Ændringen er < i stedet for >']])),
o(5, 10, 'html', 'Lav siden af en beskrivelse',
  d(7, 'a. Skriv HTML til en side med titlen "Afgange" på fanen, en stor overskrift, et afsnit med et link til kort.html, en liste i rækkefølge med tre stop og et billede tog.jpg med en alternativ tekst. Brug den rigtige struktur med head og body.', '', `<!DOCTYPE html>
<html lang="da">
<head>
  <meta charset="utf-8">
  <title>Afgange</title>
</head>
<body>
  <h1>Afgange</h1>
  <p>Se <a href="kort.html">kortet</a> over stationen.</p>
  <ol>
    <li>Nørreport</li>
    <li>Valby</li>
    <li>Roskilde</li>
  </ol>
  <img src="tog.jpg" alt="Et rødt tog ved perronen">
</body>
</html>`, [[1, 'html, head og body er placeret rigtigt'], [1, 'title står i head'], [1, 'h1 og p er brugt'], [1, 'Linket har href'], [2, 'ol med tre li'], [1, 'img har src og alt']]),
  d(3, 'b. Forklar forskellen på head og body og på ol og ul. Hvorfor skal elementer lukkes i omvendt rækkefølge af, hvordan de er åbnet?', '', `head er oplysninger om siden: titel, tegnsæt og links til CSS. body er det, man ser.

ol er en liste, hvor rækkefølgen betyder noget, og den får numre. ul er en liste uden rækkefølge og får prikker.

Elementer ligger inde i hinanden som kasser. Den inderste skal lukkes først. Ellers er det uklart, hvad der ligger i hvad, og træet i DOM kan blive et andet, end man troede.`, [[1, 'head og body er rigtige'], [1, 'ol og ul er rigtige'], [1, 'Du forklarer, at elementer ligger inde i hinanden']])),
o(6, 5, 'typer', 'Hvad gør maskinen?',
  d(5, 'Forklar, hvad det betyder, at processoren henter, afkoder og udfører instruktioner. Hvad er forskellen på hukommelsen og disken? Hvorfor behøver du alligevel ikke tænke på det, når du skriver let x = 5;?', '', `Et program er en række instruktioner i hukommelsen. Processoren henter den næste, finder ud af, hvad den betyder, og udfører den. Så tager den den næste. Det gentager sig hele tiden, meget hurtigt.

Hukommelsen er hurtig og bruges, mens programmet kører, men den bliver tømt, når strømmen går. Disken er langsommere og gemmer data, også når computeren er slukket.

Jeg behøver ikke tænke på det, fordi computeren er bygget i lag. JavaScript er et lag over maskinen, og browseren oversætter. Hvert lag skjuler detaljerne i laget under. Det er abstraktion.`, [[2, 'Hent, afkod og udfør er forklaret i rækkefølge'], [1, 'Hukommelse og disk er skelnet rigtigt'], [2, 'Du bruger lag eller abstraktion i forklaringen']])),
o(7, 5, 'css', 'Find og ret stilen',
  d(5, 'Stationen vil have, at kun de forsinkede afgange er røde, og at alle afgange har luft mellem teksten og kanten. De skal også have en grå kant. Det virker ikke. Find de fire fejl i CSS, og ret dem.', `HTML:
   <p class="afgang">08:05 Roskilde</p>
   <p class="afgang sen">08:10 Ringsted</p>

CSS:
   .sen { color: red; }
   .afgang { color: black; margin: 10px; }
   p.sen { colour: red; }
   #afgang { border: 1px solid gray; }`, `1. .afgang og .sen er lige specifikke, og .afgang står sidst. Derfor bliver den sene afgang sort. Flyt .sen ned under .afgang.
2. Egenskaben hedder color og ikke colour. Browseren springer over navne, den ikke kender. Rettes den, virker p.sen, også uden at flytte noget, fordi den er mere specifik.
3. margin er plads uden for kanten. Luft mellem tekst og kant er padding.
4. #afgang vælger et id, men afgang er en klasse, så kanten kommer slet ikke. Det skal være .afgang.

.afgang { color: black; padding: 10px; border: 1px solid gray; }
.sen { color: red; }`, [[1, 'Rækkefølgen af .sen og .afgang'], [1, 'colour skal være color'], [1, 'margin skal være padding'], [1, '#afgang skal være .afgang'], [1, 'Den rettede CSS virker']])),
o(8, 5, 'dom', 'Når noget sker på siden',
  d(5, 'a. Forklar, hvad en event er, og giv to eksempler. b. En studerende skriver knap.addEventListener("click", visTog()); og funktionen kører med det samme, men ikke ved klik. Forklar fejlen, og ret den.', '', `a. En event er en hændelse på siden, som programmet kan reagere på. Eksempler er click, når man klikker, og input, når man skriver i et felt.

b. visTog() med parenteser er et kald. Funktionen bliver udført med det samme, og addEventListener får dens returværdi, som regel undefined. Man skal give selve funktionen videre uden parenteser, så browseren kan kalde den senere:

knap.addEventListener("click", visTog);

Skal der argumenter med, kan man skrive function () { visTog(3); }.`, [[1, 'Event er forklaret'], [1, 'To rigtige eksempler'], [2, 'Du forklarer forskellen på funktionen og kaldet'], [1, 'Rettelsen er rigtig']])),
o(9, 10, 'objekter', 'Byg en model: en billetautomat',
  d(10, 'En automat har en tilstand med antal billetter og penge i kassen. a. Skriv en funktion nyAutomat(antal), der returnerer et objekt med billetter og kasse, som begynder på 0. b. Skriv en funktion koeb(automat, beloeb). En billet koster 24. Er der ingen billetter, returneres "Udsolgt". Er beløbet for lille, returneres "Mangler " og det beløb, der mangler. Ellers sælges en billet, og byttepengene returneres som "Retur " og beløbet. c. Forklar, hvorfor rækkefølgen af undersøgelserne betyder noget, og hvad der er i kassen efter koeb(a, 50) på en ny automat.', '', `function nyAutomat(antal) {
  return { billetter: antal, kasse: 0 };
}

function koeb(automat, beloeb) {
  if (automat.billetter === 0) {
    return "Udsolgt";
  }
  if (beloeb < 24) {
    return "Mangler " + (24 - beloeb);
  }
  automat.billetter = automat.billetter - 1;
  automat.kasse = automat.kasse + 24;
  return "Retur " + (beloeb - 24);
}

Er der udsolgt, skal kunden ikke først høre, at der mangler penge. Og tilstanden må først ændres, når begge undersøgelser er gået godt. Ellers forsvinder en billet, selv om købet mislykkes.

koeb(a, 50) returnerer "Retur 26". Der er 24 i kassen, for byttepengene er givet tilbage.`, [[1, 'nyAutomat returnerer det rigtige objekt'], [1, 'Udsolgt undersøges først'], [2, 'Det manglende beløb er rigtigt, med parentes om regnestykket'], [2, 'Billetter og kasse ændres kun ved et gyldigt køb'], [1, 'Byttepengene er rigtige'], [2, 'Du begrunder rækkefølgen'], [1, 'Kassen er 24']], { tjek: 'function nyAutomat(antal) { return { billetter: antal, kasse: 0 }; }\nfunction koeb(automat, beloeb) { if (automat.billetter === 0) { return "Udsolgt"; } if (beloeb < 24) { return "Mangler " + (24 - beloeb); } automat.billetter = automat.billetter - 1; automat.kasse = automat.kasse + 24; return "Retur " + (beloeb - 24); }', test: [['(() => { let a = nyAutomat(1); return [koeb(a, 20), koeb(a, 50), koeb(a, 50), a.kasse, a.billetter]; })()', ['Mangler 4', 'Retur 26', 'Udsolgt', 24, 0]]] })),
o(10, 10, 'mfr', 'Uden løkker: forsinkelser',
  d(6, 'a. Uden at bruge for eller while: Lav et array med teksterne "Ringsted +5" og "Odense +12", altså alle tog, der er mere end 3 minutter forsinkede. Beregn derefter den gennemsnitlige forsinkelse for alle tog.', `let tog = [
  { by: "Roskilde", sen: 1 },
  { by: "Ringsted", sen: 5 },
  { by: "Odense", sen: 12 }
];`, `let sene = tog
  .filter(t => t.sen > 3)
  .map(t => t.by + " +" + t.sen);

let snit = tog.reduce((sum, t) => sum + t.sen, 0) / tog.length;

sene er ["Ringsted +5", "Odense +12"]. Summen er 18, og gennemsnittet er 18 / 3 = 6. Jeg deler efter reduce og ikke inde i callbacken, for ellers ville der blive delt flere gange.`, [[1, 'filter er rigtig'], [2, 'map laver den rigtige tekst'], [2, 'reduce henter .sen og lægger sammen fra 0'], [1, 'Der deles med antallet bagefter, og svaret er 6']], { tjek: 'let tog = [{ by: "Roskilde", sen: 1 }, { by: "Ringsted", sen: 5 }, { by: "Odense", sen: 12 }];', test: [['tog.filter(t => t.sen > 3).map(t => t.by + " +" + t.sen)', ['Ringsted +5', 'Odense +12']], ['tog.reduce((sum, t) => sum + t.sen, 0) / tog.length', 6]] }),
  d(4, 'b. Skriv din egen funktion minFilter(liste, regel), der virker som filter. Her må du gerne bruge en løkke. Forklar, hvad regel er.', '', `function minFilter(liste, regel) {
  let ud = [];
  for (let i = 0; i < liste.length; i++) {
    if (regel(liste[i])) {
      ud.push(liste[i]);
    }
  }
  return ud;
}

regel er en funktion, en callback. minFilter kalder den én gang for hvert element og bruger svaret til at afgøre, om elementet skal med. Derfor kan den samme minFilter bruges med mange forskellige regler, for eksempel minFilter(tog, t => t.sen > 3).`, [[1, 'Et nyt array bliver bygget op og returneret'], [2, 'regel bliver kaldt med hvert element i betingelsen'], [1, 'Du forklarer regel som en callback']], { tjek: 'function minFilter(liste, regel) { let ud = []; for (let i = 0; i < liste.length; i++) { if (regel(liste[i])) { ud.push(liste[i]); } } return ud; }', test: [['minFilter([1, 5, 12], x => x > 3)', [5, 12]], ['minFilter([], x => true)', []]] })),
o(11, 5, 'vaekst', 'Hvad koster det at sortere?',
  d(5, 'Programmet i opgave 4 har to løkker inde i hinanden. a. Hvor mange sammenligninger laver det for 3, 10 og 100 tal? b. Hvilken Store-O er det? c. Stationen får dobbelt så mange tog. Hvor meget mere arbejde bliver det cirka?', '', `a. Hver løkke kører n - 1 gange, så der er (n - 1) · (n - 1) sammenligninger. Det er 2 · 2 = 4, 9 · 9 = 81 og 99 · 99 = 9801.
b. O(n²). Når n er stor, er (n - 1)² næsten det samme som n².
c. Cirka fire gange så meget, for 2 · 2 = 4.`, [[2, '4, 81 og 9801'], [2, 'O(n²) med en grund'], [1, 'Cirka fire gange så meget']], { tjek: 'function sml(n) { let k = 0; for (let r = 0; r < n - 1; r++) { for (let i = 0; i < n - 1; i++) { k++; } } return k; }', test: [['[sml(3), sml(10), sml(100)]', [4, 81, 9801]]] })),
o(12, 5, 'modeller', 'Fra ordbog til array',
  d(5, 'Skriv funktionen tilRaekker(afgange). Den får et objekt, hvor hver nøgle er et tognummer, og returnerer et array af arrays med nummer, by og spor. Object.keys(objekt) giver et array med nøglerne.', `let afgange = {
  "RE1": { by: "Roskilde", spor: 4 },
  "IC7": { by: "Odense", spor: 2 }
};`, `function tilRaekker(afgange) {
  let raekker = [];
  let numre = Object.keys(afgange);
  for (let i = 0; i < numre.length; i++) {
    let nr = numre[i];
    raekker.push([nr, afgange[nr].by, afgange[nr].spor]);
  }
  return raekker;
}

Eksemplet giver [["RE1", "Roskilde", 4], ["IC7", "Odense", 2]]. Nøglen ligger i variablen nr, og derfor skriver jeg afgange[nr]. Bagefter kan jeg bruge punktum, fordi by og spor er de rigtige navne.`, [[1, 'Du henter nøglerne'], [1, 'Løkken går igennem dem alle'], [2, 'afgange[nr].by og afgange[nr].spor er rigtige'], [1, 'Et array af arrays returneres efter løkken']], { tjek: 'function tilRaekker(afgange) { let raekker = []; let numre = Object.keys(afgange); for (let i = 0; i < numre.length; i++) { let nr = numre[i]; raekker.push([nr, afgange[nr].by, afgange[nr].spor]); } return raekker; }', test: [['tilRaekker({ RE1: { by: "Roskilde", spor: 4 }, IC7: { by: "Odense", spor: 2 } })', [['RE1', 'Roskilde', 4], ['IC7', 'Odense', 2]]]] })),
o(13, 5, 'algoritmer', 'Fem krav til en algoritme',
  d(5, 'En algoritme skal være endelig, utvetydig og udførlig, og den skal have klart input og output. Forklar kravene, og brug dem på instruktionen: "Vent på perronen, til toget kommer. Stig på, hvis der er god plads."', '', `Input er det, den begynder med, og output er resultatet. Begge skal være klart beskrevet. Her er input nok et tog og output en passager i toget, men det står der ikke.

Endelig betyder, at den stopper efter et endeligt antal trin. Kommer toget aldrig, venter man for evigt. Kravet er brudt.

Utvetydig betyder, at hvert trin kun kan forstås på én måde. "God plads" kan betyde mange ting. Kravet er brudt. "Mindst 5 ledige sæder" ville være bedre.

Udførlig betyder, at hvert trin er så enkelt, at det kan udføres. Det kan et menneske godt her, men en computer ville mangle at vide, hvordan man ser, at toget er kommet.`, [[1, 'Input og output'], [1, 'Endelighed er forklaret'], [1, 'Utvetydighed er forklaret'], [1, 'Udførlighed er forklaret'], [1, 'Mindst to krav er brugt på instruktionen']])),
o(14, 10, 'rekursion', 'Rekursion: tæl ned og find vej',
  d(4, 'a. Hvad skriver programmet? Skriv kaldene i rækkefølge. Hvad er stoptilfældet, og hvad sker der, hvis det mangler?', `function nedtaelling(n) {
  if (n === 0) {
    console.log("Afgang");
    return;
  }
  console.log(n);
  nedtaelling(n - 1);
}
nedtaelling(3);`, `3
2
1
Afgang

Kaldene er nedtaelling(3), (2), (1) og (0). Stoptilfældet er n === 0. Dér kalder funktionen ikke sig selv igen.

Mangler det, fortsætter den med -1, -2 og så videre, til computeren ikke har plads til flere kald og stopper med en fejl. Det samme sker, hvis man kalder med -1, for så rammer n aldrig 0.`, [[1, 'Outputtet er rigtigt'], [1, 'De fire kald er rigtige'], [1, 'Stoptilfældet er n === 0'], [1, 'Du forklarer, hvad der sker uden']], { log: '3\n2\n1\nAfgang' }),
  d(4, 'b. En trappe er bygget af klodser. Første trin har 1 klods, andet trin har 2, og sådan videre. Skriv en rekursiv funktion klodser(n), der giver antallet af klodser i en trappe med n trin. klodser(4) giver 10. Forklar, hvordan problemet bliver mindre.', '', `function klodser(n) {
  if (n === 0) {
    return 0;
  }
  return n + klodser(n - 1);
}

En trappe med 4 trin er 4 klodser plus en trappe med 3 trin. Den er 3 klodser plus en trappe med 2 trin og så videre. Hvert kald får et mindre tal, til vi når 0, hvor svaret er kendt. Så regnes der baglæns: 0, 1, 3, 6, 10.`, [[1, 'Stoptilfældet returnerer 0'], [2, 'Kaldet er n + klodser(n - 1) og bliver returneret'], [1, 'Du forklarer det mindre problem']], { tjek: 'function klodser(n) { if (n === 0) { return 0; } return n + klodser(n - 1); }', test: [['klodser(4)', 10], ['klodser(0)', 0]] }),
  d(2, 'c. Skriv den samme funktion med en løkke. Hvilken udgave ville du vælge her, og hvornår er rekursion det bedste valg?', '', `function klodser(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum = sum + i;
  }
  return sum;
}

Her ville jeg vælge løkken, for den er lige så tydelig og bruger ikke et kald for hvert tal. Rekursion passer bedst, når data selv er bygget op i niveauer, som mapper i mapper eller et træ.`, [[1, 'Løkken er rigtig'], [1, 'Du begrunder valget og nævner træer eller mapper']], { tjek: 'function klodser(n) { let sum = 0; for (let i = 1; i <= n; i++) { sum = sum + i; } return sum; }', test: [['klodser(4)', 10], ['klodser(0)', 0]] })),
] },
  ];
})();
