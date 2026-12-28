import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;

test('Vishn identity and VIDH operations product are distinct', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('Vishn is an independent research and engineering company.'));
  assert.ok(pages.includes('VIDH applies this research to bounded business operations.'));
  assert.ok(!/Vishn researches and builds systems that hold operational state/i.test(pages));
});

test('centered Vishn AI title contracts to the supplied logo on scroll', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/site-refinement.css'), 'utf8');
  assert.ok(header.includes('VISHN AI'));
  assert.ok(header.includes('vh-brand-word'));
  assert.ok(header.includes('vh-brand-logo'));
  assert.ok(header.includes('/vishn-logo.webp'));
  assert.ok(header.includes('is-compact'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
});

test('public copy avoids unsupported claims and decorative stock artwork', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/frontier|revolutionary|world.?s most advanced/i.test(home));
  assert.ok(home.includes('function ResearchDiagram()'));
  assert.ok(home.includes('OBSERVE · REASON · VERIFY'));
  assert.ok(!home.includes('ResearchArtwork'));
  assert.ok(pages.includes('does not connect to live bank, accounting, CRM or ERP systems'));
});
