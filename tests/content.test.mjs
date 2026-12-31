import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');
test('official identity assets and original research artwork exist',()=>{
 const logo=readFileSync(join(root,'public/vishn-logo.webp'));
 assert.equal(logo.subarray(0,4).toString('ascii'),'RIFF');assert.equal(logo.subarray(8,12).toString('ascii'),'WEBP');
 for(const p of ['public/vishn-mark.svg','public/artwork/classical-study.svg','public/artwork/field-memory.svg','public/artwork/decision-geometry.svg','public/artwork/verification-lattice.svg','public/artwork/research-intervention-study.svg','public/artwork/research-kernel-loop.svg','public/artwork/validation-to-effect-gap.svg','public/artwork/intelligence-state-space.svg','public/artwork/vishn-institution-field.svg']) assert.ok(existsSync(join(root,p)),p);
});
test('primary routes have page implementations and prerender metadata',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs');
 assert.ok(app.includes("clean === '/product'"));assert.ok(app.includes("clean === '/safety'"));assert.ok(app.includes("clean === '/intelligence'"));assert.ok(app.includes('return <CompanyPage />'));
 assert.ok(pre.includes('file: "intelligence.html", path: "/intelligence"'));assert.ok(pre.includes('file: "safety.html", path: "/safety"'));assert.ok(pre.includes('file: "company.html", path: "/company"'));
});
test('research index distinguishes programmes, experiments and technical records',()=>{
 const pages=read('src/pages.tsx'),idx=read('src/ResearchPublicationIndex.tsx');
 assert.ok(pages.includes('The foundations of intelligence are still open questions.'));assert.ok(pages.includes('The research record.'));
 for(const id of ['VAI-GIR','EXP-002','EXP-003','EXP-004','EXP-006','VISHN-R001','GENESIS-001','VSK-001','CED-001']) assert.ok(idx.includes(id),id);
});
test('homepage is a restrained research front door, not a duplicate catalogue',()=>{
 const home=read('src/AnthropicStyleHome.tsx');
 assert.ok(home.includes('Intelligence is a scientific question before it is a product claim.'));
 assert.ok(home.includes('early-stage private research intelligence'));
 assert.ok(home.includes('Claims should not outrun the record.'));
 assert.ok(home.includes('A synthetic result is evidence about its synthetic setting.'));
 assert.ok(!home.includes('ResearchPublicationIndex'));
});
test('systems page states the real capability boundary and current blockers',()=>{
 const systems=read('src/SystemsPage.tsx');
 for(const phrase of ['persistent research and engineering system','INTEGRITY RECOVERY REQUIRED','no independently verified execution records','not a general-purpose autonomous researcher','does not independently build, manage, sell or scale']) assert.ok(systems.includes(phrase),phrase);
 assert.ok(!systems.includes('VIDH'));assert.ok(!systems.includes('iframe'));
});
test('company and policy copy distinguish commitments from implemented controls',()=>{
 const company=read('src/PublicPages.tsx'),policy=read('src/PolicyPage.tsx');
 assert.ok(company.includes('Vishn is a private research intelligence'));assert.ok(company.includes('does not claim achieved AGI or SI'));
 assert.ok(policy.includes('It is not a certification'));
});
test('navigation exposes the five requested destinations and contracts to the mark',()=>{
 const h=read('src/components/SiteHeader.tsx'),css=read('src/styles/vishn-editorial-2027.css');
 for(const label of ['Research','Intelligence','Safety','Company','Product']) assert.ok(h.includes("label: '"+label+"'"));
 assert.ok(h.includes('/vishn-mark.svg')&&h.includes('vh-brand-word')&&h.includes('is-compact'));
 assert.ok(css.includes('backdrop-filter:blur(20px)'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
});
test('footer provides direct email contact and repository links',()=>{
 const f=read('src/components/SiteFooter.tsx');
 assert.ok(f.includes('mailto:dhairytopia@gmail.com'));assert.ok(f.includes('https://github.com/Vishn-AI/research'));assert.ok(f.includes('https://github.com/Vishn-AI/VishnAI'));
});
test('public research copy retains its limits',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),research=read('src/pages.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx');
 assert.ok(home.includes('Neither establishes general intelligence.'));assert.ok(research.includes('not a claim that a general intelligence system has been built'));
 assert.ok(programme.includes('No general-capability, superintelligence, frontier parity or superiority claim'));
});
