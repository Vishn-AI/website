import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
test('Vishn identity and operations product are distinct', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes("Vishn is an independent research and engineering company."));
  assert.ok(pages.includes("VIDH applies this research to bounded business operations."));
  assert.ok(!/Vishn researches and builds systems that hold operational state/i.test(pages));
});
test('official supplied logo is used and wordmark collapses on scroll', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/vishn-home-v2.css'), 'utf8');
  assert.ok(header.includes('src="/vishn-logo.webp"'));
  assert.ok(header.includes('is-compact'));
  assert.ok(home.includes("from './assets/cloudReference'"));
  assert.ok(home.includes('Researching intelligence.'));
  assert.ok(home.includes('Building systems that work.'));
  assert.ok(css.includes('.vh-header.site-header.is-compact{height:72px}'));
  assert.ok(css.includes('.vh-header.site-header,.vh-header.site-header.is-compact{height:66px;padding-inline:18px}'));
});
test('public copy avoids unsupported claims and fabricated product visuals', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/frontier|revolutionary|world.?s most advanced/i.test(home));
  assert.ok(!home.includes('images.unsplash.com'));
  assert.ok(!home.includes('vh-visual-operations'));
  assert.ok(pages.includes('No independently validated commercial performance'));
});
