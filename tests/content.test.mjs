import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('official identity assets and original research artwork exist',()=>{
 const logo=readFileSync(join(root,'public/vishn-logo.webp'));
 assert.equal(logo.subarray(0,4).toString('ascii'),'RIFF');
 assert.equal(logo.subarray(8,12).toString('ascii'),'WEBP');
 for(const p of ['public/vishn-mark.svg','public/artwork/research-hero-collage.svg','public/artwork/exp-002-evidence-bound.svg','public/artwork/exp-004-correlated-evidence.svg','public/artwork/exp-005-validity-boundary.svg']) assert.ok(existsSync(join(root,p)),p);
 const html=read('index.html');
 assert.ok(html.includes('rel="icon" type="image/webp" href="/vishn-logo.webp"'));
});

test('research landing page exposes the complete current publication catalogue',()=>{
 const app=read('src/App.tsx'),pages=read('src/pages.tsx'),idx=read('src/ResearchPublicationIndex.tsx');
 for(const route of ["clean === '/research/exp-002'","clean === '/research/exp-003'","clean === '/research/exp-004'","clean === '/research/exp-005'","clean === '/research/exp-006'","clean === '/research/vishn-r001'","clean === '/research/comp-001'","clean === '/research/genesis-001'","clean === '/research/vsk-001'","clean === '/research/ced-001'"]) assert.ok(app.includes(route),route);
 for(const id of ['EXP-005','EXP-002','EXP-003','EXP-004','EXP-006','VISHN-R001','COMP-001','GENESIS-001','VSK-001','CED-001','NOTE-002','VAI-GIR']) assert.ok(idx.includes("id:'"+id+"'"),id);
 assert.equal((idx.match(/\{ id:'/g)||[]).length,12);
 assert.ok(pages.includes('Understanding intelligence. Building the means to test it.'));
 assert.ok(pages.includes('PUBLICATIONS AND TECHNICAL RECORDS'));
 assert.ok(pages.includes('id="publications"'));
});

test('all research imagery is original and relevant to its subject',()=>{
 const art=read('src/ReferenceArtwork.tsx'),idx=read('src/ResearchPublicationIndex.tsx'),home=read('src/AnthropicStyleHome.tsx');
 assert.ok(art.includes('ORIGINAL VISHN RESEARCH ARTWORK'));
 assert.ok(art.includes('EVIDENCE / PROVENANCE'));
 assert.ok(art.includes('ACTION / VERIFICATION'));
 assert.ok(art.includes('GENERALISATION / TRANSFER'));
 assert.ok(!art.includes('wellcomecollection'));
 assert.ok(!art.includes('wikimedia'));
 assert.ok(!idx.includes('iiif.wellcomecollection'));
 assert.ok(!idx.includes('upload.wikimedia'));
 assert.ok(home.includes('Intelligence is a problem to understand.'));
 assert.ok(home.includes('It is not a label to claim.'));
 assert.ok(home.includes('FEATURED RESEARCH'));
});

test('research papers retain their evidence boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx'),formal=read('src/ResearchPaperPage.tsx');
 assert.ok(studies.includes('50,000 synthetic cases'));
 assert.ok(studies.includes('population standard deviations across seeds'));
 assert.ok(studies.includes('300,000 generated cases'));
 assert.ok(studies.includes('Group labels are supplied perfectly'));
 assert.ok(formal.includes('no confirmatory empirical result'));
 assert.ok(formal.includes('proves the limits of observation-only revalidation'));
 assert.ok(formal.includes('does not yet implement the interleaving schedule required to test the central validation-to-effect race'));
});

test('systems and company pages distinguish implementation from aspiration',()=>{
 const pages=read('src/PublicPages.tsx'),company=read('src/CompanyPage.tsx');
 assert.ok(pages.includes('engineering foundation is under active development'));
 assert.ok(pages.includes('it is not a finished autonomous general intelligence'));
 assert.ok(pages.includes('No external model or provider is represented as a capability owned by Vishn.'));
 assert.ok(company.includes('The work is early.'));
 assert.ok(company.includes('does not claim a completed general intelligence system'));
 assert.ok(!pages.includes('VIDH'));
});

test('policy describes commitments without presenting them as certification',()=>{
 const policy=read('src/PolicyPage.tsx');
 assert.ok(policy.includes('It is not a certification'));
 assert.ok(policy.includes('Review the closest relevant literature before claiming novelty'));
 assert.ok(policy.includes('Preserve negative and inconclusive findings'));
 assert.ok(policy.includes('Technical access is not permission'));
});

test('navigation and footer preserve all requested destinations',()=>{
 const header=read('src/components/SiteHeader.tsx'),footer=read('src/components/SiteFooter.tsx');
 for(const label of ['Research','Policy','Company','Systems']) assert.ok(header.includes("label: '"+label+"'"));
 assert.equal((header.match(/label: '(?:Research|Policy|Company|Systems)'/g)||[]).length,4);
 assert.ok(footer.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(footer.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(footer.includes('mailto:dhairytopia@gmail.com'));
 assert.ok(footer.includes('src="/vishn-mark.svg"'));
});
