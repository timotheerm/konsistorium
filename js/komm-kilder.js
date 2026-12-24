// Kommunikation: kilder, citater med sidetal, og hvor godt hvert svar er tjekket
(() => {
  const { esc, $, main, rute, gaa, bland } = App;
  const Q = window.KOMM, K = window.KOMM_KILDER;
  const STATUS = {
    laest: ['God', 'Tjekket mod pensumteksten', 'Pensumteksten er læst og sammenlignet med svaret.'],
    delvis: ['Delvis', 'Tjekket mod en del af pensumteksten', 'Resten er tjekket mod forelæsningen.'],
    web: ['God', 'Tjekket mod en åben udgave af teksten', 'Teksten er læst i en udgave, der ligger frit på nettet. Sidetal kan afvige fra kompendiet.'],
    fore: ['Tjek selv', 'Tjekket mod forelæsningen, ikke mod pensumteksten', 'Læs selv teksten, før du stoler på detaljerne.'],
  };
  const link = ([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`;
  const citat = ([hvad, c, side]) => `<figure class="citat"><figcaption>${esc(hvad)}</figcaption><blockquote>${esc(c)}</blockquote><small>${/^\d/.test(side) ? 's. ' : ''}${esc(side)}</small></figure>`;

  App.kilderHtml = (n) => {
    const k = K[n], s = STATUS[k.status];
    return `<p class="kstatus ${k.status}"><strong>${s[1]}.</strong> ${s[2]}</p>
      <p>${esc(k.tekst)}</p>
      ${k.citater.length ? `<details class="blok"><summary>${k.citater.length} korte citater med sidetal</summary><p class="dus">Du behøver ikke kunne dem udenad. Ét kort citat, sagt med dine egne ord bagefter, er rigeligt.</p>${k.citater.map(citat).join('')}</details>` : ''}
      ${k.gengiv ? `<ul>${k.gengiv.map(([t, side]) => `<li>${esc(t)} <small>(s. ${esc(side)})</small></li>`).join('')}</ul>` : ''}
      ${k.fri ? `<p class="dus">Læs selv videre, gratis:</p><ul>${k.fri.map(link).join('')}</ul>` : ''}
      ${k.tjek ? `<div class="tjekselv"><strong>Vær opmærksom på</strong><ul>${k.tjek.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}`;
  };

  rute(/^\/komm\/kilder$/, () => {
    const antal = (l) => Q.filter((q) => l.includes(K[q.n].status)).length;
    main().innerHTML = `<p class="tilbage"><a href="#/komm">Kommunikation</a></p><h1>Kilder og citater</h1>
      <p class="under">Hvor kommer svarene fra, og hvor sikkert er det? ${antal(['laest', 'delvis', 'web'])} spørgsmål er tjekket mod selve teksten, helt eller delvist. ${antal(['fore'])} er kun tjekket mod forelæsningen og kilder om teksten.</p>
      <p><a class="knap" href="#/komm/citater">Hvem sagde det? Ti citater</a></p>
      <ul class="liste">${Q.map((q) => `<li><a href="#/komm/kilder/${q.n}"><span class="nr">${q.n}</span><span class="navn">${esc(q.t)}<small>${esc(q.hvem)}</small></span><span class="st ${K[q.n].status === 'fore' ? 'igen' : 'sikker'}">${STATUS[K[q.n].status][0]}</span></a></li>`).join('')}</ul>
      <p class="dus">Teksterne selv ligger på Absalon, i kompendiet og på kb.dk. De må ikke deles her, så du finder kun korte citater med henvisning.</p>`;
  });
  rute(/^\/komm\/kilder\/(\d+)$/, (n) => {
    const q = Q[n - 1]; if (!q) return gaa('/komm/kilder');
    main().innerHTML = `<p class="tilbage"><a href="#/komm/kilder">Kilder og citater</a></p><h1>${q.n}. ${esc(q.t)}</h1><p class="under">${esc(q.hvem)}</p>${App.kilderHtml(q.n)}
      <p class="raekke"><a class="knap to" href="#/komm/${q.n}">Tilbage til spørgsmålet</a></p>`;
    const d = $('details.blok'); if (d) d.open = true;
  });

  // ---------- Hvem sagde det? Citatet skal kobles til en tekst og forklares ----------
  // Spørgsmål 10 og 11 er begge Carey, så forfatteren er svaret og ikke nummeret.
  const alle = Q.flatMap((q) => K[q.n].citater.filter((c) => c[1].split(/\s+/).length > 5).map((c) => ({ q, c })));
  App.citatAntal = alle.length;
  rute(/^\/komm\/citater$/, () => {
    const runde = bland(alle).slice(0, 10); let i = 0, rigtige = 0;
    const vis = () => {
      const { q, c } = runde[i];
      const andre = bland([...new Set(Q.map((x) => x.hvem))].filter((h) => h !== q.hvem && !h.startsWith('Pensum') && !(/Carey|Jensen/.test(h) && /Carey|Jensen/.test(q.hvem)))).slice(0, 3);
      main().innerHTML = `<p class="tilbage"><a href="#/komm/kilder">Kilder og citater</a></p><h1 class="lille">Hvem sagde det?</h1><p class="dus">${i + 1} af ${runde.length}</p>
        <article class="spkort"><blockquote>${esc(c[1])}</blockquote></article>
        <div class="valgliste">${bland([q.hvem, ...andre]).map((h) => `<button class="knap to" data-h="${esc(h)}">${esc(h)}</button>`).join('')}</div><div id="svar" aria-live="polite"></div>`;
      document.querySelectorAll('.valgliste button').forEach((b) => { b.onclick = () => {
        const ok = b.dataset.h === q.hvem; if (ok) rigtige++;
        document.querySelectorAll('.valgliste button').forEach((x) => { x.disabled = true; if (x.dataset.h === q.hvem) x.classList.add('ret'); else if (x === b) x.classList.add('gal'); });
        $('#svar').innerHTML = `<p><strong>${ok ? 'Rigtigt.' : `Det er ${esc(q.hvem)}.`}</strong> ${esc(c[0])}. <small>${/^\d/.test(c[2]) ? 's. ' : ''}${esc(c[2])}</small></p><p class="dus">Sig nu citatet på dansk med dine egne ord. <a href="#/komm/${q.n}">${esc(q.t)}</a></p><button class="knap" id="videre">${i + 1 < runde.length ? 'Næste' : 'Se resultat'}</button>`;
        $('#videre').onclick = () => { if (++i < runde.length) vis(); else slut(); }; $('#videre').focus();
      }; });
    };
    const slut = () => { main().innerHTML = `<h1>${rigtige} af ${runde.length} rigtige</h1><p>Til eksamen er det vigtigste ikke at huske ordene, men at vide, hvad de betyder for teorien.</p><p class="raekke"><button class="knap" id="igen">Ti nye</button> <a class="knap to" href="#/komm/kilder">Alle kilder</a></p>`; $('#igen').onclick = () => gaa('/komm/citater'); };
    vis();
  });
})();
