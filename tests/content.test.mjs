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
  assert.ok(app.includes('Vishn investigates computational intelligence as a continuing process'));
  assert.ok(app.includes('READ-ONLY EVALUATION'));
  assert.ok(app.includes('does not connect to live bank, accounting, CRM or ERP systems'));
  assert.ok(app.includes('no simulator, confirmatory result, independent replication or superiority claim is asserted.'));
});

test('navigation presents research, methods, company and systems without fabricated news', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  for (const label of ['Research','Methods','Company','Explore systems']) assert.ok(header.includes(label));
  assert.ok(!/label:\\s*['"]News['"]/.test(header));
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

test('homepage uses evidence-led language and credited archival imagery', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const footer = readFileSync(join(root, 'src/components/SiteFooter.tsx'), 'utf8');
  assert.ok(home.includes('Intelligence is more than an answer.'));
  assert.ok(home.includes('What must a system understand before it can act?'));
  assert.ok(home.includes('SEACComputer_047.jpg'));
  assert.ok(home.includes('MetallurgyResearch_004.jpg'));
  assert.ok(header.includes('VISHN AI'));
  assert.ok(header.includes('/vishn-logo.webp'));
  assert.ok(header.includes('Explore systems'));
  assert.ok(footer.includes('/vishn-logo.webp'));
  assert.ok(!home.includes('images.unsplash.com'));
});

test('centered title contracts to the supplied logo and floating navigation is translucent', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/editorial-system.css'), 'utf8');
  assert.ok(header.includes('vh-brand-word'));
  assert.ok(header.includes('vh-brand-logo'));
  assert.ok(header.includes('is-compact'));
  assert.ok(css.includes('left:50%'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
  assert.ok(css.includes('backdrop-filter:blur(22px'));
});

test('VIDH is embedded as the live product workspace with an explicit evaluation boundary', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('https://sesha.pages.dev/'));
  assert.ok(pages.includes('title="VIDH business operations workspace"'));
  assert.ok(pages.includes('READ-ONLY EVALUATION'));
  assert.ok(pages.includes('does not connect to live bank, accounting, CRM or ERP systems'));
});
