import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('Vishn is presented first as a general-intelligence research organisation',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),pages=read('src/pages.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx');
 assert.ok(home.includes('VISHN / INDEPENDENT RESEARCH'));
 assert.ok(home.includes('How intelligent systems') && home.includes('represent, learn and act.'));
 assert.ok(home.includes('GENERAL INTELLIGENCE'));
 assert.ok(pages.includes('Mechanisms of intelligence, studied as science.'));
 assert.ok(programme.includes('long-term objective'));
 assert.ok(!/claims parity with or superiority/i.test(home));
});

test('brand title contracts to the supplied mark on scroll',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/founder-refinement.css');
 assert.ok(header.includes('V/SHN')&&header.includes('vh-brand-word')&&header.includes('vh-brand-logo'));
 assert.ok(header.includes('/vishn-mark.svg')&&header.includes('is-compact'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
});

test('public copy distinguishes ambition from achieved capability',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),pages=read('src/pages.tsx'),product=read('src/ProductExperiencePage.tsx');
 assert.ok(home.includes('The aim is not to make capability sound inevitable'));
 assert.ok(home.includes('RESULTS INCLUDE LIMITATIONS'));
 assert.ok(home.includes('Synthetic study with known provenance groups'));
 assert.ok(pages.includes('We do not claim parity with or superiority over other research organisations.'));
 assert.ok(product.includes('does not connect to private company systems'));
});

test('footer contains research links and no personal contact coordinates',()=>{
 const f=read('src/components/SiteFooter.tsx');
 assert.ok(f.includes('https://github.com/Vishn-AI/research'));
 assert.ok(f.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(!f.includes('mailto:')&&!f.includes('dhairytopia@gmail.com'));
});

test('contact page keeps direct contact coordinates out of page copy',()=>{
 const p=read('src/pages.tsx');
 const contact=p.slice(p.indexOf('export function ContactPage'),p.indexOf('export function NotFoundPage'));
 assert.ok(contact.includes('Public discussions are visible to everyone.'));
 assert.ok(!contact.includes('dhairy'));
 assert.ok(!contact.includes('9133404350'));
});
