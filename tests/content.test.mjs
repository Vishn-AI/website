import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('official identity and original artwork assets exist',()=>{
 const logo=readFileSync(join(root,'public/vishn-logo.webp'));
 assert.equal(logo.subarray(0,4).toString('ascii'),'RIFF');
 assert.equal(logo.subarray(8,12).toString('ascii'),'WEBP');
 for(const p of ['public/vishn-mark.svg','public/artwork/intelligence-state-space.svg','public/artwork/vishn-research-plate.svg','public/artwork/research-kernel-loop.svg','public/artwork/validation-to-effect-gap.svg','public/artwork/vishn-geometric-field.svg','public/artwork/evolution-gate.svg','public/artwork/verification-lattice.svg']) assert.ok(existsSync(join(root,p)),p);
});

test('primary routes resolve to dedicated pages and are prerendered',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),pkg=JSON.parse(read('package.json'));
 for(const route of ['/product','/research','/research/general-intelligence','/research/exp-002','/research/exp-003','/research/exp-004','/research/exp-006','/research/vishn-r001','/research/exp-005','/research/genesis-001','/research/vsk-001','/research/ced-001','/policy','/conjectures','/company']) assert.ok(app.includes("clean === '"+route+"'"),route);
 assert.ok(app.includes("import { CompanyPage } from './CompanyPage'"));
 assert.ok(app.includes("import { SystemsPage } from './ProductExperiencePage'"));
 assert.ok(pre.includes('company:')&&pre.includes('product:'));
 assert.ok(pkg.scripts.build.includes('scripts/prerender-routes.mjs'));
 assert.ok(!app.includes("clean === '/contact'"));
 assert.ok(!pre.includes('contact.html'));
});

test('research page states the programme as open work, not completed capability',()=>{
 const page=read('src/pages.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx'),index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(page.includes('The work asks how intelligent systems might represent the world'));
 assert.ok(page.includes('The programme is preliminary'));
 assert.ok(page.includes('The areas describe questions under investigation'));
 for(const id of ['VAI-GIR','EXP-002','EXP-003','EXP-004','EXP-006','VISHN-R001','GENESIS-001','VSK-001']) assert.ok(index.includes(id),id);
 assert.ok(programme.includes('No general-capability, superintelligence, frontier parity or superiority claim'));
 assert.ok(programme.includes('delayed retention'));
});

test('homepage distinguishes the long-term objective from present implementation',()=>{
 const home=read('src/AnthropicStyleHome.tsx');
 assert.ok(home.includes('Building an intelligence system means proving what it can do.'));
 assert.ok(home.includes('That is an objective, not a description of the current software.'));
 assert.ok(home.includes('The infrastructure is not yet proof of intelligence.'));
 assert.ok(home.includes('A scheduled job is not research. A stored lesson is not learning.'));
 assert.ok(home.includes('/research')&&home.includes('/product')&&home.includes('/company'));
 assert.ok(!home.includes('ResearchPublicationIndex'));
 assert.ok(!home.includes('We study how intelligent systems'));
});

test('research catalogue links to first-party technical records',()=>{
 const idx=read('src/ResearchPublicationIndex.tsx'),infra=read('src/ResearchInfrastructurePages.tsx'),pre=read('scripts/prerender-routes.mjs');
 for(const slug of ['genesis-001','vsk-001','ced-001']) {
  assert.ok(idx.includes('/research/'+slug),slug);
  assert.ok(read('src/App.tsx').includes('/research/'+slug),slug);
  assert.ok(pre.includes('/research/'+slug),slug);
 }
 for(const code of ['GENESIS-001','VSK-001','CED-001']) assert.ok(infra.includes(code),code);
});

test('research routes preserve canonical metadata and published dates',()=>{
 const redirects=read('public/_redirects'),app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs');
 for(const slug of ['general-intelligence','exp-002','exp-003','exp-004','exp-005','exp-006','vishn-r001','comp-001','evidence-gated-evolution','genesis-001','vsk-001','ced-001']) assert.ok(redirects.includes('/research/'+slug+' /research/'+slug+'/ 301'),slug);
 assert.ok(app.includes("clean.startsWith('/research/') ? clean + '/' : clean"));
 assert.ok(pre.includes("metadata.path.startsWith('/research/') ? metadata.path + '/' : metadata.path"));
 assert.ok(pre.includes('"mainEntityOfPage": origin + canonicalPath'));
});

test('navigation contains only the four requested destinations and restores the glass bar',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/institutional-v2.css');
 for(const item of ["{href:'/research',label:'Research'}","{href:'/policy',label:'Policy'}","{href:'/company',label:'Company'}","{href:'/product',label:'Systems'}"]) assert.ok(header.includes(item),item);
 assert.ok(!header.includes('Conjectures'));
 assert.ok(header.includes('v2-header')&&header.includes('v2-brand')&&header.includes('/vishn-mark.svg'));
 assert.ok(css.includes('.v2-header{position:sticky!important'));
 assert.ok(css.includes('background:rgba(247,245,239,.72)!important'));
 assert.ok(css.includes('backdrop-filter:blur(18px) saturate(105%)!important'));
 assert.ok(css.includes('.v2-nav{display:none}'));
});

test('company contact uses a public project channel, not personal contact details',()=>{
 const company=read('src/CompanyPage.tsx'),footer=read('src/components/SiteFooter.tsx');
 assert.ok(company.includes('https://github.com/Vishn-AI/research/issues'));
 assert.ok(footer.includes('https://github.com/Vishn-AI/research/issues'));
 assert.ok(!company.includes('mailto:')&&!footer.includes('mailto:'));
 assert.ok(!company.includes('dhairy')&&!footer.includes('dhairy'));
});

test('systems page reports the documented state and does not impersonate a product',()=>{
 const systems=read('src/ProductExperiencePage.tsx');
 for(const phrase of ['ENGINEERING STATUS · 30 DEC 2026 HANDOFF','event 1418','event 1419','zero persisted results','zero independently verified execution records','not yet a production intelligence service','not a claim of superintelligence']) assert.ok(systems.toLowerCase().includes(phrase.toLowerCase()),phrase);
 assert.ok(!systems.includes('vidh.pages.dev'));
 assert.ok(!systems.includes('<iframe'));
 assert.ok(systems.includes('does not offer a commercial product, customer integrations'));
});

test('policy states that documented controls and aspirations are distinct',()=>{
 const policy=read('src/PolicyPage.tsx');
 assert.ok(policy.includes('It is not a certification, legal guarantee'));
 assert.ok(policy.includes('A written policy is not a substitute for an implemented safeguard.'));
 assert.ok(policy.includes('No policy can eliminate uncertainty'));
});

test('study summaries retain their synthetic and negative-result boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx'),idx=read('src/ResearchPublicationIndex.tsx');
 assert.ok(studies.includes('100.00%'));
 assert.ok(studies.includes('14.95%'));
 assert.ok(studies.includes('negative evidence'));
 assert.ok(idx.includes('no held-out generalisation'));
 assert.ok(idx.includes('negative result retained'));
});

test('responsive editorial styles and reduced-motion support are present',()=>{
 const css=read('src/styles/institutional-v2.css'),main=read('src/main.tsx');
 assert.ok(main.includes('./styles/institutional-v2.css'));
 assert.ok(css.includes('@media(max-width:680px)'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(css.includes('.v2-systems-grid'));
});
