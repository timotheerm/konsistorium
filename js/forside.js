// Forside, indstillinger og om
(() => {
  const { esc, $, main, rute, data, gem, dageTil, idag, besked } = App;
  const dagTekst = (n) => (n === null ? '' : n > 1 ? `om ${n} dage` : n === 1 ? 'i morgen' : n === 0 ? 'i dag' : 'overstået');
  rute(/^\/$/, () => {
    const k = App.kommDagens(), d = data().datoer, lavet = data().dage[idag()] || 0, ny = !Object.keys(data().dage).length;
    const svag = App.datStyrke().filter((x) => x.st === 'igen')[0];
    const seneste = Math.max(0, ...Object.values(data().proever).map((p) => p.slut || 0));
    const nk = dageTil(d.komm), nd = dageTil(d.dat);
    main().innerHTML = `<h1>${ny ? 'Træn til begge eksamener' : 'I dag'}</h1>
      <p class="under">${ny ? 'Gratis, uden login. Vælg et fag, og gå i gang.' : lavet ? `Du har lavet ${lavet} ${lavet === 1 ? 'øvelse' : 'øvelser'} i dag.` : 'Et kvarter i dag er bedre end tre timer på søndag.'}</p>
      <div class="fag">
        <section><p class="mrk">Mundtlig${nk !== null ? ' · ' + dagTekst(nk) : ''}</p><h2><a href="#/komm">Kommunikation</a></h2>
          <p>${k.alle.length ? `${k.alle.length} spørgsmål til i dag.` : 'Dagens spørgsmål er klaret.'}</p>
          <a class="knap stor" href="${k.alle.length ? '#/komm/oev/' + k.alle[0] : '#/komm/begreber'}">${k.alle.length ? 'Øv et spørgsmål' : 'Øv ti begreber'}</a>
          <a class="link" href="#/komm/eksamen">Prøv en hel eksamen</a></section>
        <section><p class="mrk">Skriftlig${nd !== null ? ' · ' + dagTekst(nd) : ''}</p><h2><a href="#/dat">Datalogi</a></h2>
          <p>${svag ? `Svagest lige nu: ${esc(svag.navn)}.` : ny ? 'Læs, forklar og skriv kode uden hjælp.' : 'Tag ti opgaver, eller print en prøve.'}</p>
          <a class="knap stor" href="#/dat/traen/${svag ? svag.id : 'blandet'}">${svag ? 'Øv ' + esc(svag.navn) : 'Træn nu'}</a>
          <a class="link" href="#/dat/proever">${seneste && Date.now() - seneste < 4 * App.DAG ? 'Prøveeksamener' : 'Tag en prøveeksamen'}</a></section>
      </div>
      <h2>Hvornår er dine eksamener?</h2><p class="dus">Så passer antallet af spørgsmål pr. dag til den tid, du har. Du finder datoerne på KUnet.</p>
      <div class="par"><label>Kommunikation<input type="date" id="dk" value="${esc(d.komm)}"></label><label>Datalogi<input type="date" id="dd" value="${esc(d.dat)}"></label></div>
      <p class="raekke"><a class="knap${nk > 0 || nd > 0 ? '' : ' to'}" href="#/plan">${nk > 0 || nd > 0 ? 'Se din plan dag for dag' : 'Se en plan på tre uger'}</a> <a class="knap to" href="#/dagen">Sådan går du til eksamen</a></p>
      <h2>Sådan får du mest ud af det</h2>
      <ol class="raad"><li><b>Svar, før du kigger.</b> Det er selve forsøget på at huske, der virker, også når det går galt.</li><li><b>Lidt hver dag.</b> Appen sender det tilbage, du ikke kunne.</li><li><b>Øv som på dagen.</b> Tal højt til Kommunikation. Skriv kode uden at køre den til Datalogi.</li></ol>
      ${ny ? '' : '<h2>Skifter du telefon, PC eller browser?</h2><p class="dus">Din fremgang ligger kun i den browser, du bruger nu. <a href="#/om">Gem den som en fil</a>, og hent filen det nye sted.</p>'}`;
    const saet = (f) => (e) => { d[f] = e.target.value; gem(); App.vis(); besked('Gemt'); };
    $('#dk').onchange = saet('komm'); $('#dd').onchange = saet('dat');
  });

  rute(/^\/om$/, () => {
    main().innerHTML = `<h1>Om og indstillinger</h1>
      <h2>Hvad er det her?</h2><p>Et gratis træningsværktøj fra Konsistorium til de to eksamener på første semester: Grundlæggende kommunikationsteori og Grundlæggende datalogi. Det er ikke lavet eller godkendt af universitetet.</p>
      <p>Er du i tvivl, om den er ægte? Koden ligger åbent på GitHub, hvor alle kan læse den og se, hvem der har lagt den op.</p>
      <p>Teksterne er skrevet med egne ord og kan indeholde fejl. Pensum og din underviser har altid ret. Finder du en fejl, så skriv den under Issues på GitHub.</p>
      <h2>Vil du have mere?</h2><p><a href="#/ai">Øv med AI</a>: Hold den mundtlige eksamen på dansk med en AI som eksaminator, eller få dine svar i Datalogi rettet. Det er et ekstra lag. Resten af appen klarer sig uden.</p>
      <h2>Dine data</h2><p>Alt, hvad du skriver, bliver i din browser. Der er ingen konto, ingen cookies og ingen statistik. Kun hvis du selv vælger at øve med AI, kan noget blive sendt videre, og det står der tydeligt. Sletter du browserens data, forsvinder din fremgang.</p>
      ${App.kanGemme() ? '' : '<p class="advar">Din browser gemmer ikke lige nu. Det sker ofte i et privat vindue. Alt virker, men din fremgang forsvinder, når du lukker.</p>'}
      <p class="raekke"><button class="knap to" id="ud">Gem fremgang som fil</button><label class="knap to" for="ind">Hent fremgang fra fil</label><input type="file" id="ind" accept="application/json" class="skjult"><button class="link" id="nul">Slet alt</button></p>
      <p class="dus">Brug filen, når du skifter enhed eller browser, eller når du henter en ny udgave. Filen erstatter det, der ligger i forvejen.</p>
      <h2>Få den nyeste udgave</h2><p>Træneren bliver opdateret en gang imellem. Har du hentet den som ZIP, så gør sådan:</p>
      <ol><li>Tryk <b>Gem fremgang som fil</b> her på siden.</li><li><a href="https://github.com/timotheerm/konsistorium/archive/refs/heads/main.zip">Hent den nye ZIP</a>, pak den ud, og åbn <code>index.html</code> i den nye mappe.</li><li>Er din fremgang der ikke, så tryk <b>Hent fremgang fra fil</b> under Om, og vælg filen.</li></ol>
      <p><a href="https://github.com/timotheerm/konsistorium/blob/main/GUIDE.md" target="_blank" rel="noopener">Hele guiden, trin for trin</a></p>
      <h2>Brug den uden internet</h2><p>Har du hentet mappen, virker den uden internet. Der skal ikke installeres noget.</p>`;
    $('#ud').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data())], { type: 'application/json' })); a.download = 'eksamenstraener-fremgang.json'; a.click(); };
    $('#ind').onchange = async (e) => { try { App.udskift(JSON.parse(await e.target.files[0].text())); besked('Fremgangen er hentet'); } catch (f) { besked('Filen kunne ikke læses'); } };
    $('#nul').onclick = (e) => { if (e.target.dataset.ja) { App.nulstil(); besked('Alt er slettet'); App.vis(); } else { e.target.dataset.ja = 1; e.target.textContent = 'Tryk igen for at slette al fremgang'; } };
  });
  App.start();
})();
