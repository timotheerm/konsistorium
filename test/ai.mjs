// Tester avanceret/start.mjs med en efterligning af Ollama. Kør med: node test/ai.mjs
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

let sidst = null, fejl = 0;
const ok = (b, t) => { console.log(b ? 'ok  ' : 'FEJL', t); if (!b) fejl++; };
const falsk = http.createServer((req, res) => {
  if (req.url === '/api/tags') return res.end(JSON.stringify({ models: [{ name: 'falsk:1b' }, { name: 'stor:cloud' }] }));
  let s = ''; req.on('data', (d) => { s += d; }); req.on('end', () => {
    sidst = JSON.parse(s);
    for (const t of ['Hvad ', 'mener ', 'du med ', 'æstetik?']) res.write(JSON.stringify({ message: { content: t }, done: false }) + '\n');
    if (sidst.model === 'gaaristykker') res.write(JSON.stringify({ error: 'ingen hukommelse' }) + '\n');
    res.end(JSON.stringify({ message: { content: '' }, done: true }));
  });
});
await new Promise((r) => falsk.listen(0, '127.0.0.1', r));
const port = 18421, url = `http://127.0.0.1:${port}`;
const p = spawn(process.execPath, [fileURLToPath(new URL('../avanceret/start.mjs', import.meta.url))], { env: { ...process.env, PORT: port, OLLAMA_URL: `http://127.0.0.1:${falsk.address().port}`, INGEN_BROWSER: '1' }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((r) => p.stdout.once('data', r));
const hent = (sti, o) => new Promise((r, n) => { const q = http.request(url + sti, o, (s) => { let t = ''; s.setEncoding('utf8'); s.on('data', (d) => { t += d; }); s.on('end', () => r([s.statusCode, t])); }); q.on('error', n); q.end(o && o.body); });
const post = (krop, h) => hent('/ai/chat', { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(krop) });
try {
  ok((await hent('/'))[1].includes('Eksamenstræner'), 'forsiden');
  ok((await hent('/js/core.js'))[0] === 200, 'script');
  for (const s of ['/avanceret/start.mjs', '/../../etc/passwd', '/js/..%2f..%2fREADME.md', '/README.md', '/.git/config']) ok((await hent(s))[0] === 404, 'lukket: ' + s);
  ok(JSON.stringify(JSON.parse((await hent('/ai/status'))[1])) === '{"modeller":[{"id":"Ollama:falsk:1b","kilde":"Ollama","model":"falsk:1b"}]}', 'finder kun lokale modeller');
  const m = { kilde: 'Ollama', model: 'falsk:1b', messages: [{ role: 'user', content: 'Hej' }], schema: { type: 'object' } };
  ok((await post(m))[1] === 'Hvad mener du med æstetik?', 'svaret samles');
  ok(sidst.think === false && sidst.format.type === 'object' && sidst.options.num_ctx > 8000, 'indstillinger');
  ok((await post({ ...m, model: 'gaaristykker' }))[1].endsWith('ingen hukommelse'), 'fejl midt i svaret meldes');
  ok((await post(m, { Origin: 'https://ond.example' }))[0] === 403, 'fremmed side afvises');
  ok((await post(m, { Host: 'ond.example' }))[0] === 403, 'fremmed vært afvises');
  ok((await post(m, { 'Content-Type': 'text/plain' }))[0] === 404, 'formularer afvises');
  ok((await post({ ...m, kilde: 'http://andet' }))[0] === 400, 'ukendt kilde afvises');
} finally { p.kill(); falsk.close(); }
console.log(fejl ? fejl + ' fejl' : 'Alt virker');
process.exit(fejl ? 1 : 0);
