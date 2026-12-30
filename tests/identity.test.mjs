import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('Vishn is presented as a research and engineering identity',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),pages=read('src/pages.tsx');
 assert.ok(home.includes('VISHN — INDEPENDENT RESEARCH & ENGINEERING'));
 assert.ok(home.includes('We study the foundations of intelligent systems'));
 assert.ok(pages.includes('Vishn is an independent research and engineering organisation'));
 assert.ok(!/Vishn researches and builds systems that hold operational state/i.test(pages));
});

test('brand title contracts to the supplied mark on scroll',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/founder-refinement.css');
 assert.ok(header.includes('V/SHN')&&header.includes('vh-brand-word')&&header.includes('vh-brand-logo'));
 assert.ok(header.includes('/vishn-mark.svg')&&header.includes('is-compact'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
});

test('public copy avoids unsupported claims and external stock imagery',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),pages=read('src/pages.tsx'),product=read('src/ProductExperiencePage.tsx');
 assert.ok(!/frontier|revolutionary|world.?s most advanced/i.test(home));
 assert.ok(home.includes('2,500')&&home.includes('five policies'));
 assert.ok(home.includes('No policy winner is claimed'));
 assert.ok(!home.includes('9,000')&&!home.includes('100%'));
 assert.ok(home.includes('/artwork/armillary-state.svg'));
 assert.ok(!home.includes('iiif.micr.io')&&!home.includes('Rijksmuseum'));
 assert.ok(pages.includes('synthetic records only'));
 assert.ok(product.includes('does not connect to private company systems'));
});

test('research publication page separates hypotheses from findings',()=>{
 const p=read('src/ResearchPaperPage.tsx'),index=read('src/pages.tsx');
 assert.ok(p.includes('No confirmatory results are claimed.'));
 assert.ok(p.includes('H1 · Conditional enforcement.'));
 assert.ok(p.includes('None is presented as a finding.'));
 assert.ok(index.includes('G0 · Formalisation and simulator development'));
 assert.ok(index.includes('does not yet schedule changes between final validation and effect'));
});

test('footer includes one GitHub destination, Discord and email',()=>{
 const f=read('src/components/SiteFooter.tsx');
 assert.equal((f.match(/aria-label="GitHub"/g)||[]).length,1);
 assert.equal((f.match(/aria-label="Discord"/g)||[]).length,1);
 assert.equal((f.match(/aria-label="Email"/g)||[]).length,1);
 assert.ok(f.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(f.includes('mailto:dhairytopia@gmail.com'));
});

test('contact page keeps direct contact coordinates out of page copy',()=>{
 const p=read('src/pages.tsx');
 const contact=p.slice(p.indexOf('export function ContactPage'),p.indexOf('export function NotFoundPage'));
 assert.ok(contact.includes('Research issues are public.'));
 assert.ok(!contact.includes('dhairy'));
 assert.ok(!contact.includes('9133404350'));
});
