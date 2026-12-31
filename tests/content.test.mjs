import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('official identity and new research artwork exist',()=>{
 const logo=readFileSync(join(root,'public/vishn-logo.webp'));
 assert.equal(logo.subarray(0,4).toString('ascii'),'RIFF');
 assert.equal(logo.subarray(8,12).toString('ascii'),'WEBP');
 for(const p of [
  'public/vishn-mark.svg',
  'public/artwork/research-hero-collage.svg',
  'public/artwork/exp-002-evidence-bound.svg',
  'public/artwork/exp-004-correlated-evidence.svg',
  'public/artwork/exp-005-validity-boundary.svg'
 ]) assert.ok(existsSync(join(root,p)),p);
 const html=read('index.html');
 assert.ok(html.includes('rel="icon" type="image/webp" href="/vishn-logo.webp"'));
});

test('featured research front door contains exactly three records',()=>{
 const app=read('src/App.tsx'),pages=read('src/pages.tsx'),idx=read('src/ResearchPublicationIndex.tsx');
 for(const route of ["clean === '/research/exp-002'","clean === '/research/exp-004'","clean === '/research/exp-005'"]) assert.ok(app.includes(route));
 for(const id of ['EXP-005','EXP-002','EXP-004']) assert.ok(idx.includes("id: '"+id+"'"));
 for(const id of ['EXP-003','EXP-006','VISHN-R001','GENESIS-001','COMP-001']) assert.ok(!idx.includes("id: '"+id+"'"));
 assert.equal((idx.match(/id: 'EXP-\d+'/g)||[]).length,3);
 assert.ok(pages.includes('Reliable intelligence must answer to the world it acts in.'));
 assert.ok(pages.includes('SELECTED PAPERS'));
 assert.ok(pages.includes('id="publications"'));
 assert.ok(!idx.includes('Filter research records'));
 assert.ok(!idx.includes('Search by title, subject or ID'));
});

test('the three research records state their evidence boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx'),formal=read('src/ResearchPaperPage.tsx');
 assert.ok(studies.includes('50,000 synthetic cases'));
 assert.ok(studies.includes('population standard deviations across seeds'));
 assert.ok(studies.includes('300,000 generated cases'));
 assert.ok(studies.includes('Group labels are supplied perfectly'));
 assert.ok(formal.includes('no confirmatory empirical result'));
 assert.ok(formal.includes('proves the limits of observation-only revalidation'));
 assert.ok(formal.includes('does not yet implement the interleaving schedule required to test the central validation-to-effect race'));
});

test('homepage presents the three research questions, not a product catalogue',()=>{
 const home=read('src/AnthropicStyleHome.tsx');
 for(const phrase of [
  'Building a deeper understanding of intelligence.',
  'FEATURED RESEARCH',
  'When a decision is no longer valid at the moment of action.',
  'Decisions under delayed evidence',
  'When evidence is not independent',
  'ReferenceArtwork',
  'When a decision is no longer valid at the moment of action.'
 ]) assert.ok(home.includes(phrase),phrase);
 assert.ok(!home.includes('GENESIS-001'));
 assert.ok(!home.includes('VISHN-R001'));
});

test('systems and company pages distinguish current engineering from aspiration',()=>{
 const pages=read('src/PublicPages.tsx');
 assert.ok(pages.includes('engineering foundation is under active development'));
 assert.ok(pages.includes('it is not a finished autonomous general intelligence'));
 assert.ok(pages.includes('Vishn investigates how intelligent systems learn, reason, remember and act.'));
 assert.ok(pages.includes('No external model or provider is represented as a capability owned by Vishn.'));
 assert.ok(!pages.includes('VIDH'));
});

test('policy describes commitments without presenting them as certification',()=>{
 const policy=read('src/PolicyPage.tsx');
 assert.ok(policy.includes('It is not a certification'));
 assert.ok(policy.includes('Review the closest relevant literature before claiming novelty'));
 assert.ok(policy.includes('Preserve negative and inconclusive findings'));
 assert.ok(policy.includes('Technical access is not permission'));
});

test('navigation and footer retain the requested institutional structure',()=>{
 const header=read('src/components/SiteHeader.tsx'),footer=read('src/components/SiteFooter.tsx');
 for(const label of ['Research','Policy','Company','Systems']) assert.ok(header.includes("label: '"+label+"'"));
 assert.equal((header.match(/label: '(?:Research|Policy|Company|Systems)'/g)||[]).length,4);
 assert.ok(footer.includes('Decision validity'));
 assert.ok(footer.includes('Delayed corrections'));
 assert.ok(footer.includes('Correlated evidence'));
 assert.ok(footer.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(footer.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(footer.includes('mailto:dhairytopia@gmail.com'));
 assert.ok(footer.includes('src="/vishn-mark.svg"'));
 assert.ok(!footer.includes('dhairytopia@gmail.com</a>'));
});
