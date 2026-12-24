// Plan dag for dag frem til eksamen, og hvad man gør på selve dagen
(() => {
  const { esc, main, rute, data, dageTil, idag, DAG } = App;
  const Q = window.KOMM;
  const dagnavn = (t) => new Date(t).toLocaleDateString('da-DK', { weekday: 'long', day: 'numeric', month: 'long' });
  const a = (u, t) => `<a href="#${u}">${esc(t)}</a>`;

  // Planen bliver regnet ud hver gang ud fra det, man allerede har lavet. En sprunget dag gør ikke noget.
  App.lavPlan = (forslag) => {
    const nk = forslag ? 18 : dageTil(data().datoer.komm), nd = forslag ? 20 : dageTil(data().datoer.dat);
    const sidste = Math.max(nk ?? -1, nd ?? -1), dage = [];
    if (sidste < 0) return dage;
    const nye = Q.filter((q) => !data().komm[q.n]).map((q) => q.n);
    const nyDage = nk > 0 ? App.nyDage(nk) : 0, pr = nyDage ? Math.max(2, Math.ceil(nye.length / nyDage)) : 0;
    const emner = App.datStyrke().filter((x) => x.st !== 'sikker').sort((x, y) => (y.st === 'igen') - (x.st === 'igen'));
    const proever = [...window.PROEVER_TEMA, ...window.PROEVER].filter((p) => !(data().proever[p.id] || {}).slut);
    // En prøve hver tredje dag, men altid mindst én dag før eksamen
    const proeveDage = []; for (let i = nd - 2; i > 0 && proeveDage.length < proever.length; i -= 3) proeveDage.unshift(i);
    let e = 0, p = 0;
    for (let i = 0; i <= sidste; i++) {
      const k = [], d = [];
      if (nk !== null && nk >= 0) {
        const om = nk - i;
        if (om === 0) k.push('<strong>Mundtlig eksamen.</strong> ' + a('/dagen', 'Sådan bruger du tiden'));
        else if (om > 0) {
          const n = nye.slice(i * pr, (i + 1) * pr);
          if (n.length) k.push('Nye spørgsmål: ' + n.map((x) => a('/komm/oev/' + x, x + '. ' + Q[x - 1].t)).join(', '));
          if (i > 0 || !n.length) k.push('Dem, appen sender tilbage til dig');
          if (om === 1) k.push(a('/komm/ark/oversigt', 'Alle 27 på ét ark') + ', og så fri om aftenen');
          else if (om <= 3) k.push(a('/komm/eksamen', 'En hel eksamen i fuld længde') + ' og ' + a('/komm/husk/kold', 'fem kolde starter'));
          else if (i % 3 === 2) k.push(a('/komm/eksamen', 'En kort eksamen, højt'));
        }
      }
      if (nd !== null && nd >= 0) {
        const om = nd - i;
        if (om === 0) d.push('<strong>Skriftlig eksamen.</strong> ' + a('/dagen', 'Sådan bruger du tiden'));
        else if (om === 1) d.push(a('/dat/huskeark', 'Læs huskearket') + ' og ' + a('/dat/log', 'dine egne fejl') + ', og så fri om aftenen');
        else if (om > 1) {
          if (proeveDage.includes(i)) { const x = proever[p++]; d.push(a('/dat/proeve/' + x.id, App.proeveNavn(x)) + ' på tid, og ret den bagefter'); }
          else if (emner.length) { const x = emner[e++ % emner.length], y = emner[e++ % emner.length]; d.push('Ti opgaver i ' + a('/dat/traen/' + x.id, x.navn) + (y !== x ? ' og ' + a('/dat/traen/' + y.id, y.navn) : '')); }
          else d.push(a('/dat/traen/blandet', 'Ti blandede opgaver'));
          if (i % 2) d.push(a('/dat/moenstre', 'Ét kodemønster uden støtte'));
        }
      }
      dage.push({ i, dato: idag() + i * DAG + 12 * 36e5, k, d });
    }
    return dage;
  };

  rute(/^\/plan$/, () => {
    const egne = App.lavPlan(), uden = !egne.length, p = uden ? App.lavPlan(true) : egne, dag = (x) => (uden ? 'Dag ' + (x.i + 1) : dagnavn(x.dato).replace(/^./, (c) => c.toUpperCase()));
    const krop = (x) => [['Kommunikation', x.k], ['Datalogi', x.d]].filter((y) => y[1].length).map(([t, l]) => `<h3>${t}</h3><ul>${l.map((z) => `<li>${z}</li>`).join('')}</ul>`).join('') || '<p>Fri.</p>';
    main().innerHTML = `<p class="tilbage"><a href="#/">I dag</a></p><h1>Din plan</h1><p class="under">${uden ? 'Et forslag på tre uger. Kender du dine eksamensdatoer, passer planen sig selv til dem.' : 'Planen passer sig selv til. Springer du en dag over, bliver resten fordelt på de dage, der er tilbage.'}</p>
      ${uden ? '<p><a class="knap to" href="#/">Sæt datoer på forsiden</a></p>' : ''}
      <section class="spkort"><p class="mrk">${uden ? 'Dag 1' : 'I dag, ' + dagnavn(p[0].dato)}</p>${krop(p[0])}</section>
      ${p.slice(1).map((x) => `<details><summary>${dag(x)}</summary>${krop(x)}</details>`).join('')}
      <p class="raekke"><a class="knap to" href="#/dagen">På selve dagen</a></p>`;
  });

  rute(/^\/dagen$/, () => {
    const tid = (l) => `<ol class="tider">${l.map(([t, b]) => `<li><b>${t}</b><span>${b}</span></li>`).join('')}</ol>`;
    main().innerHTML = `<h1>På selve dagen</h1><p class="under">Det mest nervepirrende er ikke at vide, hvad man skal gøre med tiden. Her er et forslag.</p>
      <p class="raekke"><a href="#" id="tk">Mundtlig</a> <a href="#" id="td">Skriftlig</a></p>
      <h2 id="m">Mundtlig: Kommunikation</h2><p>Du trækker ét spørgsmål og har 30 minutter til at forberede dig. Papir og noget at skrive med ligger i lokalet. Du må ikke have andet med ind.</p>
      <h3>De 30 minutter</h3>${tid([['0-2', 'Læs spørgsmålet to gange. Står der, at du skal sammenligne eller analysere? Så sæt en ring om det.'], ['2-9', 'Tøm hovedet. Skriv alle begreber, du kan huske om teorien, uden at sortere.'], ['9-18', 'Lav en disposition på fem linjer: åbning, begreber, eksempel, en anden teori, kritik.'], ['18-26', 'Sig hele oplægget stille for dig selv, én gang. Ret dér, hvor du gik i stå.'], ['26-30', 'Skriv din første sætning helt ud. Skriv også to spørgsmål, de nok stiller.']])}
      <h3>De 10 minutter</h3>${tid([['1', 'Hvem, hvornår, og hvad undrede forfatteren sig over?'], ['4', 'Begreberne med dine egne ord, i en rækkefølge, der giver mening.'], ['2', 'Ét eksempel, der viser begreberne i brug.'], ['2', 'En anden teori: Hvad er ens, og hvor skilles de?'], ['1', 'Hvad er teorien svag til? Slut med din egen vurdering.']])}
      <h3>Hvad de lytter efter</h3><p>Det her er KU's egne mål for faget, sagt med vores ord:</p>
      <ul><li>Du kan forklare og sammenligne centrale teorier om kommunikation mellem mennesker, og mellem mennesker og maskiner.</li><li>Du kan sige, hvad der er ens og forskelligt ved samtale i samme rum og gennem teknologi, og ved person-, masse- og netværkskommunikation. Øv det med <a href="#/komm/skema">kurset i ét skema</a>.</li><li>Du kan bruge en teori på en konkret situation og vurdere, om den passer bedre end en anden. Øv det med <a href="#/komm/situation">en fri situation</a>.</li><li>Du kan sige det mundtligt, så det hænger sammen.</li></ul>
      <h3>Sætninger, der redder dig</h3>
      <ul><li><b>Du går i stå:</b> "Lad mig lige samle det. Det vigtigste begreb her er ..."</li><li><b>Du forstår ikke spørgsmålet:</b> "Mener du, hvordan teorien forklarer det, eller hvad jeg selv synes?"</li><li><b>Du ved det ikke:</b> "Det er jeg ikke sikker på. Men ud fra teorien ville jeg tro, at ..."</li><li><b>Du sagde noget forkert:</b> "Det vil jeg gerne rette. Det er ikke ..., det er ..."</li><li><b>Du vil hen til noget, du kan:</b> "Det minder om ..., som siger ..."</li></ul>
      <p>Man må gerne tænke i stilhed et øjeblik. Spørgsmålene er der for, at du kan vise mere.</p>
      <p><a href="#/komm/husk/kold">Øv kolde starter</a>, så den første sætning kommer af sig selv.</p>
      <h2 id="s">Skriftlig: Datalogi</h2><p>Tre timer, ingen hjælpemidler, og du kan ikke køre koden. I januar 2026 var der 14 opgaver og 100 point, og svarene blev skrevet på en computer.</p>
      ${tid([['0-5', 'Læs alle opgaver. Sæt et mærke ved dem, du er sikker på.'], ['5-150', 'Brug cirka halvandet minut pr. point: 7-8 minutter på 5 point og 15 minutter på 10 point. Tag de sikre først.'], ['150-170', 'Gå tilbage til dem, du sprang over. Skriv altid noget: strategien med ord kan også give point.'], ['170-180', 'Læs din kode, som om du var computeren. Parenteser, return, i < length, === og anførselstegn.']])}
      <ul><li><b>Spørger de "hvorfor"?</b> Så er outputtet kun en del af svaret. Nævn typerne og rækkefølgen.</li><li><b>Kan du ikke skrive koden?</b> Skriv trinnene på dansk først, og oversæt én linje ad gangen.</li><li><b>Er du i tvivl om en løkke?</b> Lav en tabel med i og de andre variabler.</li></ul>
      <p><a href="#/dat/huskeark">Huskearket</a> har en opskrift på hver af de 14 opgavetyper.</p>
      <h2>Dagen før</h2><p>Find din tid, dit lokale og reglerne for, hvad du må have med, på KUnet. Pak tasken. Stop om aftenen: Søvn hjælper mere end et ekstra kapitel.</p>
      <p class="dus">Formen er fra KU's kursusbeskrivelser for 2026/27. Minuttallene er vores forslag og ikke et krav. Rådene om dialogen bygger på <a href="https://studypedia.au.dk/en/oral-presentation-and-exam/the-oral-exam" target="_blank" rel="noopener">Aarhus Universitets råd om mundtlig eksamen</a>.</p>`;
    const til = (k, m) => { document.getElementById(k).onclick = (e) => { e.preventDefault(); document.getElementById(m).scrollIntoView(); }; };
    til('tk', 'm'); til('td', 's');
  });
})();
