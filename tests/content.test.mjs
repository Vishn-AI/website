import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('official brand assets and original editorial artwork exist',()=>{
 const logo=readFileSync(join(root,'public/vishn-logo.webp'));
 assert.equal(logo.subarray(0,4).toString('ascii'),'RIFF');
 assert.equal(logo.subarray(8,12).toString('ascii'),'WEBP');
 for(const p of ['public/vishn-mark.svg','public/artwork/armillary-state.svg','public/artwork/field-memory.svg','public/artwork/decision-geometry.svg','public/artwork/verification-lattice.svg','public/artwork/research-intervention-study.svg','public/artwork/research-kernel-loop.svg','public/artwork/validation-to-effect-gap.svg','public/artwork/intelligence-state-space.svg','public/artwork/intelligence-field.svg','public/artwork/validity-contract.svg','public/artwork/compositional-operators.svg','public/artwork/learning-transfer.svg','public/artwork/scientific-method.svg','public/artwork/vishn-geometric-field.svg','public/artwork/vishn-research-plate.svg']) assert.ok(existsSync(join(root,p)),p);
});

test('all public routes have implementations and prerender metadata',()=>{
 const app=read('src/App.tsx'),pkg=JSON.parse(read('package.json')),pre=read('scripts/prerender-routes.mjs');
 for(const name of ['ResearchPage','CompanyPage','ContactPage','NotFoundPage']) assert.ok(read('src/pages.tsx').includes('function '+name));
 for(const route of ['/product','/research','/research/general-intelligence','/research/exp-002','/research/exp-003','/research/exp-004','/research/exp-006','/research/vishn-r001','/research/exp-005','/research/genesis-001','/research/vsk-001','/research/ced-001','/policy','/conjectures','/company','/contact']) assert.ok(app.includes("clean === '"+route+"'"),route);
 for(const route of ['/research/general-intelligence','/research/exp-002','/research/exp-003','/research/exp-004','/research/exp-006','/research/vishn-r001']) assert.ok(pre.includes(route),route+' prerender');
 assert.ok(pkg.scripts.build.includes('scripts/prerender-routes.mjs'));
});

test('research index puts general intelligence first and preserves evidence boundaries',()=>{
 const p=read('src/pages.tsx'),idx=read('src/ResearchPublicationIndex.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx');
 for(const phrase of ['We study how intelligent systems learn, reason and act.','Six connected lines of inquiry.','What has been studied, built and tested.','A result should say exactly what it establishes.']) assert.ok(p.includes(phrase),phrase);
 for(const id of ['VAI-GIR','EXP-002','EXP-003','EXP-004','EXP-006','VISHN-R001','GENESIS-001','VSK-001']) assert.ok(idx.includes(id),id);
 assert.ok(programme.includes('No general-capability, superintelligence, frontier parity or superiority claim'));
 assert.ok(programme.includes('delayed retention'));
});

test('homepage is an institutional front door and does not duplicate the research index',()=>{
 const h=read('src/AnthropicStyleHome.tsx');
 for(const phrase of ['We study how intelligent systems learn, reason and act.','independent research and engineering organisation','Claims should not run ahead of evidence.','controlled experiments']) assert.ok(h.includes(phrase),phrase);
 for(const duplicate of ['vhome-programmes','vhome-feature','ResearchPublicationIndex','EXP-004','EXP-006','VISHN-R001']) assert.ok(!h.includes(duplicate),duplicate);
 assert.ok(h.includes('/research')&&h.includes('/company'));
});
test('research catalogue opens first-party records rather than repository landing pages',()=>{
 const idx=read('src/ResearchPublicationIndex.tsx'),pages=read('src/App.tsx'),infra=read('src/ResearchInfrastructurePages.tsx'),pre=read('scripts/prerender-routes.mjs');
 for(const route of ['/research/genesis-001','/research/vsk-001','/research/ced-001']){assert.ok(idx.includes(route),route);assert.ok(read('src/App.tsx').includes(route),route);assert.ok(pre.includes(route),route);}
 for(const code of ['GENESIS-001','VSK-001','CED-001']) assert.ok(infra.includes(code),code);
 assert.ok(!idx.includes('https://github.com/Vishn-AI/research/tree/main/GENESIS-001'));
 assert.ok(!idx.includes('https://github.com/Vishn-AI/research/tree/main/VSK-001'));
});

test('static research pages have canonical slash redirects and canonical metadata',()=>{
 const redirects=read('public/_redirects'),app=read('src/App.tsx'),prerender=read('scripts/prerender-routes.mjs'),html=read('index.html');
 for(const slug of ['general-intelligence','exp-002','exp-003','exp-004','exp-005','exp-006','vishn-r001','comp-001','evidence-gated-evolution','genesis-001','vsk-001','ced-001']){
  assert.ok(redirects.includes('/research/'+slug+' /research/'+slug+'/ 301'),slug);
 }
 assert.ok(app.includes("clean.startsWith('/research/') ? clean + '/' : clean"));
 assert.ok(prerender.includes("metadata.path.startsWith('/research/') ? metadata.path + '/' : metadata.path"));
 assert.ok(prerender.includes('"mainEntityOfPage": origin + canonicalPath'));
 assert.ok(html.includes('Vishn is an independent research and engineering organisation'));
 assert.ok(!html.includes('The foundations of general intelligence'));
});
test('all primary infrastructure links open first-party technical records',()=>{
 const idx=read('src/ResearchPublicationIndex.tsx'),pages=read('src/pages.tsx');
 for(const slug of ['genesis-001','vsk-001','ced-001']){
  assert.ok(idx.includes('/research/'+slug+'/'),slug);
  assert.ok(read('src/App.tsx').includes('/research/'+slug),slug);
 }
 assert.ok(!pages.includes('https://github.com/Vishn-AI/research/tree/main/GENESIS-001'));
 assert.ok(!pages.includes('https://github.com/Vishn-AI/research/tree/main/VSK-001'));
 assert.ok(!pages.includes('https://github.com/Vishn-AI/research/tree/main/CED-001'));
});

test('publication pages report real studies and their limitations',()=>{
 const studies=read('src/ResearchStudies.tsx');
 for(const phrase of ['54.462%','0.000%','5 / 6','6 / 6','97.168%','87.602%','14.95%','100.00%','stationary, noiseless']) assert.ok(studies.includes(phrase),phrase);
 assert.ok(studies.includes('not statistical estimates'));
 assert.ok(studies.includes('negative evidence'));
});

test('navigation and footer foreground research and avoid publishing personal contact details',()=>{
 const h=read('src/components/SiteHeader.tsx'),f=read('src/components/SiteFooter.tsx');
 for(const label of ['Research','Systems','Policy','About','Contact']) assert.ok(h.includes(label));
 assert.ok(h.includes('/conjectures'));
 assert.ok(h.includes('V/SHN')&&h.includes('/vishn-mark.svg')&&h.includes("event.key === 'Escape'"));
 assert.ok(f.includes('https://github.com/Vishn-AI/research'));
 assert.ok(f.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(f.includes('/contact#email'));
 assert.ok(f.includes('Research conjectures')&&f.includes('/conjectures'));
 assert.ok(!f.includes('mailto:')&&!f.includes('dhairytopia@gmail.com'));
});

test('product page explains current scope and data boundaries',()=>{
 const p=read('src/ProductExperiencePage.tsx');
 for(const phrase of ['Bring records together','Trace exceptions','Prepare reviewable outputs','Keep work in view','https://vidh.pages.dev/','Use synthetic records only','does not connect to private company systems','require human review']) assert.ok(p.includes(phrase),phrase);
 assert.ok(p.includes('title="Live business operations workspace"'));
 assert.ok(p.includes('id="workspace"'));
});

test('research-first styles include responsive and reduced-motion behaviour',()=>{
 const main=read('src/main.tsx'),css=read('src/styles/research-publications.css'),finish=read('src/styles/editorial-finish.css');
 assert.ok(main.includes('./styles/research-publications.css'));
 assert.ok(read('src/styles/home-institution.css').includes('.rv-area-grid'));
 assert.ok(css.includes('@media(max-width:680px)'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(main.includes('./styles/editorial-finish.css'));
 assert.ok(finish.includes('.research-brief-dialog'));
 assert.ok(read('src/styles/home-institution.css').includes('.rv-brief-grid'));
 assert.ok(read('src/ResearchPublicationIndex.tsx').includes('Read the overview'));
});
