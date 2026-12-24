// Datalogi: den skriftlige eksamen
(() => {
  const { esc, $, $$, main, rute, gaa, ur, data, gem, bland, kopier, besked, talOp } = App;
  const D = window.DAT, Gen = window.Gen, Typer = window.Typer, tilf = (l) => l[Math.floor(Math.random() * l.length)];
  const emne = (id) => D.emner.find((e) => e.id === id);
  const FEJLTYPER = { laest: 'Læste forkert', forstod: 'Forstod det ikke', skrev: 'Skrev det forkert', tid: 'Skyndte mig' };
  const nyFroe = () => Math.random().toString(36).slice(2, 7);

  // ---------- Kode med farver ----------
  const ORD = /^(let|const|function|return|if|else|for|while|of|new|true|false|undefined|null)$/;
  function farv(kode, sprog) {
    const re = sprog === 'html'
      ? /(<!--[\s\S]*?-->)|("[^"\n]*")|(<\/?[a-z][a-z0-9]*|\/?>)|(\b\d+(?:px)?\b)|([A-Za-zÆØÅæøå_$][\wÆØÅæøå$]*)/g
      : /(\/\/.*)|("[^"\n]*"|`[^`]*`)|(\b\B)|(\b\d+(?:\.\d+)?\b)|([A-Za-zÆØÅæøå_$][\wÆØÅæøå$]*)/g;
    let ud = '', sidst = 0;
    kode.replace(re, (m, kom, str, tag, tal, id, pos) => {
      ud += esc(kode.slice(sidst, pos));
      const k = kom ? 'kk' : str ? 'ks' : tag ? 'kt' : tal ? 'kn' : ORD.test(id) ? 'ko' : /^\s*\(/.test(kode.slice(pos + m.length)) ? 'kf' : '';
      ud += k ? `<span class="${k}">${esc(m)}</span>` : esc(m);
      sidst = pos + m.length;
      return m;
    });
    return ud + esc(kode.slice(sidst));
  }
  const blok = (kode, sprog) => (kode ? `<pre class="kode" tabindex="0"><code>${farv(kode, sprog)}</code></pre>` : '');
  App.blok = blok;
  // a. b. c. på hver sin linje
  const opgTekst = (t) => esc(t).replace(/ (?=[b-f]\. )/g, '<br>').replace(/([.:]) (a\. )/, '$1<br>$2');
  // Facit blander forklaring og kode: kodelinjer samles i blokke med farver, resten er tekst
  const KODELINJE = /^\s*(function [\w(]|let |const |for \(|while \(|if \(|\} ?else|return\b.*[;{]$|document\.\w+\(|console\.log\(.*;$|<[a-z!/].*>$|\w+\(.*\);$|\}, .*;$|\{ .*\}$|\.[a-z]\w*\(.*\)[;,]?$|[.#]?[\w-]+( [\w.#-]+)? \{.*\}$|[\w.]+(\[[^\]]+\])?[\w.]* = .*;$|\w+(\.\w+)+\(.*(;|\{)$|[\])}]+[;,]?$)/;
  const erTrae = (l) => /[├└│]/.test(l || '');
  function facitHtml(t) {
    const L = t.replace(/([.:)]) (?=[b-f]\. )/g, '$1\n').split('\n'), art = [];
    L.forEach((l, i) => { art[i] = erTrae(l) || (erTrae(L[i + 1]) && !/[.:?]$/.test(l)) ? 't' : KODELINJE.test(l) || (/^\s{2,}\S/.test(l) && art[i - 1] === 'k') ? 'k' : ''; });
    L.forEach((l, i) => { if (!l.trim() && art[i - 1] === 'k') { const n = art.findIndex((x, j) => j > i && L[j].trim()); if (art[n] === 'k') for (let j = i; j < n; j++) art[j] = 'k'; } });
    let ud = '';
    for (let i = 0; i < L.length;) {
      let j = i; while (j < L.length && art[j] === art[i]) j++;
      const x = L.slice(i, j).join('\n').replace(/^\n+|\s+$/g, '');
      if (x) ud += art[i] ? blok(x, /^\s*<|^[.#]?[\w-]+( \w+)? \{/.test(x) ? 'html' : '') : `<p class="svar">${esc(x)}</p>`;
      i = j;
    }
    return ud;
  }
  App.facitHtml = facitHtml;

  const delHtml = (d, point) => `<p>${opgTekst(d.opg)}${point ? ` <small class="dus">(${d.p} point)</small>` : ''}</p>${blok(d.kode, d.sprog)}${d.figur || ''}`;

  function sporTabel(spor) {
    if (!spor || spor.length < 2) return '';
    const kol = [...new Set(spor.flatMap((r) => Object.keys(r)))];
    return `<div class="rul"><table class="spor"><caption>Variablerne trin for trin</caption><thead><tr>${kol.map((k) => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${spor.map((r) => `<tr>${kol.map((k) => `<td>${k in r ? esc(typeof r[k] === 'string' ? r[k] : Gen.fmt(r[k])) : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  // ---------- Fremgang pr. emne ----------
  function noter(e, ok) {
    const s = data().dat[e] || (data().dat[e] = { n: 0, sidste: [] });
    s.n++; s.sidste = [...s.sidste, ok ? 1 : 0].slice(-8);
    talOp();
  }
  function styrke(e) {
    const s = data().dat[e];
    if (!s) return { p: 0, st: 'ny', t: 'Ikke prøvet' };
    const p = s.sidste.reduce((a, b) => a + b, 0) / s.sidste.length;
    if (s.sidste.length >= 5 && p >= 0.8) return { p, st: 'sikker', t: 'Sikker' };
    if (s.sidste.length >= 3 && p < 0.6) return { p, st: 'igen', t: 'Øv mere' };
    return { p, st: 'paavej', t: 'På vej' };
  }
  App.datStyrke = () => D.emner.map((e) => Object.assign({ id: e.id, navn: e.navn }, styrke(e.id)));
  const vaegt = (e) => ({ ny: 3, igen: 4, paavej: 2, sikker: 0.6 }[styrke(e).st]);
  function vaelgEmne() {
    const v = D.emner.map((e) => vaegt(e.id)); let r = Math.random() * v.reduce((a, b) => a + b, 0);
    for (let i = 0; i < v.length; i++) if ((r -= v[i]) <= 0) return D.emner[i].id;
    return 'loekker';
  }
  function husk(o, dit, facit, type) {
    data().fejl.unshift({ t: Date.now(), emne: o.emne, titel: o.titel, dit: String(dit).slice(0, 300), facit: String(facit).slice(0, 300), type: type || '', gen: o.id, froe: o.froe });
    data().fejl = data().fejl.slice(0, 200); gem();
  }
  function spoergFejltype(rod) {
    rod.insertAdjacentHTML('beforeend', `<div class="hvorfor"><p><strong>Hvad gik galt?</strong></p><p class="raekke">${Object.entries(FEJLTYPER).map(([k, v]) => `<button class="chip" data-ft="${k}">${v}</button>`).join('')}</p></div>`);
    $$('[data-ft]', rod).forEach((b) => { b.onclick = () => { data().fejl[0].type = b.dataset.ft; gem(); $$('[data-ft]', rod).forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
  }

  // ---------- Forside for Datalogi ----------
  rute(/^\/dat$/, () => {
    const s = App.datStyrke(), svag = s.filter((x) => x.st === 'igen'), n = Object.values(data().dat).reduce((a, x) => a + x.n, 0);
    main().innerHTML = `<h1>Datalogi</h1>
      <p class="under">Skriftlig eksamen. 3 timer uden hjælpemidler, og du kan ikke køre koden. Du skal kunne læse, forklare og skrive kode uden hjælp.</p>
      <div class="handling">
        <a class="knap stor" href="#/dat/traen/blandet">Træn nu <small>Nye opgaver hver gang. Du får mest af det, du er svag i</small></a>
        <a class="knap stor to" href="#/dat/proever">Prøveeksamen <small>14 opgaver og 100 point, som i januar 2026</small></a>
      </div>
      ${n < 10 ? '<p class="tip"><strong>Ny her?</strong> <a href="#/dat/hul">Find dine huller</a> med 10 korte opgaver, én fra hvert område.</p>' : svag.length ? `<p class="tip"><strong>Svagest lige nu:</strong> ${svag.slice(0, 3).map((x) => `<a href="#/dat/traen/${x.id}">${esc(x.navn)}</a>`).join(', ')}</p>` : ''}
      <h2>Øv som til eksamen</h2><div class="smaa">
        <a href="#/dat/typer"><b>De 14 opgavetyper</b>Øv eksamen én opgave ad gangen</a>
        <a href="#/dat/skriv"><b>Skriv kode</b>Skriv den uden hjælp, og prøv den bagefter</a>
        <a href="#/dat/moenstre"><b>Kodemønstre</b>Ti stumper, du skal kunne skrive i søvne</a>
        <a href="#/dat/fejl"><b>Find fejlen</b>Peg på linjen, der er forkert</a>
        <a href="#/dat/puslespil"><b>Kodepuslespil</b>Sæt linjerne i rækkefølge</a>
      </div>
      <h2>Lær at forklare</h2><div class="smaa">
        <a href="#/dat/begreber"><b>Begreber</b>${App.datBegrebStatus().kan} af ${App.datBegrebStatus().alle} sidder. Ti ad gangen</a>
        <a href="#/dat/forklar"><b>Forklar med ord</b>Korte svar, som til eksamen</a>
        <a href="#/dat/log"><b>Mine fejl</b>${data().fejl.length ? data().fejl.length + ' gemt' : 'Tom endnu'}</a>
      </div>
      <h2>På papir</h2><div class="smaa">
        <a href="#/dat/huskeark"><b>Huskeark</b>Kode, forskelle og begreber på fem sider</a>
        <a href="#/dat/ark"><b>Print et opgaveark</b>Opgaver på papir med facit</a>
      </div>
      <h2>Emner</h2><ul class="liste">${s.map((x) => `<li><a href="#/dat/traen/${x.id}"><span class="navn">${esc(x.navn)}<small>Uge ${emne(x.id).uge}</small></span><span class="st ${x.st}">${x.t}</span></a></li>`).join('')}</ul>`;
  });

  // ---------- Opgavekort ----------
  function visOpgave(o, rod, efter) {
    const id = 'f' + nyFroe();
    rod.innerHTML = `<article class="opg"><p class="mrk">${esc(emne(o.emne).navn)}</p><h2>${esc(o.titel)}</h2><p>${opgTekst(o.opg)}</p>${blok(o.kode, o.sprog)}
      <form>${o.felter.map((f, i) => `<div class="felt"><label for="${id}${i}">${esc(f.l)}</label>${f.valg
        ? `<select id="${id}${i}"><option value="">Vælg</option>${f.valg.map((v) => `<option>${esc(v)}</option>`).join('')}</select>`
        : f.flere ? `<textarea id="${id}${i}" rows="${f.s.split('\n').length}" spellcheck="false" autocapitalize="off"></textarea>`
          : `<input id="${id}${i}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false">`}<p class="dom" aria-live="polite"></p></div>`).join('')}
      <p class="raekke"><button class="knap" type="submit">Tjek svar</button><button class="link" type="button" data-vis>Vis facit</button></p></form><div class="facit"></div></article>`;
    const form = $('form', rod); let faerdig = false;
    const slut = (opgiv) => {
      if (faerdig) return; faerdig = true;
      const felter = $$('.felt', rod); let alleOk = true; const mine = [];
      o.felter.forEach((f, i) => {
        const el = $('input,select,textarea', felter[i]), r = opgiv && !el.value.trim() ? { ok: false } : Gen.ret(f, el.value), d = $('.dom', felter[i]);
        mine.push(el.value); el.disabled = true; felter[i].classList.add(r.ok ? 'rigtig' : 'forkert');
        if (!r.ok) alleOk = false;
        d.innerHTML = r.ok ? esc(r.note || 'Rigtigt') : `Facit: <b>${esc(f.s).replace(/\n/g, '<br>')}</b>`;
      });
      noter(o.emne, alleOk);
      $('.raekke', form).remove();
      const fa = $('.facit', rod);
      fa.innerHTML = `<p><strong>${alleOk ? 'Rigtigt.' : 'Ikke helt.'}</strong> ${esc(o.hvorfor)}</p>${sporTabel(o.spor)}`;
      if (!alleOk) { husk(o, mine.join(' / '), o.felter.map((f) => f.s).join(' / ')); spoergFejltype(fa); }
      efter(alleOk);
    };
    form.onsubmit = (e) => { e.preventDefault(); if (o.felter.some((f, i) => !$('input,select,textarea', $$('.felt', rod)[i]).value.trim())) return besked('Udfyld alle felter, eller vælg Vis facit'); slut(false); };
    $('[data-vis]', rod).onclick = () => slut(true);
    const f = $('input,textarea', rod); if (f && matchMedia('(pointer:fine)').matches) f.focus({ preventScroll: true });
  }
  function visFejl(o, rod, efter) {
    rod.innerHTML = `<article class="opg"><p class="mrk">${esc(emne(o.emne).navn)}</p><h2>Find fejlen</h2><p>${esc(o.opg)}</p><p class="dus">Tryk på den linje, der er forkert.</p>
      <div class="linjer">${o.kode.split('\n').map((l, i) => `<button data-l="${i + 1}"><i>${i + 1}</i><code>${farv(l) || ' '}</code></button>`).join('')}</div><div class="facit"></div></article>`;
    $$('[data-l]', rod).forEach((b) => { b.onclick = () => {
      const ok = +b.dataset.l === o.linje;
      $$('[data-l]', rod).forEach((x) => { x.disabled = true; if (+x.dataset.l === o.linje) x.classList.add('rigtig'); else if (x === b) x.classList.add('forkert'); });
      noter(o.emne, ok);
      const fa = $('.facit', rod);
      fa.innerHTML = `<p><strong>${ok ? 'Ja, linje ' + o.linje + '.' : 'Fejlen er i linje ' + o.linje + '.'}</strong> ${esc(o.hvorfor)}</p><p>Sådan kan den rettes:</p>${blok(o.ret)}`;
      if (!ok) { husk({ emne: o.emne, titel: 'Find fejlen: ' + o.opg }, 'linje ' + b.dataset.l, 'linje ' + o.linje); spoergFejltype(fa); }
      efter(ok);
    }; });
  }
  function visForklar(o, rod, efter) {
    rod.innerHTML = `<article class="opg"><p class="mrk">${esc(emne(o.emne).navn)}</p><h2>${esc(o.q)}</h2><p class="dus">Svar i én til tre sætninger, på papir eller her.</p>
      <textarea rows="4" aria-label="Dit svar"></textarea><p class="raekke"><button class="knap" data-vis>Vis et godt svar</button></p><div class="facit"></div></article>`;
    $('[data-vis]', rod).onclick = (e) => {
      e.target.parentElement.remove();
      const fa = $('.facit', rod);
      fa.innerHTML = `<p>${esc(o.a)}</p><p><strong>Fik du pointen med?</strong></p><p class="raekke"><button class="chip" data-r="1">Ja</button><button class="chip" data-r="0">Nej</button></p>`;
      $$('[data-r]', fa).forEach((b) => { b.onclick = () => {
        $$('[data-r]', fa).forEach((x) => { x.disabled = true; x.setAttribute('aria-pressed', x === b); });
        const ok = b.dataset.r === '1'; noter(o.emne, ok); if (!ok) husk({ emne: o.emne, titel: o.q }, $('textarea', rod).value, o.a, 'forstod'); efter(ok);
      }; });
    };
  }

  // Næste opgave i et emne: mest generatorer, lidt find fejlen og forklar. Samme type kommer ikke to gange i træk.
  let sidste = '';
  function naeste(e, kunGen) {
    const valg = [...Gen.forEmne(e).map((g) => ['g', g, 3])];
    const andel = (liste, type, del) => { const l = liste.filter((x) => x.emne === e), v = valg.length * 3 * del; return l.map((x) => [type, x, v / l.length]); };
    if (!kunGen) valg.push(...[...andel(D.fejl, 'f', 0.25), ...andel(D.forklar, 'x', 0.2)]);
    const st = styrke(e), mulige = valg.filter((v) => (v[0] === 'g' ? v[1] : v[1].id) !== sidste);
    // Begynd let, og gør det sværere, når det går godt
    const max = st.st === 'ny' ? 2 : 3, filt = mulige.filter((v) => v[0] !== 'g' || Gen.G[v[1]].niv <= max);
    const p = filt.length ? filt : valg; let r = Math.random() * p.reduce((a, v) => a + v[2], 0);
    const v = p.find((x) => (r -= x[2]) <= 0) || p[0];
    sidste = v[0] === 'g' ? v[1] : v[1].id;
    return v;
  }
  const visNoget = (v, rod, efter) => (v[0] === 'g' ? visOpgave(Gen.lav(v[1], nyFroe()), rod, efter) : v[0] === 'f' ? visFejl(v[1], rod, efter) : visForklar(v[1], rod, efter));

  rute(/^\/dat\/traen\/(\w+)$/, (e) => {
    const bl = e === 'blandet'; if (!bl && !emne(e)) return gaa('/dat');
    let nr = 0, rigtige = 0;
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1 class="lille">${bl ? 'Blandet træning' : esc(emne(e).navn)}</h1><p class="dus" id="tael">Løs den i hovedet eller på papir. Skriv så svaret.</p><div id="rum"></div><p id="videre" class="raekke"></p>`;
    const ny = () => {
      $('#videre').innerHTML = '';
      visNoget(naeste(bl ? vaelgEmne() : e), $('#rum'), (ok) => {
        nr++; if (ok) rigtige++;
        $('#tael').textContent = `${rigtige} rigtige ud af ${nr}`;
        $('#videre').innerHTML = '<button class="knap stor" id="n">Næste opgave</button>';
        $('#n').onclick = () => { ny(); window.scrollTo(0, 0); };
        if (matchMedia('(pointer:fine)').matches) $('#n').focus({ preventScroll: true });
      });
    };
    ny();
  });

  // ---------- Find dine huller ----------
  rute(/^\/dat\/hul$/, () => {
    const plan = ['typer', 'betingelser', 'loekker', 'arrays', 'funktioner', 'css', 'dom', 'mfr', 'rekursion', 'grafer']; let i = 0; const res = [];
    main().innerHTML = '<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1 class="lille">Find dine huller</h1><p class="dus" id="tael"></p><div id="rum"></div><p id="videre" class="raekke"></p>';
    const ny = () => {
      if (i >= plan.length) return slut();
      $('#tael').textContent = `Opgave ${i + 1} af ${plan.length}. Ved du det ikke, så vælg Vis facit.`; $('#videre').innerHTML = '';
      visNoget(naeste(plan[i], true), $('#rum'), (ok) => {
        res.push([plan[i], ok]); i++;
        $('#videre').innerHTML = `<button class="knap stor" id="n">${i < plan.length ? 'Næste opgave' : 'Se resultatet'}</button>`;
        $('#n').onclick = () => { ny(); window.scrollTo(0, 0); };
      });
    };
    const slut = () => {
      const huller = res.filter((x) => !x[1]);
      main().innerHTML = `<h1>${res.length - huller.length} af ${res.length} rigtige</h1>
        ${huller.length ? `<p class="under">Begynd med det her:</p><ul class="liste">${huller.map((x) => `<li><a href="#/dat/traen/${x[0]}"><span class="navn">${esc(emne(x[0]).navn)}</span><span class="st igen">Øv</span></a></li>`).join('')}</ul>` : '<p class="under">Ingen huller i denne omgang. Så er du klar til en prøveeksamen.</p>'}
        <p class="dus">Én opgave pr. område siger ikke alt. Resultatet bliver mere sikkert, når du træner videre.</p>
        <div class="handling"><a class="knap" href="#/dat/traen/blandet">Træn blandet</a><a class="knap to" href="#/dat/proever">Prøveeksamen</a></div>`;
      window.scrollTo(0, 0);
    };
    ny();
  });

  // ---------- Find fejlen og Forklar ----------
  function raekke(navn, liste, vis) {
    let l = bland(liste), i = 0;
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1 class="lille">${navn}</h1><p class="dus" id="tael"></p><div id="rum"></div><p id="videre" class="raekke"></p>`;
    const ny = () => {
      $('#tael').textContent = `${i + 1} af ${l.length}`; $('#videre').innerHTML = '';
      vis(l[i], $('#rum'), () => { i++; if (i >= l.length) { l = bland(liste); i = 0; } $('#videre').innerHTML = '<button class="knap stor" id="n">Næste</button>'; $('#n').onclick = () => { ny(); window.scrollTo(0, 0); }; });
    };
    ny();
  }
  rute(/^\/dat\/fejl$/, () => raekke('Find fejlen', D.fejl, visFejl));
  rute(/^\/dat\/forklar$/, () => raekke('Forklar med ord', D.forklar, visForklar));

  // ---------- Kodepuslespil ----------
  rute(/^\/dat\/puslespil$/, () => raekke('Kodepuslespil', D.puslespil, (o, rod, efter) => {
    let ude = bland([...o.linjer, ...o.ekstra]), inde = [];
    const tegn = () => {
      rod.innerHTML = `<article class="opg"><p class="mrk">${esc(emne(o.emne).navn)}</p><h2>${esc(o.titel)}</h2><p>${esc(o.opg)}</p><p class="dus">Tryk på linjerne i den rigtige rækkefølge. ${o.ekstra.length === 1 ? 'Én linje' : 'Nogle linjer'} skal ikke bruges.</p>
        <h3>Dit program</h3><div class="linjer plads">${inde.map((l, i) => `<button data-ud="${i}"><i>${i + 1}</i><code>${farv(l)}</code></button>`).join('') || '<p class="dus">Tomt endnu</p>'}</div>
        <h3>Linjer</h3><div class="linjer">${ude.map((l, i) => `<button data-ind="${i}"><code>${farv(l.trim())}</code></button>`).join('')}</div>
        <p class="raekke"><button class="knap" id="tjek"${inde.length ? '' : ' disabled'}>Tjek</button></p><div class="facit"></div></article>`;
      $$('[data-ind]', rod).forEach((b) => { b.onclick = () => { inde.push(ude.splice(+b.dataset.ind, 1)[0]); tegn(); }; });
      $$('[data-ud]', rod).forEach((b) => { b.onclick = () => { ude.push(inde.splice(+b.dataset.ud, 1)[0]); tegn(); }; });
      $('#tjek', rod).onclick = () => {
        // Ens linjer må gerne byttes, og indrykning ses bort fra
        const ok = inde.length === o.linjer.length && inde.every((l, i) => l.trim() === o.linjer[i].trim());
        const foerst = inde.findIndex((l, i) => !o.linjer[i] || l.trim() !== o.linjer[i].trim());
        const fa = $('.facit', rod);
        if (ok) { $$('button', rod).forEach((b) => { b.disabled = true; }); noter(o.emne, true); fa.innerHTML = `<p><strong>Rigtigt.</strong> ${esc(o.hvorfor)}</p>${blok(o.linjer.join('\n'))}`; efter(true); }
        else {
          fa.innerHTML = `<p><strong>Ikke endnu.</strong> ${foerst === -1 ? 'Der mangler linjer.' : `Se på linje ${foerst + 1}.`}</p><p><button class="link" id="opgiv">Vis løsningen</button></p>`;
          $('#opgiv', rod).onclick = () => { noter(o.emne, false); husk({ emne: o.emne, titel: 'Puslespil: ' + o.titel }, 'viste løsningen', o.linjer.join('\n')); fa.innerHTML = `<p>${esc(o.hvorfor)}</p>${blok(o.linjer.join('\n'))}`; efter(false); };
        }
      };
    };
    tegn();
  }));

  // ---------- Skriv kode og prøv den ----------
  // Din kode kører i en afskærmet arbejder og stoppes efter to sekunder, så en uendelig løkke ikke låser siden.
  function proev(kode, test) {
    return new Promise((ok) => {
      const src = `onmessage=function(e){var d=e.data;postMessage(d.test.map(function(t){try{return {v:JSON.stringify((new Function(d.kode+";return ("+t+")"))())}}catch(f){return {f:String(f&&f.name)+": "+String(f&&f.message)}}}))}`;
      let w; try { w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' }))); } catch (e) { return ok(null); }
      const tid = setTimeout(() => { w.terminate(); ok('tid'); }, 2000);
      w.onmessage = (e) => { clearTimeout(tid); w.terminate(); ok(e.data); };
      w.onerror = () => { clearTimeout(tid); w.terminate(); ok(null); };
      w.postMessage({ kode, test });
    });
  }
  const ens = (a, b) => JSON.stringify(sorter(a)) === JSON.stringify(sorter(b));
  const sorter = (v) => (Array.isArray(v) ? v.map(sorter) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorter(v[k])])) : v);
  App.proev = proev; App.ens = ens;
  App.proeveNavn = (p) => `Prøve ${p.id}: ${p.titel.replace(/^Prøveeksamen \w+: /, '')}`;
  rute(/^\/dat\/skriv$/, () => {
    const gjort = data().puslespil;
    const gr = [['Skriv en funktion', D.skriv.filter((x) => !x.id.startsWith('o-'))], ['Skriv om uden løkke: map, filter og reduce', D.skriv.filter((x) => x.id.startsWith('o-'))]];
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1>Skriv kode</h1><p class="under">Til eksamen kan du ikke køre koden. Skriv den derfor færdig, før du trykker Prøv koden.</p>
      ${gr.map(([t, l]) => `<h2>${t}</h2><ul class="liste">${l.map((x) => `<li><a href="#/dat/skriv/${x.id}"><span class="navn">${esc(x.titel)}<small>${esc(emne(x.emne).navn)}</small></span><span class="st ${gjort[x.id] ? 'sikker' : 'ny'}">${gjort[x.id] ? 'Løst' : ['Let', 'Mellem', 'Svær'][x.niv - 1]}</span></a></li>`).join('')}</ul>`).join('')}`;
  });
  rute(/^\/dat\/skriv\/([\w-]+)$/, (id) => {
    const o = D.skriv.find((x) => x.id === id); if (!o) return gaa('/dat/skriv');
    const nr = D.skriv.indexOf(o), n = D.skriv[(nr + 1) % D.skriv.length];
    main().innerHTML = `<p class="tilbage"><a href="#/dat/skriv">Skriv kode</a></p><p class="mrk">${esc(emne(o.emne).navn)}</p><h1>${esc(o.titel)}</h1><p>${esc(o.opg)}</p>
      <p class="dus">Eksempel: <code>${esc(o.test[0][0])}</code> giver <code>${esc(Gen.fmt(o.test[0][1], true))}</code></p>
      <label class="skjult" for="kode">Din kode</label><textarea id="kode" class="editor" rows="${Math.max(9, o.start.split('\n').length + 2)}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      <p class="raekke"><button class="knap" id="koer">Prøv koden</button><button class="link" id="hint">Hint</button><button class="link" id="fac">Vis en løsning</button></p>
      <div id="ud" aria-live="polite"></div><div id="hj"></div><p><a href="#/dat/skriv/${n.id}">Næste: ${esc(n.titel)}</a></p>`;
    const ed = $('#kode'); ed.value = o.start;
    ed.addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ed.setRangeText('  ', ed.selectionStart, ed.selectionEnd, 'end'); } });
    let forsoeg = 0;
    $('#koer').onclick = async () => {
      const uden = ed.value.replace(/\/\/.*$/gm, '').replace(/"[^"\n]*"/g, '""');
      const brud = [];
      (o.forbudt || (o.krav ? ['for', 'while', 'forEach'] : [])).forEach((f) => { if (new RegExp('(^|[^\\w])' + f + '(?![\\w])').test(uden)) brud.push(`Løs den uden ${f.replace(/\\/g, '')}.`); });
      if (o.krav) { const har = o.krav.filter((k) => uden.includes('.' + k + '(')); if (o.enAf ? !har.length : har.length < o.krav.length) brud.push(`Brug ${o.krav.join(o.enAf ? ' eller ' : ' og ')}.`); }
      const r = await proev(ed.value, o.test.map((t) => t[0]));
      if (!$('#ud')) return;
      if (r === 'tid') { $('#ud').innerHTML = '<p class="advar">Koden blev ikke færdig på to sekunder. Er der en løkke eller et kald, der aldrig stopper?</p>'; return; }
      if (!r) { $('#ud').innerHTML = '<p class="advar">Browseren kan ikke køre koden her. Sammenlign i stedet med løsningen.</p>'; return; }
      const res = o.test.map((t, i) => ({ k: t[0], forv: t[1], f: r[i].f, v: r[i].v === undefined ? undefined : JSON.parse(r[i].v) })).map((x) => ({ ...x, ok: !x.f && ens(x.v, x.forv) }));
      const alt = res.every((x) => x.ok) && !brud.length;
      $('#ud').innerHTML = `<ul class="test">${res.map((x) => `<li class="${x.ok ? 'rigtig' : 'forkert'}"><code>${esc(x.k)}</code><span>${x.ok ? 'giver ' + esc(Gen.fmt(x.v, true)) : x.f ? esc(x.f) : `gav ${esc(Gen.fmt(x.v, true))}, skulle give ${esc(Gen.fmt(x.forv, true))}`}</span></li>`).join('')}</ul>${brud.map((b) => `<p class="advar">${esc(b)}</p>`).join('')}${alt ? '<p><strong>Den virker.</strong> Kan du skrive den igen på papir uden at kigge?</p>' : ''}`;
      if (alt && !data().puslespil[o.id]) { data().puslespil[o.id] = 1; noter(o.emne, true); }
      else if (!alt && ++forsoeg === 1) noter(o.emne, false);
    };
    $('#hint').onclick = () => { $('#hj').innerHTML = `<p class="tip">${esc(o.hint)}</p>`; };
    $('#fac').onclick = () => { $('#hj').innerHTML = `<h2>En løsning</h2>${blok(o.facit)}<p class="dus">Der findes ofte flere rigtige.</p>`; };
  });

  // ---------- Prøveeksamener ----------
  // Bygger en ny prøve ud fra en kode: de 14 typer i samme rækkefølge som sidste år. Samme kode giver samme prøve hos alle.
  // Koder, der begynder med p5, har også klasser og p5.js med.
  const lavProeve = (kode) => ({ id: kode, titel: 'Prøve ' + kode, opgaver: Typer.T.map((t) => Typer.lav(t.n, 'proeve:' + kode, kode.startsWith('p5') && Typer.EKSTRA[t.n])) });
  // Tjeklisten med point. Hvert kryds lægger point til feltet nedenunder.
  const tjekliste = (d, k) => (d.krit ? `<fieldset class="krit"><legend>Sæt kryds ved det, du har med</legend>${d.krit.map(([p, t], i) => `<label><input type="checkbox" data-k="${k}" data-v="${p}" data-i="${i}"><span>${esc(t)}</span><b>${p}</b></label>`).join('')}</fieldset>` : '');
  const taelKryds = (rod, k) => $$(`[data-k="${k}"]:checked`, rod).reduce((a, x) => a + +x.dataset.v, 0);

  // ---------- Eksamens 14 opgavetyper ----------
  const typeSt = (id) => { const x = (data().typer || {})[id]; return x === undefined ? ['ny', 'Ikke prøvet'] : x >= 0.8 ? ['sikker', 'Sikker'] : x < 0.5 ? ['igen', 'Øv mere'] : ['paavej', 'På vej']; };
  rute(/^\/dat\/typer$/, () => {
    const rk = (t, x) => { const [c, u] = typeSt(t.n + (x ? 'x' : '')); return `<li><a href="#/dat/type/${t.n}${x ? 'x' : ''}"><span class="nr">${t.n}</span><span class="navn">${esc(t.navn)}<small>${t.p} point</small></span><span class="st ${c}">${u}</span></a></li>`; };
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1>De 14 opgavetyper</h1>
      <p class="under">Sådan var eksamen i januar 2026 bygget op: 14 opgaver, 100 point, og næsten alle bad om en forklaring. Øv én type ad gangen med nye opgaver og en tjekliste med point.</p>
      <ul class="liste">${Typer.T.map((t) => rk(t)).join('')}</ul>
      <h2>Var med sidste år</h2><p class="dus">De to typer står ikke i jeres grundbog i år. Tag dem, når resten sidder, og spørg jeres underviser, hvis du er i tvivl.</p>
      <ul class="liste">${Object.values(Typer.EKSTRA).map((t) => rk(t, 1)).join('')}</ul>
      <p class="dus">Opgaverne er vores egne. Eksamen i år kan se anderledes ud.</p>`;
  });
  rute(/^\/dat\/type\/(\d+)(x?)$/, (n, x) => {
    if (x ? !Typer.EKSTRA[n] : !Typer.T[n - 1]) return gaa('/dat/typer');
    const t = Typer.type(+n, x), foer = [];
    const ny = () => {
      let o; for (let i = 0; i < 12; i++) { o = Typer.lav(+n, nyFroe(), x); if (!foer.includes(o.titel + o.dele[0].opg + o.dele[o.dele.length - 1].opg)) break; }
      foer.push(o.titel + o.dele[0].opg + o.dele[o.dele.length - 1].opg);
      main().innerHTML = `<p class="tilbage"><a href="#/dat/typer">De 14 opgavetyper</a></p><p class="mrk">Opgave ${n} · ${t.p} point · cirka ${Math.round(t.p * 1.8)} minutter</p><h1>${esc(o.titel)}</h1>${x ? '' : App.opskrift(+n)}
        ${o.dele.map((d, i) => `<section class="opg">${delHtml(d, o.dele.length > 1)}<textarea rows="5" spellcheck="false" autocapitalize="off" aria-label="Dit svar, del ${i + 1}" placeholder="Skriv dit svar her eller på papir"></textarea><div class="facit" data-f="${i}"></div></section>`).join('')}
        <p class="raekke" id="k"><button class="knap stor" id="se">Se facit, og giv dig selv point</button></p>`;
      window.scrollTo(0, 0);
      $('#se').onclick = () => {
        o.dele.forEach((d, i) => { $(`[data-f="${i}"]`).innerHTML = `<h3>Et godt svar</h3>${d.facitFigur || ''}${facitHtml(d.facit)}${tjekliste(d, i)}`; });
        $('#k').innerHTML = `<strong id="sum">0 af ${t.p} point</strong> <button class="knap" id="n">Gem, og tag en ny</button>`;
        const sum = () => o.dele.reduce((a, d, i) => a + taelKryds(main(), i), 0);
        $$('[data-k]').forEach((c) => { c.onchange = () => { $('#sum').textContent = `${sum()} af ${t.p} point`; }; });
        $('#n').onclick = () => {
          const p = sum(), d = data(), id = n + x, del = p / t.p; d.typer = d.typer || {};
          d.typer[id] = d.typer[id] === undefined ? del : (d.typer[id] + 2 * del) / 3;
          noter(o.emne, del >= 0.6); gem(); besked(`${p} af ${t.p} point`); ny();
        };
        $('.facit').scrollIntoView({ block: 'nearest' });
      };
    };
    ny();
  });

  function hentProeve(id) {
    const tema = window.PROEVER_TEMA.find((p) => p.id === id);
    if (tema) return Object.assign({}, tema, { titel: 'Prøve ' + id + ': ' + tema.titel });
    const f = window.PROEVER.find((p) => p.id === id);
    if (f) return { id, titel: f.titel, opgaver: f.opgaver.map((o) => ({ n: o.n, emne: o.emne, titel: o.titel, p: o.p, dele: [{ p: o.p, opg: o.opg, kode: o.kode, sprog: /<\w|color:/.test(o.kode) ? 'html' : '', facit: o.facit }] })) };
    return /^[a-z0-9]{3,12}$/.test(id) ? lavProeve(id) : null;
  }
  App.hentProeve = hentProeve; App.delHtml = delHtml;
  const sumP = (r) => Object.values((r && r.point) || {}).reduce((a, b) => a + b, 0);
  rute(/^\/dat\/proever$/, () => {
    const R = data().proever, egne = Object.keys(R).filter((k) => ![...window.PROEVER_TEMA, ...window.PROEVER].some((p) => p.id === k));
    const rk = (id, navn, om) => { const r = R[id]; return `<li><a href="#/dat/proeve/${id}"><span class="navn">${esc(navn)}${om ? `<small>${esc(om)}</small>` : ''}</span><span class="st ${r ? (r.slut ? 'sikker' : 'paavej') : 'ny'}">${r ? (r.slut ? sumP(r) + ' point' : 'I gang') : 'Ikke prøvet'}</span></a></li>`; };
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1>Prøveeksamen</h1>
      <p class="under">14 opgaver og 100 point, bygget op som eksamen i januar 2026. Sæt 3 timer af mindst én gang.</p>
      <button class="knap stor" id="ny">Lav en ny prøve <small>Nye opgaver hver gang, med facit og point</small></button>
      <label class="valg"><input type="checkbox" id="p5"> <span>Tag klasser og p5.js med. Det var med sidste år, men står ikke i jeres grundbog i år</span></label>
      <h2>Fem prøver med tema</h2><p class="dus">14 opgaver og 100 point over årets pensum, med tjekliste til hvert svar. Gem mindst én til en rigtig generalprøve.</p><ul class="liste">${window.PROEVER_TEMA.map((p) => rk(p.id, App.proeveNavn(p), p.om)).join('')}</ul>
      <h2>Tre kortere prøver</h2><p class="dus">13 opgaver med mere kodelæsning og mindre at forklare.</p><ul class="liste">${window.PROEVER.map((p) => rk(p.id, App.proeveNavn(p))).join('')}</ul>
      ${egne.length ? `<h2>Dine andre prøver</h2><ul class="liste">${egne.map((k) => rk(k, 'Prøve ' + k)).join('')}</ul>` : ''}
      <h2>Samme prøve som en ven</h2><form id="ven" class="raekke"><label for="kode">Skriv prøvens kode</label><input id="kode" type="text" autocapitalize="off" autocomplete="off" size="8"><button class="knap to">Åbn</button></form>
      <p class="dus">Prøverne er lavet til træning. De er ikke officielle, og den rigtige eksamen kan se anderledes ud.</p>`;
    $('#ny').onclick = () => { let k = nyFroe(); while (k.startsWith('p5')) k = nyFroe(); gaa('/dat/proeve/' + ($('#p5').checked ? 'p5' + k.slice(0, 4) : k)); };
    $('#ven').onsubmit = (e) => { e.preventDefault(); const k = $('#kode').value.trim(), id = /^[a-h]$/i.test(k) ? k.toUpperCase() : k.toLowerCase(); if (hentProeve(id)) gaa('/dat/proeve/' + id); else besked('En kode har 3 til 12 bogstaver eller tal'); };
  });
  rute(/^\/dat\/proeve\/(\w+)$/, (id) => {
    const P = hentProeve(id); if (!P) return gaa('/dat/proever');
    const R = data().proever, r = R[id];
    if (r && r.slut) return resultat(P);
    if (r) return tag(P);
    main().innerHTML = `<p class="tilbage"><a href="#/dat/proever">Prøveeksamener</a></p><h1>${esc(P.titel)}</h1><p class="under">${P.opgaver.length} opgaver, 100 point, 3 timer, ingen hjælpemidler.</p>
      <div class="handling"><button class="knap stor" id="start">Tag den på skærmen <small>Sidste år skulle svarene skrives på en computer</small></button><a class="knap stor to" href="#/dat/proeve/${id}/papir">Print den <small>God til at lære koden udenad</small></a></div>
      <ul><li>Skriv i felterne her og ikke i VS Code. Til eksamen får du ingen hjælp til at finde fejl.</li><li>Læs alle opgaver igennem først, og begynd med det, du kan.</li><li>Regn med knap 2 minutter pr. point. Så er der tid til at læse det igennem til sidst.</li><li>Skriv altid noget. En forklaring i ord kan give point, selvom koden ikke er rigtig.</li></ul>
      <p class="raekke"><button class="link" id="del">Kopiér koden til en ven: ${esc(id)}</button></p>`;
    $('#start').onclick = () => { R[id] = { start: Date.now(), svar: {}, point: {} }; gem(); tag(P); };
    $('#del').onclick = () => kopier(id, 'Koden er kopieret. Din ven skriver den under Prøveeksamen');
  });
  function tag(P) {
    const r = data().proever[P.id], rest = Math.max(0, 3 * 3600 - Math.round((Date.now() - r.start) / 1000));
    main().innerHTML = `<div class="fast"><span class="ur lille" id="ur"></span><button class="link" id="skjul">Skjul uret</button></div><h1>${esc(P.titel)}</h1><p class="dus">Dine svar gemmes i browseren, mens du skriver.</p>
      ${P.opgaver.map((o) => `<section class="opg"><p class="mrk">Opgave ${o.n} · ${o.p} point</p><h2>${esc(o.titel)}</h2>${o.dele.map((d, i) => `${delHtml(d, o.dele.length > 1)}<textarea rows="${d.p > 5 ? 8 : 5}" spellcheck="false" autocapitalize="off" data-s="${o.n}.${i}" aria-label="Svar på opgave ${o.n}, del ${i + 1}">${esc(r.svar[o.n + '.' + i] || '')}</textarea>`).join('')}</section>`).join('')}
      <button class="knap stor" id="aflever">Aflever, og se facit</button>`;
    window.scrollTo(0, 0);
    ur($('#ur'), rest, () => besked('De 3 timer er gået'));
    $('#skjul').onclick = (e) => { const u = $('#ur'); u.hidden = !u.hidden; e.target.textContent = u.hidden ? 'Vis uret' : 'Skjul uret'; };
    $$('[data-s]').forEach((t) => { t.oninput = () => { r.svar[t.dataset.s] = t.value; gem(); }; });
    let sikker = false;
    $('#aflever').onclick = (e) => {
      const tomme = P.opgaver.filter((o) => o.dele.every((d, i) => !(r.svar[o.n + '.' + i] || '').trim())).map((o) => o.n);
      if (tomme.length && !sikker) { sikker = true; e.target.textContent = 'Aflever alligevel'; return besked('Du mangler opgave ' + tomme.join(', ')); }
      r.slut = Date.now(); gem(); resultat(P);
    };
  }
  function resultat(P) {
    const R = data().proever, r = R[P.id] || (R[P.id] = { svar: {}, point: {}, slut: Date.now(), papir: 1 });
    main().innerHTML = `<p class="tilbage"><a href="#/dat/proever">Prøveeksamener</a></p><h1>Ret din prøve</h1><p class="under">Sammenlign med facit, og giv dig selv point. Vær lige så streng, som du tror, en bedømmer er. Andre svar kan også være rigtige.</p>
      <div class="fast"><strong id="sum"></strong></div>
      ${P.opgaver.map((o) => `<section class="opg"><p class="mrk">Opgave ${o.n} · ${esc(emne(o.emne).navn)}</p><h2>${esc(o.titel)}</h2>${o.dele.map((d, i) => { const k = o.n + '.' + i; return `${delHtml(d)}<div class="side"><div><h3>Dit svar</h3><p class="svar">${esc(r.svar[k] || (r.papir ? 'På papir' : 'Ikke besvaret'))}</p></div><div><h3>Facit</h3>${d.facitFigur || ''}${facitHtml(d.facit)}</div></div>${tjekliste(d, k)}
        <label class="point">Point <input type="number" inputmode="numeric" min="0" max="${d.p}" step="1" data-p="${k}" data-e="${o.emne}" data-m="${d.p}" value="${r.point[k] ?? ''}"> af ${d.p}</label>`; }).join('')}</section>`).join('')}
      <div id="slut"></div><p class="raekke"><button class="link" id="om">Slet svarene, og tag prøven igen</button></p>`;
    window.scrollTo(0, 0);
    const opdater = () => {
      const p = $$('[data-p]'), givet = p.filter((x) => x.value !== ''), sum = sumP(r);
      $('#sum').textContent = `${sum} af 100 point` + (givet.length < p.length ? `, ${p.length - givet.length} mangler at blive rettet` : '');
      const pr = {}; givet.forEach((x) => { const e = pr[x.dataset.e] || (pr[x.dataset.e] = [0, 0]); e[0] += +x.value; e[1] += +x.dataset.m; });
      const svage = Object.entries(pr).filter(([, v]) => v[0] / v[1] < 0.6).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
      $('#slut').innerHTML = givet.length < p.length ? '' : `<h2>${sum} point</h2>${svage.length ? `<p>Her er der mest at hente:</p><ul class="liste">${svage.map(([e, v]) => `<li><a href="#/dat/traen/${e}"><span class="navn">${esc(emne(e).navn)}</span><span class="st igen">${v[0]} af ${v[1]}</span></a></li>`).join('')}</ul>` : '<p>Ingen områder under 60 procent. Flot.</p>'}<p class="dus">Point kan ikke oversættes til en karakter. Den afgør bedømmerne, og halvdelen kommer fra gruppearbejdet.</p>`;
      if (givet.length === p.length && !r.talt) { r.talt = 1; Object.entries(pr).forEach(([e, v]) => noter(e, v[0] / v[1] >= 0.6)); gem(); }
    };
    $$('[data-p]').forEach((x) => { x.oninput = () => { if (x.value === '') delete r.point[x.dataset.p]; else { const v = Math.max(0, Math.min(+x.dataset.m, Math.round(+x.value) || 0)); if (String(v) !== x.value) x.value = v; r.point[x.dataset.p] = v; } gem(); opdater(); }; });
    r.kryds = r.kryds || {};
    $$('[data-k]').forEach((c) => {
      const id = c.dataset.k + ':' + c.dataset.i; c.checked = !!r.kryds[id];
      c.onchange = () => { if (c.checked) r.kryds[id] = 1; else delete r.kryds[id]; const f = $(`[data-p="${c.dataset.k}"]`); f.value = taelKryds(main(), c.dataset.k); f.oninput(); };
    });
    $('#om').onclick = (e) => { if (e.target.dataset.ja) { delete R[P.id]; gem(); gaa('/dat/proeve/' + P.id); } else { e.target.dataset.ja = 1; e.target.textContent = 'Tryk igen for at slette svar og point'; } };
    opdater();
  }

  // ---------- Papir ----------
  const linjer = (n) => `<div class="skrivelinjer">${'<i></i>'.repeat(n)}</div>`;
  function papir(titel, under, opgaver, tilbage, ret) {
    document.body.classList.add('ren');
    main().innerHTML = `<div class="ikkeprint"><p class="tilbage"><a href="${tilbage}">Tilbage</a></p><p class="raekke"><button class="knap" id="p1">Print opgaverne</button><button class="knap to" id="p2">Print facit</button>${ret ? `<a class="knap to" href="${ret}">Ret prøven</a>` : ''}</p><p class="dus">Du kan også vælge "Gem som PDF" i printvinduet.</p></div>
      <div class="ark" id="ark"><header><h1>${esc(titel)}</h1><p>${esc(under)}</p></header>${opgaver.map((o) => `<section><h2>${o.n}. ${esc(o.titel)}${o.p ? ` <small>(${o.p} point)</small>` : ''}</h2>${o.dele.map((d) => `<p>${opgTekst(d.opg)}</p>${d.kode ? `<pre>${esc(d.kode)}</pre>` : ''}${d.figur || ''}${linjer(d.linjer || (d.p >= 5 ? 7 : 5))}`).join('')}</section>`).join('')}</div>
      <div class="ark" id="facit"><header><h1>Facit: ${esc(titel)}</h1></header>${opgaver.map((o) => `<section><h2>${o.n}. ${esc(o.titel)}</h2>${o.dele.map((d) => `${d.facitFigur || ''}${facitHtml(d.facit)}${d.krit ? `<ul class="kritp">${d.krit.map(([p, t]) => `<li>${p} point: ${esc(t)}</li>`).join('')}</ul>` : ''}`).join('')}</section>`).join('')}</div>`;
    const pr = (hvad) => { document.body.dataset.print = hvad; window.print(); };
    $('#p1').onclick = () => pr('ark'); $('#p2').onclick = () => pr('facit');
  }
  rute(/^\/dat\/proeve\/(\w+)\/papir$/, (id) => {
    const P = hentProeve(id); if (!P) return gaa('/dat/proever');
    papir(P.titel, `Kode: ${id}. 3 timer, ingen hjælpemidler, 100 point. Træning, ikke en officiel eksamen.`, P.opgaver, '#/dat/proeve/' + id, `#/dat/proeve/${id}/ret`);
  });
  rute(/^\/dat\/proeve\/(\w+)\/ret$/, (id) => { const P = hentProeve(id); if (P) resultat(P); else gaa('/dat/proever'); });
  rute(/^\/dat\/ark$/, () => {
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1>Print et opgaveark</h1><p class="under">8 opgaver på papir med facit for sig. Du får nye opgaver hver gang.</p>
      <a class="knap stor" href="#/dat/ark/blandet/${nyFroe()}">Blandede emner</a><h2>Eller ét emne</h2><ul class="liste">${D.emner.map((e) => `<li><a href="#/dat/ark/${e.id}/${nyFroe()}"><span class="navn">${esc(e.navn)}</span></a></li>`).join('')}</ul>`;
  });
  rute(/^\/dat\/ark\/(\w+)\/(\w+)$/, (e, froe) => {
    const bl = e === 'blandet'; if (!bl && !emne(e)) return gaa('/dat/ark');
    const r = Gen.terning('ark:' + froe), op = [];
    const fra = (o) => ({ titel: o.titel, dele: [{ opg: o.opg, kode: o.kode, facit: o.felter.map((f) => (o.felter.length > 1 ? f.l + ': ' : '') + f.s).join('\n') + '\n' + o.hvorfor, linjer: 3 }] });
    if (bl) for (const x of r.flere(D.emner, 8)) op.push(fra(Gen.lav(r.v(Gen.forEmne(x.id)), froe)));
    else {
      const g = Gen.forEmne(e); for (let i = 0; i < 5; i++) op.push(fra(Gen.lav(g[i % g.length], froe + i)));
      r.flere(D.fejl.filter((x) => x.emne === e), 1).forEach((f) => op.push({ titel: 'Find fejlen', dele: [{ opg: f.opg + ' Hvilken linje er forkert, og hvordan retter du den?', kode: f.kode, facit: `Linje ${f.linje}. ${f.hvorfor}\n${f.ret.trim()}`, linjer: 4 }] }));
      r.flere(D.forklar.filter((x) => x.emne === e), 8 - op.length).forEach((x) => op.push({ titel: 'Forklar', dele: [{ opg: x.q, kode: '', facit: x.a, linjer: 4 }] }));
      if (op.length < 8) r.flere(D.skriv.filter((x) => x.emne === e), 8 - op.length).forEach((x) => op.push({ titel: 'Skriv: ' + x.titel, dele: [{ opg: x.opg, kode: '', facit: x.facit, linjer: 8 }] }));
    }
    op.forEach((o, i) => { o.n = i + 1; });
    papir(bl ? 'Opgaveark: blandede emner' : 'Opgaveark: ' + emne(e).navn, 'Løs opgaverne uden computer.', op, '#/dat/ark');
  });

  // ---------- Mine fejl ----------
  rute(/^\/dat\/log$/, () => {
    const F = data().fejl, tael = {}; F.forEach((f) => { if (f.type) tael[f.type] = (tael[f.type] || 0) + 1; });
    const top = Object.entries(tael).sort((a, b) => b[1] - a[1])[0];
    const raad = { laest: 'Læs opgaven to gange, og sæt streg under det, der spørges om.', forstod: 'Vælg det emne, det sker oftest i, og tag fem opgaver i træk.', skrev: 'Skriv kode i hånden, og sammenlign tegn for tegn.', tid: 'Lav en variabeltabel, også når opgaven ser let ud.' };
    main().innerHTML = `<p class="tilbage"><a href="#/dat">Datalogi</a></p><h1>Mine fejl</h1>
      ${F.length ? `${top ? `<p class="tip"><strong>Oftest: ${FEJLTYPER[top[0]].toLowerCase()}.</strong> ${raad[top[0]]}</p>` : ''}<ul class="fejlliste">${F.slice(0, 50).map((f, i) => `<li><p class="mrk">${esc((emne(f.emne) || { navn: '' }).navn)}${f.type ? ' · ' + FEJLTYPER[f.type] : ''}</p><p><b>${esc(f.titel)}</b></p><p>Du skrev: <code>${esc(f.dit) || 'intet'}</code></p><p>Facit: <code>${esc(f.facit)}</code></p>${f.gen && Gen.G[f.gen] ? `<button class="link" data-igen="${i}">Prøv igen</button>` : ''}</li>`).join('')}</ul><div id="rum"></div>` : '<p class="under">Når du svarer forkert, bliver opgaven gemt her, så du kan prøve den igen.</p><a class="knap" href="#/dat/traen/blandet">Træn nu</a>'}`;
    $$('[data-igen]').forEach((b) => { b.onclick = () => {
      const f = F[+b.dataset.igen];
      main().innerHTML = '<p class="tilbage"><a href="#/dat/log" id="ret">Mine fejl</a></p><h1 class="lille">Prøv igen</h1><div id="rum"></div><p id="videre" class="raekke"></p>';
      $('#ret').onclick = (e) => { e.preventDefault(); gaa('/dat/log'); };
      window.scrollTo(0, 0);
      visOpgave(Gen.lav(f.gen, f.froe), $('#rum'), (ok) => { if (ok) { data().fejl = data().fejl.filter((x) => x !== f); gem(); } $('#videre').innerHTML = `<button class="knap" id="t">${ok ? 'Fjernet fra listen. Tilbage' : 'Tilbage til listen'}</button>`; $('#t').onclick = () => gaa('/dat/log'); });
    }; });
  });
})();
