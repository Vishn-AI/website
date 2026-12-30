import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('homepage introduces the institution without duplicating the research catalogue',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),pages=read('src/pages.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx');
 assert.ok(home.includes('INDEPENDENT RESEARCH &amp; ENGINEERING'));
 assert.ok(home.includes('How does intelligence generalise?'));
 assert.ok(home.includes('independent research and engineering organisation'));
 assert.ok(!home.includes('vhome-programmes')&&!home.includes('EXP-004')&&!home.includes('ResearchPublicationIndex'));
 assert.ok(pages.includes('Research into the mechanisms of intelligence.'));
 assert.ok(programme.includes('long-term objective'));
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
 assert.ok(home.includes('Claims should be traceable to work.'));
 assert.ok(home.includes('synthetic result is not evidence of performance in the world'));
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
 assert.ok(contact.includes('Public discussion keeps the reasoning visible to other readers.'));
 assert.ok(!contact.includes('dhairy'));
 assert.ok(!contact.includes('9133404350'));
});
