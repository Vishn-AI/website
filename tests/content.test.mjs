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
test('all five public routes have page implementations', () => {
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  for (const name of ['HomePage','ProductPage','ResearchPage','CompanyPage','ContactPage']) assert.ok(app.includes('function '+name));
});
test('research and product claims retain explicit evidence boundaries', () => {
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(app.includes('The research programme asks whether an intelligent system can maintain a revisable, evidence-grounded model'));
  assert.ok(app.includes('No production identity, tenant isolation or completed independent security review.'));
  assert.ok(app.includes('No independently validated commercial performance, recovered-cash result or ROI benchmark.'));
  assert.ok(app.includes('no simulator, confirmatory result, independent replication or superiority claim is asserted.'));
});
test('navigation excludes News and site includes the required content areas', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const app = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/label:\s*['"]News['"]/.test(header));
  for (const word of ['Research','Company','Contact','Vishn Operations']) assert.ok(app.includes(word));
});
test('site entry point and styles exist', () => {
  assert.ok(existsSync(join(root, 'src/styles/site.css')));
  assert.ok(existsSync(join(root, 'src/App.tsx')));
});
test('the site uses locally bundled reading and interface fonts', () => {
  const main = readFileSync(join(root, 'src/main.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/site.css'), 'utf8');
  assert.ok(main.includes('@fontsource-variable/inter/index.css'));
  assert.ok(main.includes('@fontsource-variable/cormorant-garamond/index.css'));
  assert.ok(css.includes("font-family:'Inter Variable'"));
  assert.ok(!css.includes('fonts.googleapis.com'));
});
test('homepage uses original, purposeful research and product visuals', () => {
  const app = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  assert.ok(app.includes('vh-feature-art'));
  assert.ok(app.includes('ResearchVisual'));
  assert.ok(app.includes('OperationsVisual'));
  assert.ok(app.includes('MethodsVisual'));
  assert.ok(!app.includes('images.unsplash.com'));
  assert.ok(app.includes('Researching intelligence.'));
});
