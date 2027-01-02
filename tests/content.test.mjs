import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the navigation remains the exact old-deployment navigation',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/vishn-editorial-master.css');
 assert.deepEqual([...header.matchAll(/label: '([^']+)'/g)].map(m=>m[1]),['Research','Policy','Company','Systems']);
 assert.ok(header.includes('className="vh-brand"'));
 assert.ok(header.includes('V/SHN'));
 assert.ok(header.includes('/vishn-mark.svg'));
 assert.ok(css.includes('top:18px!important'));
 assert.ok(css.includes('width:min(1280px,calc(100% - 52px))!important'));
 assert.ok(css.includes('background:#f5f2eb40!important'));
 assert.ok(css.includes('backdrop-filter:blur(24px) saturate(120%)!important'));
 assert.ok(css.includes('grid-template-columns:1fr auto 1fr!important'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
});

test('the research index has no search, filters or decorative counters',()=>{
 const pages=read('src/EditorialPages2027.tsx');
 assert.ok(!pages.includes('<input'));
 assert.ok(!pages.includes('type="search"'));
 assert.ok(!pages.toLowerCase().includes('search the papers'));
 assert.ok(!pages.includes('setFilter'));
 assert.equal((pages.match(/category:'(?:FORMAL ANALYSIS|CONTROLLED SIMULATION|SYNTHETIC STUDY)'/g)||[]).length,3);
 for(const slug of ['/research/decision-validity','/research/evidence-bound-decisions','/research/correlated-evidence']) assert.ok(pages.includes(slug),slug);
});

test('the homepage has a concise thesis and uses the approved institutional description in the footer',()=>{
 const home=read('src/EditorialPages2027.tsx'),footer=read('src/components/SiteFooter.tsx');
 assert.ok(home.includes('Intelligence depends on more than the right answer.'));
 assert.ok(home.includes('Vishn studies the mathematical and computational foundations of intelligent systems'));
 assert.ok(footer.includes('An independent research initiative developing the mathematical and computational foundations of intelligent systems.'));
 assert.ok(!home.includes('To build intelligent systems, first understand what intelligence requires.'));
 assert.ok(!home.includes('How can intelligent systems reason, learn and act reliably?'));
 assert.ok(!home.includes('Vishn does not claim'));
});

test('homepage, research and company use real editorial photography with no text baked into images',()=>{
 const home=read('src/EditorialPages2027.tsx'),css=read('src/styles/anthropic-anatomy-2027.css');
 for(const photo of ['photo-1795595378621-3d3fbf224c3e','photo-1796799427297-62fcf44064f3','photo-1786550653962-7efa6edd983e','photo-1796799427537-362c76926f49','photo-1764728671460-34931d8261f5']) assert.ok(home.includes(photo),photo);
 assert.ok(home.includes('PhotoCredit'));
 assert.ok(home.includes('alt="A glass cube refracts'));
 assert.ok(css.includes('.an-home-photo img'));
 assert.ok(css.includes('.an-paper-thumb img'));
 assert.ok(css.includes('.an-company-photo img'));
 assert.ok(css.includes('object-fit:cover'));
 assert.ok(!home.includes('/artwork/'));
});

test('every public page has a dedicated editorial page implementation',()=>{
 const app=read('src/App.tsx'),pages=read('src/EditorialPages2027.tsx');
 for(const route of ["'/'","'/research'","'/company'","'/policy'","'/systems'","'/contact'","'/conjectures'"]) assert.ok(app.includes(route),route);
 for(const name of ['HomePage2027','ResearchPage2027','CompanyPage2027','PolicyPage2027','SystemsPage2027','ContactPage2027']) assert.ok(pages.includes('export function '+name),name);
 assert.ok(!app.includes('Skip to content'));
 assert.ok(!app.includes('className="skip-link"'));
 assert.ok(!pages.includes('Vishn does not claim'));
});

test('research papers use a narrow article reading layout without generic hero artwork',()=>{
 const formal=read('src/ResearchPaperPage.tsx'),studies=read('src/ResearchStudies.tsx'),articles=read('src/ResearchArticles.tsx'),infra=read('src/ResearchInfrastructurePages.tsx'),css=read('src/styles/anthropic-anatomy-2027.css');
 assert.ok(formal.includes('Proposition 1'));
 assert.ok(formal.includes('Observation-only revalidation is insufficient'));
 assert.ok(studies.includes('300,000 generated cases'));
 assert.ok(studies.includes('not customer evidence'));
 assert.ok(articles.includes('Limitations and failure modes'));
 assert.ok(infra.includes('TECHNICAL RECORD'));
 assert.ok(css.includes('.rp-reading-layout'));
 assert.ok(css.includes('.rp-toc'));
 assert.ok(!formal.includes('/artwork/'));
 assert.ok(!studies.includes('/artwork/'));
 assert.ok(!articles.includes('/artwork/'));
 assert.ok(!infra.includes('/artwork/'));
 assert.ok(!formal.includes('rp-hero-figure'));
 assert.ok(!studies.includes('rp-hero-figure'));
 assert.ok(!articles.includes('rp-hero-figure'));
 assert.ok(!infra.includes('rp-hero-figure'));
});

test('the footer preserves all public contact routes and the approved description',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 for(const value of ['GitHub','Discord','Email','An independent research initiative developing the mathematical and computational foundations of intelligent systems.']) assert.ok(footer.includes(value),value);
 assert.ok(!footer.includes('THE WORK'));
});
