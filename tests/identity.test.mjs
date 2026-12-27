import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
test('Vishn identity and operations product are distinct', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes("Vishn is an independent research and engineering company."));
  assert.ok(pages.includes("Vishn Operations applies this work to business processes."));
  assert.ok(!/Vishn researches and builds systems that hold operational state/i.test(pages));
});
test('brand uses the double-chevron mark and collapses its wordmark on scroll', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const brand = readFileSync(join(root, 'src/components/BrandMark.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/vishn-home-v2.css'), 'utf8');
  assert.ok(header.includes('vh-brand'));
  assert.ok(header.includes('is-compact'));
  assert.ok(brand.includes('viewBox="0 0 250 250"'));
  assert.ok(brand.includes('M38 39H61'));
  assert.ok(brand.includes('VISHN'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-name'));
});
test('public copy avoids unsupported capability labels and uses editorial photography', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/frontier|revolutionary|world.?s most advanced/i.test(home));
  assert.ok(!home.includes('images.unsplash.com'));
  assert.ok(home.includes('vh-feature-art'));
  assert.ok(home.includes('vh-visual-operations'));
  assert.ok(pages.includes('No independently validated commercial performance'));
});
