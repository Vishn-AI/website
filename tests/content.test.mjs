import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

test('official logo assets are present', () => {
  const logo = readFileSync(join(root, 'public/vishn-logo.webp'));
  assert.equal(logo.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(logo.subarray(8, 12).toString('ascii'), 'WEBP');
  assert.ok(existsSync(join(root, 'public/vishn-mark.svg')));
});

test('all public routes have page implementations', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  const app = readFileSync(join(root, 'src/App.tsx'), 'utf8');
  for (const name of ['ProductPage', 'ResearchPage', 'CompanyPage', 'ContactPage']) {
    assert.ok(pages.includes('function ' + name));
  }
  assert.ok(existsSync(join(root, 'src/PolicyPage.tsx')));
  assert.ok(app.includes("clean === '/policy'"));
  assert.ok(app.includes("'/product': 'Systems / Vishn'"));
  const packageJson = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.ok(packageJson.scripts.build.includes('scripts/prerender-routes.mjs'));
  assert.ok(existsSync(join(root, 'scripts/prerender-routes.mjs')));
  const prerender = readFileSync(join(root, 'scripts/prerender-routes.mjs'), 'utf8');
  const redirects = readFileSync(join(root, 'public/_redirects'), 'utf8');
  assert.ok(prerender.includes('route + ".html"'));
  for (const route of ['product', 'research', 'policy', 'company', 'contact']) assert.ok(redirects.includes('/' + route + ' /' + route + '.html 200'));
  const routeMetadata = readFileSync(join(root, 'functions/[[path]].js'), 'utf8');
  for (const title of ['Home / Vishn', 'Systems / Vishn', 'Research / Vishn', 'Policy / Vishn', 'Company / Vishn', 'Contact / Vishn']) assert.ok(routeMetadata.includes(title));
});

test('research page links the EXP-005 paper and distinguishes simulator development from validation', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('validation-to-effect-gap.svg'));
  assert.ok(pages.includes('2026-12-28-validation-to-effect-gap.md'));
  assert.ok(pages.includes('an earlier synthetic mechanism harness exists'));
  assert.ok(pages.includes('It is not a confirmatory experiment and is not calibrated to production traces.'));
  assert.ok(pages.includes('The proposed Decision Validity Envelope is not yet a novelty claim.'));
  assert.ok(pages.includes('does not yet schedule changes between final validation and effect'));
  assert.ok(pages.includes('WORKING PAPERS &amp; RESEARCH NOTES'));
  assert.ok(pages.includes('Operational state integrity: a research programme proposal'));
  assert.ok(!pages.includes('\\n      <figure className=\"focal-gap-figure\"'));
});

test('product copy describes bounded capabilities and protects sensitive information', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('VIDH brings operational questions, supplied records and structured work into one review.'));
  assert.ok(pages.includes('ONE WORKSPACE / FOUR MODES'));
  assert.ok(pages.includes('Ask about the work.'));
  assert.ok(pages.includes('Prepare a working draft.'));
  assert.ok(pages.includes('Examine financial records.'));
  assert.ok(pages.includes('Inspect operational progress.'));
  assert.ok(pages.includes('for evaluation with synthetic records only'));
  assert.ok(pages.includes('does not connect to private company systems'));
  assert.ok(pages.includes('No external business action is taken by this release.'));
});

test('navigation uses Research, Policy, Company and Systems', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  for (const label of ['Research', 'Policy', 'Company', 'Systems']) assert.ok(header.includes(label));
  assert.ok(header.includes('V/SHN'));
  assert.ok(header.includes('/vishn-mark.svg'));
  assert.ok(header.includes("event.key === 'Escape'"));
});

test('site entry point, fonts and original research artwork exist', () => {
  const main = readFileSync(join(root, 'src/main.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/site.css'), 'utf8');
  const design = readFileSync(join(root, 'src/styles/founder-refinement.css'), 'utf8');
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  assert.ok(main.includes('@fontsource-variable/inter/index.css'));
  assert.ok(main.includes('@fontsource-variable/source-serif-4/index.css'));
  assert.ok(css.includes("font-family:'Inter Variable'"));
  assert.ok(design.includes("font:700 19px/.95 'Syncopate'"));
  assert.ok(html.includes('family=Syncopate'));
  for (const file of [
    'public/artwork/classical-study.svg',
    'public/artwork/armillary-state.svg',
    'public/artwork/euclidean-construction.svg',
    'public/artwork/field-memory.svg',
    'public/artwork/decision-geometry.svg',
    'public/artwork/verification-lattice.svg',
    'public/artwork/validation-to-effect-gap.svg'
  ]) assert.ok(existsSync(join(root, file)), file);
});

test('homepage uses original research diagrams and evidence-led language', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const footer = readFileSync(join(root, 'src/components/SiteFooter.tsx'), 'utf8');
  assert.ok(home.includes('Building systems that can'));
  assert.ok(home.includes('Can a system learn which intervention works—and know when it has?'));
  assert.ok(home.includes("import { VishnEditorialCollage } from './components/VishnEditorialCollage'"));
  assert.ok(home.includes('variant="hero"'));
  assert.ok(home.includes('variant={item.variant}'));
  assert.ok(home.includes('What can a system guarantee between validation and action?'));
  assert.ok(home.includes('/artwork/validation-to-effect-gap.svg'));
  assert.ok(footer.includes('<span>Vishn</span>'));
  assert.ok(footer.includes('/vishn-mark.svg'));
});

test('centered V/SHN title contracts to the supplied mark inside translucent navigation', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/final-editorial.css'), 'utf8');
  assert.ok(header.includes('vh-brand-word'));
  assert.ok(header.includes('vh-brand-logo'));
  assert.ok(header.includes('is-compact'));
  assert.ok(css.includes('left:50%'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
  assert.ok(css.includes('background:rgba(245,242,235,.25)'));
  assert.ok(css.includes("font:700 19px/.95 'Syncopate'"));
  assert.ok(css.includes('.focal-gap-figure'));
});

test('VIDH workspace is embedded and its evaluation boundary is explicit', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  const app = readFileSync(join(root, 'src/App.tsx'), 'utf8');
  assert.ok(pages.includes('https://vidh.pages.dev/'));
  assert.ok(pages.includes('title="VIDH business operations workspace"'));
  assert.ok(pages.includes('for evaluation with synthetic records only'));
  assert.ok(pages.includes('does not connect to private company systems'));
  assert.ok(app.includes("'/product': 'Systems / Vishn'"));
});
