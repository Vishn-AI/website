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
 for(const p of ['public/vishn-mark.svg','public/artwork/armillary-state.svg','public/artwork/field-memory.svg','public/artwork/decision-geometry.svg','public/artwork/verification-lattice.svg','public/artwork/research-intervention-study.svg','public/artwork/research-kernel-loop.svg','public/artwork/validation-to-effect-gap.svg']) assert.ok(existsSync(join(root,p)),p);
});

test('all public routes have page implementations and prerender metadata',()=>{
 const app=read('src/App.tsx'),pages=read('src/pages.tsx'),pkg=JSON.parse(read('package.json'));
 for(const name of ['ResearchPage','CompanyPage','ContactPage','NotFoundPage']) assert.ok(pages.includes('function '+name));
 assert.ok(existsSync(join(root,'src/PolicyPage.tsx')));
 for(const route of ['/product','/research','/policy','/company','/contact']) assert.ok(app.includes("clean === '"+route+"'"));
 assert.ok(pkg.scripts.build.includes('scripts/prerender-routes.mjs'));
 assert.ok(existsSync(join(root,'scripts/prerender-routes.mjs')));
});

test('research index distinguishes active research, proposals and results',()=>{
 const p=read('src/pages.tsx'),paper=read('src/ResearchPaperPage.tsx');
 for(const phrase of ['RESEARCH PROGRAMMES','PUBLICATIONS &amp; RESEARCH NOTES','G0 · Formalisation and simulator development','does not yet schedule changes between final validation and effect','not a novelty claim']) assert.ok(p.includes(phrase),phrase);
 assert.ok(p.includes('href="/research/exp-005"'));
 assert.ok(paper.includes('No confirmatory results are claimed.'));
 assert.ok(paper.includes('Falsifiable hypotheses'));
 assert.ok(paper.includes('Prior work and novelty boundary'));
 assert.ok(paper.includes('Current status and limitations'));
 assert.ok(paper.includes('Linearizability'));
 assert.ok(!p.includes('href="/research#publications/blob/main/RESEARCH-PROGRAMME.md"'));
});

test('product page explains implemented workflow, live workspace and data boundaries',()=>{
 const p=read('src/ProductExperiencePage.tsx');
 for(const phrase of ['Investigate','Analyse','Produce','Track','https://vidh.pages.dev/','Use synthetic records only','does not connect to private company systems','require human review']) assert.ok(p.includes(phrase),phrase);
 assert.ok(p.includes('title="Live business operations workspace"'));
 assert.ok(p.includes('id="workspace"'));
});

test('navigation and footer expose the correct destinations',()=>{
 const h=read('src/components/SiteHeader.tsx'),f=read('src/components/SiteFooter.tsx');
 for(const label of ['Research','Product','Company','Contact']) assert.ok(h.includes(label));
 assert.ok(h.includes('V/SHN')&&h.includes('/vishn-mark.svg')&&h.includes("event.key === 'Escape'"));
 assert.ok(f.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(f.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(f.includes('mailto:dhairytopia@gmail.com'));
});

test('homepage uses distinct original artwork and evidence-led language',()=>{
 const h=read('src/AnthropicStyleHome.tsx');
 for(const phrase of ['Intelligence should be understood by what it','VISHN-R001','2,500','EXP-005','/artwork/armillary-state.svg','/artwork/field-memory.svg','/artwork/decision-geometry.svg','/artwork/verification-lattice.svg','Ambitious questions. Measured claims.']) assert.ok(h.includes(phrase),phrase);
 assert.ok(!/frontier|revolutionary|world.?s most advanced/i.test(h));
 assert.ok(!h.includes('9,000')&&!h.includes('100%'));
});

test('styles include responsive and reduced-motion behaviour',()=>{
 const main=read('src/main.tsx'),css=read('src/styles/finish-pass.css');
 assert.ok(main.includes('./styles/finish-pass.css'));
 assert.ok(css.includes('@media(max-width:680px)'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(css.includes('.fh-hero-plate'));
});
