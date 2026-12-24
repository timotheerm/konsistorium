# Eksamenstræner

Gratis træning til de to eksamener på første semester:

- **Kommunikation**, mundtlig eksamen: de 27 spørgsmål
- **Datalogi**, skriftlig eksamen: læs, forklar og skriv kode uden hjælp

Ingen login, ingen installation, ingen reklamer. Alt, du skriver, bliver i din egen browser.

## Kom i gang

1. **[Hent træneren her](https://github.com/timotheerm/konsistorium/archive/refs/heads/main.zip)**. Det er en ZIP-fil.
2. Pak filen ud. På Windows: højreklik på den, og vælg **Udpak alle**. På Mac: dobbeltklik på den.
3. Åbn den nye mappe, og dobbeltklik på `index.html`.

**Aldrig brugt GitHub før?** Så følg [guiden trin for trin](GUIDE.md). Den viser også, hvordan du bruger hver del, gemmer din fremgang og får den nyeste udgave.

Træneren bliver opdateret en gang imellem. Vil du beholde din fremgang, så tryk **Om** og **Gem fremgang som fil**, før du henter en ny udgave.

## Hvad kan den?

**Begge eksamener**
- Skriv dine eksamensdatoer, og få en plan dag for dag. Springer du en dag over, retter den sig selv.
- Sådan går du til eksamen: hvad du gør minut for minut, og sætninger, der redder dig, når du går i stå.
- Søg i det hele: spørgsmål, forfattere, begreber og kode.

**Kommunikation**
- Prøv en hel eksamen: træk et spørgsmål, forbered dig, hold dit oplæg, og svar på eksaminators spørgsmål ét ad gangen. Vælg fuld længde, kort eller lyn.
- Øv dagens spørgsmål på 5 minutter. Det, du ikke kunne, kommer igen.
- Øv med en ven, der bruger eksaminatorkortet på sin telefon.
- Se et godt svar på hvert af de 27 spørgsmål i en kort udgave (4-5 minutter) og en lang (6-8 minutter), og lær det uden tekst i fem trin.
- Træn 139 opfølgende spørgsmål, som en eksaminator kunne stille. 58 af dem forbinder to forfattere og siger, hvorfor det er interessant.
- Kolde starter: træk et spørgsmål, og kom i gang på 20 sekunder.
- Se kurset i ét skema: hvad hver teori siger om at tale sammen i samme rum, gennem medier, i netværk og med maskiner.
- Se hele kurset på ét kort: Tryk på en teori, og se, hvem den hænger sammen med.
- Print huskeark: én side pr. spørgsmål, eller hele kurset på ét ark.
- Lær forfatterne at kende: hvem de var, hvad de svarede på, og hvor du kan læse mere. Alle har kilder.
- Se kilden til hvert svar: korte citater med sidetal, og hvor godt svaret er tjekket. 18 af de 27 er tjekket mod selve teksten, helt eller delvist. 9 er kun tjekket mod forelæsningen, og det står der.
- Træn begreberne ti ad gangen. De svære kommer oftere.
- Brug teorierne på 81 situationer fra i dag, fx AI, feeds og gruppechats, med forslag til svar.
- Sammenlign to teorier.

**Datalogi**
- Opgaver, der aldrig slipper op: tallene og navnene er nye hver gang, og facit kommer med en forklaring og en variabeltabel.
- De 14 opgavetyper fra eksamen i januar 2026, med nye opgaver og en tjekliste med point.
- Fem prøveeksamener med tema og 14 opgaver over årets pensum, med tjekliste til hvert svar.
- Nye prøveeksamener med 14 opgaver og 100 point. Lav så mange, du vil, på skærm eller papir. Giv koden til en ven, så får I den samme prøve.
- 111 begreber med eksempel og den typiske fejl, og 24 par, der er lette at blande sammen.
- Huskeark på fem sider: kode, du skal kunne skrive, forskelle, begreber og en opskrift på hver opgavetype.
- Ti kodemønstre, du lærer med mindre og mindre støtte, til du kan skrive dem alene.
- Skriv kode uden hjælp, og prøv bagefter, om den virker.
- Find fejlen, kodepuslespil, forklar med ord, og opgaveark til print.

## Er det sikkert?

Ja, og du kan selv tjekke det. Al koden ligger åbent her, og øverst på siden kan du se, hvem der har lagt den op. Siden sender ingenting nogen steder hen og henter intet udefra. Mikrofonen bruges kun, hvis du selv trykker på "Optag mig", og optagelsen forlader ikke din browser. Den eneste undtagelse er, hvis du selv vælger at øve med AI. Der står altid, hvad der bliver sendt hvorhen.

## Vigtigt

Det her er ikke lavet eller godkendt af universitetet, og prøverne er ikke officielle eksamenssæt. Teksterne er skrevet med egne ord og kan indeholde fejl. Pensum og din underviser har altid ret.

Har du fundet en fejl? Skriv den under **Issues**.

## Ekstra: øv med AI

Alt ovenfor virker uden AI. Når du er klar til mere, kan du under **Om** vælge **Øv med AI**:

- **Mundtligt på dansk:** en AI er eksaminator, hører dit oplæg og stiller spørgsmål til det, du sagde.
- **Skriftligt:** en AI retter dine svar i Datalogi efter pointlisten.

Brug din egen ChatGPT eller Claude (ingen opsætning), eller en gratis AI på din egen computer. Se [avanceret/LÆS-MIG.md](avanceret/LÆS-MIG.md).

## For nysgerrige

Ren HTML, CSS og JavaScript uden pakker. Spørgsmålene ligger i `data/`, og opgaverne laves i `js/generatorer.js` og `js/eksamenstyper.js`. Tjek dem alle med `node test/test.mjs`.
