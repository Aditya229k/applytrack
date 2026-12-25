import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createApp } from '../src/app.js';

let server;
let base;

before(async () => {
  const clientDist = mkdtempSync(path.join(tmpdir(), 'applytrack-dist-'));
  writeFileSync(path.join(clientDist, 'index.html'), '<h1>ApplyTrack</h1>');
  server = createApp({ clientDist }).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('health endpoint still answers under /api', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, service: 'applytrack-api' });
});

test('built client is served at / with SPA fallback', async () => {
  for (const route of ['/', '/pipeline/interview']) {
    const res = await fetch(`${base}${route}`);
    assert.equal(res.status, 200);
    assert.match(await res.text(), /ApplyTrack/);
  }
});

test('unknown API routes return JSON 404, not the SPA', async () => {
  const res = await fetch(`${base}/api/nope`);
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { errors: ['not found'] });
});
