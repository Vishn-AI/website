import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const read = p => readFileSync(join(root, p), 'utf8');

test('official Vishn logo is present', () => {
  assert.ok(existsSync(join(root, 'public/vishn-logo.png')));
  const b = readFileSync(join(root, 'public/vishn-logo.webp'));
  assert.equal(b.subarray(8, 12).toString('ascii'), 'WEBP');
});
test('all five public routes have page implementations', () => {
  const app = read('src/pages.tsx');
  for (const name of ['HomePage', 'ProductPage', 'ResearchPage', 'CompanyPage', 'ContactPage']) assert.ok(app.includes('function ' + name));
});
test('every published study carries a stated limitation', () => {
  const data = read('src/data/research.ts');
  const ids = data.match(/id: 'EXP-\d+'/g) ?? [];
  const limits = data.match(/limit: '/g) ?? [];
  assert.ok(ids.length >= 4);
  assert.equal(ids.length, limits.length);
  assert.ok(data.includes('not a real-world safety guarantee'));
});
test('navigation excludes News and site includes the required content areas', () => {
  const header = read('src/components/SiteHeader.tsx');
  const app = read('src/pages.tsx');
  assert.ok(!/label:\s*['"]News['"]/.test(header));
  for (const word of ['Research', 'Company', 'Contact', 'Vishn Operations']) assert.ok(app.includes(word));
});
test('the site uses locally bundled fonts', () => {
  const main = read('src/main.tsx');
  const css = read('src/styles/site.css');
  assert.ok(main.includes('@fontsource-variable/inter/index.css'));
  assert.ok(main.includes('@fontsource-variable/source-serif-4/index.css'));
  assert.ok(css.includes("'Inter Variable'"));
  assert.ok(!css.includes('fonts.googleapis.com'));
});
test('the workbench never sends: approvals are recorded, not dispatched', () => {
  const wb = read('src/components/Workbench.tsx');
  assert.ok(wb.includes('Approved — not sent'));
  assert.ok(!/fetch\(|XMLHttpRequest|sendBeacon/.test(wb));
});
