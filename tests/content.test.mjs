import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('the navigation and theme control are accessible and persistent',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/editorial-overhaul.css'),main=read('src/main.tsx');
 assert.deepEqual([...header.matchAll(/label: '([^']+)'/g)].map(m=>m[1]),['Research','Systems','Company','Principles']);
 assert.ok(header.includes('className="vh-brand"'));assert.ok(header.includes('V/SHN'));assert.ok(header.includes('/vishn-mark.svg'));
 assert.ok(header.includes('aria-label={dark ? \'Switch to light theme\' : \'Switch to dark theme\'}'));
 assert.ok(header.includes("localStorage.getItem('vishn-theme')"));assert.ok(header.includes("localStorage.setItem('vishn-theme'"));
 assert.ok(css.includes('html[data-theme="dark"]'));assert.ok(css.includes('color-scheme:dark'));
 assert.ok(main.includes("import './styles/editorial-overhaul.css'"));
});

test('the research index has no search interface and lists exactly three featured papers',()=>{
 const index=read('src/ResearchIndexEditorial.tsx');
 assert.ok(!index.includes('<input'));assert.ok(!index.includes('type="search"'));
 assert.equal((index.match(/kind:'(?:FORMAL MODEL|SYNTHETIC STUDY)'/g)||[]).length,3);
 for(const slug of ['/research/decision-validity','/research/evidence-bound-decisions','/research/correlated-evidence']) assert.ok(index.includes(slug),slug);
});

test('the homepage has a clear thesis, honest claims and a working local demonstration',()=>{
 const home=read('src/HomePageEditorial.tsx'),footer=read('src/components/SiteFooter.tsx');
 assert.ok(home.includes('Intelligence must do more than produce an answer.'));
 assert.ok(home.includes('function DecisionCheck()'));
 assert.ok(home.includes('Recheck decision'));
 assert.ok(home.includes('Illustrative local model. No external operation is performed.'));
 assert.ok(footer.includes('An independent research initiative developing the mathematical and computational foundations of intelligent systems.'));
});

test('homepage artwork is original image-only SVG with no embedded typography',()=>{
 const home=read('src/HomePageEditorial.tsx');
 assert.ok(home.includes('/artwork/vishn-editorial-still-life.svg'));
 for(const asset of ['vishn-editorial-still-life.svg','study-boundary.svg','study-evidence.svg','study-sources.svg']){
  const svg=read('public/artwork/'+asset);
  assert.ok(svg.startsWith('<svg'),asset+' is an SVG image');
  assert.ok(!/<text(?:\\s|>)/i.test(svg),asset+' must not contain text');
 }
 for(const asset of ['study-boundary.svg','study-evidence.svg','study-sources.svg']) assert.ok(home.includes(asset),asset+' is used on the homepage');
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

test('the site does not use generic external stock-image URLs for page artwork',()=>{
 for(const path of ['src/App.tsx','src/EditorialPages2027.tsx','scripts/prerender-routes.mjs','index.html']) assert.ok(!read(path).includes('images.unsplash.com'),path);
});

test('the footer preserves its approved description and public contact routes',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 for(const value of ['GitHub','Discord','Email','An independent research initiative developing the mathematical and computational foundations of intelligent systems.']) assert.ok(footer.includes(value),value);
 assert.ok(!footer.includes('THE WORK'));
});
