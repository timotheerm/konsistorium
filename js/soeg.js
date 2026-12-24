// Søg i alt: spørgsmål, begreber, forfattere, Datalogi og øvelser
(() => {
  const { esc, $, main, rute } = App;
  let liste, sidst = '';
  const SIDER = [['Prøv en hel eksamen', '/komm/eksamen', 'mundtlig træk oplæg samtale'], ['Prøveeksamener i Datalogi', '/dat/proever', 'skriftlig mock prøve point'], ['Huskeark, Kommunikation', '/komm/ark', 'print cheat sheet snydeark'], ['Huskeark, Datalogi', '/dat/huskeark', 'print cheat sheet snydeark'], ['Kurset i ét skema', '/komm/skema', 'sammenlign ansigt til ansigt medieret masse netværk'], ['Kort over kurset', '/komm/kort', 'forbindelser hvem hænger sammen'], ['Din plan', '/plan', 'dage dato kalender'], ['På selve dagen', '/dagen', 'tid nervøs gå i stå råd'], ['Øv med en ven', '/komm/ven', 'eksaminator makker'], ['Øv med AI', '/ai', 'chatgpt claude stemme'], ['Kilder og citater', '/komm/kilder', 'reference sidetal'], ['Kolde starter', '/komm/husk/kold', 'første sætning'], ['Kodemønstre', '/dat/moenstre', 'skabelon funktion løkke']];
  const lav = () => [
    ...window.KOMM.map((q) => [q.t, 'Spørgsmål ' + q.n, '/komm/' + q.n, q.hvem + ' ' + q.opg]),
    ...window.FORFATTERE.map((f) => [f.navn, 'Forfatter', '/komm/forfatter/' + f.id, f.felt + ' ' + f.ref]),
    ...window.KOMM.flatMap((q) => q.inv.map(([b, f]) => [b, q.hvem, '/komm/' + q.n, f])),
    ...window.DAT_BEGREBER.flatMap((g) => g.b.map((b) => [b[0], 'Datalogi: ' + g.navn, '/dat/begreber/' + g.id, b[1]])),
    ...window.DAT.emner.map((e) => [e.navn, 'Træn emnet', '/dat/traen/' + e.id, '']),
    ...window.DAT.skriv.map((s) => [s.titel, 'Skriv kode', '/dat/skriv/' + s.id, s.opg]),
    ...SIDER.map(([t, u, x]) => [t, 'Side', u, x]),
  ].map(([t, h, u, x]) => ({ t, h, u, x, a: t.toLowerCase(), b: (h + ' ' + x).toLowerCase() }));
  App.soeg = (tekst) => {
    liste = liste || lav();
    const ord = tekst.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!ord.length || ord.join('').length < 2) return [];
    const point = (e) => { let s = 0; for (const o of ord) { const p = e.a.startsWith(o) ? 6 : e.a.includes(' ' + o) ? 4 : e.a.includes(o) ? 3 : e.b.includes(o) ? 1 : 0; if (!p) return 0; s += p; } return s; };
    return liste.map((e) => [point(e), e]).filter((x) => x[0]).sort((x, y) => y[0] - x[0]).map((x) => x[1]);
  };
  rute(/^\/soeg$/, () => {
    main().innerHTML = `<h1>Søg</h1><label for="q" class="skjult">Søg efter begreb, forfatter eller øvelse</label><input id="q" type="search" class="soeg" placeholder="Fx aura, Goffman eller filter" autocomplete="off" value="${esc(sidst)}"><p class="dus" id="antal" role="status"></p><ul class="liste" id="res"></ul>`;
    const f = $('#q'), vis = () => {
      sidst = f.value; const r = App.soeg(sidst), kort = sidst.trim().length < 2;
      $('#antal').textContent = kort ? 'Skriv mindst to bogstaver.' : r.length ? `${r.length} fundet${r.length > 30 ? '. Her er de 30 bedste' : ''}.` : 'Ingen fundet. Prøv et kortere ord.';
      $('#res').innerHTML = r.slice(0, 30).map((e) => `<li><a href="#${e.u}"><span class="navn">${esc(e.t)}<small>${esc(e.h)}${e.x && e.h !== 'Side' ? '. ' + esc(e.x.length > 110 ? e.x.slice(0, 107).replace(/\s\S*$/, '') + ' …' : e.x) : ''}</small></span></a></li>`).join('');
    };
    f.oninput = vis; vis(); f.focus({ preventScroll: true });
  });
})();
