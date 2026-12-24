// Datalogi: begreberne fra pensum, forskelle og huskeark
(() => {
  const { esc, $, $$, main, rute, gaa, data, gem, bland, talOp, blok } = App;
  const T = window.DAT_BEGREBER, PAR = window.DAT_PAR, M = window.DAT_MOENSTRE, O = window.DAT_OPSKRIFT;
  const ALLE = T.flatMap((t) => t.b.map(([navn, d, kode, faelde]) => ({ id: navn, t, navn, d, kode, faelde })));
  const niv = (x) => data().dbeg[x.id];
  const kan = (l) => l.filter((x) => niv(x) >= 2).length;
  const tilbage = (h, t) => `<p class="tilbage"><a href="#${h}">${t}</a></p>`;
  const sprog = (k) => (/^\s*<\w/.test(k) ? 'html' : /^[.#]?\w+ \{.*:.*;/.test(k) ? 'html' : '');
  const skjul = (b, d) => d.replace(new RegExp(b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '___');
  const noter = (x, v) => { const d = data().dbeg; d[x.id] = v === 0 ? 0 : Math.min(3, (d[x.id] || 0) + v); talOp(); gem(); };
  const svar = (x) => `<p><b>${esc(x.navn)}.</b> ${esc(x.d)}</p>${blok(x.kode, sprog(x.kode))}<p class="dus"><b>Typisk fejl:</b> ${esc(x.faelde)}</p>`;
  App.datBegrebStatus = () => ({ kan: kan(ALLE), alle: ALLE.length });
  App.opskrift = (n) => { const o = O[n]; return o ? `<details class="opskrift"><summary>Sådan bygger du et svar</summary><ol>${o[0].map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p><b>Koster oftest point:</b> ${esc(o[1])}</p></details>` : ''; };

  rute(/^\/dat\/begreber$/, () => {
    main().innerHTML = `${tilbage('/dat', 'Datalogi')}<h1>Begreber</h1>
      <p class="under">Mange af opgaverne sidste år begyndte med "forklar". Her er ${ALLE.length} begreber fra pensum med eksempel og den typiske fejl.</p>
      <div class="handling"><a class="knap stor" href="#/dat/begreber/oev">Øv ti begreber <small>Mest af dem, du ikke kan. ${kan(ALLE)} af ${ALLE.length} sidder</small></a>
        <a class="knap stor to" href="#/dat/begreber/par">Kend forskel <small>${PAR.length} par, der er lette at blande sammen</small></a></div>
      <ul class="liste">${T.map((t) => { const l = ALLE.filter((x) => x.t === t); return `<li><a href="#/dat/begreber/${t.id}"><span class="navn">${esc(t.navn)}<small>${esc(t.huske)}</small></span><span class="st ${kan(l) === l.length ? 'sikker' : kan(l) ? 'paavej' : 'ny'}">${kan(l)} af ${l.length}</span></a></li>`; }).join('')}</ul>
      <p class="raekke"><a class="knap to" href="#/dat/huskeark">Huskeark til print</a></p>`;
  });

  // ---------- Træning: ti ad gangen ----------
  rute(/^\/dat\/begreber\/oev(?:\/(\w+))?$/, (id) => {
    const pulje = id ? ALLE.filter((x) => x.t.id === id) : ALLE;
    if (!pulje.length) return gaa('/dat/begreber');
    const vaegt = (x) => ({ undefined: 3, 0: 5, 1: 3, 2: 1, 3: 0.4 }[niv(x)]);
    const runde = pulje.map((x) => [Math.random() ** (1 / vaegt(x)), x]).sort((a, b) => b[0] - a[0]).slice(0, 10).map((x) => x[1]);
    const mangler = []; let i = 0;
    const naeste = () => { if (++i < runde.length) kort(); else slut(); };
    function kort() {
      const x = runde[i], medKode = x.kode && !x.kode.toLowerCase().includes(x.navn.toLowerCase());
      const form = bland(['forklar', 'forklar', 'vaelg'].concat(medKode ? ['kode'] : []))[0];
      const top = `${tilbage('/dat/begreber', 'Begreber')}<h1 class="lille">${esc(id ? x.t.navn : 'Begreber')}</h1><p class="dus">${i + 1} af ${runde.length}</p>`;
      if (form === 'forklar') {
        main().innerHTML = `${top}<article class="spkort"><p class="mrk">${esc(x.t.navn)}</p><h2>${esc(x.navn)}</h2><p>Forklar det i to sætninger, og skriv et lille eksempel på papir.</p></article><button class="knap" id="se">Se forklaringen</button><div id="ud"></div>`;
        $('#se').onclick = (e) => {
          e.target.remove();
          $('#ud').innerHTML = `${svar(x)}<p>Kunne du det?</p><div class="tre"><button class="knap to" data-v="0">Nej</button><button class="knap to" data-v="1">Næsten</button><button class="knap to" data-v="2">Ja</button></div>`;
          $$('[data-v]').forEach((b) => { b.onclick = () => { const v = +b.dataset.v; if (!v) mangler.push(x); noter(x, v); naeste(); }; });
        };
        return;
      }
      const valg = bland([x.navn, ...bland(x.t.b.map((y) => y[0]).filter((y) => y !== x.navn)).slice(0, 3)]);
      main().innerHTML = `${top}<article class="spkort"><p class="mrk">${form === 'kode' ? 'Hvilket begreb viser koden bedst?' : 'Hvilket begreb er det?'}</p>${form === 'kode' ? blok(x.kode, sprog(x.kode)) : `<p>${esc(skjul(x.navn, x.d))}</p>`}</article><div class="valgliste">${valg.map((v) => `<button class="knap to" data-s="${esc(v)}">${esc(v)}</button>`).join('')}</div><div id="ud" aria-live="polite"></div>`;
      $$('[data-s]').forEach((b) => { b.onclick = () => {
        const ok = b.dataset.s === x.navn;
        $$('[data-s]').forEach((c) => { c.disabled = true; if (c.dataset.s === x.navn) c.classList.add('ret'); else if (c === b) c.classList.add('gal'); });
        if (!ok) mangler.push(x); noter(x, ok ? 1 : 0);
        $('#ud').innerHTML = `<p><strong>${ok ? 'Rigtigt.' : 'Ikke helt.'}</strong></p>${svar(x)}<button class="knap" id="n">Næste</button>`;
        $('#n').onclick = naeste; $('#n').focus({ preventScroll: true });
      }; });
    }
    function slut() {
      main().innerHTML = `${tilbage('/dat/begreber', 'Begreber')}<h1>${mangler.length ? 'Godt trænet' : 'Alle sad'}</h1><p class="under">Du kan nu ${kan(ALLE)} af ${ALLE.length} begreber.</p>
        ${mangler.length ? `<h2>Kig på dem her</h2><div class="begreber">${mangler.map((x) => `<details><summary>${esc(x.navn)}</summary>${svar(x)}</details>`).join('')}</div>` : ''}
        <div class="handling"><button class="knap" id="igen">Ti til</button><a class="knap to" href="#/dat/typer">Brug dem i en opgave</a></div>`;
      $('#igen').onclick = () => App.vis();
    }
    kort();
  });

  // ---------- Kend forskel ----------
  rute(/^\/dat\/begreber\/par$/, () => {
    const koe = bland(PAR), galt = []; let i = 0;
    const vis = () => {
      if (i >= koe.length) {
        main().innerHTML = `${tilbage('/dat/begreber', 'Begreber')}<h1>${PAR.length - galt.length} af ${PAR.length} rigtige</h1>${galt.length ? `<ul>${galt.map((p) => `<li><b>${esc(p[0])}</b> og <b>${esc(p[1])}</b>: ${esc(p[2])}</li>`).join('')}</ul>` : '<p class="under">Du kan kende dem alle fra hinanden.</p>'}<button class="knap" id="igen">En gang til</button>`;
        $('#igen').onclick = () => App.vis(); return;
      }
      const p = koe[i];
      main().innerHTML = `${tilbage('/dat/begreber', 'Begreber')}<h1 class="lille">Kend forskel</h1><p class="dus">${i + 1} af ${koe.length}</p><article class="spkort"><p>${esc(p[3])}</p></article>
        <div class="valgliste">${[0, 1].map((k) => `<button class="knap to" data-s="${k}">${esc(p[k])}</button>`).join('')}</div><div id="ud" aria-live="polite"></div>`;
      $$('[data-s]').forEach((b) => { b.onclick = () => {
        const ok = +b.dataset.s === p[4]; if (!ok) galt.push(p); talOp();
        $$('[data-s]').forEach((c) => { c.disabled = true; if (+c.dataset.s === p[4]) c.classList.add('ret'); else if (c === b) c.classList.add('gal'); });
        $('#ud').innerHTML = `<p><strong>${ok ? 'Rigtigt.' : 'Ikke helt.'}</strong> ${esc(p[2])}</p><button class="knap" id="n">Næste</button>`;
        i++; $('#n').onclick = vis; $('#n').focus({ preventScroll: true });
      }; });
    };
    vis();
  });

  // ---------- Et tema ----------
  rute(/^\/dat\/begreber\/(\w+)$/, (id) => {
    const t = T.find((x) => x.id === id); if (!t) return gaa('/dat/begreber');
    main().innerHTML = `${tilbage('/dat/begreber', 'Begreber')}<h1>${esc(t.navn)}</h1><p class="under">${esc(t.huske)} Sig forklaringen selv, før du åbner.</p>
      <div class="begreber">${ALLE.filter((x) => x.t === t).map((x) => `<details><summary>${esc(x.navn)}</summary>${svar(x)}</details>`).join('')}</div>
      <p class="raekke"><a class="knap" href="#/dat/begreber/oev/${id}">Øv dem</a> <button class="link" id="aabn">Åbn alle</button></p>`;
    $('#aabn').onclick = (e) => { const d = $$('.begreber details'), luk = d[0].open; d.forEach((x) => { x.open = !luk; }); e.target.textContent = luk ? 'Åbn alle' : 'Luk alle'; };
  });

  // ---------- Huskeark ----------
  // Kodemønstre med mindre og mindre støtte: hele koden, så hver anden linje, så kun navnet
  const TRIN = [['Læs', 'Forklar højt, hvad hver linje gør, og hvorfor den står dér.'], ['Huller', 'Hver anden linje mangler. Sig den højt, eller skriv den på papir, før du trykker.'], ['Alene', 'Skriv det hele uden at kigge.']];
  rute(/^\/dat\/moenstre$/, () => {
    const s = App.data().moen;
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1>Kodemønstre</h1><p class="under">De fleste skriveopgaver er et af de her ti mønstre med andre navne. Kan du dem uden at tænke, har du tid til resten.</p>
      <p class="dus">${Object.keys(s).length} af ${M.length} skrevet uden støtte.</p>
      <ul class="liste">${M.map((m, i) => `<li><a href="#/dat/moenstre/${i + 1}"><span class="nr">${i + 1}</span><span class="navn">${esc(m[0])}<small>${esc(m[1])}</small></span><span class="st ${s[i] ? 'sikker' : 'ny'}">${s[i] ? 'Uden støtte' : ''}</span></a></li>`).join('')}</ul>`;
  });
  rute(/^\/dat\/moenstre\/(\d+)$/, (nr) => {
    const i = nr - 1, m = M[i]; if (!m) return App.gaa('/dat/moenstre');
    const [navn, om, kode, kald, svar] = m, linjer = kode.split('\n'); let t = 0;
    const tegn = () => {
      const krop = [() => App.blok(kode),
        () => `<div class="hulkode">${linjer.map((l, j) => (j % 2 && l.trim().length > 1 ? `<button data-j="${j}" aria-label="Vis linje ${j + 1}">${l.match(/^ */)[0]}…</button>` : `<code>${esc(l) || ' '}</code>`)).join('')}</div>`,
        () => `<label class="skjult" for="kode">Din kode</label><textarea id="kode" class="editor" rows="${linjer.length + 3}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
          <p class="raekke">${kald ? '<button class="knap" id="koer">Prøv koden</button>' : ''}<button class="${kald ? 'link' : 'knap'}" id="fac">Sammenlign med mønstret</button></p><div id="ud" aria-live="polite"></div>`][t]();
      main().innerHTML = `<p class="tilbage"><a href="#/dat/moenstre">Kodemønstre</a></p><ol class="trin">${TRIN.map(([x], j) => `<li${j === t ? ' aria-current="step"' : ''}${j < t ? ' class="ok"' : ''}>${x}</li>`).join('')}</ol><h1 class="lille">${esc(navn)}</h1><p>${esc(om)}.${kald ? ` <code>${esc(kald)}</code> giver <code>${esc(Gen.fmt(svar, true))}</code>.` : ' Siden har et felt med id navn, en knap med id send og et afsnit med id svar.'}</p><p class="under">${TRIN[t][1]}</p>${krop}
        <p class="raekke">${t ? '<button class="knap to" id="til">Et trin tilbage</button>' : ''}${t < 2 ? '<button class="knap" id="frem">Mindre støtte</button>' : `<a class="knap to" href="#/dat/moenstre/${nr % M.length + 1}">Næste mønster</a>`}</p>`;
      window.scrollTo(0, 0);
      if (t) $('#til').onclick = () => { t--; tegn(); };
      if (t < 2) $('#frem').onclick = () => { t++; tegn(); };
      $$('[data-j]').forEach((b) => { b.onclick = () => { const c = document.createElement('code'); c.className = 'vist'; c.textContent = linjer[b.dataset.j]; b.replaceWith(c); }; });
      if (t < 2) return;
      const ed = $('#kode'), klaret = () => { App.data().moen[i] = 1; App.talOp(); };
      ed.addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ed.setRangeText('  ', ed.selectionStart, ed.selectionEnd, 'end'); } });
      if (kald) $('#koer').onclick = async () => {
        const r = await App.proev(ed.value, [kald]), ud = $('#ud'); if (!ud) return;
        if (r === 'tid') { ud.innerHTML = '<p class="advar">Koden stoppede ikke. Ændrer noget i løkken sig hver gang?</p>'; return; }
        if (!r) { ud.innerHTML = '<p class="advar">Browseren kan ikke køre koden her. Sammenlign i stedet med mønstret.</p>'; return; }
        const v = r[0].v === undefined ? undefined : JSON.parse(r[0].v), ok = !r[0].f && App.ens(v, svar);
        if (ok) klaret();
        ud.innerHTML = ok ? '<p><strong>Den virker.</strong> Skriv den igen på papir i morgen.</p>' : `<p class="advar">${r[0].f ? esc(r[0].f) : `Den gav ${esc(String(Gen.fmt(v, true)))} og ikke ${esc(Gen.fmt(svar, true))}.`}</p>`;
      };
      $('#fac').onclick = () => { $('#ud').innerHTML = `${App.blok(kode)}${kald ? '' : '<p>Passede det?</p><p class="raekke"><button class="knap" id="ja">Ja, jeg kunne det</button></p>'}`; if (!kald) $('#ja').onclick = () => { klaret(); App.gaa('/dat/moenstre'); }; };
    };
    tegn();
  });

  rute(/^\/dat\/huskeark$/, () => {
    main().innerHTML = `<div class="ikkeprint">${tilbage('/dat', 'Datalogi')}<h1>Huskeark</h1><p class="under">Fem sider til træningen: koden, der går igen, forskellene, alle begreber og de 14 opgavetyper. Du må ikke have det med til eksamen. Prøv at skrive det selv på et blankt papir, og sammenlign.</p>
      <p class="raekke"><button class="knap" id="print">Print</button></p></div>
      <article class="snyd"><h2>Kode, du skal kunne skrive uden hjælp</h2><div class="moenstre">${M.map(([n, h, k]) => `<section><h3>${esc(n)}</h3><p><small>${esc(h)}</small></p><pre>${esc(k)}</pre></section>`).join('')}</div></article>
      <article class="snyd"><h2>De 14 opgavetyper</h2><p><small>Rækkefølge og point fra januar 2026. I år kan være anderledes.</small></p><div class="spalter">${window.Typer.T.map((t) => `<section><h3>${t.n}. ${esc(t.navn)} (${t.p} point)</h3><ol>${O[t.n][0].map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p><b>Undgå:</b> ${esc(O[t.n][1])}</p></section>`).join('')}</div></article>
      <article class="snyd"><h2>Kend forskel</h2><dl class="spalter">${PAR.map((p) => `<div><dt>${esc(p[0])} og ${esc(p[1])}</dt><dd>${esc(p[2])}</dd></div>`).join('')}</dl></article>
      <article class="snyd oversigt"><h1>Alle begreber</h1>${T.map((t) => `<h2>${esc(t.navn)}</h2>${t.b.map((b) => `<p><b>${esc(b[0])}</b>: ${esc(b[1])}</p>`).join('')}`).join('')}</article>`;
    $('#print').onclick = () => { document.body.dataset.print = 'snyd'; window.print(); };
  });
})();
