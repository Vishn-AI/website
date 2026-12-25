import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
test('official Vishn logo is present as WebP', () => {
  const b = readFileSync(join(root, 'public/vishn-logo.webp'));
  assert.equal(b.subarray(0,4).toString('ascii'), 'RIFF');
  assert.equal(b.subarray(8,12).toString('ascii'), 'WEBP');
});
test('all five public routes have page implementations', () => {
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  for (const name of ['HomePage','ProductPage','ResearchPage','CompanyPage','ContactPage']) assert.ok(app.includes('function '+name));
});
test('research and product claims retain explicit evidence boundaries', () => {
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(app.includes('Parity or superiority has not been established'));
  assert.ok(app.includes('Sesha.'));
  assert.ok(app.includes('Intelligence is more than'));
  assert.ok(!app.includes('Questions at the frontier'));
  assert.ok(app.includes('No production identity, tenant isolation or security review'));
  assert.ok(app.includes('No independently validated commercial performance'));
});
test('navigation excludes News and site includes the required content areas', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/label:\s*['"]News['"]/.test(header));
  const brand = readFileSync(join(root, 'src/components/BrandMark.tsx'), 'utf8');
  assert.ok(brand.includes('V/SHN'));
  for (const word of ['Product','Research','Company','Contact']) assert.ok(app.includes(word));
});
test('site entry point and styles exist', () => {
  assert.ok(existsSync(join(root, 'src/styles/site.css')));
  assert.ok(existsSync(join(root, 'src/App.tsx')));
});
