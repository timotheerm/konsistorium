// Kør med: node test/test.mjs  (ingen pakker nødvendige)
import fs from 'node:fs';

globalThis.window = {};
const rod = new URL('..', import.meta.url);
for (const f of ['data/komm-data.js', 'data/komm-nutid.js', 'data/komm-forfattere.js', 'data/komm-svar.js', 'data/komm-net.js', 'data/komm-grav.js', 'data/komm-kilder.js', 'data/komm-skema.js', 'data/komm-lang.js', 'data/datalogi-opgaver.js', 'data/proever.js', 'data/proever-tema.js', 'data/dat-begreber.js', 'js/generatorer.js', 'js/eksamenstyper.js']) {
  (0, eval)(fs.readFileSync(new URL(f, rod), 'utf8'));
}
const { KOMM, KOMM_CASES, KOMM_NUTID, FORFATTERE, KOMM_SVAR, KOMM_KERNE, KOMM_LINKS, KOMM_KORT, KOMM_STOETTE, KOMM_GRAV, KOMM_KILDER, KOMM_SKEMA, KOMM_SLAGS, KOMM_LANG } = window;
const { DAT, PROEVER, PROEVER_TEMA, DAT_BEGREBER, DAT_PAR, DAT_MOENSTRE, DAT_OPSKRIFT, Gen, Typer } = window;
let fejl = 0;
let tjek = 0;
const ok = (b, ...hvad) => { tjek++; if (!b) { fejl++; console.log('FEJL', ...hvad); } };
const emner = new Set(DAT.emner.map((e) => e.id));

// Kommunikation
ok(KOMM.length === 27 && KOMM.every((q, i) => q.n === i + 1), '27 spørgsmål i rækkefølge');
for (const q of KOMM) {
  ok(q.inv.length >= 4 && q.inv.every((x) => x.length === 2 && x[1].length > 10), q.n, 'inventar');
  ok(q.eks.length >= 2 && q.per.length >= 2 && q.kritik.length >= 2 && q.disp.length >= 4 && q.spg.length >= 4 && q.faelde, q.n, 'mangler indhold');
}
ok(KOMM_CASES.length >= 15, 'situationer');
for (const q of KOMM) {
  const d = KOMM_NUTID[q.n];
  ok(d && d.k.length > 30 && d.nu.length === 3 && d.nu.every((x) => x.length === 4), q.n, 'nutid');
  for (const x of d.nu) ok(q.inv.some((i) => i[0] === x[1]), q.n, 'begrebet findes ikke i inventaret:', x[1]);
  ok(FORFATTERE.some((f) => f.q.includes(q.n)), q.n, 'ingen forfatter');
}
ok(new Set(FORFATTERE.map((f) => f.id)).size === FORFATTERE.length, 'forfatter-id skal være unikke');
for (const f of FORFATTERE) ok(f.hvem && f.tid && f.ref && f.brug && f.vaerk.length && f.kilder.every((k) => /^https:/.test(k[1])), f.id, 'mangler felter');

// Kilder: hvert spørgsmål skal have en reference, korte citater og en ærlig status
for (const q of KOMM) {
  const sk = KOMM_SKEMA[q.n];
  ok(sk && sk[0].length && sk[0].every((x) => KOMM_SLAGS[x]) && sk[1].length > 40, q.n, 'skema');
  const l = KOMM_LANG[q.n], antal = (o) => Object.values(o).filter((x) => typeof x === 'string').join(' ').split(/\s+/).length;
  for (const d of ['eks', 'per', 'kritik']) ok(l[d].split(/\s+/).length > 80 && (l[d].match(/\*/g) || []).length % 2 === 0, q.n, 'lang udgave', d);
  ok(l.skal.length > 20 && l.loeft.length > 20 && antal(l) < 460, q.n, 'skal og løfter');
  const k = KOMM_KILDER[q.n];
  ok(k && /^(laest|delvis|web|fore)$/.test(k.status) && k.tekst.length > 40, q.n, 'kilde');
  ok(k.citater.length + (k.gengiv || []).length > 0, q.n, 'ingen citater eller henvisninger');
  for (const [hvad, c, side] of k.citater) ok(hvad && side && c.split(/\s+/).length <= 40, q.n, 'citatet er for langt eller mangler sidetal', c);
  ok(k.status !== 'fore' || k.tjek?.length, q.n, 'usikre spørgsmål skal sige hvad der er usikkert');
  for (const f of k.fri || []) ok(/^https:/.test(f[1]), q.n, 'link');
}

// Svar, forbindelser og opfølgende spørgsmål
for (const q of KOMM) {
  const s = KOMM_SVAR[q.n], tekst = s && [s.ind, s.inv, s.eks, s.per, s.slut].flat().join(' ');
  ok(s && tekst.split(/\s+/).length > 300 && s.ord.length === 6 && s.krog && s.godt.length === 3, q.n, 'svar');
  ok(s && (tekst.match(/\*/g) || []).length % 2 === 0, q.n, 'stjerner skal komme i par');
  ok(KOMM_KERNE[q.n]?.length === 3, q.n, 'kerne');
  ok(KOMM_GRAV[q.n]?.length === 3 && KOMM_GRAV[q.n].every((x) => /^[dmh]$/.test(x[0]) && x[2].length > 40), q.n, 'opfølgende spørgsmål');
  ok(KOMM_LINKS.filter((l) => l[0] === q.n || l[1] === q.n).length >= 2, q.n, 'mindst to forbindelser');
  ok(KOMM_KORT.some((k) => k[3].includes(q.n)), q.n, 'mangler på kortet');
}
for (const l of KOMM_LINKS) ok(l.length === 6 && l[0] !== l[1] && KOMM[l[0] - 1] && KOMM[l[1] - 1] && 'busl'.includes(l[2]), 'forbindelse', l[0], l[1]);
for (const x of KOMM_STOETTE) ok(x.length === 5 && x[4].every((n) => KOMM[n - 1]), 'støtteforfatter', x[0]);

// Generatorer: facit skal kunne genkendes som rigtigt, og et ændret svar som forkert
for (const g of Gen.navne) {
  for (let i = 0; i < 300; i++) {
    const o = Gen.lav(g, i);
    ok(emner.has(o.emne) && o.opg && o.hvorfor && o.felter.length, g, i, 'mangler felter');
    for (const f of o.felter) {
      ok(Gen.ret(f, f.s).ok, g, i, f.s);
      ok(!Gen.ret(f, f.s + '7').ok, g, i, 'forkert svar godtaget', f.s);
    }
    ok(JSON.stringify(Gen.lav(g, i)) === JSON.stringify(o), g, 'samme kode skal give samme opgave');
    if (g === 'moenter') ok(o.felter[0].s.split(', ').length > +o.felter[1].s, 'møntreglen skal være et modeksempel', o.opg);
  }
}
for (const e of emner) ok(Gen.forEmne(e).length >= 2, e, 'for få generatorer');

// Skriv kode: løsningen skal bestå sine egne tests
const kald = (kode, k) => new Function(kode + '\n;return (' + k + ')')();
for (const o of DAT.skriv) for (const [k, v] of o.test) ok(JSON.stringify(kald(o.facit, k)) === JSON.stringify(v), o.id, k);
for (const o of [...DAT.fejl, ...DAT.forklar, ...DAT.puslespil, ...DAT.skriv]) ok(emner.has(o.emne), o.id, 'ukendt emne');
for (const o of DAT.puslespil) new Function(o.linjer.join('\n'));
for (const p of PROEVER) ok(p.opgaver.length === 13 && p.opgaver.reduce((a, o) => a + o.p, 0) === 100, p.id, '13 opgaver og 100 point');

// Prøver med tema: samme rækkefølge og point som i januar 2026
for (const p of PROEVER_TEMA) {
  ok(/^[D-H]$/.test(p.id) && p.opgaver.map((o) => o.p).join() === Typer.T.map((t) => t.p).join(), p.id, '14 opgaver med de rigtige point');
  for (const o of p.opgaver) {
    ok(emner.has(o.emne) && o.dele.reduce((a, d) => a + d.p, 0) === o.p, p.id, o.n, 'point i dele');
    for (const d of o.dele) {
      ok(d.krit.reduce((a, k) => a + k[0], 0) === d.p, p.id, o.n, 'tjeklisten passer ikke med point');
      if (d.log) ok(Gen.koer(d.kode).linjer.join('\n') === d.log, p.id, o.n, 'output', d.log);
      for (const [k, v] of d.test || []) ok(JSON.stringify(kald(d.tjek, k)) === JSON.stringify(v), p.id, o.n, k);
    }
  }
}

// Begreber: linjer med console.log(...); // svar skal passe
ok(new Set(DAT_BEGREBER.flatMap((t) => t.b.map((b) => b[0]))).size === DAT_BEGREBER.reduce((a, t) => a + t.b.length, 0), 'begreber skal være unikke');
for (const t of DAT_BEGREBER) for (const [navn, d, kode, faelde] of t.b) {
  ok(d.length > 20 && faelde, navn, 'mangler felter');
  const svar = [...kode.matchAll(/console\.log\(.*\); \/\/ (.*)/g)].map((x) => x[1]);
  if (svar.length) { const ud = []; new Function('console', kode)({ log: (x) => ud.push(String(x)) }); ok(ud.join('\n') === svar.join('\n'), navn, ud, svar); }
}
for (const p of DAT_PAR) ok(p.length === 5 && (p[4] === 0 || p[4] === 1), 'par', p[0]);
for (const [navn, , kode, k, v] of DAT_MOENSTRE) if (k) ok(JSON.stringify(kald(kode, k)) === JSON.stringify(v), navn);
for (const t of Typer.T) ok(DAT_OPSKRIFT[t.n]?.[0].length >= 3, t.n, 'opskrift');

// De 14 opgavetyper: point, tjeklister og kode i facit
ok(Typer.T.reduce((a, t) => a + t.p, 0) === 100, 'typerne giver 100 point');
for (const [n, x] of [...Typer.T.map((t) => [t.n, false]), [9, true], [14, true]]) {
  const set = new Set();
  for (let i = 0; i < 300; i++) {
    const o = Typer.lav(n, i, x);
    set.add(o.titel + o.dele[0].opg);
    ok(emner.has(o.emne) && o.titel && o.dele.reduce((a, d) => a + d.p, 0) === o.p, n, i, 'point i dele');
    for (const d of o.dele) {
      ok(d.krit.reduce((a, k) => a + k[0], 0) === d.p, n, i, 'tjeklisten passer ikke med point');
      ok(!/\bundefined\b(?=.*\d)|\bNaN\b|\[object/.test(d.opg + d.kode) && d.facit.length > 20, n, i, 'mærkelig tekst', d.opg);
      if (d.test) for (const [k, v] of d.test) ok(JSON.stringify(kald(d.tjek, k)) === JSON.stringify(v), n, i, k);
      if (d.log) ok(Gen.koer(d.tjek).linjer.join('\n') === d.log, n, i, d.log);
    }
    ok(JSON.stringify(Typer.lav(n, i, x)) === JSON.stringify(o), n, 'samme kode skal give samme opgave');
  }
}

console.log(`${tjek} tjek, ${fejl} fejl`);
process.exit(fejl ? 1 : 0);
