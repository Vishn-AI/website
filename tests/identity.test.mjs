import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;

test('Vishn research identity and VIDH operations product are distinct', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('Vishn is an operational workspace') === false);
  assert.ok(pages.includes('VIDH brings operational questions, supplied records and structured work into one review.'));
  assert.ok(pages.includes('A workspace for investigating and managing business operations.'));
  assert.ok(!/Vishn researches and builds systems that hold operational state/i.test(pages));
});

test('centered V/SHN title contracts to the supplied logo on scroll', () => {
  const header = readFileSync(join(root, 'src/components/SiteHeader.tsx'), 'utf8');
  const css = readFileSync(join(root, 'src/styles/founder-refinement.css'), 'utf8');
  assert.ok(header.includes('V/SHN'));
  assert.ok(header.includes('vh-brand-word'));
  assert.ok(header.includes('vh-brand-logo'));
  assert.ok(header.includes('/vishn-mark.svg'));
  assert.ok(header.includes('is-compact'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
  assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
});

test('public copy avoids unsupported capability claims and stock photography', () => {
  const home = readFileSync(join(root, 'src/AnthropicStyleHome.tsx'), 'utf8');
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(!/frontier|revolutionary|world.?s most advanced/i.test(home));
  assert.ok(home.includes('/artwork/field-memory.svg'));
  assert.ok(home.includes('/artwork/decision-geometry.svg'));
  assert.ok(home.includes('/artwork/verification-lattice.svg'));
  assert.ok(!home.includes('iiif.micr.io'));
  assert.ok(!home.includes('Rijksmuseum'));
  assert.ok(!home.includes('Lab-notebook-python-simulation.jpg'));
  assert.ok(pages.includes('for evaluation with synthetic records only'));
  assert.ok(pages.includes('does not connect to private company systems'));
  assert.ok(pages.includes('No external business action is taken by this release.'));
});

test('research agenda distinguishes hypotheses from results and includes falsification tests', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  assert.ok(pages.includes('Decision validity under changing conditions.'));
  assert.ok(pages.includes('validation-to-effect-gap.svg'));
  assert.ok(pages.includes('2026-12-28-validation-to-effect-gap.md'));
  assert.ok(pages.includes('an earlier synthetic mechanism harness exists'));
  assert.ok(pages.includes('does not yet schedule changes between final validation and effect'));
  assert.ok(pages.includes('WORKING PAPERS &amp; RESEARCH NOTES'));
  assert.ok(pages.includes('G0 · Formalisation and simulator development'));
  assert.ok(pages.includes('OPEN RESEARCH QUESTIONS'));
  assert.ok(pages.includes('Falsification test.'));
  assert.ok(pages.includes('not yet independently validated'));
  assert.ok(pages.includes('no end-to-end result claimed'));
});

test('contact page does not publish personal contact coordinates', () => {
  const pages = readFileSync(join(root, 'src/pages.tsx'), 'utf8');
  const contact = pages.slice(pages.indexOf('export function ContactPage'), pages.indexOf('export function NotFoundPage'));
  assert.ok(contact.includes('Commercial enquiries, agreements and customer-data arrangements must be handled by an authorised adult'));
  assert.ok(contact.includes('Research issues are public.'));
  assert.ok(!contact.includes('dhairy'));
  assert.ok(!contact.includes('9133404350'));
});

test('footer logo is rendered in a contrasting light treatment', () => {
  const css = readFileSync(join(root, 'src/styles/final-editorial.css'), 'utf8');
  assert.ok(css.includes('.vh-footer-lockup img{filter:brightness(0) invert(1)'));
  const footer = readFileSync(join(root, 'src/components/SiteFooter.tsx'), 'utf8');
  assert.ok(footer.includes('<span>Vishn</span>'));
});
