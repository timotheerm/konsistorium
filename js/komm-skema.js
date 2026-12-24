// Kommunikation: hele kurset i ét skema, sorteret efter det, KU siger, man skal kunne sammenligne
(() => {
  const { esc, $, $$, main, rute } = App;
  const Q = window.KOMM, S = window.KOMM_SKEMA, T = window.KOMM_SLAGS;
  let valgt = '';
  rute(/^\/komm\/skema$/, () => {
    main().innerHTML = `<p class="tilbage"><a href="#/komm">Kommunikation</a></p><h1>Kurset i ét skema</h1>
      <p class="under">Du skal kunne sige, hvad der er ens og forskelligt ved at tale sammen i samme rum og gennem et medie. Her er hver teoris svar.</p>
      <p class="dus">Vælg en slags kommunikation. Så ser du de teorier, du kan sætte op mod hinanden.</p>
      <div class="raekke" role="group" aria-label="Slags kommunikation">${['', ...Object.keys(T)].map((k) => `<button class="chip" data-k="${k}">${k ? T[k][0] : 'Alle'}</button>`).join('')}</div>
      <p class="dus" id="om" aria-live="polite"></p><div id="rk"></div>
      <h2>Prøv selv</h2><p>Vælg to teorier fra samme gruppe. Sig højt, hvad de er enige om, og hvor de skilles. <a href="#/komm/sammenlign">Få to teorier trukket</a></p>`;
    const vis = () => {
      $$('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === valgt)));
      const l = Q.filter((q) => !valgt || S[q.n][0].includes(valgt));
      $('#om').textContent = valgt ? `${T[valgt][1]}. ${l.length} teorier.` : `${l.length} teorier.`;
      $('#rk').innerHTML = l.map((q) => `<article class="skemarad"><h3><a href="#/komm/${q.n}">${q.n}. ${esc(q.t)}</a></h3><p class="mrk">${esc(q.hvem)} · ${S[q.n][0].map((k) => T[k][0].toLowerCase()).join(', ')}</p><p>${esc(S[q.n][1])}</p></article>`).join('');
    };
    $$('.chip').forEach((b) => { b.onclick = () => { valgt = b.dataset.k; vis(); }; });
    vis();
  });
})();
