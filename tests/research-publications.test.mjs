import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');
test('research programmes and individual studies have dedicated routes',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),index=read('src/ResearchPublicationIndex.tsx');
 for(const slug of ['general-intelligence','exp-002','exp-003','exp-004','exp-006','vishn-r001','exp-005','comp-001','genesis-001','vsk-001','ced-001']){
  assert.ok(app.includes('/research/'+slug),slug+' client route');
  assert.ok(pre.includes('/research/'+slug),slug+' prerender route');
 }
 for(const id of ['VAI-GIR','EXP-002','EXP-003','EXP-004','EXP-005','EXP-006','VISHN-R001','COMP-001','GENESIS-001','VSK-001','CED-001']) assert.ok(index.includes(id),id+' publication');
});
test('reported study results retain their exact synthetic boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx');
 for(const phrase of ['54.462%','22.740%','31.588%','5 / 6','4 / 6','6 / 6','97.168%','87.602%','77.912%','14.95%','11.63%','100.00%','14.31%','33.74%','stationary, noiseless','No held-out generalisation','not preregistered confirmatory evidence']) assert.ok(studies.includes(phrase),phrase);
});
test('research discovery retains accessible search and filtering',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(index.includes('aria-label="Filter research records"'));
 assert.ok(index.includes('aria-pressed={filter===f}'));
 assert.ok(index.includes('type="search"'));
 assert.ok(index.includes('aria-live="polite"'));
 assert.ok(index.includes('dateTime={p.date}'));
});
test('each research record exposes a status, method and limitation',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 for(const key of ['status:','method:','limit:','question:']) assert.ok(index.includes(key),key);
});
