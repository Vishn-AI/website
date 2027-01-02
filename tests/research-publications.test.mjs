import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');
test('the public research catalogue links exactly three primary papers to dedicated routes',()=>{
 const app=read('src/App.tsx'),pre=read('scripts/prerender-routes.mjs'),index=read('src/ResearchIndexEditorial.tsx');
 for(const slug of ['decision-validity','evidence-bound-decisions','correlated-evidence']){
  assert.ok(app.includes("'/research/"+slug+"'"),slug+' client route');assert.ok(pre.includes('/research/'+slug),slug+' prerender route');assert.ok(index.includes("'/research/"+slug+"'"),slug+' publication link');
 }
 assert.ok(index.includes("kind:'FORMAL MODEL'"));assert.equal((index.match(/kind:'SYNTHETIC STUDY'/g)||[]).length,2);
});
test('reported results retain their synthetic scope and counterevidence',()=>{
 const studies=read('src/ResearchStudies.tsx'),formal=read('src/ResearchPaperPage.tsx');
 for(const phrase of ['54.462%','22.740%','31.588%','97.168%','87.602%','77.912%','300,000 generated cases','Group labels are supplied perfectly']) assert.ok(studies.includes(phrase),phrase);
 assert.ok(formal.includes('Conditional-commit validity'));assert.ok(formal.includes('Observation-only revalidation is insufficient'));assert.ok(formal.includes('Verification does not imply prevention'));
});
test('research discovery uses paper-specific local figures and contains no search or filter controls',()=>{
 const index=read('src/ResearchIndexEditorial.tsx'),css=read('src/styles/vishn-anthropic-editorial-system.css');
 assert.ok(index.includes('ve-publication-art'));assert.ok(index.includes('ve-publication-list'));
 assert.ok(index.includes('/artwork/classical-study.svg'));assert.ok(index.includes('/artwork/home-evidence-still-life.svg'));assert.ok(index.includes('/artwork/editorial-intelligence.svg'));
 const feature=read('src/components/ResearchFeatureScene.tsx');
 for(const figure of ['decision-boundary-study.svg','temporal-evidence-study.svg','source-dependence-study.svg']) assert.ok(feature.includes(figure),figure);
 assert.ok(!index.includes('<input'));assert.ok(!index.includes('type="search"'));assert.ok(!index.includes('setFilter'));
 assert.ok(css.includes('.ve-publication-art img'));assert.ok(css.includes('.rp-toc-links a.is-active'));
});
test('each publication exposes its kind, date, summary, route and image description',()=>{
 const index=read('src/ResearchIndexEditorial.tsx');
 for(const key of ['kind:','date:','summary:','href:','image:','alt:']) assert.ok(index.includes(key),key);
 for(const value of ['FORMAL MODEL','SYNTHETIC STUDY','30 DECEMBER 2026','24 DECEMBER 2026','23 DECEMBER 2026']) assert.ok(index.includes(value),value);
});
test('article pages use a consistent long-form reading system and the custom link mark',()=>{
 const css=read('src/styles/vishn-anthropic-editorial-system.css'),arrow=read('src/components/ArrowMark.tsx'),layout=read('src/ResearchReadingLayout.tsx');
 for(const token of ['.rp-header','.rp-reading-layout','.rp-section','.rp-footer','.ar-article-image']) assert.ok(css.includes(token),token);
 assert.ok(css.includes('.rp-toc{position:sticky'));assert.ok(css.includes('.rp-toc-links a.is-active'));assert.ok(layout.includes('IntersectionObserver'));
 assert.ok(arrow.includes('an-link-mark'));assert.ok(!arrow.includes('<svg'));
 for(const path of ['src/ResearchStudies.tsx','src/ResearchArticles.tsx','src/GeneralIntelligenceProgrammePage.tsx','src/ConjecturesPage.tsx']) assert.ok(read(path).includes('ArrowMark'),path);
});
