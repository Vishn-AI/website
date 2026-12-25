import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist' || entry === '.git') continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const textFiles = [
  ...walk(join(root, 'src')),
  ...walk(join(root, 'public')),
  ...walk(join(root, 'scripts')),
  join(root, 'index.html'),
].filter((f) => ['.ts', '.tsx', '.css', '.html', '.json', '.mjs', '.txt', '_redirects', '_headers'].includes(extname(f)) || f.endsWith('_redirects') || f.endsWith('_headers'));

test('exact logo base64 decodes to byte-identical original PNG (SHA-256 verified)', () => {
  const src = readFileSync(join(root, 'src/assets/logoBase64.ts'), 'utf8');
  const b64 = [...src.split('].join')[0].matchAll(/"([A-Za-z0-9+/=]+)"/g)].map((m) => m[1]).join('');
  const buf = Buffer.from(b64, 'base64');
  assert.equal(buf.length, 56688);
  assert.equal(buf.subarray(1, 4).toString('ascii'), 'PNG');
  const sha = createHash('sha256').update(buf).digest('hex');
  assert.equal(sha, '1abc4e0ed6c358b1d549c84b2c8b315a9849ceeb7119a934f0a96d43400c0dc3');
});

test('public research boundary respected: no private parent undertaking named anywhere', () => {
  for (const f of textFiles) {
    const content = readFileSync(f, 'utf8');
    assert.ok(!/AEIOS/i.test(content), `Forbidden private undertaking reference in ${f}`);
  }
});

test('no fabricated email addresses or fake mailto links', () => {
  for (const f of textFiles) {
    if (f.endsWith('logoBase64.ts') || f.endsWith('productEvidenceImage.ts')) continue;
    const content = readFileSync(f, 'utf8');
    assert.ok(!/href\s*=\s*\{?\s*['"]mailto:/.test(content), `mailto: link found in ${f}`);
    assert.ok(!content.includes('@example.com'), `placeholder email found in ${f}`);
  }
});

test('no dead placeholder links or News navigation', () => {
  for (const f of textFiles) {
    if (f.endsWith('logoBase64.ts') || f.endsWith('productEvidenceImage.ts')) continue;
    const content = readFileSync(f, 'utf8');
    assert.ok(!content.includes('href="#"'), `dead href="#" found in ${f}`);
  }
  const site = readFileSync(join(root, 'src/data/site.ts'), 'utf8');
  assert.ok(!/label:\s*['"]News['"]/.test(site), 'News nav item must not exist');
  const app = readFileSync(join(root, 'src/App.tsx'), 'utf8');
  assert.ok(!app.includes("'/news'"), 'News route must not exist');
});

test('verified product and research evidence numbers and contracts present', () => {
  const workers = readFileSync(join(root, 'src/data/workers.ts'), 'utf8');
  const ids = [...workers.matchAll(/"worker_id":\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, 10, 'expected 10 worker contracts');
  assert.ok(workers.includes('"external_llm_calls": 0'));

  const research = readFileSync(join(root, 'src/data/research.ts'), 'utf8');
  for (const slug of [
    'frontier-intelligence',
    'operational-systems',
    'exp-001-adaptive-prioritisation',
    'exp-002-evidence-bound-decisions',
    'exp-003-bitemporal-authority',
    'exp-004-correlated-evidence',
    'exp-005-operational-control',
    'exp-006-temporal-provenance',
  ]) {
    assert.ok(research.includes(`'${slug}'`), `missing research slug ${slug}`);
  }
  for (const value of ['0.81428', '0.92793', '0.92273', '0.1495', '0.871']) {
    assert.ok(research.includes(value), `missing verified value ${value}`);
  }
});

test('viewport meta allows zoom and sets theme color', () => {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('width=device-width, initial-scale=1'));
  assert.ok(!/user-scalable\s*=\s*no/i.test(html));
  assert.ok(!/maximum-scale\s*=\s*1/i.test(html));
});
