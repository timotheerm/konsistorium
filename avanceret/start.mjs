// Starter træneren på din egen computer og forbinder den til en lokal AI (Ollama, LM Studio eller llama.cpp).
// Kør: node avanceret/start.mjs   Ingen pakker. Serveren kan kun nås fra din egen computer og sender intet ud på nettet.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPER = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const KILDER = [
  { navn: 'Ollama', url: process.env.OLLAMA_URL || 'http://127.0.0.1:11434', ollama: true },
  { navn: 'LM Studio', url: 'http://127.0.0.1:1234' },
  { navn: 'llama.cpp', url: 'http://127.0.0.1:8080' },
];
let port = Number(process.env.PORT) || 8421;

async function status() {
  const svar = await Promise.all(KILDER.map(async (k) => {
    try {
      const r = await fetch(k.url + (k.ollama ? '/api/tags' : '/v1/models'), { signal: AbortSignal.timeout(1500) });
      const j = await r.json();
      const navne = k.ollama ? j.models.map((m) => m.name) : j.data.map((m) => m.id);
      // Modeller med cloud i navnet kører ikke på din computer, og embed-modeller kan ikke samtale
      return navne.filter((n) => !/cloud|embed|bge-|whisper/i.test(n)).map((n) => ({ id: k.navn + ':' + n, kilde: k.navn, model: n }));
    } catch { return []; }
  }));
  return { modeller: svar.flat() };
}

const laes = (req) => new Promise((ok, nej) => {
  const dele = []; let n = 0;
  req.on('data', (d) => { n += d.length; if (n > 2e6) { nej(new Error('For stor')); req.destroy(); } else dele.push(d); });
  req.on('end', () => ok(Buffer.concat(dele).toString('utf8'))); req.on('error', nej);
});

async function chat(req, res) {
  const { kilde, model, messages, schema } = JSON.parse(await laes(req));
  const k = KILDER.find((x) => x.navn === kilde);
  if (!k || typeof model !== 'string' || !Array.isArray(messages)) { res.writeHead(400).end('Ukendt model'); return; }
  const stop = new AbortController(); res.on('close', () => stop.abort());
  const krop = k.ollama
    ? { model, messages, stream: true, think: false, keep_alive: '30m', options: { num_ctx: 12288, temperature: schema ? 0.2 : 0.6 }, ...(schema && { format: schema }) }
    : { model, messages, stream: true, temperature: schema ? 0.2 : 0.6, ...(schema && { response_format: { type: 'json_schema', json_schema: { name: 'svar', strict: true, schema } } }) };
  let r;
  try { r = await fetch(k.url + (k.ollama ? '/api/chat' : '/v1/chat/completions'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(krop), signal: stop.signal }); }
  catch { if (!res.destroyed) res.writeHead(502).end(k.navn + ' svarer ikke. Er programmet startet?'); return; }
  if (!r.ok) { const t = (await r.text()).slice(0, 300); res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' }).end(`${k.navn} gav en fejl: ${t}`); return; }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  let rest = '';
  const linje = (l) => {
    const t = l.replace(/^data:\s*/, '').trim();
    if (!t || t === '[DONE]' || t[0] !== '{') return;
    const j = JSON.parse(t);
    if (j.error) throw new Error(j.error.message || j.error);
    res.write((k.ollama ? j.message?.content : j.choices?.[0]?.delta?.content) || '');
  };
  try {
    const af = new TextDecoder();
    for await (const d of r.body) { rest += af.decode(d, { stream: true }); const l = rest.split('\n'); rest = l.pop(); l.forEach(linje); }
    linje(rest);
  } catch (e) { if (!res.destroyed) res.write('\u0000' + k.navn + ' stoppede: ' + e.message); }
  res.end();
}

const server = http.createServer(async (req, res) => {
  try {
    // Andre hjemmesider må ikke bruge din AI: både Host og Origin skal være os selv
    const vaerter = [`localhost:${port}`, `127.0.0.1:${port}`];
    if (!vaerter.includes(req.headers.host)) { res.writeHead(403).end(); return; }
    const fra = req.headers.origin;
    if (fra && !vaerter.some((v) => fra === 'http://' + v)) { res.writeHead(403).end(); return; }
    const sti = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (sti === '/ai/status' && req.method === 'GET') { res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(await status())); return; }
    if (sti === '/ai/chat' && req.method === 'POST' && /^application\/json/.test(req.headers['content-type'] || '')) { await chat(req, res); return; }
    if (req.method !== 'GET' || !/^\/(index\.html|(css|js|data)\/[\w-]+\.(css|js))?$/.test(sti)) { res.writeHead(404).end('Findes ikke'); return; }
    const fil = path.join(ROD, sti === '/' ? 'index.html' : sti);
    res.writeHead(200, { 'Content-Type': TYPER[path.extname(fil)] + '; charset=utf-8', 'Cache-Control': 'no-cache' }).end(await fs.readFile(fil));
  } catch { if (!res.headersSent) res.writeHead(500); res.end(); }
});
server.on('error', (e) => { if (e.code === 'EADDRINUSE' && port < 8431) server.listen(++port, '127.0.0.1'); else { console.error(e.message); process.exit(1); } });
server.on('listening', async () => {
  const url = `http://localhost:${port}/#/ai`, { modeller } = await status();
  console.log(`\nEksamenstræneren kører på ${url}`);
  console.log(modeller.length ? `Fandt lokal AI: ${modeller.map((m) => m.model).join(', ')}` : 'Fandt ingen lokal AI. Start Ollama eller LM Studio, og hent en model. Se avanceret/LÆS-MIG.md.');
  console.log('Luk vinduet her for at stoppe.\n');
  if (process.env.INGEN_BROWSER) return;
  const [p, a] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
  spawn(p, a, { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
});
server.listen(port, '127.0.0.1');
