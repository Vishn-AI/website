import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the public catalogue links the three core papers to dedicated routes',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),index=read('src/ResearchPublicationIndex.tsx');
 for(const slug of ['decision-validity','evidence-bound-decisions','correlated-evidence']){
  assert.ok(app.includes("'/research/"+slug+"'"),slug+' client route');
  assert.ok(pre.includes('/research/'+slug),slug+' prerender route');
  assert.ok(index.includes("href: '/research/"+slug+"'"),slug+' catalogue link');
 }
 assert.equal((index.match(/type: '(?:FORMAL ANALYSIS|CONTROLLED SIMULATION|SYNTHETIC STUDY)'/g)||[]).length,3);
 assert.ok(index.includes('filtered.length} of 3 papers'));
});

test('reported results retain synthetic scope and counterevidence',()=>{
 const studies=read('src/ResearchStudies.tsx'),formal=read('src/ResearchPaperPage.tsx');
 for(const phrase of ['54.462%','22.740%','31.588%','97.168%','87.602%','77.912%','300,000 generated cases','Group labels are supplied perfectly']) assert.ok(studies.includes(phrase),phrase);
 assert.ok(formal.includes('Conditional-commit validity'));
 assert.ok(formal.includes('Observation-only revalidation is insufficient'));
 assert.ok(formal.includes('Verification does not imply prevention'));
});

test('research discovery uses accessible original visual plates',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(index.includes('aria-label={item.title}'));
 assert.ok(index.includes('research-publication-art'));
 assert.ok(index.includes('research-publication-read'));
 assert.ok(index.includes('alt:'));
 assert.ok(!index.includes('unsplash'));
 assert.ok(!index.includes('wikimedia'));
 assert.ok(index.includes('type="search"'));
 assert.ok(index.includes('research-publication-controls-clean'));
});

test('each paper exposes its form, scope and evidence status',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 for(const key of ['type:','status:','abstract:','area:','href:','image:']) assert.ok(index.includes(key),key);
 for(const status of ['Formal model · Confirmatory implementation and evaluation remain pending','Synthetic evaluation · Results conditional on the declared generator','Synthetic study · 100 seeds · 300,000 generated cases']) assert.ok(index.includes(status),status);
});

test('the catalogue filter and search are functional stateful controls',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(index.includes('useMemo'));
 assert.ok(index.includes('useState'));
 assert.ok(index.includes('onChange={event=>setQuery(event.target.value)}'));
 assert.ok(!index.includes('setFilter'));
});
