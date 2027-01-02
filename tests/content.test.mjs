import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the shared navigation matches the preserved deployment',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/preserved-navigation.css');
 assert.deepEqual([...header.matchAll(/label: '([^']+)'/g)].map(m=>m[1]),['Research','Policy','Company','Systems']);
 assert.ok(header.includes('className="vh-brand"'));
 assert.ok(header.includes('V/SHN'));
 assert.ok(header.includes('/vishn-mark.svg'));
 assert.ok(header.includes('window.scrollY > 28'));
 assert.ok(css.includes('.vh-header.site-header'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
 assert.ok(css.includes('backdrop-filter:blur(24px)'));
 assert.ok(header.includes('vh-menu-toggle'));
 assert.ok(header.includes('mobile-primary-navigation'));
 assert.ok(header.includes('vh-mobile-nav'));
 assert.ok(css.includes('.vh-mobile-nav a'));
 assert.ok(css.includes('background:#faf9f540!important'));
 assert.ok(css.includes('top:16px!important'));
 assert.ok(css.includes('top:9px!important'));
});

test('the research index has no search interface and lists the three primary papers',()=>{
 const pages=read('src/EditorialPages2027.tsx');
 assert.ok(!pages.includes('<input'));
 assert.ok(!pages.includes('type="search"'));
 assert.ok(!pages.toLowerCase().includes('search the papers'));
 assert.ok(!pages.includes('setFilter'));
 assert.equal((pages.match(/category:'(?:FORMAL ANALYSIS|CONTROLLED SIMULATION|SYNTHETIC STUDY)'/g)||[]).length,3);
 for(const slug of ['/research/decision-validity','/research/evidence-bound-decisions','/research/correlated-evidence']) assert.ok(pages.includes(slug),slug);
});

test('the homepage opens with the approved thesis and retains the institutional footer description',()=>{
 const home=read('src/EditorialPages2027.tsx'),footer=read('src/components/SiteFooter.tsx');
 assert.ok(home.includes('Beyond the answer: the foundations of intelligence that can reason, learn and act.'));
 assert.ok(home.includes('Vishn is an independent research initiative studying how intelligent systems represent the world'));
 assert.ok(footer.includes('An independent research initiative developing the mathematical and computational foundations of intelligent systems.'));
 assert.ok(!home.includes('To build intelligent systems, first understand what intelligence requires.'));
 assert.ok(!home.includes('How can intelligent systems reason, learn and act reliably?'));
 assert.ok(!home.includes('Vishn does not claim'));
});

test('original research artwork contains no embedded text and is used at editorial card proportions',()=>{
 const pages=read('src/EditorialPages2027.tsx'),css=read('src/styles/vishn-editorial-master.css');
 for(const path of ['public/editorial/intelligence-field.svg','public/editorial/decision-boundary.svg','public/editorial/evidence-revision.svg','public/editorial/source-dependence.svg','public/editorial/clouds.svg','public/editorial/research-program-induction.svg']){
  const svg=read(path);
  assert.ok(svg.startsWith('<svg'),path);
  assert.ok(!/<text[\s>]/i.test(svg),path+' contains embedded text');
  assert.ok(!/foreignObject/i.test(svg),path+' contains embedded HTML');
 }
 for(const image of ['/editorial/research-decision-validity.svg','/editorial/research-evidence-revision.svg','/editorial/research-source-dependence.svg']) assert.ok(pages.includes(image),image);
 assert.ok(pages.includes('ar-home-visual'));
 assert.ok(pages.includes('ar-company-visual'));
 assert.ok(read('src/GeneralIntelligenceProgrammePage.tsx').includes('/editorial/research-program-induction.svg'));
 assert.ok(css.includes('.ar-home-visual'));
 assert.ok(css.includes('.ar-publication-image'));
 assert.ok(css.includes('aspect-ratio:1.62/1') || css.includes('aspect-ratio:1.62 / 1'));
 assert.ok(css.includes('height:clamp(300px,37vw,475px)'));
});

test('every public institutional page has a dedicated editorial implementation',()=>{
 const app=read('src/App.tsx'),pages=read('src/EditorialPages2027.tsx');
 for(const route of ["'/'","'/research'","'/company'","'/policy'","'/systems'","'/contact'","'/conjectures'"]) assert.ok(app.includes(route),route);
 for(const name of ['HomePage2027','ResearchPage2027','CompanyPage2027','PolicyPage2027','SystemsPage2027','ContactPage2027']) assert.ok(pages.includes('export function '+name),name);
 assert.ok(!app.includes('Skip to content'));
 assert.ok(!app.includes('className="skip-link"'));
 assert.ok(!pages.includes('Vishn does not claim'));
});

test('all long-form research pages share a spacious editorial reading system',()=>{
 const formal=read('src/ResearchPaperPage.tsx'),studies=read('src/ResearchStudies.tsx'),articles=read('src/ResearchArticles.tsx'),infra=read('src/ResearchInfrastructurePages.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx'),layout=read('src/ResearchReadingLayout.tsx'),css=read('src/styles/vishn-editorial-master.css');
 for(const source of [formal,studies,articles,infra,programme]) assert.ok(source.includes('ar-article-image'));
 assert.ok(layout.includes('rp-reading-main'));
 assert.ok(layout.includes('rp-toc'));
 assert.ok(css.includes('.rp-reading-layout'));
 assert.ok(css.includes('minmax(0,880px)'));
 assert.ok(css.includes('.ar-article-image'));
});

test('the site no longer uses generic external stock-image URLs for page artwork',()=>{
 for(const path of ['src/App.tsx','src/EditorialPages2027.tsx','scripts/prerender-routes.mjs','index.html']) assert.ok(!read(path).includes('images.unsplash.com'),path);
});

test('the footer preserves public contact routes and the approved description',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 for(const value of ['GitHub','Discord','Email','An independent research initiative developing the mathematical and computational foundations of intelligent systems.']) assert.ok(footer.includes(value),value);
 assert.ok(!footer.includes('THE WORK'));
});
