// Kommunikation: forfatterne, begreberne og teorierne i dag
(() => {
  const { esc, $, $$, main, rute, gaa, data, gem, bland, talOp } = App;
  const Q = window.KOMM, F = window.FORFATTERE, NU = window.KOMM_NUTID;
  const find = (n) => Q[n - 1], tilf = (l) => l[Math.floor(Math.random() * l.length)];
  const tilbage = '<p class="tilbage"><a href="#/komm">Kommunikation</a></p>';

  // Bruges af siden for et spørgsmål
  App.forfattereTil = (n) => F.filter((f) => f.q[0] === n || (f.q.includes(n) && !F.some((x) => x.q[0] === n)));
  App.nutidHtml = (n) => NU[n].nu.map(([s, b, a, m]) => `<details class="nu"><summary>${esc(s)}</summary><p><b>${esc(b)}.</b> ${esc(a)}</p><p class="dus"><b>Hvad teorien ikke ser:</b> ${esc(m)}</p></details>`).join('');

  // ---------- Forfatterne på en tidslinje ----------
  const TIDER = [[0, 1947, 'Storby og teknik', 'Hvad gør det moderne liv ved mennesker og kunst?'], [1948, 1965, 'Krig, tv og modeller', 'Kommunikation bliver et fag. Man tegner modeller og måler effekter.'], [1966, 1991, 'Læsere, kultur og nye net', 'Opgøret: modtageren er aktiv, og mening er kulturel.'], [1992, 1999, 'Vaner, steder og magt', 'Hvad gør medier ved situationer, arbejde og synlighed?'], [2000, 2099, 'Internet og maskiner', 'Hverdagen flytter på nettet, og maskinen begynder at svare.']];
  // Finder begreber og andre forfattere i en fri tekst. Tåler bøjninger og små stavefejl, men forstår ikke indholdet
  const ordI = (t) => t.toLowerCase().normalize('NFC').match(/[\p{L}\d]+/gu) || [];
  const afstand = (a, b) => { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); r = n; } return r[b.length]; };
  const ligner = (ord, soegt) => {
    if (ord === soegt) return true;
    if (soegt.length < 5) return ord.startsWith(soegt) && ord.length <= soegt.length + 2;
    const stamme = soegt.slice(0, Math.max(5, soegt.length - 3));
    return ord.startsWith(stamme) || (Math.abs(ord.length - soegt.length) <= 2 && ord[0] === soegt[0] && afstand(ord, soegt) <= (soegt.length > 8 ? 2 : 1));
  };
  const FYLD = new Set(['og', 'i', 'af', 'til', 'som', 'på', 'det', 'den', 'de', 'en', 'et', 'for', 'med', 'the', 'of', 'eller', 'mod', 'fra', 'er', 'at', 'ikke']);
  App.findBegreber = (tekst, q) => {
    const t = [...new Set(ordI(tekst))], har = (o) => t.some((x) => ligner(x, o));
    const inv = q.inv.map(([navn]) => navn.replace(/\([^)]*\)/g, '').split(/\s*[\/,:]\s*/).some((del) => { const o = ordI(del).filter((x) => !FYLD.has(x)); return o.length > 0 && o.every(har); }));
    const andre = [...new Set(window.FORFATTERE.filter((f) => !f.q.includes(q.n)).map((f) => f.navn.replace(/ \(.*/, '').split(' ').pop()).filter((n) => n.length > 2 && t.includes(n.toLowerCase())))];
    return { inv, andre };
  };

  rute(/^\/komm\/forfattere$/, () => {
    main().innerHTML = `${tilbage}<h1>Forfatterne</h1><p class="under">Hvem var de, og hvad svarede de på? Står du fast på en teori, så begynd med den tid, den kom fra.</p>
      ${TIDER.map(([a, b, t, u]) => `<h2>${t}</h2><p class="dus">${u}</p><ul class="liste">${F.filter((f) => f.y >= a && f.y <= b).sort((x, y) => x.y - y.y).map((f) => `<li><a href="#/komm/forfatter/${f.id}"><span class="aarstal">${f.y}</span><span class="navn">${esc(f.navn)}<small>${esc(f.felt)}</small></span></a></li>`).join('')}</ul>`).join('')}
      <p class="dus">Årstallet er teksten på pensum, eller den udgave I læser. Leveår og stillinger er tjekket mod kilderne på hvert kort.</p>`;
  });
  rute(/^\/komm\/forfatter\/([a-z]+)$/, (id) => {
    const f = F.find((x) => x.id === id); if (!f) return gaa('/komm/forfattere');
    main().innerHTML = `<p class="tilbage"><a href="#/komm/forfattere">Forfatterne</a></p><h1>${esc(f.navn)}</h1>
      <p class="under">${esc(f.felt)}${f.aar ? ', ' + esc(f.aar) : ''}</p>
      <h2>Hvem?</h2><p>${esc(f.hvem)}</p>
      <h2>Hvorfor netop den teori?</h2><p>${esc(f.tid)}</p>
      ${f.q.map((n) => `<h2>${esc(find(n).t)}</h2><p><strong>${esc(NU[n].k)}</strong></p><p>Begreber: ${find(n).inv.map((x) => esc(x[0])).join(', ')}.</p><p class="raekke"><a class="knap to" href="#/komm/${n}">Spørgsmål ${n}</a> <a class="knap to" href="#/komm/begreber/${n}">Øv begreberne</a></p>`).join('')}
      <p class="tip"><strong>Til eksamen:</strong> ${esc(f.brug)}</p>
      <h2>Vigtige værker</h2><ul class="vaerk">${f.vaerk.map(([y, t, n]) => `<li><b>${esc(y)}</b> <span><cite>${esc(t)}</cite><small>${esc(n)}</small></span></li>`).join('')}</ul>
      <h2>Kilder</h2><p>Pensum: ${esc(f.ref)}</p><ul>${f.kilder.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>`;
  });

  // ---------- Begrebstræning: 10 ad gangen, mest af det, du ikke kan ----------
  const ALLE = Q.flatMap((q) => q.inv.map(([b, d]) => ({ id: q.n + ':' + b, q, b, d })));
  const niv = (x) => (data().beg || {})[x.id];
  const skjul = (b, d) => d.replace(new RegExp(b.split(/ og |,|\(|\)/)[0].trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '___');
  function noter(x, v) { const d = data(); d.beg = d.beg || {}; d.beg[x.id] = v === 0 ? 0 : Math.min(3, (d.beg[x.id] || 0) + v); talOp(); gem(); }
  App.begrebStatus = () => ({ kan: ALLE.filter((x) => niv(x) >= 2).length, alle: ALLE.length });
  rute(/^\/komm\/begreber(?:\/(\d+))?$/, (n) => {
    const pulje = n ? ALLE.filter((x) => x.q.n === +n) : ALLE;
    if (!pulje.length) return gaa('/komm/begreber');
    const vaegt = (x) => ({ undefined: 3, 0: 5, 1: 3, 2: 1, 3: 0.4 }[niv(x)]);
    const runde = pulje.map((x) => [Math.random() ** (1 / vaegt(x)), x]).sort((a, b) => b[0] - a[0]).slice(0, 10).map((x) => x[1]);
    const mangler = []; let i = 0;
    const naeste = () => { if (++i < runde.length) vis(); else slut(); };
    function vis() {
      const x = runde[i], andre = Q.filter((q) => q.hvem !== x.q.hvem && q.n !== 18);
      const former = ['forklar', 'forklar', 'begreb'].concat(x.q.n === 18 ? [] : ['hvem']);
      const form = tilf(former);
      const top = `${tilbage}<h1 class="lille">Begreber${n ? ': ' + esc(x.q.t) : ''}</h1><p class="dus">${i + 1} af ${runde.length}</p>`;
      const svar = () => `<p><b>${esc(x.b)}.</b> ${esc(x.d)}</p><p class="dus">${esc(x.q.hvem)}: <a href="#/komm/${x.q.n}">${esc(x.q.t)}</a></p>`;
      if (form === 'forklar') {
        main().innerHTML = `${top}<article class="spkort"><p class="mrk">${esc(x.q.hvem)}</p><h2>${esc(x.b)}</h2><p>Forklar det højt i to sætninger, og giv et eksempel.</p></article><button class="knap" id="se">Se forklaringen</button><div id="ud"></div>`;
        $('#se').onclick = (e) => { e.target.remove(); $('#ud').innerHTML = `${svar()}<div class="tre"><button class="knap to" data-v="0">Nej</button><button class="knap to" data-v="1">Næsten</button><button class="knap to" data-v="2">Ja</button></div>`; $$('[data-v]').forEach((b) => { b.onclick = () => { const v = +b.dataset.v; if (!v) mangler.push(x); noter(x, v); naeste(); }; }); };
        return;
      }
      const erHvem = form === 'hvem', ret = erHvem ? x.q.hvem : x.b;
      const valg = bland([ret, ...bland(erHvem ? [...new Set(andre.map((q) => q.hvem))] : x.q.inv.map((y) => y[0]).filter((y) => y !== x.b)).slice(0, 3)]);
      main().innerHTML = `${top}<article class="spkort"><p class="mrk">${erHvem ? 'Hvem hører begrebet til?' : 'Hvilket begreb er det? ' + esc(x.q.hvem)}</p>${erHvem ? `<h2>${esc(x.b)}</h2>` : ''}<p>${esc(erHvem ? x.d : skjul(x.b, x.d))}</p></article><div class="valgliste">${valg.map((v) => `<button class="knap to" data-s="${esc(v)}">${esc(v)}</button>`).join('')}</div><div id="ud" aria-live="polite"></div>`;
      $$('[data-s]').forEach((b) => { b.onclick = () => {
        const ok = b.dataset.s === ret;
        $$('[data-s]').forEach((c) => { c.disabled = true; if (c.dataset.s === ret) c.classList.add('ret'); else if (c === b) c.classList.add('gal'); });
        if (!ok) mangler.push(x); noter(x, ok ? 1 : 0);
        $('#ud').innerHTML = `<p><strong>${ok ? 'Rigtigt.' : 'Ikke helt.'}</strong></p>${svar()}<button class="knap" id="n">Næste</button>`; $('#n').onclick = naeste; $('#n').focus({ preventScroll: true });
      }; });
    }
    function slut() {
      const s = App.begrebStatus();
      main().innerHTML = `${tilbage}<h1>${mangler.length ? 'Godt trænet' : 'Alle sad'}</h1><p class="under">Du kan nu ${s.kan} af ${s.alle} begreber.</p>
        ${mangler.length ? `<h2>Kig på dem her</h2><ul>${mangler.map((x) => `<li><a href="#/komm/${x.q.n}">${esc(x.b)}</a> (${esc(x.q.hvem)})</li>`).join('')}</ul>` : ''}
        <div class="handling"><button class="knap" id="igen">Ti til</button><a class="knap to" href="#/komm/nutid${n ? '/' + n : ''}">Brug dem på noget fra i dag</a></div>`;
      $('#igen').onclick = () => App.vis();
    }
    vis();
  });

  // ---------- Teorien i dag: hvad ville forfatteren sige? ----------
  const SAGER = Q.flatMap((q) => NU[q.n].nu.map((x, i) => ({ q, x, id: q.n + '.' + i })));
  rute(/^\/komm\/nutid(?:\/(\d+))?$/, (n) => {
    let koe = [];
    const ny = () => {
      if (!koe.length) koe = bland(n ? SAGER.filter((s) => s.q.n === +n) : SAGER);
      if (!koe.length) return gaa('/komm/nutid');
      const { q, x: [s, b, a, m] } = koe.pop();
      main().innerHTML = `${tilbage}<h1>Teorien i dag</h1><article class="spkort"><p class="mrk">Situation</p><h2>${esc(s)}</h2></article>
        <p><strong>${esc(q.hvem)}</strong> om ${esc(q.t.toLowerCase())}: hvad får teorien dig til at se her? Sig det højt, og brug mindst ét begreb.</p>
        <button class="knap" id="se">Se et forslag</button><div id="ud"></div>`;
      window.scrollTo(0, 0);
      $('#se').onclick = (e) => {
        e.target.remove(); talOp();
        $('#ud').innerHTML = `<h2>${esc(b)}</h2><p>${esc(a)}</p><h2>Hvad teorien ikke ser</h2><p>${esc(m)}</p><p class="tip">${esc(NU[q.n].k)}</p><p class="dus">Dit svar kan være lige så godt, hvis du bruger begrebet rigtigt.</p>
          <p class="raekke"><button class="knap" id="n">Næste situation</button> <a class="knap to" href="#/komm/${q.n}">Læs om teorien</a></p>`;
        $('#n').onclick = ny;
      };
    };
    ny();
  });
})();
