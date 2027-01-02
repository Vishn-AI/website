import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the public research catalogue links exactly three primary papers to dedicated routes',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),pages=read('src/EditorialPages2027.tsx');
 for(const slug of ['decision-validity','evidence-bound-decisions','correlated-evidence']){
  assert.ok(app.includes("'/research/"+slug+"'"),slug+' client route');
  assert.ok(pre.includes('/research/'+slug),slug+' prerender route');
  assert.ok(pages.includes("'/research/"+slug+"'"),slug+' publication link');
 }
 for(const category of ['FORMAL ANALYSIS','CONTROLLED SIMULATION','SYNTHETIC STUDY']) assert.ok(pages.includes("category:'"+category+"'"),category);
});

test('reported results retain their synthetic scope and counterevidence',()=>{
 const studies=read('src/ResearchStudies.tsx'),formal=read('src/ResearchPaperPage.tsx');
 for(const phrase of ['54.462%','22.740%','31.588%','97.168%','87.602%','77.912%','300,000 generated cases','Group labels are supplied perfectly']) assert.ok(studies.includes(phrase),phrase);
 assert.ok(formal.includes('Conditional-commit validity'));
 assert.ok(formal.includes('Observation-only revalidation is insufficient'));
 assert.ok(formal.includes('Verification does not imply prevention'));
});

test('research discovery uses photography and contains no search or filter controls',()=>{
 const pages=read('src/EditorialPages2027.tsx');
 assert.ok(pages.includes('an-featured-photo'));
 assert.ok(pages.includes('an-paper-thumb'));
 assert.ok(pages.includes('PhotoCredit'));
 assert.ok(!pages.includes('<input'));
 assert.ok(!pages.includes('type="search"'));
 assert.ok(!pages.includes('setFilter'));
 assert.ok(!pages.includes('/artwork/'));
});

test('each publication exposes its form, evidence status and summary',()=>{
 const pages=read('src/EditorialPages2027.tsx');
 for(const key of ['category:','status:','summary:','area:','href:','image:','alt:']) assert.ok(pages.includes(key),key);
 for(const status of ['Formal model · confirmatory implementation pending','50,000 generated cases · synthetic evaluation','100 seeds · 300,000 generated cases · synthetic evaluation']) assert.ok(pages.includes(status),status);
});

test('article pages use a consistent long-form reading system and the custom link mark',()=>{
 const css=read('src/styles/anthropic-anatomy-2027.css');
 const arrow=read('src/components/ArrowMark.tsx');
 for(const token of ['.rp-header','.rp-reading-layout','.rp-toc','.rp-section','.rp-footer']) assert.ok(css.includes(token),token);
 assert.ok(arrow.includes('<svg'));
 for(const path of ['src/ResearchPaperPage.tsx','src/ResearchStudies.tsx','src/ResearchArticles.tsx','src/GeneralIntelligenceProgrammePage.tsx','src/ConjecturesPage.tsx']) assert.ok(read(path).includes('ArrowMark'),path);
});
