import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the requested old deployment navigation is restored',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/vishn-editorial-master.css');
 assert.deepEqual([...header.matchAll(/label: '([^']+)'/g)].map(m=>m[1]),['Research','Policy','Company','Systems']);
 assert.ok(css.includes('top:18px!important'));
 assert.ok(css.includes('width:min(1280px,calc(100% - 52px))!important'));
 assert.ok(css.includes('background:#f5f2eb40!important'));
 assert.ok(css.includes('backdrop-filter:blur(24px) saturate(120%)!important'));
 assert.ok(css.includes('grid-template-columns:1fr auto 1fr!important'));
 assert.ok(css.includes('font:400 19px/.95 "Syncopate"'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
});

test('the research index contains three papers and no search control',()=>{
 const pages=read('src/EditorialPages2027.tsx'),index=read('src/ResearchPublicationIndex.tsx');
 for(const slug of ['/research/decision-validity','/research/evidence-bound-decisions','/research/correlated-evidence']) assert.ok(pages.includes(slug),slug);
 assert.ok(pages.includes('PUBLICATIONS'));
 assert.ok(pages.includes('Research papers'));
 assert.ok(!pages.includes('<input'));
 assert.ok(!pages.includes('Search the papers'));
 assert.ok(!index.includes('useState'));
 assert.ok(!index.includes('type="search"'));
 assert.equal((pages.match(/kind:'(?:FORMAL ANALYSIS|CONTROLLED SIMULATION|SYNTHETIC STUDY)'/g)||[]).length,3);
});

test('homepage uses restrained editorial hierarchy and the approved institutional description',()=>{
 const home=read('src/EditorialPages2027.tsx'),footer=read('src/components/SiteFooter.tsx'),css=read('src/styles/vishn-editorial-master.css');
 assert.ok(home.includes('The foundations of intelligence.'));
 assert.ok(home.includes('An independent research initiative developing the mathematical and computational foundations of intelligent systems.'));
 assert.ok(footer.includes('An independent research initiative developing the mathematical and computational foundations of intelligent systems.'));
 assert.ok(!home.includes('To build intelligent systems, first understand what intelligence requires.'));
 assert.ok(!home.includes('How can intelligent systems reason, learn and act reliably?'));
 assert.ok(css.includes('.a27-home-image img'));
 assert.ok(css.includes('.a27-feature-grid'));
});

test('all published artwork is original, text-free and referenced by the active pages',()=>{
 const assets=['editorial-intelligence','editorial-representation','editorial-evidence','editorial-decision','editorial-sources','editorial-institution'];
 const active=['src/EditorialPages2027.tsx','src/ResearchPaperPage.tsx','src/ResearchStudies.tsx','src/ResearchArticles.tsx','src/ResearchInfrastructurePages.tsx','scripts/prerender-routes.mjs'].map(read).join('\n');
 for(const name of assets){const path='public/artwork/'+name+'.svg';assert.ok(existsSync(join(root,path)),path);const svg=read(path);assert.ok(!/<text\b/i.test(svg),path+' must not contain typography');assert.ok(active.includes(name+'.svg'),name+' is not used');}
});

test('every public page is routed through its intended page implementation',()=>{
 const app=read('src/App.tsx'),pages=read('src/EditorialPages2027.tsx');
 for(const route of ["'/'","'/research'","'/company'","'/policy'","'/systems'","'/contact'","'/conjectures'"]) assert.ok(app.includes(route),route);
 for(const name of ['HomePage2027','ResearchPage2027','CompanyPage2027','PolicyPage2027','SystemsPage2027','ContactPage2027']) assert.ok(pages.includes('export function '+name),name);
 assert.ok(!app.includes('Skip to content'));
 assert.ok(!app.includes('className="skip-link"'));
 assert.ok(!pages.includes('Vishn does not claim'));
});

test('research paper pages retain the underlying substantive research',()=>{
 const formal=read('src/ResearchPaperPage.tsx'),studies=read('src/ResearchStudies.tsx'),articles=read('src/ResearchArticles.tsx');
 assert.ok(formal.includes('Proposition 1'));
 assert.ok(formal.includes('Observation-only revalidation is insufficient'));
 assert.ok(formal.includes('not a novel algorithm'));
 assert.ok(studies.includes('300,000 generated cases'));
 assert.ok(studies.includes('not customer evidence'));
 assert.ok(articles.includes('Limitations and failure modes'));
});

test('footer keeps the public identity and contact routes',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 for(const value of ['GitHub','Discord','Email','An independent research initiative developing the mathematical and computational foundations of intelligent systems.']) assert.ok(footer.includes(value),value);
});
