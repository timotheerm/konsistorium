// Opgaver, der aldrig slipper op. Hver generator laver kode med nye tal og navne, og facit findes ved at køre koden.
// Linjer med //@ vises ikke. De gemmer variablernes værdier, så vi kan vise en variabeltabel i facit.
window.Gen = (() => {
  // Samme kode giver altid de samme opgaver, så to venner kan lave den samme prøve.
  function terning(froe) {
    let h = 1779033703 ^ String(froe).length;
    for (const c of String(froe)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    f.i = (fra, til) => fra + Math.floor(f() * (til - fra + 1));
    f.v = (liste) => liste[Math.floor(f() * liste.length)];
    f.flere = (liste, n) => { const b = [...liste]; for (let i = b.length - 1; i > 0; i--) { const j = f.i(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b.slice(0, n); };
    f.tal = (n, fra, til) => { const ud = new Set(); while (ud.size < n) ud.add(f.i(fra, til)); return [...ud]; };
    return f;
  }

  // Skriver en værdi, som konsollen ville vise den
  function fmt(v, inde) {
    if (typeof v === 'string') return inde ? '"' + v + '"' : v;
    if (Array.isArray(v)) return '[' + v.map((x) => fmt(x, true)).join(', ') + ']';
    if (v && typeof v === 'object') return '{ ' + Object.entries(v).map(([k, x]) => (/^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(k) ? k : '"' + k + '"') + ': ' + fmt(x, true)).join(', ') + ' }';
    return String(v);
  }
  const skjul = (kode) => kode.replace(/^[ \t]*\/\/@ .*\n?/gm, '').replace(/\n+$/, '');
  function koer(kode) {
    const linjer = [], spor = [];
    const js = kode.replace(/\/\/@ (.*)$/gm, (m, v) => '__s({ ' + v + ' });');
    const kopi = (v) => (v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v);
    new Function('console', '__s', js)(
      { log: (...a) => linjer.push(a.map((x) => fmt(x)).join(' ')) },
      (o) => spor.push(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, kopi(v)]))));
    return { linjer, spor };
  }
  // Almindelig "hvad skriver programmet"-opgave
  function output(emne, titel, kode, hvorfor, ekstra) {
    const { linjer, spor } = koer(kode);
    return Object.assign({ emne, titel, opg: linjer.length > 1 ? 'Hvad skriver programmet? Skriv én linje for hver udskrift.' : 'Hvad skriver programmet?',
      kode: skjul(kode), felter: [{ l: 'Output', s: linjer.join('\n'), flere: linjer.length > 1 }],
      hvorfor: typeof hvorfor === 'function' ? hvorfor(linjer, spor) : hvorfor, spor }, ekstra);
  }

  const NAVNE = ['Nora', 'Emil', 'Sofia', 'Malik', 'Freja', 'Jonas', 'Aya', 'Viktor', 'Liv', 'Omar', 'Clara', 'Bo', 'Ida', 'Sami'];
  const STEDER = ['Havn', 'Torv', 'Skov', 'Bro', 'Station', 'Park', 'Museum', 'Strand'];
  const VARER = ['kop', 'lampe', 'taske', 'hue', 'bog', 'plakat', 'paraply', 'kande'];
  const ORD = ['banan', 'kaffe', 'papaya', 'cykel', 'ananas', 'musik', 'kajak', 'vindue', 'regnbue', 'stjerne'];

  const G = {};

  // ---------- Typer og udtryk ----------
  G.plusTekst = { emne: 'typer', niv: 1, lav(r) {
    const a = r.i(2, 9), b = r.i(2, 9), n = r.v(['svar', 'antal', 'point']);
    return output('typer', 'Tekst eller tal?', `let ${n} = "${a}";\nconsole.log(${n} + ${b});\nconsole.log(Number(${n}) + ${b});\nconsole.log(${n} * ${b});\n`,
      `${n} er en tekst. + med en tekst sætter sammen: "${a}" + ${b} giver teksten ${a}${b}. Number(${n}) er tallet ${a}, så næste linje regner. * findes kun for tal, så dér laver JavaScript selv teksten om til et tal.`);
  } };
  G.typeof = { emne: 'typer', niv: 1, lav(r) {
    const u = r.flere([['5 + 2', 'number'], ['"5" + 2', 'string'], ['7 > 3', 'boolean'], ['"true"', 'string'], ['Number("12")', 'number'], ['[1, 2]', 'object'], ['"hej".length', 'number'], ['"a" === "b"', 'boolean'], ['String(40)', 'string']], 4);
    return { emne: 'typer', titel: 'Hvilken type?', opg: 'Skriv typen af hvert udtryk: number, string, boolean eller object.', kode: u.map((x, i) => `${'abcd'[i]}: ${x[0]}`).join('\n'),
      felter: u.map((x, i) => ({ l: 'abcd'[i], s: x[1], valg: ['number', 'string', 'boolean', 'object'] })),
      hvorfor: 'En sammenligning giver altid true eller false (boolean). + med mindst én tekst giver en tekst. .length er et tal. Et array har typen object.' };
  } };
  G.regnefoelge = { emne: 'typer', niv: 1, lav(r) {
    const a = r.i(2, 9), b = r.i(2, 6), c = r.i(2, 6), d = r.i(11, 29), e = r.i(3, 7);
    return output('typer', 'Regn i rigtig rækkefølge', `let a = ${a} + ${b} * ${c};\nlet b = ${d} % ${e};\nlet c = Math.floor(${d} / ${e});\nconsole.log(a, b, c);\n`,
      `Gange kommer før plus: ${b} * ${c} = ${b * c}, så a er ${a + b * c}. ${d} % ${e} er resten, når ${e} går op i ${d}: ${d % e}. Math.floor runder ned: ${e} går ${Math.floor(d / e)} hele gange op i ${d}.`);
  } };
  G.sammenlign = { emne: 'typer', niv: 2, lav(r) {
    const a = r.i(2, 9), b = r.i(10, 19);
    return output('typer', 'Lig med eller helt lig med', `console.log("${a}" == ${a});\nconsole.log("${a}" === ${a});\nconsole.log("${a}" === "${a}");\nconsole.log("${b}" < "${a}");\n`,
      `== laver typerne om først, så "${a}" og ${a} er ens. === kræver også samme type. Når begge sider er tekster, sammenlignes de tegn for tegn: "${b}" begynder med "1", og det kommer før "${a}".`);
  } };
  G.tildeling = { emne: 'typer', niv: 1, lav(r) {
    const a = r.i(2, 9), b = r.i(2, 9), c = r.i(2, 5);
    return output('typer', 'Variabler skifter værdi', `let x = ${a};\n//@ x\nlet y = x + ${b};\n//@ x, y\nx = x * ${c};\n//@ x, y\ny = y - 1;\n//@ x, y\nconsole.log(x, y);\n`,
      `y får sin værdi, da linjen kører. At x ændrer sig bagefter, ændrer ikke y.`);
  } };

  // ---------- Betingelser ----------
  G.graenser = { emne: 'betingelser', niv: 1, lav(r) {
    const a = r.i(3, 7), b = a + r.i(5, 9), v = r.v([a - 1, a, b, b + 1]);
    const [n, t1, t2, t3] = r.v([['alder', 'gratis', 'halv pris', 'fuld pris'], ['vind', 'let', 'frisk', 'hård'], ['point', 'bronze', 'sølv', 'guld']]);
    return output('betingelser', 'Lige på grænsen', `let ${n} = ${v};\nif (${n} < ${a}) {\n  console.log("${t1}");\n} else if (${n} <= ${b}) {\n  console.log("${t2}");\n} else {\n  console.log("${t3}");\n}\n`,
      `Betingelserne undersøges oppefra, og kun den første sande kører. ${v} < ${a} er ${v < a}` + (v < a ? '.' : `, og ${v} <= ${b} er ${v <= b}.`) + ' Test altid værdien lige på grænsen, når du læser < og <=.');
  } };
  G.toIf = { emne: 'betingelser', niv: 2, lav(r) {
    const s = r.i(5, 20), a = r.i(3, 12), b = r.i(8, 18);
    return output('betingelser', 'To if efter hinanden', `let x = ${s};\nif (x > ${a}) {\n  x = x - ${a};\n}\n//@ x\nif (x < ${b}) {\n  x = x * 2;\n} else {\n  x = 0;\n}\n//@ x\nconsole.log(x);\n`,
      'Der er to selvstændige if-sætninger. Den anden undersøger x, efter at den første måske har ændret værdien.');
  } };
  G.logik = { emne: 'betingelser', niv: 2, lav(r) {
    const alder = r.i(14, 22), med = r.v([true, false]), penge = r.i(20, 90), g = r.i(40, 70);
    return output('betingelser', 'Og, eller, ikke', `let alder = ${alder};\nlet medlem = ${med};\nlet penge = ${penge};\nconsole.log(alder >= 18 && medlem);\nconsole.log(alder >= 18 || medlem);\nconsole.log(!medlem && penge > ${g});\n`,
      `&& kræver, at begge sider er sande. || kræver mindst én. ! vender sandhedsværdien. alder >= 18 er ${alder >= 18}, medlem er ${med}, og penge > ${g} er ${penge > g}.`);
  } };

  // ---------- Løkker ----------
  G.sumLoekke = { emne: 'loekker', niv: 1, lav(r) {
    const s = r.i(1, 4), t = s + r.i(3, 5), op = r.v(['<', '<=']), st = r.i(0, 3);
    return output('loekker', 'Læg sammen i en løkke', `let sum = ${st};\nfor (let i = ${s}; i ${op} ${t}; i++) {\n  sum = sum + i;\n  //@ i, sum\n}\nconsole.log(sum);\n`,
      (l, sp) => `Løkken kører ${sp.length} gange. i ender på ${sp[sp.length - 1].i} i sidste runde, fordi betingelsen er i ${op} ${t}. sum starter på ${st}.`);
  } };
  G.loekkeIf = { emne: 'loekker', niv: 2, lav(r) {
    const t = r.i(6, 9), m = r.v([2, 3]), p = r.i(1, 3);
    return output('loekker', 'En betingelse i løkken', `let a = 0;\nlet b = 0;\nfor (let i = 1; i <= ${t}; i++) {\n  if (i % ${m} === 0) {\n    a = a + i;\n  } else {\n    b = b + ${p};\n  }\n  //@ i, a, b\n}\nconsole.log(a, b);\n`,
      `i % ${m} === 0 er sandt, når ${m} går op i i. I de runder vokser a med i. I resten vokser b med ${p}.`);
  } };
  G.skridt = { emne: 'loekker', niv: 2, lav(r) {
    const s = r.i(0, 3), k = r.i(2, 4), t = r.i(9, 14);
    const kode = `let antal = 0;\nfor (let i = ${s}; i < ${t}; i = i + ${k}) {\n  antal++;\n  //@ i, antal\n}\nconsole.log(antal);\n`, { spor } = koer(kode);
    return { emne: 'loekker', titel: 'Hvor mange runder?', opg: 'a. Hvor mange gange kører løkken? b. Hvilken værdi har i i den sidste runde?', kode: skjul(kode), spor,
      felter: [{ l: 'a. Antal runder', s: String(spor.length) }, { l: 'b. Sidste i', s: String(spor[spor.length - 1].i) }],
      hvorfor: `i er ${spor.map((x) => x.i).join(', ')}. Næste værdi ville være ${spor[spor.length - 1].i + k}, og den er ikke mindre end ${t}.` };
  } };
  G.whileHalv = { emne: 'loekker', niv: 2, lav(r) {
    const n = r.v([20, 24, 30, 36, 40, 50]), g = r.i(2, 4);
    return output('loekker', 'En while-løkke', `let x = ${n};\nlet runder = 0;\nwhile (x > ${g}) {\n  x = Math.floor(x / 2);\n  runder++;\n  //@ x, runder\n}\nconsole.log(x, runder);\n`,
      `Løkken kører, så længe x > ${g}. Betingelsen undersøges før hver runde, også den første.`);
  } };
  G.dobbeltLoekke = { emne: 'loekker', niv: 3, lav(r) {
    const a = r.i(2, 3), b = r.i(2, 4);
    return output('loekker', 'En løkke i en løkke', `let antal = 0;\nfor (let i = 1; i <= ${a}; i++) {\n  for (let j = 1; j <= ${b}; j++) {\n    antal = antal + i;\n    //@ i, j, antal\n  }\n}\nconsole.log(antal);\n`,
      `Den inderste løkke kører alle sine ${b} runder for hver eneste værdi af i.`);
  } };

  // ---------- Tekst ----------
  G.indeks = { emne: 'tekst', niv: 1, lav(r) {
    const o = r.v(ORD), i = r.i(1, 3);
    return output('tekst', 'Tegn i en tekst', `let ord = "${o}";\nconsole.log(ord[${i}]);\nconsole.log(ord[ord.length - 1]);\nconsole.log(ord.length);\nconsole.log(ord[ord.length]);\n`,
      `Det første tegn har indeks 0. "${o}" har ${o.length} tegn, så det sidste indeks er ${o.length - 1}. ord[ord.length] findes ikke og giver undefined.`);
  } };
  G.taelTegn = { emne: 'tekst', niv: 1, lav(r) {
    const o = r.v(['banan', 'papaya', 'ananas', 'kaffe', 'kajak', 'regnbue', 'stjerne', 'parade']), c = r.v([...new Set([...o].filter((x) => o.split(x).length > 2))]);
    return output('tekst', 'Tæl et bogstav', `let ord = "${o}";\nlet n = 0;\nfor (let i = 0; i < ord.length; i++) {\n  if (ord[i] === "${c}") {\n    n = n + 1;\n  }\n  //@ i, tegn: ord[i], n\n}\nconsole.log(n);\n`,
      `n vokser kun i de runder, hvor tegnet er "${c}".`);
  } };
  G.byg = { emne: 'tekst', niv: 2, lav(r) {
    const o = r.v(['sol', 'måne', 'kat', 'fisk', 'kode', 'træ', 'hund']), t = r.i(0, 2);
    const linje = ['ud = ord[i] + ud;', 'ud = ud + ord[i] + "-";', 'ud = ud + ord[i] + ord[i];'][t];
    return output('tekst', 'Byg en ny tekst', `let ord = "${o}";\nlet ud = "";\nfor (let i = 0; i < ord.length; i++) {\n  ${linje}\n  //@ i, ud\n}\nconsole.log(ud);\n`,
      ['Hvert tegn sættes foran det, der allerede er bygget. Derfor vendes teksten om.', 'Hvert tegn sættes bagest, efterfulgt af en streg. Der kommer også en streg efter det sidste tegn.', 'Hvert tegn sættes bagest to gange.'][t]);
  } };
  G.tekstmetoder = { emne: 'tekst', niv: 1, lav(r) {
    const o = r.v(['Kaffe', 'Musik', 'Cykel', 'Papir']), d = o.slice(1, 3);
    return output('tekst', 'Metoder på tekst', `let ord = "${o}";\nord.toUpperCase();\nconsole.log(ord);\nlet stor = ord.toUpperCase();\nconsole.log(stor, ord.includes("${d}"), stor.includes("${d}"));\n`,
      `En tekst kan ikke ændres. toUpperCase() giver en ny tekst, som forsvinder, hvis den ikke gemmes. includes skelner mellem store og små bogstaver.`);
  } };

  // ---------- Arrays ----------
  G.arrayPush = { emne: 'arrays', niv: 1, lav(r) {
    const t = r.tal(3, 2, 30), n = r.i(31, 50), i = r.i(0, 2);
    return output('arrays', 'Ændr et array', `let tal = ${fmt(t)};\ntal.push(${n});\n//@ tal\ntal[${i}] = tal[${i}] + 1;\n//@ tal\nconsole.log(tal);\nconsole.log(tal.length, tal[3], tal[4]);\n`,
      `push sætter ${n} bagest, så længden bliver 4 og det sidste indeks 3. tal[4] findes ikke og er undefined.`);
  } };
  G.stoerst = { emne: 'arrays', niv: 2, lav(r) {
    const t = r.tal(5, 1, 40), op = r.v(['>', '<']);
    return output('arrays', op === '>' ? 'Find det største' : 'Find det mindste', `let tal = ${fmt(t)};\nlet bedst = tal[0];\nlet skift = 0;\nfor (let i = 1; i < tal.length; i++) {\n  if (tal[i] ${op} bedst) {\n    bedst = tal[i];\n    skift++;\n  }\n  //@ i, "tal[i]": tal[i], bedst, skift\n}\nconsole.log(bedst, skift);\n`,
      `bedst gemmer det bedste bud indtil nu. skift tæller kun, når buddet bliver udskiftet, og løkken begynder ved indeks 1.`);
  } };
  G.arrayByg = { emne: 'arrays', niv: 2, lav(r) {
    const t = r.tal(5, 1, 20), g = [...t].sort((a, b) => a - b)[2], f = r.i(2, 3);
    return output('arrays', 'Byg et nyt array', `let tal = ${fmt(t)};\nlet ud = [];\nfor (let i = 0; i < tal.length; i++) {\n  if (tal[i] >= ${g}) {\n    ud.push(tal[i] * ${f});\n  }\n  //@ i, "tal[i]": tal[i], ud\n}\nconsole.log(ud);\n`,
      `Kun tal, der er ${g} eller mere, kommer med, og de ganges med ${f}, før de lægges i ud. Det oprindelige array er uændret.`);
  } };
  G.naboer2 = { emne: 'arrays', niv: 3, lav(r) {
    const t = r.tal(4, 1, 12);
    return output('arrays', 'Sammenlign naboer', `let tal = ${fmt(t)};\nlet ud = [];\nfor (let i = 0; i < tal.length - 1; i++) {\n  ud.push(tal[i + 1] - tal[i]);\n  //@ i, ud\n}\nconsole.log(ud);\n`,
      'Løkken stopper ét skridt før slutningen, fordi den kigger på både tal[i] og tal[i + 1]. Fire tal giver tre forskelle.');
  } };

  // ---------- Funktioner ----------
  G.returEllerLog = { emne: 'funktioner', niv: 1, lav(r) {
    const a = r.i(2, 9), k = r.i(2, 5), log = r.v([true, true, false]);
    return output('funktioner', 'return eller console.log', `function f(x) {\n  ${log ? 'console.log' : 'return '}(x * ${k});\n}\nlet svar = f(${a});\nconsole.log(svar);\n`,
      log ? `f skriver ${a * k}, men giver ingen værdi tilbage. Derfor er svar undefined.` : `f giver ${a * k} tilbage. Værdien gemmes i svar og skrives én gang.`);
  } };
  G.kaedekald = { emne: 'funktioner', niv: 2, lav(r) {
    const a = r.i(1, 6), p = r.i(1, 5), k = r.i(2, 4);
    return output('funktioner', 'Et kald inde i et kald', `function plus(x) {\n  return x + ${p};\n}\nfunction gange(x) {\n  return x * ${k};\n}\nconsole.log(plus(gange(${a})));\nconsole.log(gange(plus(${a})));\n`,
      `Det inderste kald regnes først. gange(${a}) er ${a * k}, og plus(${a}) er ${a + p}.`);
  } };
  G.tidligRetur = { emne: 'funktioner', niv: 2, lav(r) {
    const t = r.tal(4, 1, 20), g = [...t].sort((a, b) => a - b)[1 + r.i(0, 1)];
    return output('funktioner', 'return stopper funktionen', `function find(tal) {\n  for (let i = 0; i < tal.length; i++) {\n    if (tal[i] > ${g}) {\n      return tal[i];\n    }\n  }\n  return -1;\n}\nconsole.log(find(${fmt(t)}));\nconsole.log(find([${g}, 0]));\n`,
      `return stopper hele funktionen med det samme. Derfor får vi det første tal over ${g}, ikke det største. Findes der ikke noget, når vi ned til return -1.`);
  } };
  G.virkefelt = { emne: 'funktioner', niv: 3, lav(r) {
    const a = r.i(1, 9), b = r.i(10, 19), c = r.i(1, 5);
    return output('funktioner', 'Hvilken variabel er det?', `let x = ${a};\nfunction f(y) {\n  let x = ${b};\n  x = x + y;\n  return x;\n}\nconsole.log(f(${c}));\nconsole.log(x);\n`,
      `let x inde i funktionen er en ny variabel, som kun findes derinde. Den ydre x er stadig ${a}.`);
  } };

  // ---------- Objekter ----------
  G.objekter = { emne: 'objekter', niv: 1, lav(r) {
    const [a, b, c] = r.flere(VARER, 3), p = r.tal(3, 2, 30).map((x) => x * 10), g = r.v([1, 2]);
    return output('objekter', 'Et array af objekter', `let varer = [\n  { navn: "${a}", pris: ${p[0]} },\n  { navn: "${b}", pris: ${p[1]} }\n];\nvarer.push({ navn: "${c}", pris: ${p[2]} });\nvarer[0].pris = varer[0].pris + 10;\nconsole.log(varer.length, varer[${g}].navn, varer[0].pris);\n`,
      `varer[${g}] er et helt objekt, og .navn henter én egenskab fra det. varer[0].pris var ${p[0]} og bliver ${p[0] + 10}.`);
  } };
  G.reference = { emne: 'objekter', niv: 2, lav(r) {
    const [a, b] = r.flere(NAVNE, 2), x = r.i(1, 9), y = r.i(10, 20);
    return output('objekter', 'To navne, ét objekt', `let a = { navn: "${a}", point: ${x} };\nlet b = a;\nb.point = ${y};\nlet c = { navn: "${b}", point: a.point };\nc.point = 0;\nconsole.log(a.point, b.point, c.point);\n`,
      'let b = a kopierer ikke objektet. a og b peger på det samme objekt, så ændringen kan ses gennem begge. c er et nyt objekt med sin egen point.');
  } };
  G.objektSum = { emne: 'objekter', niv: 2, lav(r) {
    const n = r.flere(NAVNE, 4), p = r.tal(4, 1, 12), akt = [true, false, true, r.v([true, false])], bl = r.flere(akt, 4);
    return output('objekter', 'Udvælg og læg sammen', `let hold = [\n${n.map((x, i) => `  { navn: "${x}", point: ${p[i]}, med: ${bl[i]} }`).join(',\n')}\n];\nlet sum = 0;\nlet navne = [];\nfor (let i = 0; i < hold.length; i++) {\n  if (hold[i].med) {\n    sum = sum + hold[i].point;\n    navne.push(hold[i].navn);\n  }\n  //@ i, sum, navne\n}\nconsole.log(sum, navne);\n`,
      'if (hold[i].med) er sand, når egenskaben med er true. Kun de personer tæller med.');
  } };

  // ---------- map, filter, reduce ----------
  G.kaede = { emne: 'mfr', niv: 2, lav(r) {
    const t = r.tal(5, 1, 20), g = [...t].sort((a, b) => a - b)[1], k = r.i(2, 3);
    const kode = `let tal = ${fmt(t)};\nlet a = tal.filter(x => x > ${g});\nlet b = a.map(x => x * ${k});\nlet c = b.reduce((sum, x) => sum + x, 0);\n//@ a, b, c\n`, s = koer(kode).spor[0];
    return { emne: 'mfr', titel: 'filter, map og reduce', opg: 'Skriv værdien af a, b og c.', kode: skjul(kode), felter: [{ l: 'a', s: fmt(s.a) }, { l: 'b', s: fmt(s.b) }, { l: 'c', s: fmt(s.c) }],
      hvorfor: `filter beholder de tal, hvor x > ${g} er sandt. map laver ét nyt tal for hvert element. reduce samler dem til ét tal og starter på 0.` };
  } };
  G.reduceStart = { emne: 'mfr', niv: 2, lav(r) {
    const t = r.tal(3, 1, 9), s = r.v([0, 10, 100]);
    const rows = []; t.reduce((a, x) => { rows.push({ akk: a, x, 'returnerer': a + x }); return a + x; }, s);
    return output('mfr', 'reduce med startværdi', `let tal = ${fmt(t)};\nconsole.log(tal.reduce((akk, x) => akk + x, ${s}));\n`,
      `akk starter på ${s}. Det, callbacken returnerer, bliver akk i næste kald.`, { spor: rows });
  } };
  G.mapEllerFilter = { emne: 'mfr', niv: 1, lav(r) {
    const t = r.tal(4, 1, 15), g = [...t].sort((a, b) => a - b)[1];
    return output('mfr', 'Samme callback, to metoder', `let tal = ${fmt(t)};\nconsole.log(tal.map(x => x > ${g}));\nconsole.log(tal.filter(x => x > ${g}));\n`,
      'map giver altid lige så mange elementer, som der kom ind: her true eller false for hvert tal. filter bruger true og false til at vælge, og giver de oprindelige tal.');
  } };
  G.mfrObjekt = { emne: 'mfr', niv: 3, lav(r) {
    const n = r.flere(VARER, 4), p = r.tal(4, 2, 30).map((x) => x * 5), g = [...p].sort((a, b) => a - b)[2];
    return output('mfr', 'Kæde på objekter', `let varer = [\n${n.map((x, i) => `  { navn: "${x}", pris: ${p[i]} }`).join(',\n')}\n];\nlet a = varer.filter(v => v.pris < ${g});\nlet b = a.map(v => v.navn);\nlet c = a.reduce((sum, v) => sum + v.pris, 0);\nconsole.log(b);\nconsole.log(c);\n`,
      `a indeholder hele objekter, hvor prisen er under ${g}. b er kun navnene. c lægger priserne i a sammen.`);
  } };

  // ---------- Algoritmer ----------
  G.moenter = { emne: 'algoritmer', niv: 2, lav(r) {
    const [m, b] = r.v([[[4, 3, 1], 6], [[5, 4, 1], 8], [[6, 4, 1], 8], [[7, 5, 1], 10], [[9, 6, 1], 12], [[10, 6, 1], 12], [[8, 5, 1], 10], [[5, 4, 1], 12], [[7, 6, 1], 12]]);
    let rest = b; const valg = []; for (const x of m) while (rest >= x) { valg.push(x); rest -= x; }
    const f = Array(b + 1).fill(Infinity); f[0] = 0; for (let i = 1; i <= b; i++) for (const x of m) if (i >= x) f[i] = Math.min(f[i], f[i - x] + 1);
    return { emne: 'algoritmer', titel: 'En grådig regel', opg: `Der findes mønter på ${m.slice().reverse().join(', ').replace(/, (\d+)$/, ' og $1')} kr. Reglen vælger hver gang den største mønt, der er plads til. Beløbet er ${b} kr. a. Hvilke mønter vælger reglen, i rækkefølge? b. Hvad er det færreste antal mønter, der kan give ${b} kr.?`,
      felter: [{ l: 'a. Mønter', s: valg.join(', ') }, { l: 'b. Færrest mønter', s: String(f[b]) }],
      hvorfor: `Reglen bruger ${valg.length} mønter, men ${f[b]} er nok. ${b} kr. er derfor et modeksempel: Reglen er en heuristik, der ikke altid giver det bedste svar.` };
  } };
  G.lineaer = { emne: 'algoritmer', niv: 1, lav(r) {
    const t = r.tal(7, 1, 40), findes = r() < 0.7, m = findes ? t[r.i(1, 6)] : 41 + r.i(0, 5), n = findes ? t.indexOf(m) + 1 : 7;
    return { emne: 'algoritmer', titel: 'Lineær søgning', opg: `En lineær søgning leder efter ${m} fra venstre og stopper, når tallet er fundet. a. Hvor mange tal bliver undersøgt? b. Hvor mange tal undersøges i værste fald?`, kode: `let tal = ${fmt(t)};`,
      felter: [{ l: 'a. Undersøgte tal', s: String(n) }, { l: 'b. Værste fald', s: '7' }],
      hvorfor: findes ? `${m} ligger på indeks ${n - 1}, så der undersøges ${n} tal. Værst er det, når tallet ligger sidst eller slet ikke findes.` : `${m} findes ikke. Så skal alle 7 tal undersøges, og det er også værste fald.` };
  } };
  G.binaer = { emne: 'algoritmer', niv: 3, lav(r) {
    const t = r.tal(11, 1, 60).sort((a, b) => a - b), m = r.v(t); let lav = 0, hoej = 10; const set = [], spor = [];
    while (lav <= hoej) { const mid = Math.floor((lav + hoej) / 2); set.push(t[mid]); spor.push({ lav, hoej, midt: mid, tal: t[mid] }); if (t[mid] === m) break; if (t[mid] < m) lav = mid + 1; else hoej = mid - 1; }
    return { emne: 'algoritmer', titel: 'Binær søgning', opg: `Arrayet er sorteret. En binær søgning leder efter ${m}. Midten er Math.floor((lav + høj) / 2). Hvilke tal kigger den på, i rækkefølge?`, kode: `let tal = ${fmt(t)};`, spor,
      felter: [{ l: 'Tal i rækkefølge', s: set.join(', ') }], hvorfor: `Hver gang halveres det område, der er tilbage. Her er ${set.length} opslag nok. Metoden virker kun, fordi arrayet er sorteret.` };
  } };
  G.sorter = { emne: 'algoritmer', niv: 3, lav(r) {
    const t = r.tal(5, 1, 30); const a = [...t], spor = [{ runde: 0, tal: [...a] }];
    for (let i = 0; i < 2; i++) { let m = i; for (let j = i + 1; j < a.length; j++) if (a[j] < a[m]) m = j; [a[i], a[m]] = [a[m], a[i]]; spor.push({ runde: i + 1, tal: [...a] }); }
    return { emne: 'algoritmer', titel: 'Sortering, runde for runde', opg: 'I hver runde findes det mindste tal i den usorterede del, og det bytter plads med det første tal i den del. Hvordan ser arrayet ud efter 1 og efter 2 runder?', kode: `let tal = ${fmt(t)};`, spor,
      felter: [{ l: 'Efter runde 1', s: fmt(spor[1].tal) }, { l: 'Efter runde 2', s: fmt(spor[2].tal) }],
      hvorfor: 'Efter hver runde er ét tal mere på sin endelige plads fra venstre. De to tal bytter plads. De andre flytter sig ikke. Er det mindste tal allerede forrest, sker der intet i den runde.' };
  } };

  // ---------- Datastrukturer ----------
  G.optael = { emne: 'modeller', niv: 2, lav(r) {
    const [a, b, c] = r.flere(['te', 'kaffe', 'vand', 'saft', 'mælk'], 3), l = r.flere([a, a, a, b, b, c], 6);
    return output('modeller', 'Tæl op i et objekt', `let valg = ${fmt(l)};\nlet antal = {};\nfor (let i = 0; i < valg.length; i++) {\n  let v = valg[i];\n  if (antal[v] === undefined) {\n    antal[v] = 0;\n  }\n  antal[v] = antal[v] + 1;\n  //@ i, v, antal\n}\nconsole.log(antal["${a}"], antal["${c}"]);\nconsole.log(antal["${b}sort"]);\n`,
      'Objektet bruges som ordbog: nøglen er valget, og værdien er antallet. En nøgle, der ikke findes, giver undefined.');
  } };
  G.json = { emne: 'modeller', niv: 2, lav(r) {
    const v = r.v(VARER), p = r.i(2, 30) * 5;
    return output('modeller', 'JSON er tekst', `let vare = { navn: "${v}", pris: ${p} };\nlet tekst = JSON.stringify(vare);\nlet kopi = JSON.parse(tekst);\nkopi.pris = 1;\nconsole.log(typeof tekst, typeof kopi);\nconsole.log(vare.pris, tekst.pris);\n`,
      'JSON.stringify laver data om til tekst, og JSON.parse laver tekst om til nye data. kopi er derfor et andet objekt end vare. En tekst har ingen egenskab pris, så tekst.pris er undefined.');
  } };
  G.noegler = { emne: 'modeller', niv: 1, lav(r) {
    const [a, b, c] = r.flere(NAVNE, 3), x = r.tal(3, 18, 60);
    return output('modeller', 'Slå op med en nøgle', `let alder = { ${a}: ${x[0]}, ${b}: ${x[1]} };\nlet hvem = "${b}";\nalder["${c}"] = ${x[2]};\nconsole.log(alder[hvem], alder.${c});\nconsole.log(alder.hvem);\n`,
      `alder[hvem] bruger værdien af variablen hvem som nøgle, altså "${b}". alder.hvem leder efter en nøgle, der bogstaveligt hedder hvem, og den findes ikke.`);
  } };

  // ---------- Vækst ----------
  G.taelArbejde = { emne: 'vaekst', niv: 2, lav(r) {
    const n = r.v([5, 10, 20]), t = r.i(0, 2);
    const k = [`for (let i = 0; i < n; i++) {\n  arbejde();\n}`, `for (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) {\n    arbejde();\n  }\n}`, `for (let i = 0; i < n; i++) {\n  arbejde();\n}\nfor (let j = 0; j < n; j++) {\n  arbejde();\n}`][t];
    const f = [(x) => x, (x) => x * x, (x) => 2 * x][t], o = ['O(n)', 'O(n²)', 'O(n)'][t];
    return { emne: 'vaekst', titel: 'Hvor meget arbejde?', opg: `a. Hvor mange gange kaldes arbejde(), når n er ${n}? b. Hvor mange gange, når n er ${2 * n}? c. Hvad er væksten?`, kode: k,
      felter: [{ l: `a. n = ${n}`, s: String(f(n)) }, { l: `b. n = ${2 * n}`, s: String(f(2 * n)) }, { l: 'c. Vækst', s: o, valg: ['O(1)', 'O(n)', 'O(n²)'] }],
      hvorfor: ['Én løkke: fordobles n, fordobles arbejdet. Det er lineært.', 'En løkke inde i en løkke: fordobles n, bliver arbejdet fire gange så stort. Det er kvadratisk.', 'To løkker efter hinanden giver 2n. Konstanten 2 tæller ikke med i Store-O, så væksten er stadig lineær.'][t] };
  } };
  G.par = { emne: 'vaekst', niv: 3, lav(r) {
    const n = r.i(4, 7);
    const kode = `let n = ${n};\nlet antal = 0;\nfor (let i = 0; i < n; i++) {\n  for (let j = i + 1; j < n; j++) {\n    antal++;\n  }\n  //@ i, antal\n}\nconsole.log(antal);\n`;
    return output('vaekst', 'Alle par', kode, `Den inderste løkke bliver kortere og kortere: ${Array.from({ length: n }, (_, i) => n - 1 - i).join(' + ')} = ${n * (n - 1) / 2}. Det er n(n − 1)/2, og det vokser stadig kvadratisk.`);
  } };

  // ---------- Rekursion ----------
  G.rekTal = { emne: 'rekursion', niv: 1, lav(r) {
    const n = r.i(3, 5), b = r.i(0, 2), t = r.i(0, 1), udt = ['n + f(n - 1)', '2 * f(n - 1)'][t], bs = t ? b + 1 : b;
    const f = (x) => (x === 0 ? bs : t ? 2 * f(x - 1) : x + f(x - 1));
    return output('rekursion', 'Følg de rekursive kald', `function f(n) {\n  if (n === 0) {\n    return ${bs};\n  }\n  return ${udt};\n}\nconsole.log(f(${n}));\n`,
      `Stoptilfældet er n === 0 og giver ${bs}. Derefter regnes der tilbage: ${Array.from({ length: n + 1 }, (_, i) => `f(${i}) = ${f(i)}`).join(', ')}.`, { spor: Array.from({ length: n + 1 }, (_, i) => ({ kald: `f(${i})`, returnerer: f(i) })) });
  } };
  G.rekArray = { emne: 'rekursion', niv: 2, lav(r) {
    const t = r.tal(4, 1, 12), g = [...t].sort((a, b) => a - b)[1];
    const f = (a) => (a.length === 0 ? 0 : (a[0] > g ? 1 : 0) + f(a.slice(1)));
    const kald = t.map((_, i) => t.slice(i)).concat([[]]);
    return { emne: 'rekursion', titel: 'Rekursion på et array', opg: 'a. Hvad returnerer kaldet? b. Hvor mange gange kaldes taelStore i alt?', kode: `function taelStore(tal) {\n  if (tal.length === 0) {\n    return 0;\n  }\n  let [foerste, ...resten] = tal;\n  if (foerste > ${g}) {\n    return 1 + taelStore(resten);\n  }\n  return taelStore(resten);\n}\ntaelStore(${fmt(t)});`,
      felter: [{ l: 'a. Resultat', s: String(f(t)) }, { l: 'b. Antal kald', s: '5' }], spor: kald.map((k) => ({ kald: fmt(k), returnerer: f(k) })),
      hvorfor: `Hvert kald ser på ét tal og sender resten videre. Fire tal giver fire kald plus ét med det tomme array, som er stoptilfældet.` };
  } };
  G.rekUdskrift = { emne: 'rekursion', niv: 3, lav(r) {
    const n = r.i(2, 4), foer = r.v([true, false]);
    return output('rekursion', 'Før eller efter kaldet?', `function f(n) {\n  if (n === 0) {\n    return;\n  }\n${foer ? '  console.log(n);\n  f(n - 1);' : '  f(n - 1);\n  console.log(n);'}\n}\nf(${n});\n`,
      foer ? 'Udskriften står før det rekursive kald, så tallene skrives på vej ned.' : 'Udskriften står efter det rekursive kald. Derfor venter alle kald, til stoptilfældet er nået, og tallene skrives på vej tilbage.');
  } };

  // ---------- Grafer ----------
  function graf(r) {
    const s = r.flere(STEDER, 5), k = [[0, 1], [0, 2], [1, 3], [r.v([2, 3]), 4]];
    if (r() < 0.5) k.push([2, 3]);
    const n = Object.fromEntries(s.map((x) => [x, []])); for (const [a, b] of k) { n[s[a]].push(s[b]); n[s[b]].push(s[a]); }
    return { s, n, kode: `let naboer = {\n${s.map((x) => `  ${x}: ${fmt(n[x])}`).join(',\n')}\n};` };
  }
  function bredde(n, start) {
    const ko = [start], afst = { [start]: 0 }; const raekke = [];
    while (ko.length) { const x = ko.shift(); raekke.push(x); for (const y of n[x]) if (!(y in afst)) { afst[y] = afst[x] + 1; ko.push(y); } }
    return { raekke, afst };
  }
  G.grafAfstand = { emne: 'grafer', niv: 2, lav(r) {
    const { s, n, kode } = graf(r), { afst } = bredde(n, s[0]);
    const kanter = Object.values(n).reduce((a, x) => a + x.length, 0) / 2;
    return { emne: 'grafer', titel: 'Læs en graf', opg: `a. Hvor mange naboer har ${s[1]}? b. Hvor mange forbindelser er der i alt (begge veje tæller som én)? c. Hvad er den korteste afstand fra ${s[0]} til ${s[4]}, målt i skridt?`, kode,
      felter: [{ l: `a. Naboer til ${s[1]}`, s: String(n[s[1]].length) }, { l: 'b. Forbindelser', s: String(kanter) }, { l: 'c. Afstand', s: String(afst[s[4]]) }],
      hvorfor: `Hver forbindelse står to gange, én i hver ende. Derfor er der ${kanter * 2} naboer på listerne og ${kanter} forbindelser. Tegn grafen på papir, så er det svært at overse en vej.` };
  } };
  G.grafBredde = { emne: 'grafer', niv: 3, lav(r) {
    const { s, n, kode } = graf(r), { raekke, afst } = bredde(n, s[0]);
    return { emne: 'grafer', titel: 'Søg i bredden', opg: `En søgning starter i ${s[0]}. Den besøger først alle naboer i den rækkefølge, de står på listen, så naboernes naboer og så videre. Intet sted besøges to gange. I hvilken rækkefølge besøges stederne?`, kode,
      felter: [{ l: 'Rækkefølge', s: raekke.join(', ') }], spor: raekke.map((x) => ({ sted: x, 'afstand fra start': afst[x] })),
      hvorfor: 'Bredden først betyder, at alle steder i afstand 1 kommer før alle steder i afstand 2. Derfor finder den altid en korteste vej, når alle skridt koster det samme.' };
  } };

  // ---------- HTML og CSS ----------
  G.taelSelektor = { emne: 'css', niv: 2, lav(r) {
    const k = r.v(['ny', 'vigtig', 'valgt']), [a, b, c, d] = r.flere(VARER, 4);
    const html = `<main id="indhold">\n  <h2>Varer</h2>\n  <ul class="liste">\n    <li class="${k}">${a}</li>\n    <li>${b}</li>\n    <li class="${k}">${c}</li>\n  </ul>\n  <p class="${k}">${d}</p>\n</main>\n<p>Kontakt</p>`;
    const alle = [['li', 3], ['p', 2], ['.' + k, 3], ['li.' + k, 2], ['main p', 1], ['#indhold', 1], ['.liste', 1], ['ul > li', 3], ['main > p', 1], ['main > li', 0], ['h2, p', 3], ['li:first-child', 1]];
    const v = r.flere(alle, 3);
    return { emne: 'css', titel: 'Hvor mange rammer selektoren?', opg: 'Skriv for hver selektor, hvor mange elementer den vælger.', kode: html, sprog: 'html', dom: html,
      felter: v.map((x) => ({ l: x[0], s: String(x[1]), vaelger: x[0] })),
      hvorfor: 'Punktum vælger en klasse og # et id. Mellemrum betyder "et sted inde i", mens > kun er direkte børn. Komma vælger begge dele. li.klasse uden mellemrum betyder, at det samme element skal være begge dele.' };
  } };
  G.vinder = { emne: 'css', niv: 2, lav(r) {
    const f = r.flere(['navy', 'green', 'darkred', 'orange', 'purple'], 4), k = r.v(['kort', 'boks', 'note']), i = r.v(['top', 'valgt', 'status']);
    const regler = [[`p { color: ${f[0]}; }`, 1, f[0]], [`.${k} { color: ${f[1]}; }`, 10, f[1]], [`#${i} { color: ${f[2]}; }`, 100, f[2]], [`p.${k} { color: ${f[3]}; }`, 11, f[3]]];
    const v = r.flere(regler, 3), bedst = v.reduce((a, b) => (b[1] >= a[1] ? b : a));
    return { emne: 'css', titel: 'Hvilken regel vinder?', opg: 'Hvilken farve får teksten?', kode: v.map((x) => x[0]).join('\n') + `\n\n<p id="${i}" class="${k}">Hej</p>`, sprog: 'html',
      felter: [{ l: 'Farve', s: bedst[2] }], hvorfor: 'Den mest specifikke selektor vinder: id slår klasse, og klasse slår elementnavn. p.klasse er lidt mere specifik end klassen alene. Rækkefølgen afgør det kun, når to er lige specifikke.' };
  } };
  G.boks = { emne: 'css', niv: 2, lav(r) {
    const w = r.i(10, 30) * 10, p = r.i(1, 4) * 5, b = r.i(1, 5), m = r.i(1, 4) * 5;
    return { emne: 'css', titel: 'Regn boksen ud', opg: 'width gælder kun indholdet. a. Hvor bred er boksen fra kant til kant, med padding og border? b. Hvor meget plads fylder den i bredden, når margin også tælles med?', kode: `.boks {\n  width: ${w}px;\n  padding: ${p}px;\n  border: ${b}px solid black;\n  margin: ${m}px;\n}`, sprog: 'html',
      felter: [{ l: 'a. Med padding og border', s: String(w + 2 * p + 2 * b), enhed: 'px' }, { l: 'b. Med margin', s: String(w + 2 * p + 2 * b + 2 * m), enhed: 'px' }],
      hvorfor: `Padding, border og margin findes i begge sider: ${w} + 2 · ${p} + 2 · ${b} = ${w + 2 * p + 2 * b}, og så 2 · ${m} mere. Rækkefølgen indefra er indhold, padding, border, margin.` };
  } };
  G.htmlTrae = { emne: 'html', niv: 1, lav(r) {
    const n = r.i(2, 4), v = r.flere(VARER, n);
    const html = `<body>\n  <header>\n    <h1>Butik</h1>\n  </header>\n  <main>\n    <ul>\n${v.map((x) => `      <li>${x}</li>`).join('\n')}\n    </ul>\n    <p>Åbent <strong>i dag</strong></p>\n  </main>\n</body>`;
    return { emne: 'html', titel: 'Læs træet', opg: 'a. Hvilket element er forælder til li-elementerne? b. Hvor mange direkte børn har main? c. Hvilket element er forælder til strong?', kode: html, sprog: 'html',
      felter: [{ l: 'a. Forælder til li', s: 'ul' }, { l: 'b. Børn af main', s: '2' }, { l: 'c. Forælder til strong', s: 'p' }],
      hvorfor: `Forælderen er det element, der omslutter direkte. main har to direkte børn, ul og p. De ${n} li-elementer er børn af ul, ikke af main.` };
  } };
  G.htmlElement = { emne: 'html', niv: 1, lav(r) {
    const alle = [['sidens vigtigste indhold', 'main'], ['menuen med links', 'nav'], ['den øverste overskrift', 'h1'], ['en liste med punkter uden rækkefølge', 'ul'], ['et billede', 'img'], ['et link', 'a'], ['et felt, brugeren kan skrive i', 'input'], ['teksten, der hører til et felt i en formular', 'label'], ['området nederst på siden', 'footer'], ['et afsnit', 'p'], ['en knap', 'button']];
    const v = r.flere(alle, 4);
    return { emne: 'html', titel: 'Vælg det rigtige element', opg: 'Hvilket HTML-element passer bedst til hver ting? Skriv kun navnet, fx section.', kode: '', felter: v.map((x) => ({ l: x[0], s: x[1] })),
      hvorfor: 'Semantiske elementer fortæller, hvad indholdet er. Det hjælper browseren, skærmlæsere og den, der skal læse koden. En div fortæller ingenting.' };
  } };

  // ---------- DOM og events ----------
  G.klik = { emne: 'dom', niv: 1, lav(r) {
    const s = r.i(0, 5), k = r.i(1, 4), n = r.i(2, 5);
    return { emne: 'dom', titel: 'Klik og tilstand', opg: `a. Hvad står der i p, efter siden er åbnet, og før nogen har klikket? b. Hvad står der efter ${n} klik?`, sprog: 'html',
      kode: `<button id="knap">Mere</button>\n<p id="vis">Klar</p>\n\nlet point = ${s};\nlet vis = document.getElementById("vis");\ndocument.getElementById("knap").addEventListener("click", function () {\n  point = point + ${k};\n  vis.innerText = "Point: " + point;\n});`,
      felter: [{ l: 'a. Før klik', s: 'Klar' }, { l: `b. Efter ${n} klik`, s: 'Point: ' + (s + n * k) }], spor: Array.from({ length: n }, (_, i) => ({ klik: i + 1, point: s + (i + 1) * k })),
      hvorfor: `Funktionen kører først, når der klikkes. point husker sin værdi mellem klikkene. Det er programmets tilstand: ${s} + ${n} · ${k} = ${s + n * k}.` };
  } };
  G.inputPlus = { emne: 'dom', niv: 2, lav(r) {
    const a = r.i(2, 30), b = r.i(2, 9), num = r.v([true, false]);
    return { emne: 'dom', titel: 'Læs et inputfelt', opg: `Brugeren skriver ${a} i feltet og klikker én gang. Hvad står der i p?`, sprog: 'html',
      kode: `<input id="felt" type="text">\n<button id="knap">Regn</button>\n<p id="ud"></p>\n\nlet felt = document.getElementById("felt");\ndocument.getElementById("knap").addEventListener("click", function () {\n  let x = ${num ? 'Number(felt.value)' : 'felt.value'};\n  document.getElementById("ud").innerText = x + ${b};\n});`,
      felter: [{ l: 'Tekst i p', s: num ? String(a + b) : `${a}${b}` }],
      hvorfor: num ? `felt.value er altid tekst, men Number laver den om til tallet ${a}. Så regner + rigtigt.` : `felt.value er altid tekst, også når brugeren skriver et tal. Derfor sætter + sammen: "${a}" + ${b} giver "${a}${b}". Ret med Number(felt.value).` };
  } };

  // ---------- Sammenligning af svar ----------
  const rens = (t) => String(t).trim().replace(/[“”„'’`]/g, '"').replace(/\s+/g, ' ').replace(/ ?([,[\]{}:()]) ?/g, '$1');
  const lin = (t) => String(t).split('\n').map(rens).filter(Boolean).join(' ');
  // Giver { ok, note }. Lidt rummelig med mellemrum og anførselstegn, for det tæller ikke på papir.
  function ret(felt, svar) {
    const a = lin(felt.s); let b = lin(svar);
    if (!b) return { ok: false, note: 'Ikke besvaret' };
    if (felt.enhed) b = b.replace(new RegExp(' ?' + felt.enhed + '$', 'i'), '');
    if (a === b) return { ok: true };
    const uden = (t) => t.replace(/"/g, '');
    if (uden(a) === uden(b)) return { ok: true, note: a.includes('"') ? 'Rigtigt. Husk anførselstegn om tekst inde i et array eller objekt.' : 'Rigtigt. Men console.log viser ikke anførselstegn om en tekst.' };
    const flad = (t) => uden(t).toLowerCase().replace(/[\s,;<>/[\]→-]+/g, ' ').trim();
    if (flad(a) === flad(b)) return { ok: true, note: a.toLowerCase() === b.toLowerCase() ? 'Rigtigt. Husk store og små bogstaver: ' + felt.s : 'Rigtigt indhold. Sådan skrives det præcist: ' + felt.s.replace(/\n/g, ' / ') };
    return { ok: false };
  }

  const navne = Object.keys(G);
  function lav(navn, froe) { const o = G[navn].lav(terning(navn + ':' + froe)); o.id = navn; o.froe = froe; o.niv = G[navn].niv; return o; }
  return { G, navne, lav, terning, ret, fmt, koer, forEmne: (e) => navne.filter((n) => G[n].emne === e) };
})();
