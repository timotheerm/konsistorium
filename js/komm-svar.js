// Kommunikation: eksempelsvar, eksaminators videre spørgsmål, kort over kurset, hukommelse og huskeark
(() => {
  const { esc, $, $$, main, rute, gaa, data, gem, bland, talOp, besked } = App;
  const Q = window.KOMM, S = window.KOMM_SVAR, LANG = window.KOMM_LANG, G = window.KOMM_GRAV, L = window.KOMM_LINKS, K = window.KOMM_KERNE, NU = window.KOMM_NUTID, KORT = window.KOMM_KORT, ST = window.KOMM_STOETTE;
  const find = (n) => Q[n - 1], tilf = (l) => l[Math.floor(Math.random() * l.length)];
  const tilbage = '<p class="tilbage"><a href="#/komm">Kommunikation</a></p>';
  const DELE = [['ind', 'Åbning', 'Hvem, hvad og hvad du vil nå'], ['inv', 'Inventar', 'Teoriens begreber, forklaret'], ['eks', 'Eksempel', 'Teorien brugt på noget konkret'], ['per', 'Perspektiv', 'En anden teori, og hvad den ser'], ['slut', 'Kritik og konklusion', 'Hvor teorien er svag, og hvad du mener']];
  const SLAGS = { b: 'Bygger videre', u: 'Uenige', s: 'Supplerer hinanden', l: 'Samme spørgsmål, to svar' };
  const GRAV = { d: 'Forklar dybere', m: 'Modstand', h: 'Hvad nu hvis', f: 'Forbind til en anden', o: 'Om teorien' };
  const fremhaev = (t) => esc(t).replace(/\*([^*]+)\*/g, '<b class="beg">$1</b>');
  const rens = (t) => t.replace(/\*/g, '');
  const antalOrd = (l) => l.join(' ').split(/\s+/).length;
  const ord = (n) => antalOrd(DELE.map(([k]) => S[n][k])), ordLang = (n) => ord(n) + antalOrd([LANG[n].eks, LANG[n].per, LANG[n].kritik]);
  // Det ekstra stykke, der gør hver del længere. Kritikken står før konklusionen, så svaret stadig slutter det rigtige sted
  const EKSTRA = { eks: ['eks', 'Et eksempel til'], per: ['per', 'Gå dybere med en anden teori'], slut: ['kritik', 'En kritik mere'] };
  let lang = false;

  // Forbindelser fra én teori. m = den anden
  const linksTil = (n) => L.filter((l) => l[0] === n || l[1] === n).map((l) => ({ m: l[0] === n ? l[1] : l[0], slags: l[2], sp: l[3], sv: l[4], hv: l[5], id: l[0] + '-' + l[1] }));
  // Alt, eksaminator kan spørge om: grundspørgsmål, tre der graver, og forbindelser
  const spoergsmaal = (n) => [
    ...find(n).spg.map(([sp, sv], i) => ({ id: n + ':o' + i, n, slags: 'o', sp, sv })),
    ...G[n].map(([slags, sp, sv]) => ({ id: n + ':' + slags, n, slags, sp, sv })),
    ...linksTil(n).map((l) => ({ id: l.id, n, m: l.m, slags: 'f', sp: l.sp, sv: l.sv, hv: l.hv }))];
  App.linksTil = linksTil; App.spoergsmaal = spoergsmaal;
  App.spgHtml = (x) => `<details><summary>${esc(x.sp)}</summary><p>${esc(x.sv)}</p>${x.hv ? `<p class="dus"><b>Derfor er det interessant:</b> ${esc(x.hv)}</p>` : ''}${x.m ? `<p class="dus"><a href="#/komm/${x.m}">${esc(find(x.m).t)}</a></p>` : ''}</details>`;
  // Fem spørgsmål til samtalen i en hel eksamen
  App.samtaleSpg = (n) => { const a = spoergsmaal(n), af = (f) => tilf(a.filter(f)); return [af((x) => x.slags === 'o' || x.slags === 'd'), af((x) => x.slags === 'f'), af((x) => x.slags === 'm' || x.slags === 'h')].map((x) => [x.sp, x.sv + (x.hv ? ' Derfor er det interessant: ' + x.hv : '')]); };
  App.naevn = (n) => linksTil(n).map((l) => ({ m: l.m, slags: SLAGS[l.slags], k: K[l.m] })).filter((x, i, a) => a.findIndex((y) => y.k[0] === x.k[0]) === i);
  const stoetteTil = (n) => ST.filter((s) => s[4].includes(n));
  App.stoetteTil = stoetteTil;

  // ---------- Eksempelsvar ----------
  rute(/^\/komm\/svar$/, () => {
    main().innerHTML = `${tilbage}<h1>Gode svar</h1><p class="under">Ét fuldt svar til hvert af de 27 spørgsmål, skrevet til at blive sagt højt.</p>
      <p>Lav dit eget svar først. Læs så det her og se, hvad du manglede. Lær det ikke udenad: eksaminator kan høre det, og oplæsning er ikke tilladt.</p>
      <ul class="liste">${Q.map((q) => `<li><a href="#/komm/svar/${q.n}"><span class="nr">${q.n}</span><span class="navn">${esc(q.t)}<small>${esc(q.hvem)}</small></span></a></li>`).join('')}</ul>`;
  });
  rute(/^\/komm\/svar\/(\d+)$/, (n) => {
    n = +n; const q = find(n); if (!q) return gaa('/komm/svar'); const s = S[n];
    main().innerHTML = `<p class="tilbage"><a href="#/komm/${n}">${esc(q.t)}</a></p><h1>Et godt svar</h1><p class="under">Spørgsmål ${n}. ${esc(q.opg)}</p>
      <div class="raekke" role="group" aria-label="Længde"><button class="chip" data-lang="" aria-pressed="${!lang}">Kort, ca. ${Math.round(ord(n) / 120)} min.</button><button class="chip" data-lang="1" aria-pressed="${lang}">Lang, ca. ${Math.round(ordLang(n) / 120)} min.</button></div>
      <p class="tip">${lang ? 'Den lange udgave har tre stykker mere. Brug dem, du selv kan stå inde for. Lær dem ikke udenad.' : 'Lær den korte først. Du har op til 10 minutter, så den lange viser, hvad du kan lægge til.'} Der findes mange andre gode svar.</p>
      ${DELE.map(([k, t, u]) => { const e = lang && EKSTRA[k], ny = e ? `<div class="ekstra"><h3>${e[1]}</h3><p>${fremhaev(LANG[n][e[0]])}</p></div>` : ''; return `<section class="svardel"><h2>${t}</h2><p class="mrk">${u}</p>${k === 'slut' ? ny : ''}<p>${fremhaev(s[k])}</p>${k === 'slut' ? '' : ny}</section>`; }).join('')}
      <h2>Hvad skal med, og hvad løfter det?</h2><p><b>Skal med:</b> ${esc(LANG[n].skal)}</p><p><b>Løfter svaret:</b> ${esc(LANG[n].loeft)}</p><p class="dus">Eksamen er bestået eller ikke bestået. Få det første til at sidde, før du arbejder på det andet. Det er vores vurdering og ikke en officiel rettevejledning.</p>
      <h2>Derfor virker svaret</h2><ul>${s.godt.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <h2>Andre, du kan nævne</h2><p class="dus">Sig navnet, begrebet og hvad det lægger til. Én er nok, to er rigeligt.</p>
      <ul class="naevn">${App.naevn(n).map((x) => `<li><a href="#/komm/${x.m}">${esc(x.k[0])}</a>, <b>${esc(x.k[1])}</b>: ${esc(x.k[2])}. <small>${x.slags}</small></li>`).join('')}${stoetteTil(n).map((x) => `<li>${esc(x[0])}, <b>${esc(x[2])}</b>: ${esc(x[3])}</li>`).join('')}</ul>
      <h2>Stikord til dit papir</h2><ol>${s.ord.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="handling"><a class="knap" href="#/komm/husk/${n}">Lær det trin for trin</a><a class="knap to" href="#/komm/spg/${n}">Eksaminator spørger videre</a><a class="knap to" href="#/komm/ark/${n}">Huskeark</a><a class="knap to" href="#/komm/eksamen/${n}">Hel eksamen med dette</a></div>`;
    $$('[data-lang]').forEach((b) => { b.onclick = () => { lang = !!b.dataset.lang; const y = window.scrollY; App.vis(); window.scrollTo(0, y); }; });
  });

  // ---------- Eksaminator spørger videre ----------
  const FILTRE = [['alle', 'Alle slags'], ['f', 'Forbind to teorier'], ['d', 'Forklar dybere'], ['m', 'Modstand'], ['h', 'Hvad nu hvis']];
  let filter = 'alle';
  const unik = (l) => l.filter((x, i) => l.findIndex((y) => y.id === x.id) === i);
  rute(/^\/komm\/spg(?:\/(\d+))?$/, (n) => {
    n = n ? +n : 0; if (n && !find(n)) return gaa('/komm/spg');
    const passer = (x) => filter === 'alle' || x.slags === filter || (filter === 'd' && x.slags === 'o');
    const alle = n ? spoergsmaal(n) : unik(bland(Q).flatMap((q) => spoergsmaal(q.n)));
    const niv = (x) => (data().spg || {})[x.id], vaegt = (x) => ({ undefined: 3, 0: 5, 1: 2.5, 2: 0.8 }[niv(x)]);
    const lav = () => alle.filter(passer).map((x) => [Math.random() ** (1 / vaegt(x)), x]).sort((a, b) => b[0] - a[0]).slice(0, 5).map((x) => x[1]);
    let runde = lav(), i = 0, gik = 0; const igen = [];
    const top = () => `${n ? `<p class="tilbage"><a href="#/komm/${n}">${esc(find(n).t)}</a></p>` : tilbage}<h1>Eksaminator spørger videre</h1>
      ${i === 0 ? `<p class="under">Samtalen er halvdelen af eksamen. Svar højt i et halvt minut, før du ser svaret.</p><div class="raekke filtre" role="group" aria-label="Slags spørgsmål">${FILTRE.map(([k, t]) => `<button class="chip" data-f="${k}" aria-pressed="${k === filter}">${t}</button>`).join('')}</div>` : ''}`;
    function tegn() {
      const x = runde[i], q = find(x.n);
      main().innerHTML = `${top()}<p class="dus">${i + 1} af ${runde.length}</p>
        <article class="spkort"><p class="mrk">${GRAV[x.slags]} · du er oppe i ${esc(q.t.toLowerCase())} (${esc(q.hvem)})</p><h2>${esc(x.sp)}</h2></article>
        <button class="knap" id="se">Se et godt svar</button><div id="ud"></div>`;
      $$('[data-f]').forEach((b) => { b.onclick = () => { filter = b.dataset.f; runde = lav(); i = 0; tegn(); }; });
      $('#se').onclick = (e) => {
        e.target.remove(); $$('.filtre').forEach((f) => f.remove());
        $('#ud').innerHTML = `<p>${esc(x.sv)}</p>${x.hv ? `<p class="tip"><strong>Derfor er det interessant:</strong> ${esc(x.hv)}</p>` : ''}
          <p class="dus">Læs om <a href="#/komm/${x.n}">${esc(q.t.toLowerCase())}</a>${x.m ? ` og <a href="#/komm/${x.m}">${esc(find(x.m).t.toLowerCase())}</a>` : ''}.</p>
          <p><strong>Var du inde på det samme?</strong></p><div class="tre"><button class="knap to" data-v="0">Nej</button><button class="knap to" data-v="1">Næsten</button><button class="knap to" data-v="2">Ja</button></div>`;
        $$('[data-v]').forEach((b) => { b.onclick = () => {
          const v = +b.dataset.v, d = data(); d.spg = d.spg || {}; d.spg[x.id] = v; talOp();
          if (v === 2) gik++; if (!v) igen.push(x);
          if (++i < runde.length) { tegn(); window.scrollTo(0, 0); } else slut();
        }; });
      };
    }
    function slut() {
      main().innerHTML = `${tilbage}<h1>${gik === runde.length ? 'Du holdt stand' : 'Fem spørgsmål klaret'}</h1><p class="under">${gik} af ${runde.length} sad. ${igen.length ? 'Resten kommer oftere fra nu af.' : ''}</p>
        ${igen.length ? `<h2>Prøv dem her igen</h2><div class="begreber">${igen.map(App.spgHtml).join('')}</div>` : ''}
        <h2>Går du i stå til eksamen?</h2><ul><li>Gentag spørgsmålet med dine egne ord. Det giver ti sekunder og viser, at du lyttede.</li><li>Begynd med det begreb, du er sikker på, og arbejd dig hen mod svaret.</li><li>Sig hellere "det er jeg i tvivl om, men jeg ville undersøge det sådan her" end at gætte på et navn.</li></ul>
        <div class="handling"><button class="knap" id="igen">Fem til</button><a class="knap to" href="#/komm/kort${n ? '/' + n : ''}">Se kortet over kurset</a></div>`;
      window.scrollTo(0, 0); $('#igen').onclick = () => App.vis();
    }
    tegn();
  });

  // ---------- Kort over kurset ----------
  rute(/^\/komm\/kort(?:\/(\d+))?$/, (n) => {
    let valgt = n && find(+n) ? +n : 0, aaben = '';
    main().innerHTML = `${tilbage}<h1>Kort over kurset</h1><p class="under">Seks store spørgsmål og 27 teorier. Tryk på en teori, og se, hvem den taler med.</p>
      <p class="forklaring">${Object.entries(SLAGS).map(([k, t]) => `<span class="sl-${k}">${t}</span>`).join('')}</p>
      <div class="kort" id="kort"><svg aria-hidden="true"></svg>${KORT.map(([t, , , l]) => `<section><h2>${esc(t)}</h2><div>${l.map((x) => `<button data-n="${x}" aria-pressed="false">${esc(K[x][0])}<small>${esc(K[x][1])}</small></button>`).join('')}</div></section>`).join('')}</div>
      <div id="panel" class="panel" aria-live="polite" hidden></div>
      <h2>Kurset fortalt på to minutter</h2><p class="dus">Kan du fortælle det her med dine egne ord, kan du altid finde et perspektiv.</p>
      ${KORT.map(([t, sp, f, l], i) => `<h3>${i + 1}. ${esc(t)}</h3><p><em>${esc(sp)}</em> ${esc(f)}</p><p class="dus">Spørgsmål ${l.map((x) => `<a href="#/komm/${x}">${x}</a>`).join(', ')}</p>`).join('')}
      <h2>Flere navne fra pensum</h2><p class="dus">De har ikke deres eget eksamensspørgsmål, men er gode at bruge som perspektiv.</p>
      <ul class="naevn">${ST.map((s) => `<li><b>${esc(s[0])}</b> (${s[1]}), ${esc(s[2])}: ${esc(s[3])} <small>Godt i spørgsmål ${s[4].map((x) => `<a href="#/komm/${x}">${x}</a>`).join(', ')}</small></li>`).join('')}</ul>
      <a class="knap" href="#/komm/spg" id="oevl">Øv forbindelserne</a>`;
    $('#oevl').onclick = () => { filter = 'f'; };
    const kort = $('#kort'), svg = $('svg', kort), knap = (x) => $(`[data-n="${x}"]`, kort);
    function streger() {
      const r = kort.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
      const midt = (x) => { const b = knap(x).getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2]; };
      svg.innerHTML = valgt ? linksTil(valgt).map((l) => { const [a, b] = midt(valgt), [c, d] = midt(l.m); return `<path class="sl-${l.slags}" d="M${a} ${b}Q${(a + c) / 2 + (d - b) * 0.12} ${(b + d) / 2 - (c - a) * 0.12} ${c} ${d}"/>`; }).join('') : '';
    }
    function tegn() {
      const l = valgt ? linksTil(valgt) : [];
      $$('[data-n]', kort).forEach((b) => { const x = +b.dataset.n, f = l.find((y) => y.m === x); b.className = x === valgt ? 'valgt' : f ? 'sl-' + f.slags : valgt ? 'svag' : ''; b.setAttribute('aria-pressed', x === valgt); });
      streger();
      const p = $('#panel'); p.hidden = !valgt; if (!valgt) return;
      p.innerHTML = `<div class="raekke spred"><h2>${esc(K[valgt][0])}: ${esc(find(valgt).t.toLowerCase())}</h2><button class="link" id="luk">Luk</button></div><p>${esc(NU[valgt].k)} <a href="#/komm/${valgt}">Læs mere</a></p>
        ${l.map((x) => `<details data-id="${x.id}"${x.id === aaben ? ' open' : ''}><summary><span class="sl-${x.slags}">${SLAGS[x.slags]}</span> ${esc(K[x.m][0])}, ${esc(K[x.m][1])}</summary><p><b>${esc(x.sp)}</b></p><p>${esc(x.sv)}</p><p class="dus">${esc(x.hv)}</p></details>`).join('')}`;
      p.scrollTop = 0; $('#luk').onclick = () => { valgt = 0; tegn(); };
    }
    kort.onclick = (e) => { const b = e.target.closest('[data-n]'); if (!b) return; valgt = +b.dataset.n === valgt ? 0 : +b.dataset.n; aaben = ''; tegn(); if (valgt) { const t = knap(valgt).getBoundingClientRect(); if (t.bottom > innerHeight * 0.52 || t.top < 60) window.scrollBy(0, t.top - innerHeight * 0.25); } };
    const ny = () => streger(); window.addEventListener('resize', ny); App.vedSkift(() => window.removeEventListener('resize', ny));
    tegn();
  });

  // ---------- Husk det ----------
  const huskStatus = () => Object.keys(data().husk || {}).length;
  rute(/^\/komm\/husk$/, () => {
    const h = data().husk || {};
    main().innerHTML = `${tilbage}<h1>Husk det</h1><p class="under">Til eksamen har du kun hovedet med. Her øver du dig i at undvære teksten, lidt ad gangen.</p>
      <div class="handling"><a class="knap stor" href="#/komm/husk/lyn">27 teorier på 10 minutter <small>Navn, begreb og betydning</small></a><a class="knap stor to" href="#/komm/husk/krog">Billeder, der sidder fast <small>Gæt teorien ud fra billedet</small></a></div>
      <p><a href="#/komm/husk/kold">Fem kolde starter</a>: Træk et spørgsmål, og sig de første sætninger, før der er gået 20 sekunder.</p>
      <h2>Lær et svar trin for trin</h2><p>Du begynder med hele svaret og ender med kun spørgsmålet. For hvert trin forsvinder der mere. Hvert svar tager omkring et kvarter. Fordel dem over flere dage.</p>
      <p class="dus">${huskStatus()} af 27 er nået til sidste trin.</p>
      <ul class="liste">${Q.map((q) => `<li><a href="#/komm/husk/${q.n}"><span class="nr">${q.n}</span><span class="navn">${esc(q.t)}<small>${esc(q.hvem)}</small></span><span class="st ${h[q.n] ? 'sikker' : ''}">${h[q.n] ? 'Uden tekst' : ''}</span></a></li>`).join('')}</ul>`;
  });
  const TRIN = [['Tekst', 'Læs det højt én gang. Læg mærke til rækkefølgen.'], ['Huller', 'Sig svaret højt, og fyld hullerne. Tryk på et hul, hvis du går i stå.'], ['Start', 'Kun de første ord i hver sætning er tilbage. Sig resten med dine egne ord. Det behøver ikke være ordret.'], ['Stikord', 'Læg stikordene i rækkefølge, og fortæl svaret ud fra dem.'], ['Alene', 'Nu er der ingen hjælp. Tal, til du ikke kan mere, og tjek så.']];
  const saetninger = (t) => rens(t).match(/[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g) || [t];
  rute(/^\/komm\/husk\/(\d+)$/, (n) => {
    n = +n; const q = find(n); if (!q) return gaa('/komm/husk'); const s = S[n]; let t = 0;
    function tegn() {
      const dele = (f) => DELE.map(([k, navn]) => `<h3>${navn}</h3><p class="hultekst">${f(s[k])}</p>`).join('');
      const hul = (svar) => `<button class="hul" data-svar="${esc(svar)}" aria-label="Vis ordet">${'\u2007'.repeat(Math.min(16, Math.max(5, svar.length)))}</button>`;
      const krop = [
        () => dele(fremhaev),
        () => dele((x) => x.split('*').map((y, i) => (i % 2 ? hul(y) : esc(y))).join('')),
        () => dele((x) => saetninger(x).map((y) => { const o = y.trim().split(' '); return o.length < 6 ? esc(y) : `${esc(o.slice(0, 3).join(' '))} <button class="hul lang" data-svar="${esc(o.slice(3).join(' '))}" aria-label="Vis resten af sætningen">…</button> `; }).join('')),
        () => `<p class="tip"><strong>Billede:</strong> ${esc(s.krog)}</p><ol class="plads" id="plads"></ol><div class="valgliste" id="bunke"></div><p id="byg" aria-live="polite"></p>`,
        () => `<div class="midt"><p class="ur" id="ur"></p></div><div class="begreber">${DELE.map(([k, navn, u]) => `<details><summary>${navn} <small>${u}</small></summary><p>${fremhaev(s[k])}</p></details>`).join('')}</div>`][t]();
      main().innerHTML = `<p class="tilbage"><a href="#/komm/husk">Husk det</a></p><ol class="trin">${TRIN.map(([navn], i) => `<li${i === t ? ' aria-current="step"' : ''}${i < t ? ' class="ok"' : ''}>${navn}</li>`).join('')}</ol>
        <h1 class="lille">${n}. ${esc(q.t)}</h1><p>${esc(q.opg)}</p><p class="under">${TRIN[t][1]}</p>${krop}
        <p class="raekke">${t ? '<button class="knap to" id="til">Et trin tilbage</button>' : ''}<button class="knap" id="frem">${t < 4 ? 'Fjern mere' : 'Færdig'}</button></p>`;
      window.scrollTo(0, 0);
      $$('.hul').forEach((b) => { b.onclick = () => { const x = document.createElement('b'); x.className = 'beg'; x.textContent = b.dataset.svar; b.replaceWith(x); }; });
      if (t === 3) byg();
      if (t === 4) App.ur($('#ur'), 600, () => besked('Ti minutter er gået'));
      if (t) $('#til').onclick = () => { t--; tegn(); };
      $('#frem').onclick = () => {
        if (t < 4) { t++; talOp(); return tegn(); }
        const d = data(); d.husk = d.husk || {}; d.husk[n] = App.idag(); gem(); talOp();
        main().innerHTML = `<h1>Du sagde det uden tekst</h1><p class="under">Prøv igen om et par dage, og begynd da på trin 4. Det er pausen, der får det til at sidde.</p><div class="handling"><a class="knap" href="#/komm/spg/${n}">Få spørgsmål til det</a><a class="knap to" href="#/komm/husk">Vælg et andet</a></div>`; window.scrollTo(0, 0);
      };
    }
    function byg() {
      const lagt = [], bunke = bland(s.ord);
      const vis = () => {
        $('#plads').innerHTML = lagt.map((x) => `<li>${esc(x)}</li>`).join('');
        $('#bunke').innerHTML = bunke.filter((x) => !lagt.includes(x)).map((x) => `<button class="knap to">${esc(x)}</button>`).join('');
        $$('#bunke button').forEach((b) => { b.onclick = () => {
          if (b.textContent === s.ord[lagt.length]) { lagt.push(b.textContent); $('#byg').textContent = lagt.length === s.ord.length ? 'Rækkefølgen sidder. Fortæl nu svaret højt ud fra stikordene.' : ''; vis(); const f = $('#bunke button'); if (f) f.focus({ preventScroll: true }); }
          else { b.classList.add('gal'); $('#byg').textContent = 'Ikke endnu. Tænk: åbning, begreber, eksempel, perspektiv, kritik.'; }
        }; });
      };
      vis();
    }
    tegn();
  });

  // Billederne: gæt teorien
  rute(/^\/komm\/husk\/krog$/, () => {
    const runde = bland(Q).slice(0, 9); let i = 0, ret = 0;
    const tegn = () => {
      const q = runde[i], valg = bland([q, ...bland(Q.filter((x) => x.n !== q.n && x.hvem !== q.hvem)).slice(0, 3)]);
      main().innerHTML = `<p class="tilbage"><a href="#/komm/husk">Husk det</a></p><h1 class="lille">Hvilken teori er det?</h1><p class="dus">${i + 1} af ${runde.length}</p>
        <article class="spkort"><p class="krogtekst">${esc(S[q.n].krog)}</p></article><div class="valgliste">${valg.map((v) => `<button class="knap to" data-s="${v.n}">${esc(v.t)}<small>${esc(v.hvem)}</small></button>`).join('')}</div><div id="ud" aria-live="polite"></div>`;
      $$('[data-s]').forEach((b) => { b.onclick = () => {
        const ok = +b.dataset.s === q.n; if (ok) ret++;
        $$('[data-s]').forEach((c) => { c.disabled = true; if (+c.dataset.s === q.n) c.classList.add('ret'); else if (c === b) c.classList.add('gal'); });
        $('#ud').innerHTML = `<p><strong>${ok ? 'Rigtigt.' : 'Ikke helt.'}</strong> ${esc(NU[q.n].k)}</p><button class="knap" id="n">Næste</button>`; talOp();
        $('#n').onclick = () => { if (++i < runde.length) tegn(); else { main().innerHTML = `<h1>${ret} af ${runde.length} rigtige</h1><p class="under">Et billede, du selv finder på, sidder endnu bedre. Skriv dit eget eksempel ind på siden for spørgsmålet.</p><div class="handling"><button class="knap" id="igen">Ni til</button><a class="knap to" href="#/komm/husk">Husk det</a></div>`; $('#igen').onclick = () => App.vis(); } };
        $('#n').focus({ preventScroll: true });
      }; });
    };
    tegn();
  });

  // Alle 27 i træk: navn, begreb, betydning. Dem, du ikke kunne, kommer igen til sidst
  rute(/^\/komm\/husk\/lyn$/, () => {
    let koe = bland(Q).map((q) => q.n), klaret = 0; const alle = koe.length, sve = new Set();
    const tegn = () => {
      if (!koe.length) { talOp(); main().innerHTML = `<h1>Alle 27 er igennem</h1><p class="under">${sve.size ? 'Dem her drillede:' : 'Du kunne dem alle i første forsøg.'}</p><ul>${[...sve].map((n) => `<li><a href="#/komm/${n}">${esc(find(n).t)}</a>: ${esc(K[n][2])}</li>`).join('')}</ul><div class="handling"><button class="knap" id="igen">En gang til</button><a class="knap to" href="#/komm/ark/oversigt">Alle 27 på ét ark</a></div>`; $('#igen').onclick = () => App.vis(); return; }
      const n = koe[0], omvendt = Math.random() < 0.4, [navn, b, d] = K[n];
      main().innerHTML = `<p class="tilbage"><a href="#/komm/husk">Husk det</a></p><h1 class="lille">27 teorier på 10 minutter</h1><p class="dus">${klaret} af ${alle} klaret</p>
        <article class="spkort"><p class="mrk">${omvendt ? 'Hvem og hvilket begreb?' : `Spørgsmål ${n}. Hvad er det vigtigste begreb, og hvad betyder det?`}</p><h2>${esc(omvendt ? d[0].toUpperCase() + d.slice(1) + '.' : navn + ': ' + find(n).t.toLowerCase())}</h2></article><button class="knap" id="se">Vis</button><div id="ud"></div>`;
      $('#se').onclick = (e) => { e.target.remove(); $('#ud').innerHTML = `<p><b>${esc(navn)}, ${esc(b)}:</b> ${esc(d)}.</p><p class="tip">${esc(S[n].krog)}</p><div class="raekke"><button class="knap to" id="nej">Ikke endnu</button><button class="knap" id="ja">Den sad</button></div>`;
        $('#ja').onclick = () => { koe.shift(); klaret++; tegn(); }; $('#nej').onclick = () => { sve.add(n); koe.push(koe.shift()); tegn(); }; };
    };
    tegn();
  });

  // Kolde starter: det sværeste er de første 20 sekunder. Dem, man gik i stå i, bliver trukket oftere
  rute(/^\/komm\/husk\/kold$/, () => {
    const d = data(), vaegt = (q) => 3 - (d.kold[q.n] || 0) + Math.random() * 2;
    const runde = bland([...Q].sort((a, b) => vaegt(b) - vaegt(a)).slice(0, 5)); let i = 0, ret = 0;
    const tegn = () => {
      const q = runde[i], s = S[q.n], start = saetninger(s.ind).slice(0, 2).join('').trim();
      main().innerHTML = `<p class="tilbage"><a href="#/komm/husk">Husk det</a></p><h1 class="lille">Kold start</h1><p class="dus">${i + 1} af ${runde.length}. Sig højt: Hvem er det, hvad handler teorien om, og hvilke tre begreber skal med?</p>
        <article class="spkort"><p class="mrk">Spørgsmål ${q.n}</p><h2>${esc(q.t)}</h2><p>${esc(q.opg)}</p></article><div class="midt"><p class="ur" id="ur"></p><button class="knap" id="se">Vis, hvordan det kan lyde</button></div><div id="ud" aria-live="polite"></div>`;
      window.scrollTo(0, 0);
      const u = App.ur($('#ur'), 20, () => vis());
      const vis = () => {
        u.stop(); if (!$('#se')) return; $('.midt').remove();
        $('#ud').innerHTML = `<h3>Sådan kan du begynde</h3><p>${esc(start)}</p><h3>Og så i den rækkefølge</h3><ol>${s.ord.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="tip">${esc(s.krog)}</p>
          <p><strong>Kom du i gang uden at tøve?</strong></p><div class="raekke"><button class="knap to" id="nej">Ikke endnu</button><button class="knap" id="ja">Ja</button></div>`;
        const videre = (ok) => { d.kold[q.n] = ok ? Math.min(3, (d.kold[q.n] || 0) + 1) : 0; if (ok) ret++; talOp(); if (++i < runde.length) return tegn();
          main().innerHTML = `<h1>${ret} af ${runde.length} kom i gang</h1><p class="under">Når du kan begynde på alle 27, er det værste ved lodtrækningen væk. ${Object.values(d.kold).filter(Boolean).length} af 27 er klaret mindst én gang.</p><div class="handling"><button class="knap" id="igen">Fem til</button><a class="knap to" href="#/komm/husk">Husk det</a></div>`; window.scrollTo(0, 0); $('#igen').onclick = () => App.vis(); };
        $('#ja').onclick = () => videre(true); $('#nej').onclick = () => videre(false); $('#ja').focus({ preventScroll: true });
      };
      $('#se').onclick = vis;
    };
    tegn();
  });

  // ---------- Huskeark til print ----------
  const ark = (n) => {
    const q = find(n), s = S[n], eget = (data().egne || {})[n];
    return `<article class="snyd"><header><b>${n}</b><div><h2>${esc(q.t)}</h2><p>${esc(q.hvem)}</p></div></header><p class="opgt">${esc(q.opg)}</p>
      <p class="hoved"><b>Kort sagt:</b> ${esc(NU[n].k)}</p>
      <div class="spalter"><div><h3>Begreber</h3><dl>${q.inv.map(([b, f]) => `<dt>${esc(b)}</dt><dd>${esc(f)}</dd>`).join('')}</dl></div>
      <div><h3>Svaret i seks stikord</h3><ol>${s.ord.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <h3>Eksempel</h3><p>${esc(q.eks[0])}</p>${eget ? `<p><b>Dit eget:</b> ${esc(eget)}</p>` : ''}
      <h3>Billede at huske på</h3><p>${esc(s.krog)}</p></div></div>
      <h3>Nævn også</h3><ul>${App.naevn(n).slice(0, 5).map((x) => `<li><b>${esc(x.k[0])}</b>, ${esc(x.k[1])}: ${esc(x.k[2])}</li>`).join('')}${stoetteTil(n).slice(0, 1).map((x) => `<li><b>${esc(x[0])}</b>, ${esc(x[2])}: ${esc(x[3])}</li>`).join('')}</ul>
      <div class="spalter"><div><h3>Teoriens svagheder</h3><ul>${q.kritik.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>Eksaminator kan spørge</h3><ul>${[G[n][1], G[n][2]].map((x) => `<li>${esc(x[1])}</li>`).join('')}<li>${esc(linksTil(n)[0].sp)}</li></ul></div></div>
      <p class="hoved"><b>Pas på:</b> ${esc(q.faelde)}</p></article>`;
  };
  const print = '<button class="knap ikkeprint" id="print">Print, eller gem som PDF</button>';
  const kobl = () => { $('#print').onclick = () => { document.body.dataset.print = 'snyd'; window.print(); }; };
  rute(/^\/komm\/ark$/, () => {
    main().innerHTML = `${tilbage}<h1>Huskeark</h1><p class="under">Et snydeark til træningen: én side pr. spørgsmål. Du må ikke have det med til eksamen, så brug det til at tjekke dig selv.</p>
      <div class="handling"><a class="knap stor" href="#/komm/ark/oversigt">Alle 27 på ét ark <small>Navn, begreb og billede</small></a><a class="knap stor to" href="#/komm/ark/alle">Alle 27 huskeark <small>27 sider til print</small></a></div>
      <p class="tip"><strong>Bedst udbytte:</strong> Skriv dit eget ark fra hukommelsen først. Sammenlign bagefter, og skriv det ind, du manglede, med en anden farve.</p>
      <ul class="liste">${Q.map((q) => `<li><a href="#/komm/ark/${q.n}"><span class="nr">${q.n}</span><span class="navn">${esc(q.t)}<small>${esc(q.hvem)}</small></span></a></li>`).join('')}</ul>`;
  });
  rute(/^\/komm\/ark\/(\d+)$/, (n) => {
    n = +n; if (!find(n)) return gaa('/komm/ark');
    main().innerHTML = `<p class="tilbage ikkeprint"><a href="#/komm/ark">Huskeark</a></p><h1 class="skjult">Huskeark ${n}</h1>${ark(n)}<p class="raekke ikkeprint">${print}<a class="knap to" href="#/komm/svar/${n}">Se et helt svar</a></p>
      <p class="raekke spred ikkeprint">${n > 1 ? `<a href="#/komm/ark/${n - 1}">Forrige ark</a>` : '<span></span>'}${n < 27 ? `<a href="#/komm/ark/${n + 1}">Næste ark</a>` : ''}</p>`; kobl();
  });
  rute(/^\/komm\/ark\/alle$/, () => { main().innerHTML = `<p class="tilbage ikkeprint"><a href="#/komm/ark">Huskeark</a></p><h1 class="ikkeprint">Alle 27 huskeark</h1><p class="ikkeprint">${print}</p>${Q.map((q) => ark(q.n)).join('')}`; kobl(); });
  rute(/^\/komm\/ark\/oversigt$/, () => {
    main().innerHTML = `<p class="tilbage ikkeprint"><a href="#/komm/ark">Huskeark</a></p><article class="snyd oversigt"><h1>Hele kurset på ét ark</h1>
      ${KORT.map(([t, sp, , l]) => `<section><h2>${esc(t)} <small>${esc(sp)}</small></h2><ul>${l.map((n) => `<li><b>${n}. ${esc(K[n][0])}</b>, <i>${esc(K[n][1])}</i>: ${esc(K[n][2])}.</li>`).join('')}</ul></section>`).join('')}
      <section><h2>Gode at nævne</h2><ul>${ST.map((s) => `<li><b>${esc(s[0])}</b>, <i>${esc(s[2])}</i>: ${esc(s[3])}</li>`).join('')}</ul></section>
      <section><h2>Et godt oplæg</h2><ol>${DELE.map(([, t, u]) => `<li><b>${t}:</b> ${u.toLowerCase()}</li>`).join('')}</ol></section></article><p class="ikkeprint">${print}</p>`; kobl();
  });
})();
