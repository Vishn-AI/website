import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
test('Vishn identity and Conrad product are distinct', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes("Vishn is a research and engineering company focused on intelligent systems."));
  assert.ok(pages.includes("Vishn Operations is the applied system for business operations."));
  assert.ok(!/Vishn researches and builds systems that hold operational state/i.test(pages));
});
test('wordmark is centred, custom-labelled and uses the official transparent mark', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const brand = readFileSync(join(root, 'src/components/BrandMark.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/site.css'), 'utf8');
  assert.ok(header.includes('brand-link-centre'));
  assert.ok(brand.includes('aria-label="V/SHN"'));
  assert.ok(brand.includes('brand-slash'));
  assert.ok(brand.includes('SHN'));
  assert.ok(brand.includes('/vishn-logo.webp'));
  assert.ok(css.includes('.brand-link-centre'));
  assert.ok(css.includes('background:transparent'));
});
test('public copy avoids self-awarded labels and includes a real system visual', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/\bfrontier\b|revolutionary|world.?s most advanced/i.test(pages));
  assert.ok(pages.includes('<OperationalMap />'));
  assert.ok(readFileSync(join(root, 'src/components/OperationalMap.tsx'), 'utf8').includes('ten registered specialist roles'));
});
