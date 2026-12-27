import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
test('Vishn identity and VIDH operations product are distinct', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes("Vishn is an independent research and engineering company."));
  assert.ok(pages.includes("VIDH applies this research to bounded business operations."));
  assert.ok(!/Vishn researches and builds systems that hold operational state/i.test(pages));
});
test('V/SHN wordmark contracts to |v⟩ on scroll', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/editorial-system.css'), 'utf8');
  assert.ok(header.includes('vh-brand-word'));
  assert.ok(header.includes('VISHN AI'));
  assert.ok(header.includes('vh-brand-logo'));
  assert.ok(header.includes('/vishn-logo.webp'));
  assert.ok(header.includes('is-compact'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-symbol'));
});
test('public copy avoids unsupported claims and fabricated photography', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/frontier|revolutionary|world.?s most advanced/i.test(home));
  assert.ok(!home.includes('images.unsplash.com'));
  assert.ok(home.includes('ResearchArtwork'));\n  assert.ok(home.includes('SEACComputer_047.jpg'));\n  assert.ok(home.includes('MetallurgyResearch_004.jpg'));
  assert.ok(pages.includes('does not connect to live bank, accounting, CRM or ERP systems'));
});
