import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const read = path => readFileSync(join(root, path), 'utf8');

test('research programmes and substantive studies have dedicated routes', () => {
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),index=read('src/ResearchPublicationIndex.tsx');
 for(const slug of ['general-intelligence','exp-002','exp-003','exp-004','exp-006','vishn-r001']) {
  assert.ok(app.includes('/research/'+slug),slug+' client route');
  assert.ok(pre.includes('/research/'+slug),slug+' static route');
  assert.ok(index.includes('/research/'+slug),slug+' index entry');
 }
 const programme=read('src/GeneralIntelligenceProgrammePage.tsx'),studies=read('src/ResearchStudies.tsx');
 for(const phrase of ['Capability map','Research questions','Architecture hypotheses','Evaluation laboratory','Research stages']) assert.ok(programme.includes(phrase),phrase);
 for(const phrase of ['Evidence-bound operational decisions','Bitemporal authority selection','Correlated evidence and false independence','Provenance-aware operational state','Verified intervention-based self-correction']) assert.ok(studies.includes(phrase),phrase);
});

test('reported results retain their exact synthetic boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx');
 assert.ok(studies.includes('54.462%')&&studies.includes('22.740%')&&studies.includes('31.588%'));
 assert.ok(studies.includes('5 / 6')&&studies.includes('4 / 6')&&studies.includes('6 / 6'));
 assert.ok(studies.includes('97.168%')&&studies.includes('87.602%')&&studies.includes('77.912%'));
 assert.ok(studies.includes('14.95%')&&studies.includes('11.63%'));
 assert.ok(studies.includes('100.00%')&&studies.includes('14.31%')&&studies.includes('33.74%'));
 assert.ok(studies.includes('no held-out generalisation'));
 assert.ok(studies.includes('not preregistered confirmatory evidence'));
});

test('page metadata and prerender routes include all public research pages',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs');
 for(const path of ['/research/general-intelligence','/research/exp-002','/research/exp-003','/research/exp-004','/research/exp-006','/research/vishn-r001','/research/exp-005']) {
  assert.ok(app.includes("'" + path + "'"),path+' metadata');
  assert.ok(pre.includes(path),path+' prerender');
 }
 for(const tag of ['og:title','og:description','og:image','twitter:card','article:published_time']) assert.ok(pre.includes(tag),tag);
 assert.ok(pre.includes('index.html'));
});

test('research discovery supports accessible search and category filtering',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(index.includes('aria-label="Filter research records"'));
 assert.ok(index.includes('aria-pressed={filter===f}'));
 assert.ok(index.includes('type="search"'));
 assert.ok(index.includes('aria-live="polite"'));
 assert.ok(index.includes('dateTime={p.date}'));
});
