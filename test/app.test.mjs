import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { server, score } from '../server.mjs';
import { calls, languages } from '../scenario.mjs';
import { home, numbers, sources } from '../problem.mjs';

// Stand-in for Sarvam: these tests use no credits and prove nothing about live quality.
const seen = [];
let reply = {};
let garbled = 0;
const { steps } = calls[0];
const answer = (done) => Object.fromEntries(steps.map((s) => [s.id, { done: s.id in done, quote: done[s.id] ?? '' }]));
let failWith = 0;
const fake = http.createServer(async (req, res) => {
  const chunks = []; for await (const c of req) chunks.push(c);
  seen.push({ url: req.url, key: req.headers['api-subscription-key'], body: Buffer.concat(chunks).toString() });
  if (failWith) return res.writeHead(failWith).end('{}');
  const out = req.url === '/text-to-speech' ? { audios: ['UklGRg=='] }
    : req.url === '/speech-to-text' ? { transcript: 'MCB off' }
    : req.url === '/translate' ? { translated_text: 'translated' }
    : { choices: [{ message: { content: garbled-- > 0 ? '{"mcb_off":' : JSON.stringify(reply) } }] };
  res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(out));
});
const listen = (s) => new Promise((r) => s.listen(0, '127.0.0.1', () => r(`http://127.0.0.1:${s.address().port}`)));
let app;
const post = (path, body, type = 'application/json') => fetch(app + path, { method: 'POST', headers: { 'content-type': type }, body: type === 'application/json' ? JSON.stringify(body) : body });

before(async () => { process.env.SARVAM_API_KEY = 'test'; process.env.SARVAM_BASE_URL = await listen(fake); app = await listen(server); });
after(() => { server.close(); fake.close(); });

test('every step is written in every language', () => {
  for (const l of Object.keys(languages)) for (const c of calls) {
    assert.ok(c.text[l].say && c.text[l].name && c.text[l].on && c.text[l].off, `${c.id} ${l}`);
    assert.equal(c.steps.length, 5); // the score line says "of 5"
    for (const s of c.steps) assert.ok(s.text[l], `${c.id} ${s.id} ${l}`);
  }
});

test('the landing page has the same text in both languages, and its numbers add up', () => {
  const [ta, en] = [home['ta-IN'], home['en-IN']];
  assert.deepEqual(Object.keys(ta), Object.keys(en));
  assert.deepEqual([ta.steps.length, ta.rows.length], [en.steps.length, en.rows.length]);
  assert.equal(Math.round(numbers.deathsIndia / 366), numbers.deathsPerDay);
  assert.equal(numbers.repairs.local + numbers.repairs.licensed + numbers.repairs.others, 100);
  for (const s of Object.values(sources)) assert.match(s.url, /^https:/);
});

test('a step counts only when the quote is in the answer', () => {
  const r = score('I will switch off the MCB.', answer({ mcb_off: 'switch off the MCB', test_dead: 'use a tester', discharge: '' }), steps);
  assert.deepEqual(r.filter((s) => s.done).map((s) => s.id), ['mcb_off']);
});

test('a small copying slip in a quote still counts', () => {
  const r = score('I will check with a tester that there is no current', answer({ test_dead: 'I will check with a tester that there there is no current' }), steps);
  assert.equal(r.find((s) => s.id === 'test_dead').done, true);
});

test('one unreadable check is ignored, two are reported', async () => {
  reply = answer({ mcb_off: 'MCB off' });
  garbled = 1;
  assert.equal((await post('/api/check', { lang: 'en-IN', call: 'fan', transcript: 'MCB off' })).status, 200);
  garbled = 2;
  assert.equal((await post('/api/check', { lang: 'en-IN', call: 'fan', transcript: 'MCB off' })).status, 502);
  garbled = 0;
});

test('the call plays its own recording and spends no credits', async () => {
  const before = seen.length;
  for (const lang of Object.keys(languages)) for (const c of calls) {
    const r = await (await post('/api/call', { lang, call: c.id })).json();
    assert.equal(r.type, 'audio/mpeg');
    assert.deepEqual(Buffer.from(r.audio, 'base64'), await readFile(new URL('../' + c.text[lang].clip, import.meta.url)));
  }
  assert.equal(seen.length, before);
});

test('feedback is spoken in the right language and voice', async () => {
  reply = answer({});
  for (const [lang, l] of Object.entries(languages)) {
    await post('/api/check', { lang, call: 'fan', transcript: 'x' });
    const sent = seen.filter((s) => s.url === '/text-to-speech').map((s) => JSON.parse(s.body)).find((s) => s.language_code === lang);
    assert.deepEqual([sent.model, sent.speaker], [l.model, l.speaker]);
  }
});

test('audio goes to Saaras and returns text', async () => {
  const r = await (await post('/api/transcribe?lang=ta-IN', new Uint8Array([1, 2]), 'audio/webm')).json();
  assert.equal(r.transcript, 'MCB off');
  assert.match(seen.at(-1).body, /saaras:v4/);
});

test('the first missed safety step is spoken back', async () => {
  reply = answer({ mcb_off: 'MCB off' });
  const r = await (await post('/api/check', { lang: 'en-IN', call: 'fan', transcript: 'MCB off' })).json();
  assert.equal(r.steps.filter((s) => s.done).length, 1);
  assert.match(r.feedback, /tester/);
});

test('online, one visitor is stopped after 30 uses and everyone after 400 a day', async () => {
  reply = answer({ mcb_off: 'MCB off' });
  const use = (ip) => fetch(app + '/api/check', { method: 'POST', headers: { 'content-type': 'application/json', 'x-real-ip': ip }, body: JSON.stringify({ lang: 'en-IN', call: 'fan', transcript: 'MCB off' }) });
  const count = async (ip, n) => { let ok = 0; for (let i = 0; i < n; i++) ok += (await use(ip)).status === 200; return ok; };
  process.env.VERCEL = 'test';
  try {
    assert.equal(await count('1.1.1.1', 31), 30);
    assert.match((await (await use('1.1.1.1')).json()).error, /hour/);
    let others = 0;
    for (let v = 0; v < 13; v++) others += await count('2.2.2.' + v, 30);
    assert.equal(others, 370);
    assert.match((await (await use('3.3.3.3')).json()).error, /tomorrow/);
  } finally { delete process.env.VERCEL; }
  assert.equal((await use('1.1.1.1')).status, 200);
});

test('the second call is checked against its own steps', async () => {
  const own = calls[1].steps;
  reply = Object.fromEntries(own.map((s) => [s.id, { done: s.id === 'mcb_off', quote: s.id === 'mcb_off' ? 'MCB off' : '' }]));
  const r = await (await post('/api/check', { lang: 'en-IN', call: 'switch', transcript: 'MCB off' })).json();
  assert.deepEqual(r.steps.map((s) => s.id), own.map((s) => s.id));
  assert.match(r.feedback, /nobody turns the MCB back on/);
  assert.match(seen.filter((s) => s.url === '/v1/chat/completions').at(-1).body, /wall switch that sparks/);
  assert.equal((await post('/api/check', { lang: 'en-IN', call: 'nope', transcript: 'x' })).status, 400);
});

test('an answer is translated into the other language', async () => {
  for (const [lang, to] of [['ta-IN', 'en-IN'], ['en-IN', 'ta-IN']]) {
    assert.deepEqual(await (await post('/api/translate', { lang, text: 'MCB off' })).json(), { text: 'translated', lang: to });
    const sent = JSON.parse(seen.at(-1).body);
    assert.deepEqual([sent.source_language_code, sent.target_language_code, sent.input], [lang, to, 'MCB off']);
  }
  assert.equal((await post('/api/translate', { lang: 'ta-IN', text: ' ' })).status, 400);
});

test('bad input and Sarvam errors give clear messages', async () => {
  assert.equal((await post('/api/call', { lang: 'xx' })).status, 400);
  assert.equal((await post('/api/check', { lang: 'ta-IN', call: 'fan', transcript: ' ' })).status, 400);
  failWith = 402;
  const res = await post('/api/check', { lang: 'ta-IN', call: 'fan', transcript: 'x' });
  failWith = 0;
  assert.equal(res.status, 502);
  assert.match((await res.json()).error, /credits/);
});
