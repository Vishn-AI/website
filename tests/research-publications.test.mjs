import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the three featured research records have dedicated routes',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),index=read('src/ResearchPublicationIndex.tsx');
 for(const slug of ['exp-002','exp-004','exp-005']){
  assert.ok(app.includes('/research/'+slug),slug+' client route');
  assert.ok(pre.includes('/research/'+slug),slug+' prerender route');
  assert.ok(index.includes("href: '/research/"+slug+"'"),slug+' publication link');
 }
 assert.equal((index.match(/id: 'EXP-\d+'/g)||[]).length,3);
 for(const id of ['EXP-002','EXP-004','EXP-005']) assert.ok(index.includes(id),id);
 for(const id of ['VAI-GIR','EXP-003','EXP-006','VISHN-R001','COMP-001','GENESIS-001','VSK-001','CED-001']) assert.ok(!index.includes("id: '"+id+"'"),id+' excluded from the focused index');
});

test('reported experimental results retain their synthetic boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx');
 for(const phrase of ['54.462%','22.740%','31.588%','0.01766','97.168%','87.602%','77.912%','300,000 generated cases','Group labels are supplied perfectly','known and correct']) assert.ok(studies.includes(phrase),phrase);
});

test('research discovery is editorial, focused and accessible',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(index.includes('aria-label={paper.title}'));
 assert.ok(index.includes('rv-paper-row'));
 assert.ok(index.includes('Read the paper'));
 assert.ok(index.includes('Read the study'));
 assert.ok(!index.includes('type="search"'));
 assert.ok(!index.includes('Filter research records'));
 assert.ok(!index.includes('aria-pressed={filter===f}'));
});

test('each featured record exposes status, scope and contribution limits',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 for(const key of ['status:','type:','contribution:','summary:']) assert.ok(index.includes(key),key);
 assert.ok(index.includes('G0 · Formal model and propositions'));
 assert.ok(index.includes('G1 · 50,000 generated cases'));
 assert.ok(index.includes('G1 · 100 seeds × 1,000 cases × 3 conditions'));
});
