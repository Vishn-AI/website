import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the complete research catalogue links to dedicated research routes',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),index=read('src/ResearchPublicationIndex.tsx');
 for(const slug of ['exp-002','exp-003','exp-004','exp-005','exp-006','vishn-r001','comp-001','genesis-001','vsk-001','ced-001','evidence-gated-evolution','general-intelligence']){
  assert.ok(app.includes('/research/'+slug),slug+' client route');
  assert.ok(pre.includes('/research/'+slug),slug+' prerender route');
  assert.ok(index.includes("href:' /research/"+slug+"'")||index.includes("href:'/research/"+slug+"'"),slug+' catalogue link');
 }
 assert.equal((index.match(/\{ id:'/g)||[]).length,12);
 for(const id of ['EXP-002','EXP-003','EXP-004','EXP-005','EXP-006','VISHN-R001','COMP-001','GENESIS-001','VSK-001','CED-001','NOTE-002','VAI-GIR']) assert.ok(index.includes("id:'"+id+"'"),id);
});

test('reported experimental results retain their synthetic and incomplete boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx');
 for(const phrase of ['54.462%','22.740%','31.588%','0.01766','97.168%','87.602%','77.912%','300,000 generated cases','Group labels are supplied perfectly','known and correct']) assert.ok(studies.includes(phrase),phrase);
});

test('research discovery uses accessible original visual plates and clear evidence labels',()=>{
 const index=read('src/ResearchPublicationIndex.tsx'),art=read('src/ReferenceArtwork.tsx');
 assert.ok(index.includes('aria-label={paper.title}'));
 assert.ok(index.includes('research-publication-card'));
 assert.ok(index.includes('Read the research'));
 assert.ok(index.includes('Source and protocol'));
 assert.ok(index.includes('research-publication-status'));
 assert.ok(art.includes('ORIGINAL VISHN RESEARCH ARTWORK'));
 assert.ok(!index.includes('wellcomecollection'));
 assert.ok(!index.includes('wikimedia'));
 assert.ok(!index.includes('type="search"'));
 assert.ok(!index.includes('Filter research records'));
});

test('each publication exposes type, evidence status and a bounded summary',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 for(const key of ['status:','type:','summary:','category:']) assert.ok(index.includes(key),key);
 for(const status of ['G0 · Formal model · Experiment pending','G1 · 50,000 generated cases · Synthetic results','G1 · 300,000 generated cases · Synthetic results','G1 · Incomplete pilot · No advantage established']) assert.ok(index.includes(status),status);
});
