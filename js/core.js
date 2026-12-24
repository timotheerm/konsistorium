// Fælles kerne: gemt fremgang, sider, ure og små hjælpere. Alt gemmes kun i din egen browser.
window.App = (() => {
  const NOEGLE = 'eksamenstraener-v1';
  const DAG = 86400000;
  const tom = () => ({ v: 1, komm: {}, beg: {}, dat: {}, typer: {}, fejl: [], proever: {}, puslespil: {}, datoer: { komm: '', dat: '' }, dage: {}, spg: {}, husk: {}, egne: {}, dbeg: {}, kold: {}, moen: {} });
  let data = tom();
  let kanGemme = true;
  try {
    const raa = localStorage.getItem(NOEGLE);
    if (raa) data = Object.assign(tom(), JSON.parse(raa));
  } catch (e) { kanGemme = false; }

  function gem() {
    try { localStorage.setItem(NOEGLE, JSON.stringify(data)); } catch (e) { kanGemme = false; }
  }
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const idag = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
  const main = () => document.getElementById('side');
  const $ = (v, rod) => (rod || main()).querySelector(v);
  const $$ = (v, rod) => [...(rod || main()).querySelectorAll(v)];
  const bland = (a, r = Math.random) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // Hvor mange opgaver er lavet i dag (til forsiden)
  function talOp() { const k = idag(); data.dage[k] = (data.dage[k] || 0) + 1; gem(); }

  // Dage til en dato som yyyy-mm-dd, eller null
  function dageTil(dato) {
    if (!dato) return null;
    const [y, m, d] = dato.split('-').map(Number);
    const n = Math.round((new Date(y, m - 1, d).getTime() - idag()) / DAG);
    return Number.isFinite(n) ? n : null;
  }

  // Hvor mange dage der er til nye spørgsmål. De sidste tre dage er til at gentage, når der er tid til det
  const nyDage = (dage) => (dage > 6 ? dage - 3 : Math.max(1, dage));

  // Ure stopper af sig selv, når man skifter side
  const ure = new Set();
  function ur(el, sekunder, naarSlut) {
    const slut = Date.now() + sekunder * 1000;
    let faerdig = false;
    const vis = () => {
      const rest = Math.max(0, Math.round((slut - Date.now()) / 1000));
      const t = Math.floor(rest / 3600), m = Math.floor(rest / 60) % 60, s = rest % 60;
      el.textContent = (t ? t + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
      el.classList.toggle('snart', rest <= 60);
      if (rest === 0 && !faerdig) { faerdig = true; stop(); if (naarSlut) naarSlut(); }
    };
    const id = setInterval(vis, 500);
    const stop = () => { clearInterval(id); ure.delete(stop); };
    ure.add(stop);
    vis();
    return { stop, brugt: () => Math.round(sekunder - Math.max(0, (slut - Date.now()) / 1000)) };
  }

  // Sider: #/komm/7 slår op i ruterne [regex, funktion]
  const ruter = [];
  const rute = (re, fn) => ruter.push([re, fn]);
  const oprydning = new Set();
  const vedSkift = (fn) => oprydning.add(fn);
  function vis() {
    [...ure].forEach((s) => s());
    [...oprydning].forEach((f) => f());
    oprydning.clear();
    const sti = decodeURIComponent(location.hash.replace(/^#/, '')) || '/';
    document.body.classList.remove('ren');
    for (const [re, fn] of ruter) {
      const m = sti.match(re);
      if (m) {
        main().innerHTML = '';
        fn(...m.slice(1));
        const h = main().querySelector('h1');
        document.title = (h ? h.textContent + ' · ' : '') + 'Eksamenstræner';
        document.querySelectorAll('[data-nav]').forEach((a) => {
          const her = a.dataset.nav === '/' ? sti === '/' : sti.startsWith(a.dataset.nav);
          if (her) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
        });
        window.scrollTo(0, 0);
        return;
      }
    }
    location.hash = '#/';
  }
  const gaa = (sti) => { if (location.hash === '#' + sti) vis(); else location.hash = '#' + sti; };
  function start() { window.addEventListener('hashchange', vis); vis(); }

  function besked(tekst) {
    const b = document.getElementById('besked');
    b.textContent = tekst; b.classList.add('vis');
    clearTimeout(besked.t); besked.t = setTimeout(() => b.classList.remove('vis'), 2600);
  }
  async function kopier(tekst, svar) {
    try { await navigator.clipboard.writeText(tekst); }
    catch (e) {
      const t = document.createElement('textarea');
      t.value = tekst; document.body.append(t); t.select();
      document.execCommand('copy'); t.remove();
    }
    besked(svar || 'Kopieret');
  }

  // Spørgsmål, der skal ses igen: 0 = i dag, ellers om 1, 3 eller 6 dage
  function planlaeg(n, svar) {
    const k = data.komm[n] || { niv: 0, set: 0 };
    k.niv = svar === 'fast' ? 0 : svar === 'naesten' ? Math.max(1, Math.min(k.niv, 1)) : Math.min(3, k.niv + 1);
    k.set += 1;
    k.sidst = Date.now();
    k.naeste = idag() + [0, 1, 3, 6][k.niv] * DAG;
    data.komm[n] = k;
    talOp();
    return Math.round((k.naeste - idag()) / DAG);
  }

  return { data: () => data, gem, esc, $, $$, main, bland, idag, DAG, dageTil, nyDage, ur, rute, vis, gaa, start, besked, kopier, planlaeg, talOp, vedSkift,
    kanGemme: () => kanGemme,
    udskift(ny) { if (!ny || ny.v !== 1) throw new Error('forkert fil'); data = Object.assign(tom(), ny); gem(); },
    nulstil() { data = tom(); gem(); } };
})();
