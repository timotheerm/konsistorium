# Øv med AI

Det her er ekstra. Du får det meste ud af træneren uden.

## Vej 1: Din egen ChatGPT eller Claude (0 minutters opsætning)

1. Åbn træneren, og vælg **Om** og så **Øv med AI**.
2. Træk et spørgsmål, og tryk **Kopiér eksaminatoren**.
3. Sæt teksten ind i en ny chat, send den, og slå stemmen til i den samme chat.
4. Hold dit oplæg på dansk. Sig "jeg er færdig", når du vil have spørgsmål.

Både ChatGPT og Claude har stemme på gratis konti, men med en grænse for, hvor meget du kan bruge. Dansk er i beta hos Claude. Træneren ser aldrig din konto eller din adgangskode. Du bruger bare deres egen app.

I Datalogi kopierer du på samme måde dine svar over, får dem rettet, og sætter rettelsen ind igen. Så henter træneren pointene.

## Vej 2: En AI på din egen computer (cirka 15 minutter)

Gratis og uden konto. Dine svar bliver på din computer.

1. **Hent Node.js** på [nodejs.org](https://nodejs.org) (den version, der hedder LTS).
2. **Hent Ollama** på [ollama.com](https://ollama.com/download), og start det.
3. **Hent en model.** Åbn Terminal (Mac) eller PowerShell (Windows), og skriv den linje, der passer til din computers hukommelse:

   | RAM | Skriv | Fylder cirka |
   |---|---|---|
   | 8 GB | `ollama pull gemma4:e2b` | 5-8 GB |
   | 16 GB | `ollama pull gemma4:12b` | 8 GB |
   | 32 GB | `ollama pull gemma4:26b` | 16-19 GB |

   En større model skriver bedre dansk og retter mere præcist. Er den for langsom, så tag en mindre.
4. **Start træneren.** Dobbeltklik på `Start-Windows.bat` eller `Start-Mac.command` her i mappen. Browseren åbner selv.

Bruger du LM Studio eller llama.cpp i forvejen, finder træneren også dem. I LM Studio skal du slå den lokale server til.

**Advarer computeren dig?** Det gør den ved alle filer, der er hentet fra nettet og kan starte noget. Læs filen i et tekstprogram først. Den er på få linjer. Du kan også åbne en terminal i mappen og skrive `node avanceret/start.mjs`.

**Mikrofon:** Brug Chrome eller Edge. De laver din tale om til tekst med deres egen tjeneste, så *lyden* kan blive sendt til Google eller Microsoft. Teksten går kun til din lokale AI. Vil du undgå det, så skriv dine svar.

**Stemmen lyder forkert eller mangler?** Hent en dansk stemme i din computers indstillinger under tale eller oplæsning. Edge har ofte de bedste.

**Din fremgang** ligger ét sted for hver adresse. Brug **Gem fremgang som fil** og **Hent fremgang fra fil** under Om, hvis du vil have den med over.

## Vej 3: Claude Code eller Codex

Har du allerede et af dem, så åbn mappen i programmet, og skriv for eksempel: *Jeg vil øve spørgsmål 7*, eller *Giv mig opgavetype 12, og ret mit svar*. Bed den først læse `AGENTS.md`, for der ligger reglerne.

## Godt at vide

En AI kan tage fejl og rose for meget. Er I uenige, så har pensum ret. Brug den kun til at øve, aldrig til selve eksamen.
