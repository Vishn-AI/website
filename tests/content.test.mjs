import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('official identity and original research artwork exist',()=>{
 const logo=readFileSync(join(root,'public/vishn-logo.webp'));
 assert.equal(logo.subarray(0,4).toString('ascii'),'RIFF');
 assert.equal(logo.subarray(8,12).toString('ascii'),'WEBP');
 for(const p of [
  'public/vishn-mark.svg',
  'public/artwork/vishn-research-plate.svg',\n  'public/artwork/intelligence-field-plate.svg',\n  'public/artwork/decision-boundary.svg',\n  'public/artwork/evidence-history.svg',\n  'public/artwork/source-dependence.svg',
  'public/artwork/intelligence-emergence.svg',
  'public/artwork/intelligence-atlas.svg',
  'public/artwork/decision-validity-plate.svg',
  'public/artwork/vishn-research-field.svg',
  'public/artwork/decision-validity-editorial.svg',
  'public/artwork/evidence-revision-editorial.svg',
  'public/artwork/correlated-evidence-editorial.svg',
  'public/artwork/evidence-revision-plate.svg',
  'public/artwork/correlated-evidence-plate.svg',
  'public/artwork/exp-002-evidence-bound.svg',
  'public/artwork/exp-004-correlated-evidence.svg',
  'public/artwork/exp-005-validity-boundary.svg'
 ]) assert.ok(existsSync(join(root,p)),p);
 const html=read('index.html');
 assert.ok(html.includes('rel="icon" type="image/webp" href="/vishn-logo.webp"'));
});

test('public research catalogue contains exactly three selected papers',()=>{
 const index=read('src/ResearchPublicationIndex.tsx');
 const pages=read('src/pages.tsx');
 for(const slug of ['decision-validity','evidence-bound-decisions','correlated-evidence']) assert.ok(index.includes("href: '/research/"+slug+"'"),slug);
 for(const label of ['FORMAL ANALYSIS','CONTROLLED SIMULATION','SYNTHETIC STUDY']) assert.ok(index.includes(label),label);
 assert.ok(index.includes('filtered.length} of 3 papers'));
 assert.ok(!index.includes('comp-001'));
 assert.ok(pages.includes('THREE CORE RESEARCH PAPERS'));
 assert.ok(pages.includes('id="publications"'));
});

test('homepage leads with a clear research thesis and original editorial artwork',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),css=read('src/styles/vishn-editorial-master.css'),art=read('public/artwork/intelligence-field-plate.svg');
 assert.ok(home.includes('To build intelligent systems, first understand what intelligence requires.'));
 assert.ok(home.includes('form useful models, learn from evidence and act reliably'));
 assert.ok(home.includes('PRECISE QUESTIONS'));
 assert.ok(home.includes('/artwork/intelligence-field-plate.svg'));
 assert.ok(art.includes('The structure of an intelligent system'));
 assert.ok(art.includes('MODEL REVISION'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(css.includes('background:rgba(243,240,231,.75)'));
 assert.ok(!home.includes('How can intelligent systems reason, learn and act reliably?'));
 assert.ok(!home.includes('We study the foundations of intelligence—and what it takes to make intelligent systems reliable.'));
 assert.ok(!home.includes('groundbreaking'));
 const app=read('src/App.tsx'),research=read('src/pages.tsx');
 assert.ok(!app.includes('Skip to content'));
 assert.ok(!app.includes('className="skip-link"'));
 assert.ok(!research.includes('How can intelligent systems reason, learn and act reliably?'));
});

test('research pages preserve formal and synthetic evidence boundaries',()=>{
 const studies=read('src/ResearchStudies.tsx'),formal=read('src/ResearchPaperPage.tsx');
 for(const phrase of ['50,000 synthetic cases','300,000 generated cases','Group labels are supplied perfectly','not customer evidence','no novelty or operational claim']) assert.ok(studies.toLowerCase().includes(phrase.toLowerCase()),phrase);
 assert.ok(formal.includes('Proposition 1'));
 assert.ok(formal.includes('Observation-only revalidation is insufficient'));
 assert.ok(formal.includes('not a novel algorithm'));
 assert.ok(formal.includes('not a confirmatory implementation') || formal.includes('not the confirmatory implementation'));
});

test('systems and company pages distinguish implemented work from aspiration',()=>{
 const systems=read('src/PublicPages.tsx'),company=read('src/CompanyPage.tsx');
 assert.ok(systems.includes('The implementation remains incomplete.'));
 assert.ok(systems.includes('The implementation remains incomplete'));
 assert.ok(systems.includes('External model access is not a capability developed by Vishn.'));
 assert.ok(company.includes('The effort is early'));
 assert.ok(company.includes('not a finished intelligence system'));
});

test('policy distinguishes a standard from certification',()=>{
 const policy=read('src/PolicyPage.tsx');
 assert.ok(policy.includes('It is not a certification'));
 assert.ok(policy.includes('Review the closest relevant literature'));
 assert.ok(policy.includes('Preserve negative and inconclusive findings'));
 assert.ok(policy.includes('Technical access is not permission'));
});

test('navigation and footer preserve the centered identity and all public contacts',()=>{
 const header=read('src/components/SiteHeader.tsx'),footer=read('src/components/SiteFooter.tsx');
 const nav=[...header.matchAll(/label: '([^']+)'/g)].map(x=>x[1]);
 assert.deepEqual(nav,['Research','Policy','Company','Systems']);
 assert.ok(header.includes('className="vh-brand"'));
 assert.ok(header.includes('vh-nav-right'));
 assert.ok(footer.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(footer.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(footer.includes("label: 'Email'"));
 assert.ok(footer.includes("href: '/contact'"));
 assert.ok(footer.includes("['Public standard', '/policy']"));
 assert.ok(!footer.includes('THE WORK'));
});


test('public research titles do not expose internal experiment identifiers',()=>{
 const paper=read('src/ResearchPaperPage.tsx'), conjectures=read('src/ConjecturesPage.tsx');
 assert.ok(!paper.includes('EXP-005'));
 assert.ok(!conjectures.includes('EXP-005'));
});
