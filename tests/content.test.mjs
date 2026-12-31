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
 const html=read('index.html');assert.ok(html.includes('rel="icon" type="image/webp" href="/vishn-logo.webp"'));
});
test('primary routes have page implementations and prerender metadata',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs');
 assert.ok(app.includes("clean === '/systems'"));assert.ok(app.includes("clean === '/policy'"));assert.ok(app.includes("clean === '/company'"));assert.ok(app.includes('return <CompanyPage />'));
 assert.ok(pre.includes('file: "systems.html", path: "/systems"'));assert.ok(pre.includes('file: "policy.html", path: "/policy"'));assert.ok(pre.includes('file: "company.html", path: "/company"'));assert.ok(!pre.includes('file: "product.html"'));assert.ok(!pre.includes('file: "safety.html"'));
});
test('Research is a distinct publication front door with areas and a searchable record',()=>{
 const pages=read('src/pages.tsx'),idx=read('src/ResearchPublicationIndex.tsx');
 assert.ok(pages.includes('Understanding the foundations of intelligence.'));
 assert.ok(pages.includes('RESEARCH AREAS'));assert.ok(pages.includes('PUBLICATIONS &amp; TECHNICAL RECORDS'));
 assert.ok(pages.includes('id="publications"'));
 for(const id of ['VAI-GIR','EXP-002','EXP-003','EXP-004','EXP-006','VISHN-R001','GENESIS-001','VSK-001','CED-001']) assert.ok(idx.includes(id),id);
 assert.ok(idx.includes('Filter research records'));assert.ok(idx.includes('Search by title, subject or ID'));
 assert.ok(!idx.includes('research-publication-art rv-art-button'));
});
test('homepage is an institutional front door, not a duplicate research catalogue',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),company=read('src/PublicPages.tsx');
 assert.ok(home.includes('Vishn is an independent research effort investigating how intelligent systems learn, reason, remember and act.'));
 assert.ok(home.includes('INDEPENDENT RESEARCH'));
 assert.ok(home.includes('Research should be inspectable.'));
 assert.ok(home.includes('Understanding intelligence is a scientific endeavour.'));
 assert.ok(home.includes('/artwork/vishn-research-plate.svg'));
 assert.ok(home.includes('/artwork/scientific-method.svg'));
 assert.ok(!home.includes('wikimedia.org')&&!home.includes('sciencehistory.org'));
 for(const id of ['EXP-005','VISHN-R001','GENESIS-001','ResearchPublicationIndex','FEATURED RESEARCH','RESEARCH PROGRAMME']) assert.ok(!home.includes(id),id);
 assert.ok(!company.includes('ResearchPublicationIndex'));
});
test('systems page states the real capability boundary and current blockers',()=>{
 const systems=read('src/PublicPages.tsx');
 for(const phrase of ['Persistent operation','Research execution','Memory and learning','Verification and control']) assert.ok(systems.includes(phrase),phrase);
 assert.ok(!systems.includes('VIDH'));assert.ok(!systems.includes('iframe'));
});
test('company and policy copy distinguish commitments from implemented controls',()=>{
 const company=read('src/PublicPages.tsx'),policy=read('src/PolicyPage.tsx');
 assert.ok(company.includes('Vishn is an independent research intelligence'));assert.ok(company.includes('does not claim achieved artificial general intelligence or superintelligence'));
 assert.ok(policy.includes('It is not a certification'));
});
test('navigation exposes the four requested destinations and contracts to the mark',()=>{
 const h=read('src/components/SiteHeader.tsx'),css=read('src/styles/vishn-editorial-2027.css');
 for(const label of ['Research','Policy','Company','Systems']) assert.ok(h.includes("label: '"+label+"'"));
 for(const label of ['Intelligence','Safety','Product']) assert.ok(!h.includes("label: '"+label+"'"));
 assert.ok(h.includes('/vishn-mark.svg')&&h.includes('vh-brand-word')&&h.includes('is-compact'));
 assert.ok(css.includes('backdrop-filter:blur(20px)'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
});
test('footer has exactly the three requested contact logos and working destinations',()=>{
 const f=read('src/components/SiteFooter.tsx');
 assert.equal((f.match(/<svg viewBox="0 0 24 24"/g)||[]).length,1);
 assert.equal((f.match(/label: '(?:GitHub|Discord|Email)'/g)||[]).length,3);
 assert.ok(f.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(f.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(f.includes('mailto:dhairytopia@gmail.com'));
 assert.ok(f.includes("label: 'GitHub'")&&f.includes("label: 'Discord'")&&f.includes("label: 'Email'"));
 assert.ok(f.includes('src="/vishn-mark.svg"'));
 assert.ok(!f.includes('v2-email')&&!f.includes('dhairytopia@gmail.com</a>'));
});
test('public research copy retains its limits',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),research=read('src/pages.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx');
 assert.ok(home.includes('does not claim to have achieved artificial general intelligence or superintelligence'));
 assert.ok(research.includes('not claims that the underlying problems have been solved'));
 assert.ok(programme.includes('No general-capability, superintelligence, frontier parity or superiority claim'));
});
