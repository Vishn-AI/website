import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const read = p => readFileSync(join(root, p), 'utf8');

test('Vishn identity and the applied product are distinct', () => {
  const pages = read('src/pages.tsx');
  assert.ok(pages.includes('Vishn is a research and engineering company focused on intelligent systems.'));
  assert.ok(pages.includes('Vishn Operations is the applied system for business operations.'));
});
test('brand mark uses the official logo and inverts on dark surfaces', () => {
  const brand = read('src/components/BrandMark.tsx');
  const css = read('src/styles/site.css');
  assert.ok(brand.includes('/vishn-logo.png'));
  assert.ok(css.includes('.on-dark .brand-image'));
  assert.ok(read('src/components/MarkField.tsx').includes('/vishn-logo.png'));
});
test('public copy avoids self-awarded labels and includes a real system visual', () => {
  const pages = read('src/pages.tsx');
  assert.ok(!/\bfrontier\b|revolutionary|world.?s most advanced/i.test(pages));
  assert.ok(pages.includes('<OperationalMap />'));
  assert.ok(read('src/components/OperationalMap.tsx').includes('ten registered specialist roles'));
});
