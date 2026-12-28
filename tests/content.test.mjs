import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;

test('official logo assets are present', () => {
  const b = readFileSync(join(root, 'public/vishn-logo.webp'));
  assert.equal(b.subarray(0,4).toString('ascii'), 'RIFF');
  assert.equal(b.subarray(8,12).toString('ascii'), 'WEBP');
  assert.ok(existsSync(join(root, 'public/vishn-mark.svg')));
});

test('all public routes have page implementations', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  const app = readFileSync(join(root, 'src/App.tsx'), 'utf8');
  for (const name of ['ProductPage','ResearchPage','CompanyPage','ContactPage']) assert.ok(pages.includes('function '+name));
  assert.ok(existsSync(join(root, 'src/PolicyPage.tsx')));
  assert.ok(app.includes("clean === '/policy'"));
});

test('research and product claims retain explicit evidence boundaries and a formal working paper', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('Our current research asks how an intelligent system should preserve the validity of a decision'));
  assert.ok(pages.includes('The current public release is a bounded evaluation.'));
  assert.ok(pages.includes('VIDH brings operational questions, supplied records and structured work into one review.'));
  assert.ok(pages.includes('ONE WORKSPACE / FOUR MODES'));\n  assert.ok(pages.includes('validation-to-effect-gap.svg'));\n  assert.ok(pages.includes('2026-12-28-validation-to-effect-gap.md'));
  assert.ok(pages.includes('Ask about the work.'));
  assert.ok(pages.includes('Prepare a working draft.'));
  assert.ok(pages.includes('Examine financial records.'));
  assert.ok(pages.includes('Inspect operational progress.'));
  assert.ok(pages.includes('for evaluation with synthetic records only'));
  assert.ok(pages.includes('does not connect to private company systems'));
  assert.ok(pages.includes('No external business action is taken by this release.'));
  assert.ok(pages.includes('a synthetic development simulator exists, but no confirmatory result, production calibration, independent replication or superiority claim is asserted.'));
});

test('navigation uses Research, Policy, Company and Explore systems', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  for (const label of ['Research','Policy','Company','Systems']) assert.ok(header.includes(label));
  assert.ok(header.includes('V/SHN'));
  assert.ok(header.includes('/vishn-mark.svg'));
  assert.ok(header.includes("event.key === 'Escape'"));
});

test('site entry point and styles exist', () => {
  assert.ok(existsSync(join(root, 'src/styles/site.css')));
  assert.ok(existsSync(join(root, 'src/styles/anthropic-reference.css')));
  assert.ok(existsSync(join(root, 'src/styles/site-refinement.css')));
  assert.ok(existsSync(join(root, 'src/styles/founder-refinement.css')));
  assert.ok(existsSync(join(root, 'src/styles/final-editorial.css')));
  assert.ok(existsSync(join(root, 'public/artwork/classical-study.svg')));
  assert.ok(existsSync(join(root, 'public/artwork/armillary-state.svg')));
  assert.ok(existsSync(join(root, 'public/artwork/euclidean-construction.svg')));\n  assert.ok(existsSync(join(root, 'public/artwork/validation-to-effect-gap.svg')));
  assert.ok(existsSync(join(root, 'src/App.tsx')));
});

test('site uses locally bundled base fonts and a dedicated V/SHN display face', () => {
  const main = readFileSync(join(root, 'src/main.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/site.css'), 'utf8');
  const design = readFileSync(join(root, 'src/styles/founder-refinement.css'), 'utf8');
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  assert.ok(main.includes('@fontsource-variable/inter/index.css'));
  assert.ok(main.includes('@fontsource-variable/source-serif-4/index.css'));
  assert.ok(css.includes("font-family:'Inter Variable'"));
  assert.ok(design.includes("font:700 19px/.95 'Syncopate'"));
  assert.ok(html.includes('family=Syncopate'));
});

test('homepage uses original research diagrams and evidence-led language', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const footer = readFileSync(join(root, 'src/components/SiteFooter.tsx'), 'utf8');
  assert.ok(home.includes('Building systems that can'));
  assert.ok(home.includes('Can a system learn which intervention works—and know when it has?'));
  assert.ok(home.includes('ResearchPlate'));
  assert.ok(home.includes('/artwork/field-memory.svg'));
  assert.ok(home.includes('/artwork/decision-geometry.svg'));
  assert.ok(home.includes('/artwork/verification-lattice.svg'));
  assert.ok(!home.includes('iiif.micr.io'));
  assert.ok(!home.includes('Rijksmuseum'));
  assert.ok(footer.includes('<span>Vishn</span>'));
  assert.ok(!home.includes('upload.wikimedia.org'));
  assert.ok(header.includes('V/SHN'));
  assert.ok(header.includes('/vishn-mark.svg'));
  assert.ok(footer.includes('/vishn-mark.svg'));
});

test('centered title contracts to the supplied mark inside floating translucent navigation', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/final-editorial.css'), 'utf8');
  assert.ok(header.includes('vh-brand-word'));
  assert.ok(header.includes('vh-brand-logo'));
  assert.ok(header.includes('is-compact'));
  assert.ok(css.includes('left:50%'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
  assert.ok(css.includes('background:rgba(245,242,235,.25)'));
  assert.ok(css.includes("font:700 19px/.95 'Syncopate'"));
});

test('VIDH uses its current product domain with an explicit evaluation boundary', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('https://vidh.pages.dev/'));\n  const app = readFileSync(join(root, 'src/App.tsx'), 'utf8');\n  assert.ok(app.includes("'/product': 'Systems / Vishn'"));
  assert.ok(pages.includes('title="VIDH business operations workspace"'));
  assert.ok(pages.includes('not approved for confidential business information'));
  assert.ok(pages.includes('does not connect to private company systems'));
  assert.ok(pages.includes('No external action is taken by the public evaluation.'));
});
