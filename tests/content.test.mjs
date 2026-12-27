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
test('all public routes have page implementations', () => {
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  for (const name of ['ProductPage','ResearchPage','CompanyPage','ContactPage']) assert.ok(app.includes('function '+name));
});
test('research and product claims retain explicit evidence boundaries', () => {
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(app.includes('The research programme asks whether an intelligent system can maintain a revisable, evidence-grounded model'));
  assert.ok(app.includes('No production identity, tenant isolation or completed independent security review.'));
  assert.ok(app.includes('No independently validated commercial performance, recovered-cash result or ROI benchmark.'));
  assert.ok(app.includes('no simulator, confirmatory result, independent replication or superiority claim is asserted.'));
});
test('navigation excludes fabricated news and keeps institutional routes', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/label:\s*['"]News['"]/.test(header));
  for (const word of ['Research','Company','Contact','VIDH']) assert.ok(app.includes(word));
});
test('site entry point and styles exist', () => {
  assert.ok(existsSync(join(root, 'src/styles/site.css')));
  assert.ok(existsSync(join(root, 'src/styles/anthropic-reference.css')));
  assert.ok(existsSync(join(root, 'src/App.tsx')));
});
test('site uses locally bundled base fonts', () => {
  const main = readFileSync(join(root, 'src/main.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/site.css'), 'utf8');
  assert.ok(main.includes('@fontsource-variable/inter/index.css'));
  assert.ok(main.includes('@fontsource-variable/cormorant-garamond/index.css'));
  assert.ok(css.includes("font-family:'Inter Variable'"));
  assert.ok(!css.includes('fonts.googleapis.com'));
});
test('homepage, header and footer use the official V/SHN identity', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const footer = readFileSync(join(root, 'src/components/SiteFooter.tsx'), 'utf8');
  assert.ok(home.includes('Researching intelligence.'));
  assert.ok(home.includes('Learn more'));
  assert.ok(home.includes('What makes an intelligent system reliable?'));
  assert.ok(header.includes('V/SHN'));
  assert.ok(header.includes('|v⟩'));
  assert.ok(footer.includes('V/SHN'));
  assert.ok(!home.includes('images.unsplash.com'));
});

test('header keeps the wordmark left-aligned and contracts to the symbol', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/editorial-system.css'), 'utf8');
  assert.ok(header.includes('vh-brand-word'));
  assert.ok(header.includes('vh-brand-symbol'));
  assert.ok(css.includes('grid-template-columns:auto 1fr auto'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-symbol'));
});
test('VIDH is embedded as the live product workspace with an explicit evaluation boundary', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('https://sesha.pages.dev/'));
  assert.ok(pages.includes('title="VIDH business operations workspace"'));
  assert.ok(pages.includes('READ-ONLY EVALUATION'));
  assert.ok(pages.includes('does not connect to live bank, accounting, CRM or ERP systems'));
});
