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
  assert.ok(existsSync(join(root, 'src/App.tsx')));
});
test('site uses the intended editorial type pairing with bundled fallbacks', () => {
  const main = readFileSync(join(root, 'src/main.tsx'), 'utf8');
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/vishn-home-v2.css'), 'utf8');
  assert.ok(main.includes('@fontsource-variable/inter/index.css'));
  assert.ok(main.includes('@fontsource-variable/cormorant-garamond/index.css'));
  assert.ok(html.includes('family=Geist'));
  assert.ok(html.includes('family=Newsreader'));
  assert.ok(css.includes("--vh-serif:'Newsreader'"));
  assert.ok(css.includes("--vh-sans:'Geist'"));
});
test('homepage uses the supplied artwork and the institutional brand assets', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const footer = readFileSync(join(root, 'src/components/SiteFooter.tsx'), 'utf8');
  assert.ok(home.includes("from './assets/cloudReference'"));
  assert.ok(home.includes('Researching intelligence.'));
  assert.ok(home.includes('Building systems that work.'));
  assert.ok(header.includes('src="/vishn-logo.webp"'));
  assert.ok(header.includes('V/SHN'));
  assert.ok(footer.includes('src="/vishn-logo.webp"'));
  assert.ok(!home.includes('ResearchVisual'));
  assert.ok(!home.includes('OperationsVisual'));
  assert.ok(!home.includes('images.unsplash.com'));
});
