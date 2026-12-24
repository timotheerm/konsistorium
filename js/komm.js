// Kommunikation: mundtlig eksamen
(() => {
  const { esc, $, $$, main, rute, gaa, ur, data, gem, planlaeg, bland, idag, DAG, besked } = App;
  const Q = window.KOMM, find = (n) => Q[n - 1];
  const tilf = (l) => l[Math.floor(Math.random() * l.length)];

  const status = (n) => {
    const k = data().komm[n];
    if (!k) return ['ny', 'Ikke øvet'];
    if (k.naeste <= idag()) return ['igen', 'Øv igen i dag'];
    return k.niv >= 3 ? ['sikker', 'Sikker'] : ['paavej', 'På vej'];
  };
  // Spørgsmål til i dag: først dem, der skal gentages, så nye. Antallet af nye passer til eksamensdatoen.
  function dagens() {
    const igen = Q.filter((q) => status(q.n)[0] === 'igen').map((q) => q.n);
    const nye = Q.filter((q) => !data().komm[q.n]).map((q) => q.n);
    const dage = App.dageTil(data().datoer.komm);
    const lavetNye = Object.values(data().komm).filter((k) => k.set === 1 && k.sidst >= idag()).length;
    const pr = dage && dage > 0 ? Math.max(2, Math.ceil((nye.length + lavetNye) / App.nyDage(dage))) : 3;
    const antal = Math.max(0, pr - lavetNye);
    return { igen, nye: nye.slice(0, antal), alle: [...igen, ...nye.slice(0, antal)] };
  }
  App.kommDagens = dagens;

  // Trækker helst et spørgsmål, man ikke har øvet for nylig
  function traek() {
    const svage = Q.filter((q) => ['ny', 'igen'].includes(status(q.n)[0]));
    return tilf(svage.length && Math.random() < 0.8 ? svage : Q).n;
  }
  const kravTekst = (q) => q.krav === 'skal'
    ? '<p class="krav"><strong>Skal</strong> med: eksempel, analyse eller sammenligning er et krav i dette spørgsmål, så giv det god plads.</p>'
    : '<p class="krav dus"><strong>Kan</strong> med: resten er dit eget valg, men et eksempel og et perspektiv løfter altid svaret.</p>';
  const kort = (q) => `<article class="spkort"><p class="mrk">Spørgsmål ${q.n} · ${esc(q.hvem)}</p><h2>${esc(q.t)}</h2><p>${esc(q.opg)}</p>${kravTekst(q)}</article>`;
  const punkter = (l) => `<ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  // ---------- Forside for Kommunikation ----------
  rute(/^\/komm$/, () => {
    const d = dagens(), sikre = Q.filter((q) => status(q.n)[0] === 'sikker').length, oevet = Object.keys(data().komm).length;
    const temaer = [...new Set(Q.map((q) => q.tema))], sti = d.alle[0] || (Q.find((q) => status(q.n)[0] !== 'sikker') || Q[0]).n;
    main().innerHTML = `
      <h1>Kommunikation</h1>
      <p class="under">Mundtlig eksamen. Du trækker ét af 27 spørgsmål, forbereder dig i 30 minutter uden hjælpemidler, taler i op til 10 og svarer på spørgsmål i op til 15.</p>
      <div class="handling">
        ${d.alle.length
          ? `<a class="knap stor" href="#/komm/oev/${d.alle[0]}">Øv dagens spørgsmål <small>${d.alle.length} tilbage i dag, ca. 5 min. pr. styk</small></a>`
          : `<a class="knap stor" href="#/komm/oev/${traek()}">Øv ét til <small>Du er færdig med dagens spørgsmål</small></a>`}
        <a class="knap stor to" href="#/komm/eksamen">Prøv en hel eksamen <small>Træk et spørgsmål. Kort eller i fuld længde</small></a>
      </div>
      <h2>Dine 27 spørgsmål</h2>
      <div class="fliser">${Q.map((q) => { const [s, txt] = status(q.n); return `<a class="${s}" href="#/komm/${q.n}" title="${esc(q.t)}" aria-label="${q.n}. ${esc(q.t)}: ${txt}">${q.n}</a>`; }).join('')}</div>
      <p class="fliseforkl"><span class="sikker">Sikker</span><span class="paavej">På vej</span><span class="igen">Øv igen i dag</span><span class="ny">Ikke øvet</span></p>
      <h2>Fra nul til klar: ${esc(find(sti).t.toLowerCase())}</h2>
      <p class="dus">${oevet ? 'Spørgsmål ' + sti + ' er det næste, du bør tage.' : 'Ny her? Begynd med spørgsmål ' + sti + '.'} Samme fire skridt virker til alle 27.</p>
      <ol class="sti"><li><a href="#/komm/svar/${sti}"><b>Forstå</b>Læs et godt svar</a></li><li><a href="#/komm/husk/${sti}"><b>Husk</b>Lær det trin for trin</a></li><li><a href="#/komm/oev/${sti}"><b>Prøv dig selv</b>Skriv alt ned uden at kigge</a></li><li><a href="#/komm/eksamen/${sti}"><b>Sig det højt</b>Oplæg og spørgsmål som til eksamen</a></li></ol>
      <h2>Flere måder at øve på</h2>
      <details class="gruppe"><summary>Forstå det <small>Svar, forfattere, kort og kilder</small></summary><div class="smaa">
        <a href="#/komm/svar"><b>Gode svar</b>Et fuldt eksempelsvar til hvert spørgsmål</a>
        <a href="#/komm/skema"><b>Kurset i ét skema</b>Samme rum eller gennem et medie? Hver teoris svar</a>
        <a href="#/komm/kort"><b>Kort over kurset</b>Hvordan forfatterne hænger sammen</a>
        <a href="#/komm/forfattere"><b>Forfatterne</b>Hvem de var, og hvorfor de skrev det</a>
        <a href="#/komm/nutid"><b>Teorien i dag</b>Hvad ville forfatteren sige om AI, feeds og gruppechats?</a>
        <a href="#/komm/kilder"><b>Kilder og citater</b>Korte citater med sidetal, og hvor godt svarene er tjekket</a>
      </div>
      </details><details class="gruppe"><summary>Husk det <small>Uden tekst, kolde starter og begreber</small></summary><div class="smaa">
        <a href="#/komm/husk"><b>Uden tekst</b>Lær svarene trin for trin, til du ikke har brug for dem</a>
        <a href="#/komm/husk/kold"><b>Kolde starter</b>Træk et spørgsmål, og kom i gang på 20 sekunder</a>
        <a href="#/komm/begreber"><b>Begreber</b>${App.begrebStatus().kan} af ${App.begrebStatus().alle} sidder. Ti ad gangen</a>
        <a href="#/komm/ark"><b>Huskeark</b>Én side pr. spørgsmål, klar til print</a>
      </div>
      </details><details class="gruppe"><summary>Øv samtalen <small>Alene eller med en ven</small></summary><div class="smaa">
        <a href="#/komm/spg"><b>Eksaminator spørger videre</b>Forbindelser, modstand og hvad nu hvis</a>
        <a href="#/komm/sammenlign"><b>Sammenlign to</b>Find forskellen på to teorier</a>
        <a href="#/komm/situation"><b>Fri situation</b>Vælg selv teorien, og tal i to minutter</a>
        <a href="#/komm/ven"><b>Øv med en ven</b>Den ene er eksaminator på sin egen telefon</a>
      </div>
      </details>
      <h2>Spørgsmålene efter tema</h2>
      <p class="dus">${oevet} af 27 øvet, ${sikre} sikre.</p>
      ${temaer.map((t) => `<h3>${esc(t)}</h3><ul class="liste">${Q.filter((q) => q.tema === t).map((q) => {
        const [s, txt] = status(q.n);
        return `<li><a href="#/komm/${q.n}"><span class="nr">${q.n}</span><span class="navn">${esc(q.t)}<small>${esc(q.hvem)}</small></span><span class="st ${s}">${txt}</span></a></li>`;
      }).join('')}</ul>`).join('')}`;
  });

  // ---------- Ét spørgsmål: læs og hør dig selv ----------
  rute(/^\/komm\/(\d+)$/, (n) => {
    const q = find(+n); if (!q) return gaa('/komm');
    main().innerHTML = `
      <p class="tilbage"><a href="#/komm">Alle spørgsmål</a></p>
      <h1>${q.n}. ${esc(q.t)}</h1>
      <p class="under">${App.forfattereTil(q.n).map((f) => `<a href="#/komm/forfatter/${f.id}">${esc(f.navn)}</a>`).join(', ') || esc(q.hvem)}</p>
      <p>${esc(q.opg)}</p>${kravTekst(q)}
      <div class="handling smal">
        <a class="knap" href="#/komm/oev/${q.n}">Øv det nu</a>
        <a class="knap to" href="#/komm/eksamen/${q.n}">Hel eksamen med dette</a>
      </div>
      <p class="raekke"><a href="#/komm/svar/${q.n}">Se et godt svar</a> <a href="#/komm/husk/${q.n}">Lær det uden tekst</a> <a href="#/komm/ark/${q.n}">Huskeark</a></p>
      <p class="tip"><strong>Teorien i én sætning:</strong> ${esc(window.KOMM_NUTID[q.n].k)}</p>
      <h2>1. Inventar</h2>
      <p class="dus">Sig hvert begreb højt med egne ord, før du åbner det.</p>
      <div class="begreber">${q.inv.map(([b, f]) => `<details><summary>${esc(b)}</summary><p>${esc(f)}</p></details>`).join('')}</div>
      <p><button class="link" id="aabn">Åbn alle</button> <a class="link" href="#/komm/begreber/${q.n}">Øv begreberne</a></p>
      <h2>2. Eksempler</h2><p class="dus">Find gerne dine egne. De er lettere at huske og viser, at du har forstået teorien.</p>${punkter(q.eks)}
      <label class="eget">Dit eget eksempel<textarea id="eget" rows="2" placeholder="Fra din egen uge. Det kommer med på dit huskeark.">${esc((data().egne || {})[q.n] || '')}</textarea></label>
      <h3>Teorien i dag</h3><p class="dus">Sig først selv, hvad teorien ville sige. Åbn så.</p><div class="begreber">${App.nutidHtml(q.n)}</div>
      <h2>3. Perspektiv</h2>${punkter(q.per)}
      <h3>Andre, du kan nævne</h3><ul class="naevn">${App.naevn(q.n).map((x) => `<li><a href="#/komm/${x.m}">${esc(x.k[0])}</a>, <b>${esc(x.k[1])}</b>: ${esc(x.k[2])}. <small>${x.slags}</small></li>`).join('')}${App.stoetteTil(q.n).map((x) => `<li>${esc(x[0])}, <b>${esc(x[2])}</b>: ${esc(x[3])}</li>`).join('')}</ul>
      <p><a href="#/komm/kort/${q.n}">Se teorien på kortet over kurset</a></p>
      <h2>Hvor er teorien svag?</h2>${punkter(q.kritik)}
      <details class="blok"><summary>Forslag til disposition</summary><p class="dus">Lav din egen først. Til eksamen har du kun hukommelsen.</p><ol>${q.disp.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></details>
      <h2>Det kan eksaminator spørge om</h2><p class="dus">Svar højt, før du åbner. <a href="#/komm/spg/${q.n}">Øv dem fem ad gangen</a></p>
      <h3>Om teorien</h3><div class="begreber">${App.spoergsmaal(q.n).filter((x) => x.slags !== 'f').map(App.spgHtml).join('')}</div>
      <h3>Forbind den til en anden</h3><div class="begreber">${App.spoergsmaal(q.n).filter((x) => x.slags === 'f').map(App.spgHtml).join('')}</div>
      <p class="advar"><strong>Typisk fejl:</strong> ${esc(q.faelde)}</p>
      <h2>Kilder og citater</h2>${App.kilderHtml(q.n)}
      <p class="raekke"><a class="knap to" href="#/komm/${q.n}/eksaminator">Eksaminatorkort til en ven</a> <a class="knap to" href="#/ai/mundtlig/${q.n}">Tal med en AI som eksaminator</a></p>
      <p class="raekke spred">${q.n > 1 ? `<a href="#/komm/${q.n - 1}">Forrige spørgsmål</a>` : '<span></span>'}${q.n < 27 ? `<a href="#/komm/${q.n + 1}">Næste spørgsmål</a>` : ''}</p>`;
    $('#eget').onchange = (e) => { const d = data(); d.egne = d.egne || {}; d.egne[q.n] = e.target.value.trim(); gem(); besked('Gemt'); };
    $('#aabn').onclick = (e) => { const d = $$('.begreber')[0].querySelectorAll('details'), luk = d[0].open; d.forEach((x) => { x.open = !luk; }); e.target.textContent = luk ? 'Åbn alle' : 'Luk alle'; };
  });

  // ---------- Øv ét spørgsmål: blankt papir i 3 minutter, og så tjek ----------
  rute(/^\/komm\/oev\/(\d+)$/, (n) => {
    const q = find(+n); if (!q) return gaa('/komm');
    main().innerHTML = `
      <p class="tilbage"><a href="#/komm">Kommunikation</a></p>
      <h1 class="lille">Øv fra hukommelsen</h1>${kort(q)}
      <div class="midt"><p>Tag et blankt papir. Skriv alt, du kan huske: begreber, et eksempel og en anden teori. Sig det gerne højt.</p>
      <p class="ur" id="ur">3:00</p>
      <button class="knap" id="start">Start 3 minutter</button> <button class="link" id="spring">Jeg er klar til at tjekke</button></div>
      <details class="blok"><summary>Skriv på skærmen i stedet</summary><p class="dus">Appen leder efter begreberne i din tekst og sætter kryds for dig. Den kan kun se ordene, ikke om forklaringen er rigtig. Det må du selv afgøre.</p><label class="skjult" for="fri">Skriv alt, du kan huske</label><textarea id="fri" rows="8" placeholder="Skriv alt, du kan huske"></textarea></details>`;
    let u;
    $('#start').onclick = (e) => { e.target.remove(); u = ur($('#ur'), 180, tjek); };
    $('#spring').onclick = tjek;
    function tjek() {
      if (u) u.stop();
      const tekst = $('#fri').value.trim(), set = tekst ? App.findBegreber(tekst, q) : null, x = (b) => (set && b ? ' checked' : '');
      main().innerHTML = `<p class="tilbage"><a href="#/komm">Kommunikation</a></p><h1 class="lille">Tjek dit papir</h1>${kort(q)}
        <h2>Hvad fik du med?</h2><p class="dus">Sæt kun kryds, hvis du kunne forklare det. Ikke bare hvis du genkender ordet.</p>
        ${set ? `<details class="blok"><summary>Din tekst</summary><p class="egentekst">${esc(tekst)}</p></details><p class="tip">Appen fandt ${set.inv.filter(Boolean).length} af ${q.inv.length} begreber${set.andre.length ? ' og ' + esc(set.andre.join(', ')) : ''}. Fjern krydset, hvis du kun nævnte ordet.</p>` : ''}
        <div class="kryds">${q.inv.map(([b, f], i) => `<label><input type="checkbox"${x(set && set.inv[i])}><span><b>${esc(b)}</b>${esc(f)}</span></label>`).join('')}
        <label><input type="checkbox"><span><b>Et konkret eksempel</b>Fx: ${esc(q.eks[0])}</span></label>
        <label><input type="checkbox"${x(set && set.andre.length)}><span><b>En anden teori</b>Fx: ${esc(q.per[0])}</span></label></div>
        <h2>Svar højt på ét spørgsmål</h2>
        <details class="blok"><summary>${esc((q.valgt = tilf(q.spg))[0])}</summary><p>${esc(q.valgt[1])}</p></details>
        <p class="advar"><strong>Typisk fejl:</strong> ${esc(q.faelde)}</p>
        <h2>Hvordan gik det?</h2>
        <div class="tre"><button class="knap to" data-s="fast">Gik i stå<small>Kommer igen i dag</small></button><button class="knap to" data-s="naesten">Næsten<small>Kommer i morgen</small></button><button class="knap to" data-s="sikker">Kunne det<small>Venter nogle dage</small></button></div>`;
      window.scrollTo(0, 0);
      $$('[data-s]').forEach((b) => { b.onclick = () => {
        const om = planlaeg(q.n, b.dataset.s), rest = dagens().alle.filter((x) => x !== q.n);
        main().innerHTML = `<h1>${om === 0 ? 'Den tager vi igen senere i dag' : om === 1 ? 'Du ser den igen i morgen' : `Du ser den igen om ${om} dage`}</h1>
          <p class="under">${om === 0 ? 'Det er helt normalt. Det er dér, man lærer noget.' : 'Det sidder bedre, når der går lidt tid imellem.'}</p>
          <div class="handling">${rest.length ? `<a class="knap stor" href="#/komm/oev/${rest[0]}">Næste spørgsmål <small>${rest.length} tilbage i dag</small></a>` : '<a class="knap stor" href="#/komm/situation">Prøv en ny situation <small>Du er færdig med dagens spørgsmål</small></a>'}
          <a class="knap stor to" href="#/komm/${q.n}">Læs om ${esc(q.t.toLowerCase())}</a></div>`;
      }; });
    }
  });

  // ---------- Hel eksamen ----------
  const LAENGDER = { fuld: [30, 10, 15, 'Fuld længde', '30 + 10 + 15 min.'], halv: [10, 5, 5, 'Kort', '10 + 5 + 5 min.'], lyn: [3, 3, 3, 'Lyn', '3 + 3 + 3 min.'] };
  const FAELLES = ['Kan du give et andet eksempel end det, du lige brugte?', 'Hvad ville en, der er uenig med teorien, sige?', 'Hvilken anden tekst fra pensum ligger tættest på, og hvor skilles de?', 'Forklar det centrale begreb, som om jeg aldrig havde hørt det før.', 'Hvad kan teorien ikke forklare?', 'Holder teorien stadig i dag? Hvorfor eller hvorfor ikke?'];
  function eksamen(n) {
    const fast = n ? +n : null; let L = 'halv', q;
    const trin = (i) => `<ol class="trin">${['Træk', 'Forbered', 'Oplæg', 'Samtale', 'Vurdering'].map((t, j) => `<li${j === i ? ' aria-current="step"' : ''}${j < i ? ' class="ok"' : ''}>${t}</li>`).join('')}</ol>`;
    function start() {
      main().innerHTML = `<p class="tilbage"><a href="#/komm">Kommunikation</a></p>${trin(0)}<h1>Prøv en hel eksamen</h1>
        <p class="under">Som på dagen: ${fast ? 'du har valgt spørgsmål ' + fast : 'du trækker et spørgsmål'}, forbereder dig uden noter, holder dit oplæg og svarer på spørgsmål.</p>
        <fieldset class="valg"><legend>Hvor lang tid har du?</legend>${Object.entries(LAENGDER).map(([k, v]) => `<label><input type="radio" name="l" value="${k}"${k === L ? ' checked' : ''}><span><b>${v[3]}</b>${v[4]}</span></label>`).join('')}</fieldset>
        <p class="dus">Hav papir og blyant klar. Tal højt, også når du er alene.</p>
        <button class="knap stor" id="traek">${fast ? 'Start' : 'Træk et spørgsmål'}</button>`;
      $('#traek').onclick = () => { L = $('input[name=l]:checked').value; q = find(fast || traek()); forbered(); };
    }
    function forbered() {
      const [f] = LAENGDER[L];
      main().innerHTML = `${trin(1)}<h1 class="lille">Forberedelse</h1>${kort(q)}
        <div class="midt"><p class="ur" id="ur"></p><p>Skriv en disposition i stikord på papir: begreber, eksempel, perspektiv. Ingen hjælpemidler.</p>
        <button class="knap" id="videre">Jeg er klar</button></div>`;
      window.scrollTo(0, 0);
      ur($('#ur'), f * 60, () => { besked('Tiden er gået. Gå i gang med oplægget'); oplaeg(); });
      $('#videre').onclick = oplaeg;
    }
    function oplaeg() {
      const kanOptage = !!(navigator.mediaDevices && window.MediaRecorder);
      main().innerHTML = `${trin(2)}<h1 class="lille">Dit oplæg</h1>${kort(q)}
        <div class="midt"><p class="ur" id="ur"></p><p>Tal frit ud fra dine stikord. Læs ikke op.</p>
        <button class="knap" id="videre">Jeg er færdig</button> ${kanOptage ? '<button class="knap to" id="optag">Optag mig</button>' : ''}
        <p class="dus" id="opt-note">${kanOptage ? 'Optagelsen bliver i din browser og forsvinder, når du lukker siden.' : ''}</p></div>`;
      window.scrollTo(0, 0);
      const u = ur($('#ur'), LAENGDER[L][1] * 60, () => { besked('Tiden er gået'); });
      let rec, strøm, bidder = [];
      const stopOptag = () => new Promise((ok) => { if (!rec || rec.state === 'inactive') return ok(null); rec.onstop = () => { strøm.getTracks().forEach((t) => t.stop()); ok(URL.createObjectURL(new Blob(bidder, { type: rec.mimeType }))); }; rec.stop(); });
      App.vedSkift(() => { stopOptag(); });
      if (kanOptage) $('#optag').onclick = async (e) => {
        const knap = e.target;
        try { strøm = await navigator.mediaDevices.getUserMedia({ audio: true }); rec = new MediaRecorder(strøm); rec.ondataavailable = (x) => bidder.push(x.data); rec.start(); knap.textContent = 'Optager'; knap.disabled = true; }
        catch (f) { const note = document.getElementById('opt-note'); if (note) note.textContent = 'Browseren gav ikke adgang til mikrofonen. Du kan godt fortsætte uden.'; }
      };
      $('#videre').onclick = async () => { const brugt = u.brugt(); u.stop(); samtale(await stopOptag(), brugt); };
    }
    function samtale(lyd, brugt) {
      const spg = [...App.samtaleSpg(q.n), [bland(FAELLES)[0], 'Der er ikke ét rigtigt svar. Brug et af teoriens begreber, og vær konkret.'], ((x) => ['Brug teorien på denne situation: ' + x[0], x[1] + ': ' + x[2] + ' Men: ' + x[3]])(tilf(window.KOMM_NUTID[q.n].nu))];
      let i = 0;
      main().innerHTML = `${trin(3)}<h1 class="lille">Samtale</h1><p class="ur lille" id="ur"></p><div id="spg"></div><p class="raekke"><button class="link" id="slut">Afslut samtalen</button></p>`;
      window.scrollTo(0, 0);
      ur($('#ur'), LAENGDER[L][2] * 60, () => besked('Tiden er gået. Svar færdig, og gå til vurderingen'));
      const vis = () => {
        $('#spg').innerHTML = `<article class="spkort"><p class="mrk">Eksaminator spørger, ${i + 1} af ${spg.length}</p><h2>${esc(spg[i][0])}</h2><p class="dus">Svar højt. Det er i orden at tænke et øjeblik.</p>
          <details><summary>Se, hvad et godt svar rummer</summary><p>${esc(spg[i][1])}</p></details></article><button class="knap" id="n">${i < spg.length - 1 ? 'Næste spørgsmål' : 'Til vurderingen'}</button>`;
        $('#n').onclick = () => { if (++i < spg.length) vis(); else vurder(lyd, brugt); };
      };
      $('#slut').onclick = () => vurder(lyd, brugt);
      vis();
    }
    function vurder(lyd, brugt) {
      const kr = [['Inventar', 'Jeg forklarede de vigtigste begreber med egne ord.'], ['Eksempler', 'Jeg viste teorien på noget konkret.'], ['Perspektiv', 'Jeg satte teorien op mod en anden og sagde, hvor den er svag.'], ['Struktur', 'Der var en rød tråd, og jeg holdt tiden uden at læse op.'], ['Samtale', 'Jeg svarede på det, der blev spurgt om.']];
      main().innerHTML = `${trin(4)}<h1>Hvordan gik det?</h1><p class="under">Dit oplæg varede ${Math.floor(brugt / 60)} min. ${brugt % 60} sek.</p>
        ${lyd ? `<p>Hør dig selv igen: </p><audio controls src="${lyd}"></audio>` : ''}
        <h2>Begreber du nåede</h2><div class="kryds tæt">${q.inv.map(([b, f]) => `<label><input type="checkbox" data-b><span><b>${esc(b)}</b>${esc(f)}</span></label>`).join('')}</div>
        <h2>Vurder dig selv</h2>${kr.map(([a, b], i) => `<fieldset class="skala"><legend><b>${a}</b>${b}</legend>${['Nej', 'Delvist', 'Ja'].map((t, v) => `<label><input type="radio" name="k${i}" value="${v}"><span>${t}</span></label>`).join('')}</fieldset>`).join('')}
        <button class="knap stor" id="gem">Se hvad du skal øve</button>`;
      window.scrollTo(0, 0);
      $('#gem').onclick = () => {
        const v = kr.map((_, i) => { const x = $(`input[name=k${i}]:checked`); return x ? +x.value : null; });
        if (v.includes(null)) return besked('Vælg et svar for alle fem');
        const beg = $$('[data-b]').map((x) => x.checked), sum = v.reduce((a, b) => a + b, 0), andel = beg.filter(Boolean).length / beg.length;
        const svar = v[0] === 0 || andel < 0.4 ? 'fast' : sum >= 8 && andel >= 0.7 ? 'sikker' : 'naesten';
        planlaeg(q.n, svar);
        const raad = ['Øv inventaret: dæk forklaringerne til, og sig hvert begreb højt.', 'Find to eksempler fra din egen uge, og skriv dem på papir.', 'Tag øvelsen Sammenlign to med denne teori.', 'Skriv en disposition på fem linjer, og hold oplægget igen med ur.', 'Få en ven til at stille spørgsmål fra eksaminatorkortet.'];
        const svagest = v.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]).filter((x) => x[0] < 2).slice(0, 2);
        const mangler = q.inv.filter((_, i) => !beg[i]).map((x) => x[0]);
        main().innerHTML = `<h1>${svar === 'sikker' ? 'Det sidder godt' : svar === 'naesten' ? 'Du er tæt på' : 'Et godt sted at starte'}</h1>
          ${svagest.length ? `<h2>Øv det her næste gang</h2><ul>${svagest.map((x) => `<li>${raad[x[1]]}</li>`).join('')}</ul>` : '<p class="under">Alt på plads. Prøv et spørgsmål fra et andet tema.</p>'}
          ${mangler.length ? `<h2>Begreber du manglede</h2><p>${mangler.map(esc).join(', ')}</p>` : ''}
          <div class="handling"><a class="knap" href="#/komm/${q.n}">Læs spørgsmålet igennem</a><button class="knap to" id="ny">Ny eksamen</button></div>`;
        window.scrollTo(0, 0);
        $('#ny').onclick = () => gaa('/komm/eksamen');
      };
    }
    start();
  }
  rute(/^\/komm\/eksamen(?:\/(\d+))?$/, eksamen);

  // ---------- Eksaminatorkort: til en ven ----------
  rute(/^\/komm\/ven$/, () => {
    main().innerHTML = `<p class="tilbage"><a href="#/komm">Kommunikation</a></p><h1>Øv med en ven</h1>
      <ol class="under"><li>Du åbner kortet her på din telefon og er eksaminator.</li><li>Din ven får opgaven læst højt og forbereder sig i 5 minutter.</li><li>Din ven taler i 5 minutter. Du sætter kryds undervejs.</li><li>Stil 3 spørgsmål fra kortet. Byt roller.</li></ol>
      <a class="knap stor" href="#/komm/${traek()}/eksaminator">Træk et spørgsmål til din ven</a>
      <h2>Eller vælg selv</h2><ul class="liste">${Q.map((q) => `<li><a href="#/komm/${q.n}/eksaminator"><span class="nr">${q.n}</span><span class="navn">${esc(q.t)}<small>${esc(q.hvem)}</small></span></a></li>`).join('')}</ul>`;
  });
  rute(/^\/komm\/(\d+)\/eksaminator$/, (n) => {
    const q = find(+n); if (!q) return gaa('/komm');
    main().innerHTML = `<p class="tilbage"><a href="#/komm/ven">Øv med en ven</a></p><h1 class="lille">Eksaminatorkort</h1>
      <p class="dus">Vis ikke skærmen til den, der er oppe.</p>${kort(q)}
      <p class="raekke"><span class="ur lille" id="ur">5:00</span> <button class="knap to" id="s">Start 5 minutter</button></p>
      <h2>Kryds af, mens du lytter</h2><div class="kryds tæt">${q.inv.map(([b, f]) => `<label><input type="checkbox"><span><b>${esc(b)}</b>${esc(f)}</span></label>`).join('')}
      <label><input type="checkbox"><span><b>Et konkret eksempel</b></span></label><label><input type="checkbox"><span><b>En anden teori</b></span></label></div>
      <h2>Stil 3 spørgsmål</h2><p class="dus">Vælg dem, der passer til det, du hørte. Vent på svaret, også når der bliver stille.</p>
      <div class="begreber">${App.spoergsmaal(q.n).filter((x) => x.slags !== 'f').map(App.spgHtml).join('')}${bland(App.spoergsmaal(q.n).filter((x) => x.slags === 'f')).slice(0, 3).map(App.spgHtml).join('')}${bland(FAELLES).slice(0, 2).map((s) => `<p class="somrk">${esc(s)}</p>`).join('')}</div>
      <h2>Slut med feedback</h2><p>Sig én ting, der var klar, og én ting, der manglede. Hold øje med den typiske fejl: ${esc(q.faelde)}</p>
      <a class="knap" href="#/komm/${traek()}/eksaminator">Byt roller, og træk et nyt</a>`;
    $('#s').onclick = (e) => { ur($('#ur'), 300, () => besked('5 minutter er gået')); e.target.remove(); };
  });

  // ---------- Ny situation ----------
  rute(/^\/komm\/situation$/, () => {
    const c = tilf(window.KOMM_CASES), v = bland(Q).slice(0, 3);
    main().innerHTML = `<p class="tilbage"><a href="#/komm">Kommunikation</a></p><h1>Fri situation</h1>
      <article class="spkort"><h2>${esc(c)}</h2></article>
      <p>Vælg den teori, du synes passer bedst, og tal i to minutter. Hvad får teorien dig til at se? Hvad overser den?</p>
      <div class="begreber">${v.map((q) => `<details><summary>${esc(q.t)} <small>${esc(q.hvem)}</small></summary><p>Begreber, du kan bruge: ${q.inv.map((x) => esc(x[0])).join(', ')}.</p><p>Kritisk vinkel: ${esc(q.kritik[0])}</p><p><a href="#/komm/${q.n}">Læs om teorien</a></p></details>`).join('')}</div>
      <p class="raekke"><span class="ur lille" id="ur">2:00</span> <button class="knap to" id="s">Start 2 minutter</button> <button class="knap" id="ny">En anden situation</button></p>`;
    $('#s').onclick = (e) => { ur($('#ur'), 120, () => besked('To minutter er gået')); e.target.remove(); };
    $('#ny').onclick = () => { App.talOp(); gaa('/komm/situation'); };
  });

  // ---------- Sammenlign to ----------
  rute(/^\/komm\/sammenlign$/, () => {
    let a, b;
    const ny = () => { [a, b] = bland(Q); while (a.hvem === b.hvem) [a, b] = bland(Q); tegn(); };
    const tegn = () => {
      const mulig = (x) => Q.map((q) => `<option value="${q.n}"${q.n === x.n ? ' selected' : ''}>${q.n}. ${esc(q.t)} (${esc(q.hvem)})</option>`).join('');
      main().innerHTML = `<p class="tilbage"><a href="#/komm">Kommunikation</a></p><h1>Sammenlign to</h1><p class="under">Svar højt på de tre spørgsmål, før du åbner hjælpen.</p>
        <div class="par"><label>Teori 1<select id="a">${mulig(a)}</select></label><label>Teori 2<select id="b">${mulig(b)}</select></label></div>
        <ol><li>Hvad spørger hver af dem om?</li><li>Hvor er de uenige, eller hvad ser den ene, som den anden overser?</li><li>Vælg ét eksempel. Hvad ville hver af dem sige om det?</li></ol>
        <p><em>${esc(tilf(window.KOMM_CASES))}</em></p>
        <details class="blok"><summary>Vis hjælp</summary><div class="side">${[a, b].map((q) => `<div><h3>${esc(q.t)}</h3>${punkter(q.inv.slice(0, 5).map((x) => x[0] + ': ' + x[1]))}<p class="dus">Svaghed: ${esc(q.kritik[0])}</p></div>`).join('')}</div></details>
        <button class="knap" id="ny">To nye</button>`;
      $('#ny').onclick = () => { App.talOp(); ny(); };
      $('#a').onchange = (e) => { a = find(+e.target.value); tegn(); };
      $('#b').onchange = (e) => { b = find(+e.target.value); tegn(); };
    };
    ny();
  });
})();
