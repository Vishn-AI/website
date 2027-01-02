import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');
test('the shared navigation matches the preserved deployment and includes a theme control',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/preserved-navigation.css'),main=read('src/main.tsx');
 assert.deepEqual([...header.matchAll(/label: '([^']+)'/g)].map(m=>m[1]),['Research','Policy','Company','Systems']);
 assert.ok(header.includes('className="vh-brand"'));assert.ok(header.includes('V/SHN'));assert.ok(header.includes('/vishn-mark.svg'));
 assert.ok(header.includes('vh-theme-toggle'));assert.ok(header.includes('localStorage.setItem(\'vishn-theme\''));
 assert.ok(header.includes('Switch to light theme'));assert.ok(header.includes('Switch to dark theme'));
 assert.ok(css.includes('.vh-header.site-header'));assert.ok(css.includes('backdrop-filter:blur(24px)'));
 assert.ok(main.lastIndexOf("import './styles/preserved-navigation.css'")>main.lastIndexOf("import './styles/vishn-anthropic-editorial-system.css'"));
});
test('the research index has no search interface and lists exactly three featured papers',()=>{
 const index=read('src/ResearchIndexEditorial.tsx');
 assert.ok(!index.includes('<input'));assert.ok(!index.includes('type="search"'));
 assert.equal((index.match(/kind:'(?:FORMAL MODEL|SYNTHETIC STUDY)'/g)||[]).length,3);
 for(const slug of ['/research/decision-validity','/research/evidence-bound-decisions','/research/correlated-evidence']) assert.ok(index.includes(slug),slug);
});
test('the homepage has a clear research thesis, selected work and a defined method',()=>{
 const home=read('src/HomePageEditorial.tsx'),footer=read('src/components/SiteFooter.tsx');
 assert.ok(home.includes('Intelligence is built in the work between answers.'));
 assert.ok(home.includes('Specific questions. Inspectable work.'));
 assert.ok(home.includes('Make the claim precise. Build the mechanism. Try to break it.'));
 assert.ok(home.includes('Examine the systems and their limits'));
 assert.ok(footer.includes('An independent research initiative developing the mathematical and computational foundations of intelligent systems.'));
});
test('home and research use original local image-only artwork',()=>{
 const home=read('src/HomePageEditorial.tsx'),index=read('src/ResearchIndexEditorial.tsx'),feature=read('src/components/ResearchFeatureScene.tsx'),css=read('src/styles/vishn-anthropic-editorial-system.css');
 for(const asset of ['home-gallery.svg','research-architecture.svg','research-landscape.svg','research-ocean.svg']) assert.ok(home.includes(asset)||index.includes(asset),asset);
 for(const asset of ['home-gallery.svg','research-architecture.svg','research-landscape.svg','research-ocean.svg']){
  const svg=read('public/editorial/'+asset);
  assert.ok(!/<text(?:\\s|>)/i.test(svg),asset+' must not bake typography into the image');
 }
 for(const asset of ['decision-validity-plate.svg','evidence-revision-plate.svg','correlated-evidence-plate.svg']) assert.ok(feature.includes(asset),asset+' article figure');
 assert.ok(css.includes('.ar-page.ar-company .ar-company-visual'));assert.ok(css.includes('.editorial-page .editorial-figure'));
});
test('every public institutional page has a dedicated editorial implementation',()=>{
 const app=read('src/App.tsx'),pages=read('src/EditorialPages2027.tsx');
 for(const route of ["'/'","'/research'","'/company'","'/policy'","'/systems'","'/contact'","'/conjectures'"]) assert.ok(app.includes(route),route);
 for(const name of ['HomePage2027','ResearchPage2027','CompanyPage2027','PolicyPage2027','SystemsPage2027','ContactPage2027']) assert.ok(pages.includes('export function '+name),name);
});
test('all long-form research pages share a consistent reading system',()=>{
 const formal=read('src/ResearchPaperPage.tsx'),studies=read('src/ResearchStudies.tsx'),articles=read('src/ResearchArticles.tsx'),infra=read('src/ResearchInfrastructurePages.tsx'),programme=read('src/GeneralIntelligenceProgrammePage.tsx'),layout=read('src/ResearchReadingLayout.tsx'),css=read('src/styles/vishn-anthropic-editorial-system.css');
 for(const source of [formal,studies,articles,infra,programme]) assert.ok(source.includes('ResearchReadingLayout')||source.includes('rp-reading-layout')||source.includes('ar-article-image'));
 assert.ok(layout.includes('rp-reading-main'));assert.ok(layout.includes('rp-toc'));assert.ok(layout.includes('IntersectionObserver'));
 assert.ok(css.includes('.rp-reading-layout'));assert.ok(css.includes('.rp-toc-links a.is-active'));
});
test('page artwork uses local assets rather than third-party stock-image URLs',()=>{
 for(const path of ['src/App.tsx','src/EditorialPages2027.tsx','src/ResearchIndexEditorial.tsx','src/HomePageEditorial.tsx','scripts/prerender-routes.mjs','index.html']) assert.ok(!read(path).includes('images.unsplash.com'),path);
});
test('the footer preserves its approved description and public contact routes',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 for(const value of ['GitHub','Discord','Email','An independent research initiative developing the mathematical and computational foundations of intelligent systems.']) assert.ok(footer.includes(value),value);
 assert.ok(!footer.includes('THE WORK'));
});
