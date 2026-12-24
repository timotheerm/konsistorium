// Tre faste prøveeksamener. Lavet af os. De er ikke officielle og ikke kopier af et rigtigt eksamenssæt.
window.PROEVER = [
 {
  "id": "A",
  "titel": "Prøveeksamen A: Fra værdier til grafer",
  "opgaver": [
   {
    "n": 1,
    "p": 6,
    "emne": "typer",
    "titel": "Tekst er ikke et tal",
    "opg": "a. Skriv de tre outputlinjer. b. Forklar kort, hvorfor de to første bliver forskellige.",
    "kode": "let antal = \"4\";\nlet ekstra = 2;\nconsole.log(antal + ekstra);\nconsole.log(Number(antal) + ekstra);\nconsole.log(antal === 4);",
    "facit": "Første linje skriver 42, anden skriver 6, og tredje skriver false.\n+ sætter værdier sammen som tekst, når den ene værdi er en streng. Number(antal) laver strengen \"4\" om til tallet 4 før plus.\nDelpoint: 1 for hver korrekt outputlinje og 3 for forklaringen af tekst og tal."
   },
   {
    "n": 2,
    "p": 6,
    "emne": "loekker",
    "titel": "Følg løkken",
    "opg": "Skriv værdien af sum efter hver runde, hvor mange gange løkken kører, og hvad der skrives til sidst.",
    "kode": "let sum = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i % 2 === 1) {\n    sum = sum + i;\n  }\n}\nconsole.log(sum);",
    "facit": "i får værdierne 1, 2, 3, 4 og 5, så løkken kører 5 gange. sum bliver efter runderne 1, 1, 4, 4 og 9. Kun ulige i lægges til. Output er 9.\nDelpoint: 1 for antal runder, 3 for summerækken og 2 for output."
   },
   {
    "n": 3,
    "p": 6,
    "emne": "betingelser",
    "titel": "Find fejlen i rabatten",
    "opg": "Funktionen skal give 20 % rabat fra og med 1000 kr. og ellers 10 % fra og med 500 kr. a. Hvad returnerer den nu for 1200 kr.? b. Forklar fejlen. c. Skriv den rettede rækkefølge på betingelserne.",
    "kode": "function rabat(total) {\n  if (total >= 500) {\n    return total * 0.9;\n  } else if (total >= 1000) {\n    return total * 0.8;\n  }\n  return total;\n}",
    "facit": "Nu returnerer rabat(1200) 1080. Betingelsen total >= 500 er sand først og returnerer derfor, før programmet når total >= 1000.\nRet ved at undersøge den højeste grænse først:\nfunction rabat(total) {\n  if (total >= 1000) {\n    return total * 0.8;\n  } else if (total >= 500) {\n    return total * 0.9;\n  }\n  return total;\n}\nDen rettede funktion giver 960 for 1200 kr. Delpoint: 1 for 1080, 2 for forklaring og 3 for den rettede rækkefølge og resultat."
   },
   {
    "n": 4,
    "p": 6,
    "emne": "objekter",
    "titel": "Bøger i et array",
    "opg": "a. Hvad skriver programmet? b. Forklar forskellen på boeger[1] og boeger[1].titel.",
    "kode": "let boeger = [\n  { titel: \"Dune\", laant: false },\n  { titel: \"Solaris\", laant: true }\n];\nboeger[0].laant = true;\nboeger.push({ titel: \"Piranesi\", laant: false });\nconsole.log(boeger.length, boeger[1].titel, boeger[0].laant);",
    "facit": "Output er 3 Solaris true. push føjer en tredje bog til arrayet. boeger[1] er hele objektet for Solaris; boeger[1].titel er kun tekstværdien i objektets titel-egenskab.\nDelpoint: 1 for hver korrekt outputværdi og 3 for forskellen på objektet og egenskaben."
   },
   {
    "n": 5,
    "p": 10,
    "emne": "html",
    "titel": "HTML som dokumentstruktur",
    "opg": "a. Skriv træstrukturen fra html og ned til linket. b. Hvad bruges head og body til? c. Hvad fortæller href? d. Skriv et billedelement, der viser by.png og har alternativ tekst \"Byens torv\".",
    "kode": "<!doctype html>\n<html>\n  <head><title>Byguide</title></head>\n  <body>\n    <header><h1>Byguide</h1></header>\n    <main>\n      <p>Vælg et sted.</p>\n      <a href=\"/steder\">Se steder</a>\n    </main>\n  </body>\n</html>",
    "facit": "html\n├─ head\n│  └─ title\n└─ body\n   ├─ header\n   │  └─ h1\n   └─ main\n      ├─ p\n      └─ a\nhead indeholder oplysninger om dokumentet, her sidens titel. body indeholder sidens synlige indhold. href angiver, hvor linket fører hen. Et passende billedelement er <img src=\"by.png\" alt=\"Byens torv\">.\nDelpoint: 3 for strukturen, 3 for head/body, 2 for href og 2 for img med alt."
   },
   {
    "n": 6,
    "p": 6,
    "emne": "css",
    "titel": "CSS: hvilken regel vinder?",
    "opg": "Hvilken farve får p-elementet, og hvorfor? Forklar også forskellen på padding og margin.",
    "kode": "p { color: navy; }\n.kort { color: green; }\n#valgt { color: darkred; }\n\n<p id=\"valgt\" class=\"kort\">Dagens valg</p>",
    "facit": "Teksten bliver darkred, fordi id-selektoren #valgt er mere specifik end .kort og p. Tegnet # vælger et id, og punktum vælger en class.\npadding er plads inden i kanten omkring indholdet; margin er plads uden for kanten mellem elementer.\nDelpoint: 3 for farve og specificitet, 1 for selektorerne og 2 for box-modellen."
   },
   {
    "n": 7,
    "p": 6,
    "emne": "html",
    "titel": "Semantiske HTML-elementer",
    "opg": "En side bruger div class=\"top\" til sidens overskrift og div class=\"indhold\" omkring hovedartiklen. Foreslå mere semantiske elementer, og forklar, hvad semantiske elementer giver læseren eller browseren.",
    "kode": "",
    "facit": "Brug fx <header> om sidens overskriftsområde og <main> om sidens primære indhold. Et <article> kan passe, hvis hovedindholdet er en selvstændig artikel.\nSemantiske elementer beskriver indholdets rolle. Det gør strukturen lettere at forstå for mennesker og hjælpeteknologi. <div> er en generisk beholder uden en bestemt betydning.\nDelpoint: 3 for passende elementer og 3 for en forklaring af betydningen. Andre velbegrundede valg kan også få fuldt udbytte."
   },
   {
    "n": 8,
    "p": 10,
    "emne": "algoritmer",
    "titel": "En grådig møntregel",
    "opg": "Der findes mønter på 1, 3 og 4 kr. Reglen vælger hver gang den største mønt, der ikke overstiger restbeløbet. a. Følg reglen for 6 kr. b. Vis med et modeksempel, at reglen ikke altid bruger færrest mønter. c. Forklar forskellen på en algoritme og en heuristik.",
    "kode": "",
    "facit": "a. Reglen vælger 4, derefter 1 og 1: i alt 3 mønter. b. 6 kr. er selv et modeksempel, fordi 3 + 3 giver beløbet med kun 2 mønter. c. En algoritme er en præcis fremgangsmåde til et problem. En heuristik er en brugbar valgregel, som kan finde en løsning hurtigt, men som ikke nødvendigvis er bedst for alle input.\nDelpoint: 3 for følgen 4 + 1 + 1, 4 for sammenligningen med 3 + 3 og 3 for forskellen på begreberne."
   },
   {
    "n": 9,
    "p": 10,
    "emne": "mfr",
    "titel": "Filter, map og reduce",
    "opg": "Skriv værdierne af varme, plusEn og total. Forklar kort, hvad callbacken returnerer i hvert trin.",
    "kode": "let temperaturer = [18, 25, 12, 30, 21];\nlet varme = temperaturer.filter(t => t > 20);\nlet plusEn = varme.map(t => t + 1);\nlet total = plusEn.reduce((sum, t) => sum + t, 0);",
    "facit": "varme er [25, 30, 21]. plusEn er [26, 31, 22]. total er 79.\nfilter-callbacken returnerer true for de temperaturer, der skal beholdes. map-callbacken returnerer den nye værdi for hvert element. reduce-callbacken returnerer den opdaterede sum, og startværdien er 0.\nDelpoint: 3 for varme, 2 for plusEn, 2 for total og 3 for callbackernes roller."
   },
   {
    "n": 10,
    "p": 10,
    "emne": "modeller",
    "titel": "To modeller af forbindelser",
    "opg": "De samme forbindelser mellem steder gemmes på to måder. a. Skriv ændringerne i begge modeller, når der åbnes en ny forbindelse mellem Bager og Park. b. Hvilken model gør det lettest at finde alle Bagers naboer? c. Kan nogen af modellerne fortælle, hvor lang tid turen tager? Forklar.",
    "kode": "let naboer = {\n  Hjem: [\"Bager\", \"Skole\"],\n  Bager: [\"Hjem\"],\n  Skole: [\"Hjem\", \"Park\"],\n  Park: [\"Skole\"]\n};\n\nlet forbindelser = [\n  [\"Hjem\", \"Bager\"],\n  [\"Hjem\", \"Skole\"],\n  [\"Skole\", \"Park\"]\n];",
    "facit": "a. I naboer føjes \"Park\" til naboer.Bager og \"Bager\" til naboer.Park, fordi forbindelsen kan bruges begge veje. I forbindelser føjes ét par [\"Bager\", \"Park\"] til arrayet. b. naboer gør det lettest at slå Bagers naboer op, fordi listen allerede ligger under nøglen Bager. c. Ingen af modellerne gemmer rejsetid; de gemmer kun, hvilke steder der er forbundet. Man kunne fx tilføje en vægt eller et objekt med tid til hver forbindelse.\nDelpoint: 4 for de konkrete ændringer, 3 for opslaget og 3 for begrænsningen i modellen."
   },
   {
    "n": 11,
    "p": 8,
    "emne": "rekursion",
    "titel": "Rekursion på et array",
    "opg": "Følg kaldene, indtil de bliver færdige. Hvad returnerer hvert kald, og hvad er funktionens base case? Hvis arrayet har n tal, hvor mange tal skal funktionen undersøge?",
    "kode": "function sumPositive(tal) {\n  if (tal.length === 0) {\n    return 0;\n  }\n  let [x, ...rest] = tal;\n  if (x > 0) {\n    return x + sumPositive(rest);\n  }\n  return sumPositive(rest);\n}\nsumPositive([2, -1, 4]);",
    "facit": "Kaldet arbejder først med [2, -1, 4], derefter [-1, 4], derefter [4] og til sidst []. Base case [] returnerer 0. Kaldet med [4] returnerer 4, kaldet med [-1, 4] returnerer 4, og det første kald returnerer 2 + 4 = 6.\nDelpoint: 3 for kaldene og returværdierne, 2 for resultatet 6, 1 for base casen og 2 for lineær vækst: hvert tal undersøges én gang, altså O(n)."
   },
   {
    "n": 12,
    "p": 8,
    "emne": "grafer",
    "titel": "Søgning i en graf",
    "opg": "a. Skriv kaldet findAfstand(kvarter, \"Hjem\", \"Hal\", null). Følg de rekursive kald i den rækkefølge, de starter, og angiv returværdien. b. Hvad kan gå galt, hvis der senere tilføjes en direkte forbindelse mellem Hal og Skole i begge byers lister? Hvad bør søgningen huske?",
    "kode": "let kvarter = {\n  Hjem: [\"Bager\", \"Skole\"],\n  Bager: [\"Hjem\", \"Kiosk\"],\n  Kiosk: [\"Bager\", \"Hal\"],\n  Hal: [\"Kiosk\"],\n  Skole: [\"Hjem\", \"Bibliotek\"],\n  Bibliotek: [\"Skole\"]\n};\n\nfunction findAfstand(kvarter, person, maal, komFra) {\n  if (person === maal) return 0;\n  let naboer = kvarter[person].filter(p => p !== komFra);\n  for (let nabo of naboer) {\n    let svar = findAfstand(kvarter, nabo, maal, person);\n    if (svar !== null) return svar + 1;\n  }\n  return null;\n}",
    "facit": "Kaldestarterne er Hjem (komFra null), Bager (komFra Hjem), Kiosk (komFra Bager), Hal (komFra Kiosk). Hal er målet og returnerer 0. Kiosk returnerer 1, Bager returnerer 2, og Hjem returnerer 3.\nkomFra forhindrer, at søgningen straks går tilbage ad den kant, den kom fra. I en graf med en længere kreds er det ikke nok: søgningen kan besøge en tidligere person igen. Den skal også huske besøgte steder og stoppe, når et sted allerede er besøgt. Denne dybdesøgning lover ikke i sig selv at finde den korteste vej.\nDelpoint: 4 for kald/resultat, 2 for komFra og 2 for besøgte steder og begrænsning."
   },
   {
    "n": 13,
    "p": 8,
    "emne": "dom",
    "titel": "Fra inputfelt til DOM",
    "opg": "Brugeren skriver Nora i feltet og klikker én gang. a. Hvad kommer til at stå i p-elementet? b. Hvad læser input.value? c. Hvornår udføres funktionen i addEventListener? d. Forklar forskellen på value og innerText.",
    "kode": "<input id=\"navn\" type=\"text\">\n<button id=\"vis\">Vis</button>\n<p id=\"svar\"></p>\n\nlet input = document.getElementById(\"navn\");\nlet svar = document.getElementById(\"svar\");\ndocument.getElementById(\"vis\").addEventListener(\"click\", function () {\n  svar.innerText = \"Hej \" + input.value;\n});",
    "facit": "a. Der står Hej Nora. b. input.value læser teksten, brugeren har skrevet i inputfeltet: \"Nora\". c. Funktionen udføres, når knappen får et click-event, ikke mens addEventListener registreres. d. value læser værdien i et inputfelt; innerText læser eller ændrer tekstindholdet i et element som p.\nDelpoint: 2 for teksten, 2 for value, 2 for eventtidspunktet og 2 for forskellen på value og innerText."
   }
  ]
 },
 {
  "id": "B",
  "titel": "Prøveeksamen B: Web, data og algoritmer",
  "opgaver": [
   {
    "n": 1,
    "p": 6,
    "emne": "typer",
    "titel": "Værdier og sammenligninger",
    "opg": "Skriv outputtet, og angiv datatypen for hver værdi, der skrives. Forklar forskellen på de to sammenligninger.",
    "kode": "let alder = 18;\nconsole.log(alder > 17);\nconsole.log(alder === \"18\");\nconsole.log(typeof \"18\");",
    "facit": "Output er true, false og string. De to første outputværdier er booleans; den sidste er tekst. === sammenligner både type og værdi, så tallet 18 er ikke det samme som strengen \"18\".\nDelpoint: 3 for output, 1 for datatyper og 2 for forklaringen."
   },
   {
    "n": 2,
    "p": 6,
    "emne": "arrays",
    "titel": "Den sidste plads i arrayet",
    "opg": "a. Hvad bliver skrevet? b. Hvorfor kommer undefined med? c. Ret loopets betingelse.",
    "kode": "let byer = [\"Ribe\", \"Skive\", \"Odense\", \"Køge\"];\nfor (let i = 0; i <= byer.length; i++) {\n  console.log(\"By: \" + byer[i]);\n}",
    "facit": "Der skrives By: Ribe, By: Skive, By: Odense, By: Køge og By: undefined. Arrayets gyldige indeks er 0, 1, 2 og 3. Når i er 4, er byer[i] uden for arrayet. Ret betingelsen til i < byer.length.\nDelpoint: 3 for output, 2 for indekserne og 1 for rettelsen."
   },
   {
    "n": 3,
    "p": 6,
    "emne": "funktioner",
    "titel": "console.log er ikke return",
    "opg": "a. Hvad skriver programmet, og i hvilken rækkefølge? b. Ret funktionen, så resultat bliver 8, og den sidste linje stadig skriver resultatet.",
    "kode": "function dobbelt(n) {\n  console.log(n * 2);\n}\nlet resultat = dobbelt(4);\nconsole.log(resultat);",
    "facit": "Først skrives 8 inde i funktionen. Derefter skrives undefined, fordi dobbelt ikke returnerer en værdi.\nRettet funktion:\nfunction dobbelt(n) {\n  return n * 2;\n}\nNu gemmer resultat værdien 8, og den sidste console.log skriver 8. Delpoint: 2 for rækkefølgen, 1 for forklaringen og 3 for rettelsen."
   },
   {
    "n": 4,
    "p": 6,
    "emne": "objekter",
    "titel": "En ændring gennem et objekt",
    "opg": "Hvad skriver programmet? Er varen stadig med i varer efter ændringen af kopi? Forklar hvorfor.",
    "kode": "let varer = [\n  { navn: \"Kop\", pris: 25 },\n  { navn: \"Bog\", pris: 80 }\n];\nlet kopi = varer[1];\nkopi.navn = \"Notesbog\";\nvarer.push({ navn: \"Taske\", pris: 200 });\nconsole.log(varer.length, varer[1].navn, varer[2].navn);",
    "facit": "Output er 3 Notesbog Taske. Varen er stadig i arrayet. kopi henviser til det samme bog-objekt som varer[1], så ændringen af kopi.navn ændrer egenskaben på objektet i arrayet.\nDelpoint: 3 for output, 1 for at varen er med og 2 for forklaringen om objektet."
   },
   {
    "n": 5,
    "p": 10,
    "emne": "html",
    "titel": "Find strukturen i HTML",
    "opg": "a. Skriv body-elementets træstruktur. b. Hvilket element er forælder til de to li-elementer? c. Hvad er forskellen på href og teksten inde i a-elementet? d. Hvilket semantisk element kunne omslutte sidens primære indhold?",
    "kode": "<body>\n  <header><h1>Filmklub</h1></header>\n  <main>\n    <h2>På programmet</h2>\n    <ul>\n      <li><a href=\"/arrival\">Arrival</a></li>\n      <li><a href=\"/jaws\">Jaws</a></li>\n    </ul>\n  </main>\n</body>",
    "facit": "body\n├─ header\n│  └─ h1\n└─ main\n   ├─ h2\n   └─ ul\n      ├─ li\n      │  └─ a\n      └─ li\n         └─ a\nul er direkte forælder til begge li-elementer. href er linkets destination; den synlige tekst er det, brugeren klikker på. main er allerede det semantiske element for sidens primære indhold.\nDelpoint: 4 for træet, 2 for forælder, 2 for href kontra linktekst og 2 for main."
   },
   {
    "n": 6,
    "p": 6,
    "emne": "css",
    "titel": "Selektorer og bokse",
    "opg": "Hvilken farve får afsnittet? Forklar hvilken selektor der vinder, og beskriv kort, hvad border, padding og margin betyder.",
    "kode": ".besked { color: blue; }\np { color: black; }\n#vigtig { color: red; }\n\n<p id=\"vigtig\" class=\"besked\">Læs dette</p>",
    "facit": "Farven bliver red, fordi #vigtig er en id-selektor og er mere specifik end class-selektoren .besked og element-selektoren p. border er kanten om boksen, padding er plads fra indholdet til kanten, og margin er plads uden for kanten.\nDelpoint: 3 for farve og begrundelse, 3 for box-modellens dele."
   },
   {
    "n": 7,
    "p": 6,
    "emne": "html",
    "titel": "Semantik eller udseende?",
    "opg": "Forklar forskellen på et semantisk og et ikke-semantisk HTML-element. Giv ét eksempel på hver, og forklar hvorfor <b> eller <div> ikke i sig selv fortæller browseren, at noget er en hovedoverskrift.",
    "kode": "",
    "facit": "Et semantisk element fortæller noget om indholdets rolle, fx <main> for det primære indhold eller <nav> for navigation. Et generisk element som <div> siger ikke, hvilken rolle indholdet har. <b> viser typisk fed tekst, men betyder ikke “hovedoverskrift”; <h1> angiver den øverste overskrift i strukturen.\nDelpoint: 2 for forskellen, 2 for eksempler og 2 for at skelne formatering fra struktur."
   },
   {
    "n": 8,
    "p": 10,
    "emne": "algoritmer",
    "titel": "Et lokale og mange møder",
    "opg": "Et lokale skal bruges til så mange møder som muligt. Nogen foreslår reglen \"vælg først det møde, der varer længst, og fjern alle møder, som overlapper\". a. Brug møderne nedenfor til at vise, at reglen ikke altid giver flest møder. b. Find en bedre plan. c. Forklar, hvorfor ét modeksempel er nok til at afvise, at reglen altid er bedst.",
    "kode": "Møde A: kl. 8-12\nMøde B: kl. 8-9\nMøde C: kl. 9-10\nMøde D: kl. 10-11\nMøde E: kl. 11-12\n\nMøder, der mødes på klokkeslættet, overlapper ikke.",
    "facit": "a. Reglen vælger møde A først. Det udelukker de fire andre, så der bliver kun plads til 1 møde. b. B, C, D og E kan alle være der: 4 møder. c. Påstanden gælder alle input. Ét gyldigt input, hvor reglen giver et dårligere svar end en anden plan, er derfor nok til at modbevise den. Reglen kan stadig være en enkel heuristik.\nDelpoint: 3 for resultatet med reglen, 3 for den bedre plan, 2 for modeksemplet og 2 for forklaringen."
   },
   {
    "n": 9,
    "p": 10,
    "emne": "mfr",
    "titel": "Callbackens returværdi",
    "opg": "Angiv indholdet af store og halve, og værdien af sum. Forklar, hvilken returværdi filter og map bruger.",
    "kode": "let tal = [2, 5, 8];\nlet store = tal.filter(x => x > 3);\nlet halve = store.map(x => x / 2);\nlet sum = halve.reduce((total, x) => total + x, 0);",
    "facit": "store er [5, 8]. halve er [2.5, 4]. sum er 6.5.\nfilter bruger true/false fra callbacken til at beslutte, om hvert element skal beholdes. map bruger callbackens returværdi som det tilsvarende nye element. reduce bruger returværdien som næste akkumulator; her starter den på 0.\nDelpoint: 2 for store, 2 for halve, 2 for sum og 4 for callbackernes returværdier."
   },
   {
    "n": 10,
    "p": 10,
    "emne": "modeller",
    "titel": "Byforbindelser som data",
    "opg": "a. Hvilke oplysninger gemmer forbindelser? b. Skriv, hvad der skal tilføjes, hvis Aalborg og København får en direkte forbindelse. c. Kan arrayet svare, hvor lang tid turen tager, eller om togene går hver time? d. Sammenlign opslag af alle naboer i denne model med en model, hvor hver by har sin egen naboliste.",
    "kode": "let forbindelser = [\n  [\"Aarhus\", \"Odense\"],\n  [\"Aarhus\", \"Aalborg\"],\n  [\"Odense\", \"København\"]\n];",
    "facit": "a. Hvert par siger, at de to byer har en direkte forbindelse; her antages forbindelsen at kunne bruges begge veje. b. Føj [\"Aalborg\", \"København\"] til arrayet. c. Nej. Arrayet indeholder hverken rejsetid eller afgangsfrekvens; de oplysninger skal også modelleres. d. Med par-arrayet må programmet gennemgå forbindelserne for at samle naboerne. Med nabolister ligger hver bys naboer allerede samlet under byens navn.\nDelpoint: 2 for relationen, 2 for ændringen, 3 for udeladte oplysninger og 3 for sammenligningen."
   },
   {
    "n": 11,
    "p": 8,
    "emne": "rekursion",
    "titel": "Tæl bogstavet a rekursivt",
    "opg": "a. Hvad returnerer funktionen for \"banana\"? b. Beskriv de rekursive delproblemer og base casen. c. Hvorfor stopper kaldsrækken? d. Hvis teksten har længden n, hvor hurtigt vokser antallet af kald?",
    "kode": "function taelA(tekst) {\n  if (tekst.length === 0) {\n    return 0;\n  }\n  let foerste = tekst[0];\n  let resten = tekst.slice(1);\n  if (foerste === \"a\") {\n    return 1 + taelA(resten);\n  }\n  return taelA(resten);\n}",
    "facit": "taelA(\"banana\") returnerer 3. Hvert kald undersøger første tegn og kalder funktionen med resten af teksten. Når teksten er tom, returnerer base casen 0 uden flere kald. Hvert rekursivt kald får derfor en kortere tekst, indtil base casen nås.\nDelpoint: 2 for resultatet, 2 for delproblemerne, 2 for base case og stop samt 2 for lineær vækst: ét tegn behandles pr. kald, altså O(n)."
   },
   {
    "n": 12,
    "p": 8,
    "emne": "grafer",
    "titel": "Når en graf har en kreds",
    "opg": "Funktionen bruger komFra til ikke straks at gå tilbage ad den kant, den kom fra. Forklar, hvorfor det ikke er nok i en graf med kreds Hjem–Bager–Kiosk–Hal–Hjem. Hvad skal en søgning huske for at kunne stoppe sikkert, og giver denne dybdesøgning nødvendigvis den korteste vej?",
    "kode": "function findAfstand(kvarter, person, maal, komFra) {\n  if (person === maal) return 0;\n  let naboer = kvarter[person].filter(p => p !== komFra);\n  for (let nabo of naboer) {\n    let svar = findAfstand(kvarter, nabo, maal, person);\n    if (svar !== null) return svar + 1;\n  }\n  return null;\n}",
    "facit": "komFra fjerner kun den umiddelbare kant tilbage til forrige sted. Søgningen kan stadig gå rundt i kredsen og besøge et tidligere sted igen. Den bør holde styr på et sæt besøgte steder og undlade at besøge dem igen; den skal også returnere null, når alle relevante naboer er undersøgt uden at finde målet. Dybdesøgningen returnerer den første vej, den finder, så den garanterer ikke den korteste vej.\nDelpoint: 3 for kredsen, 3 for besøgte steder og stop, 2 for at skelne første fundne vej fra korteste vej."
   },
   {
    "n": 13,
    "p": 8,
    "emne": "modeller",
    "titel": "JavaScript-data og JSON",
    "opg": "a. Hvad skriver programmet? b. Hvad er datatypen af tekst? c. Hvad ændrer JSON.parse? d. Forklar forskellen på tekstvariablen og objektet indlæst.",
    "kode": "let produkt = { navn: \"Bog\", pris: 120 };\nlet tekst = JSON.stringify(produkt);\nlet indlaest = JSON.parse(tekst);\nconsole.log(typeof tekst, indlaest.pris);",
    "facit": "a. Output er string 120. b. tekst er en streng (string). c. JSON.parse laver JSON-teksten om til JavaScript-data. d. tekst er tegn i et bestemt tekstformat; indlaest er et JavaScript-objekt, hvor pris-egenskaben har værdien 120.\nDelpoint: 2 for output, 2 for datatypen, 2 for parse og 2 for forskellen på tekst og objekt."
   }
  ]
 },
 {
  "id": "C",
  "titel": "Prøveeksamen C: Funktioner, modeller og rekursion",
  "opgaver": [
   {
    "n": 1,
    "p": 6,
    "emne": "typer",
    "titel": "Lav tekst om til tal",
    "opg": "Skriv værdien af hvert udtryk, og forklar forskellen på == og === i de to sidste udtryk.",
    "kode": "let svar = \"10\";\nconsole.log(svar + 5);\nconsole.log(Number(svar) + 5);\nconsole.log(svar == 10);\nconsole.log(svar === 10);",
    "facit": "Output er \"105\", 15, true og false. Første plus sætter tekst sammen med tallet som tekst. Number laver \"10\" om til tallet 10 før plus. == tillader typeomdannelse under sammenligningen, mens === kræver samme type og værdi.\nDelpoint: 3 for output, 1 for Number-forklaring og 2 for forskellen på == og ===."
   },
   {
    "n": 2,
    "p": 6,
    "emne": "loekker",
    "titel": "Betingelser inde i et loop",
    "opg": "Skriv værdien af sum efter hver runde, hvor mange runder der er, og hvad der bliver skrevet.",
    "kode": "let sum = 0;\nfor (let i = 0; i < 5; i++) {\n  if (i !== 2) {\n    sum = sum + i;\n  }\n}\nconsole.log(sum);",
    "facit": "Løkken kører for i = 0, 1, 2, 3, 4: fem runder. sum bliver 0, 1, 1, 4 og 8. Værdien 2 springes over. Output er 8.\nDelpoint: 1 for antal runder, 3 for summerækken og 2 for output."
   },
   {
    "n": 3,
    "p": 6,
    "emne": "betingelser",
    "titel": "Fragt efter vægt",
    "opg": "a. Hvad returnerer fragt for 1, 2, 9 og 10? b. Vælg for hver grænse to vægte, der tester overgangen mellem kategorierne. c. Hvorfor er disse test nyttige?",
    "kode": "function fragt(kilo) {\n  let slags = \"gods\";\n  if (kilo < 2) {\n    slags = \"brev\";\n  } else if (kilo < 10) {\n    slags = \"pakke\";\n  }\n  return slags;\n}",
    "facit": "fragt(1) er \"brev\", fragt(2) er \"pakke\", fragt(9) er \"pakke\", og fragt(10) er \"gods\". Gode grænsetest er 1 og 2 omkring 2 samt 9 og 10 omkring 10. De viser, at både værdien lige under og selve grænseværdien behandles rigtigt.\nDelpoint: 3 for returværdier, 2 for grænsetest og 1 for forklaringen."
   },
   {
    "n": 4,
    "p": 6,
    "emne": "objekter",
    "titel": "Opdatér lagerlisten",
    "opg": "Hvad skriver programmet? Hvilken værdi ligger på indeks 1 efter push?",
    "kode": "let varer = [\n  { navn: \"Kop\", antal: 2 },\n  { navn: \"Bog\", antal: 1 }\n];\nvarer[0].antal = varer[0].antal - 1;\nvarer.push({ navn: \"Lampe\", antal: 3 });\nconsole.log(varer.length, varer[0].antal, varer[1].navn);",
    "facit": "Output er 3 1 Bog. push lægger Lampen på indeks 2. Indeks 1 er stadig objektet for Bogen; push ændrer ikke de tidligere indeks.\nDelpoint: 3 for output, 1 for virkningen af push og 2 for indeks 1."
   },
   {
    "n": 5,
    "p": 10,
    "emne": "html",
    "titel": "Elementer og attributter",
    "opg": "a. Hvilke elementer er indlejret i main? b. Hvad er forskellen på id=\"menu\" og class=\"punkt\"? c. Hvad bruges href til? d. Hvilket element bør bruges som sidens hovedoverskrift?",
    "kode": "<body>\n  <header><h1>Madplan</h1></header>\n  <main id=\"menu\">\n    <p class=\"punkt\">Mandag</p>\n    <p class=\"punkt\">Tirsdag</p>\n    <a href=\"/opskrifter\">Se opskrifter</a>\n  </main>\n</body>",
    "facit": "a. main indeholder to p-elementer og et a-element direkte; header er søskende til main. b. Et id identificerer ét bestemt element på siden; samme class kan bruges på flere elementer. c. href angiver destinationen for linket. d. h1 bruges til sidens hovedoverskrift.\nDelpoint: 2 for strukturen, 3 for id/class, 2 for href og 3 for h1."
   },
   {
    "n": 6,
    "p": 6,
    "emne": "css",
    "titel": "Hvad vælger CSS?",
    "opg": "Hvilke af reglerne rammer afsnittet, og hvilken farve vinder? Forklar, hvad punktum betyder i selektoren.",
    "kode": "p { color: black; }\n.aktiv { color: green; }\n#status { color: purple; }\n\n<p id=\"status\" class=\"aktiv\">Klar</p>",
    "facit": "Alle tre regler matcher p-elementet, men #status har størst specificitet, så farven bliver purple. Punktum foran aktiv betyder, at selektoren vælger elementer med class=\"aktiv\".\nDelpoint: 3 for matchende regler og farve, 2 for specificitet og 1 for class-selektoren."
   },
   {
    "n": 7,
    "p": 6,
    "emne": "html",
    "titel": "Giv HTML en tydelig rolle",
    "opg": "En side består af topmenu, navigation og hovedindhold. Foreslå et semantisk HTML-element til hver del. Forklar kort, hvad siden mister, hvis alle tre områder kun er div-elementer.",
    "kode": "",
    "facit": "<header> passer til topområdet, <nav> til navigationen, og <main> til sidens primære indhold. Hvis alt kun er div, findes indholdet stadig, men rollerne bliver ikke udtrykt i HTML-strukturen. Mennesker, browserfunktioner og hjælpeteknologi får mindre information om sidens opbygning.\nDelpoint: 3 for elementerne og 3 for forklaringen. Andre passende valg med en god begrundelse kan få fuldt udbytte."
   },
   {
    "n": 8,
    "p": 10,
    "emne": "algoritmer",
    "titel": "Find et modeksempel",
    "opg": "En automat giver mønter på 1, 4 og 5 kr. Den vælger altid den største mønt, der ikke er større end restbeløbet. a. Følg reglen for 8 kr. b. Find en løsning med færre mønter. c. Hvad viser dette om reglen? d. Hvorfor er det nyttigt at prøve små input?",
    "kode": "",
    "facit": "a. Reglen vælger 5 + 1 + 1 + 1, altså 4 mønter. b. 4 + 4 giver 8 med 2 mønter. c. Reglen giver ikke altid færrest mønter; 8 kr. er et modeksempel. d. Små input gør det lettere at se, om en foreslået regel fejler, før man prøver at begrunde den for alle mulige beløb.\nDelpoint: 3 for greedy-følgen, 2 for 4 + 4, 3 for konklusionen og 2 for små input."
   },
   {
    "n": 9,
    "p": 10,
    "emne": "mfr",
    "titel": "Beregn med tre callbacks",
    "opg": "Skriv indholdet af underHundrede og dobbelt, og beregn samlet. Forklar hvilken callback der vælger, ændrer og samler værdier.",
    "kode": "let priser = [20, 70, 110, 50];\nlet underHundrede = priser.filter(p => p < 100);\nlet dobbelt = underHundrede.map(p => p * 2);\nlet samlet = dobbelt.reduce((sum, p) => sum + p, 0);",
    "facit": "underHundrede er [20, 70, 50]. dobbelt er [40, 140, 100]. samlet er 280. filter vælger elementer ved hjælp af en sand/falsk returværdi. map returnerer en ny værdi for hvert element. reduce returnerer næste sum og starter her med 0.\nDelpoint: 2 for underHundrede, 2 for dobbelt, 2 for samlet og 4 for callbackernes roller."
   },
   {
    "n": 10,
    "p": 10,
    "emne": "modeller",
    "titel": "Hvad fortæller en bookingmodel?",
    "opg": "a. Nævn to spørgsmål, programmet kan besvare ud fra modellen. b. Nævn to spørgsmål, det ikke kan besvare. c. Foreslå felter eller en anden datastruktur, hvis man også vil gemme tidspunkt og deltagerantal.",
    "kode": "let bookinger = [\n  { lokale: \"A\", gruppe: \"Komet\" },\n  { lokale: \"B\", gruppe: \"Fyr\" },\n  { lokale: \"A\", gruppe: \"Måne\" }\n];",
    "facit": "a. Modellen kan fx vise, hvilke grupper der er registreret, og hvilket lokale hver gruppe har. b. Den kan ikke fortælle, hvornår bookingen starter eller hvor mange deltagere der kommer. c. Tilføj fx starttidspunkt og deltagerantal som egenskaber på hvert bookingobjekt. Andre felter er fine, hvis de gemmer de efterspurgte oplysninger.\nDelpoint: 3 for spørgsmål, som kan besvares, 3 for udeladelser og 4 for en passende udvidelse. Point gives for konkrete svar, ikke for én bestemt formulering."
   },
   {
    "n": 11,
    "p": 8,
    "emne": "rekursion",
    "titel": "Find det største tal rekursivt",
    "opg": "a. Hvad returnerer stoerste([4, 1, 9, 3])? b. Hvad er base casen? c. Hvorfor kan hvert rekursivt kald løse et mindre problem? d. Hvor mange kald til Math.max er der for et array med n tal, når n er mindst 1?",
    "kode": "function stoerste(tal) {\n  if (tal.length === 1) {\n    return tal[0];\n  }\n  let [x, ...rest] = tal;\n  return Math.max(x, stoerste(rest));\n}",
    "facit": "Resultatet er 9. Base casen er et array med ét tal; det tal er automatisk det største i arrayet. Hvert andet kald fjerner det første tal og kalder funktionen med rest, så arrayet bliver kortere, indtil der kun er ét tal tilbage.\nDelpoint: 2 for resultatet, 2 for base casen, 2 for det mindre problem og 2 for n - 1 kald til Math.max. Der er ét kald for hver længde fra n ned til 2. Det er antallet af sammenligninger. Kopiering til rest kan medføre ekstra arbejde."
   },
   {
    "n": 12,
    "p": 8,
    "emne": "grafer",
    "titel": "En søgning skal kunne stoppe",
    "opg": "I et træ er der præcis én simpel vej mellem hvert par knuder. En graf med kredse kan have flere. Forklar, hvorfor et rekursivt grafkald har brug for at huske mere end kun den knude, det kom fra. Hvad returnerer søgningen, hvis alle veje er undersøgt uden at finde målet?",
    "kode": "function findSted(graf, sted, maal, komFra) {\n  if (sted === maal) return true;\n  let naboer = graf[sted].filter(nabo => nabo !== komFra);\n  for (let nabo of naboer) {\n    if (findSted(graf, nabo, maal, sted)) return true;\n  }\n  return false;\n}",
    "facit": "Det skal huske en samling af allerede besøgte steder, fordi komFra kun udelukker den seneste kant bagud. En længere kreds kan ellers føre tilbage til en knude, der allerede er på søgningen, og give uendelige rekursive kald. Når alle muligheder er undersøgt uden at finde målet, returnerer funktionen false; den kan først komme sikkert til det svar, når den også undgår gentagne besøg. Den må håndtere steder uden naboer som et blad.\nDelpoint: 3 for kredsproblemet, 3 for besøgte steder og 2 for returværdi/stop."
   },
   {
    "n": 13,
    "p": 8,
    "emne": "dom",
    "titel": "Events ændrer tilstanden",
    "opg": "a. Hvad står der i afsnittet lampe efter ét klik og efter fire klik? b. Forklar, hvorfor man kalder taendt for programmets tilstand. c. Hvad får funktionen i addEventListener til at køre?",
    "kode": "<button id=\"kontakt\">Tryk her</button>\n<p id=\"lampe\">Slukket</p>\n\nlet taendt = false;\nlet lampe = document.getElementById(\"lampe\");\ndocument.getElementById(\"kontakt\").addEventListener(\"click\", function () {\n  taendt = !taendt;\n  if (taendt) {\n    lampe.innerText = \"Tændt\";\n  } else {\n    lampe.innerText = \"Slukket\";\n  }\n});",
    "facit": "Efter ét klik står der Tændt; efter fire klik står der Slukket, for hvert klik vender værdien, og fire er et lige antal. taendt er programmets tilstand, fordi værdien huskes mellem klik og bestemmer, hvad næste klik gør. Funktionen kører én gang, hver gang knappen får et click-event.\nDelpoint: 4 for output efter klik, 2 for tilstand og 2 for eventets tidspunkt."
   }
  ]
 }
];
