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

test('research discovery uses original editorial artwork and contains no search or filter controls',()=>{
 const pages=read('src/EditorialPages2027.tsx');
 assert.ok(pages.includes('ar-publication-image'));
 assert.ok(pages.includes('ar-publication-grid'));
 assert.ok(pages.includes('/editorial/research-decision-validity.svg'));
 assert.ok(!pages.includes('<input'));
 assert.ok(!pages.includes('type="search"'));
 assert.ok(!pages.includes('setFilter'));
 assert.ok(!pages.includes('/artwork/'));
});

test('each publication exposes its category, date, summary and original image',()=>{
 const pages=read('src/EditorialPages2027.tsx');
 for(const key of ['category:','date:','summary:','href:','image:','alt:']) assert.ok(pages.includes(key),key);
 for(const value of ['FORMAL ANALYSIS','CONTROLLED SIMULATION','SYNTHETIC STUDY','30 DECEMBER 2026','24 DECEMBER 2026','23 DECEMBER 2026']) assert.ok(pages.includes(value),value);
});

test('article pages use a consistent long-form reading system and the custom link mark',()=>{
 const css=read('src/styles/vishn-editorial-master.css');
 const arrow=read('src/components/ArrowMark.tsx');
 for(const token of ['.rp-header','.rp-reading-layout','.rp-section','.rp-footer','.ar-article-image']) assert.ok(css.includes(token),token);
 assert.ok(css.includes('.rp-toc{position:sticky!important'));
 assert.ok(arrow.includes('an-link-mark'));
 assert.ok(!arrow.includes('<svg'));
 for(const path of ['src/ResearchStudies.tsx','src/ResearchArticles.tsx','src/GeneralIntelligenceProgrammePage.tsx','src/ConjecturesPage.tsx']) assert.ok(read(path).includes('ArrowMark'),path);
});
