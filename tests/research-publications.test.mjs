import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the public catalogue links exactly three primary papers to dedicated routes',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),pages=read('src/EditorialPages2027.tsx'),index=read('src/ResearchPublicationIndex.tsx');
 for(const slug of ['decision-validity','evidence-bound-decisions','correlated-evidence']){
  assert.ok(app.includes("'/research/"+slug+"'"),slug+' client route');
  assert.ok(pre.includes('/research/'+slug),slug+' prerender route');
  assert.ok(pages.includes("'/research/"+slug+"'"),slug+' publication card');
  assert.ok(index.includes("'/research/"+slug+"'"),slug+' catalogue link');
 }
 for(const kind of ['FORMAL ANALYSIS','CONTROLLED SIMULATION','SYNTHETIC STUDY']) assert.ok(pages.includes("kind:'"+kind+"'"),kind);
});

test('reported results retain synthetic scope and counterevidence',()=>{
 const studies=read('src/ResearchStudies.tsx'),formal=read('src/ResearchPaperPage.tsx');
 for(const phrase of ['54.462%','22.740%','31.588%','97.168%','87.602%','77.912%','300,000 generated cases','Group labels are supplied perfectly']) assert.ok(studies.includes(phrase),phrase);
 assert.ok(formal.includes('Conditional-commit validity'));
 assert.ok(formal.includes('Observation-only revalidation is insufficient'));
 assert.ok(formal.includes('Verification does not imply prevention'));
});

test('research discovery uses the text-free editorial artwork set',()=>{
 const pages=read('src/EditorialPages2027.tsx'),index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(pages.includes('a27-feature-image'));
 assert.ok(pages.includes('a27-read-link'));
 assert.ok(index.includes('alt:'));
 assert.ok(index.includes('/artwork/editorial-decision.svg'));
 assert.ok(index.includes('/artwork/editorial-evidence.svg'));
 assert.ok(index.includes('/artwork/editorial-sources.svg'));
 assert.ok(!index.includes('unsplash'));
 assert.ok(!index.includes('wikimedia'));
});

test('each publication exposes its form, scope, summary and evidence status',()=>{
 const pages=read('src/EditorialPages2027.tsx'),index=read('src/ResearchPublicationIndex.tsx');
 for(const key of ['kind:','status:','summary:','area:','href:','image:','alt:']) assert.ok(pages.includes(key),key);
 for(const status of ['Formal model · confirmatory implementation pending','Synthetic evaluation · findings limited to the declared generator','Synthetic study · 100 seeds · 300,000 generated cases']) assert.ok(pages.includes(status),status);
 for(const key of ['type:','status:','abstract:','area:','href:','image:','alt:']) assert.ok(index.includes(key),key);
});

test('the research page has no search or filter controls',()=>{
 const pages=read('src/EditorialPages2027.tsx'),index=read('src/ResearchPublicationIndex.tsx');
 assert.ok(!pages.includes('<input'));
 assert.ok(!pages.includes('Search the papers'));
 assert.ok(!index.includes('type="search"'));
 assert.ok(!index.includes('useState'));
 assert.ok(!index.includes('useMemo'));
 assert.ok(!index.includes('setFilter'));
});
