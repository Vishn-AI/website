import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
const release=process.env.RELEASE_ID||'local';
const viewports=[1440,768,390];
const routes=[
 {path:'/',name:'home',marker:'Building an intelligence system means proving what it can do.',title:'Home / Vishn'},
 {path:'/product',name:'systems',marker:'An operating foundation under development.',title:'Systems / Vishn'},
 {path:'/research',name:'research',marker:'The foundations of intelligence are still open questions.',title:'Research / Vishn'},
 {path:'/research/general-intelligence',name:'general-intelligence',marker:'What would it take to build general intelligence?',title:'General intelligence / Vishn'},
 {path:'/research/exp-002',name:'exp-002',marker:'Evidence-bound operational decisions under delayed corrections',title:'EXP-002 / Vishn'},
 {path:'/research/exp-003',name:'exp-003',marker:'Authority depends on when a claim was valid',title:'EXP-003 / Vishn'},
 {path:'/research/exp-004',name:'exp-004',marker:'Correlated evidence and false independence',title:'EXP-004 / Vishn'},
 {path:'/research/exp-006',name:'exp-006',marker:'Temporal provenance under operational faults',title:'EXP-006 / Vishn'},
 {path:'/research/vishn-r001',name:'vishn-r001',marker:'Verified Intervention-Based Self-Correction',title:'VISHN-R001 / Vishn'},
 {path:'/research/exp-005',name:'exp-005',marker:'Decision validity at the boundary of action',title:'EXP-005 / Vishn'},
 {path:'/research/comp-001',name:'comp-001',marker:'Composing transformations learned from examples',title:'COMP-001 / Vishn'},
 {path:'/research/genesis-001/',name:'genesis-001',marker:'An evidence-gated runtime for controlled research',title:'GENESIS-001 / Vishn'},
 {path:'/research/vsk-001/',name:'vsk-001',marker:'A bounded kernel for objective-bearing task execution',title:'VSK-001 / Vishn'},
 {path:'/research/ced-001/',name:'ced-001',marker:'A declarative formalism for entities, state and dynamics',title:'CED-001 / Vishn'},
 {path:'/research/evidence-gated-evolution',name:'evidence-gated-evolution',marker:'Evidence-gated evolution',title:'Evidence-gated evolution / Vishn'},
 {path:'/policy',name:'policy',marker:'Principles for research and engineering.',title:'Policy / Vishn'},
 {path:'/company',name:'company',marker:'A small effort with a long technical horizon.',title:'Company / Vishn'},
 {path:'/conjectures',name:'conjectures',marker:'Ideas made answerable to evidence.',title:'Conjectures / Vishn'}
];
for(const route of routes) for(const width of viewports) test(`${route.name} renders at ${width}px without horizontal overflow`,async({page})=>{
 await page.setViewportSize({width,height:1000});
 const url=new URL(route.path,baseURL);url.searchParams.set('release',release);
 const response=await page.goto(url.toString(),{waitUntil:'domcontentloaded'});
 expect(response?.status()).toBe(200);
 await expect(page).toHaveTitle(route.title);
 await expect(page.locator('main h1').first()).toBeVisible();
 await expect(page.locator('main')).toContainText(route.marker);
 if(route.path==='/'){
  await expect(page.locator('.v2-research-grid')).toBeVisible();
  await expect(page.locator('main')).toContainText('The infrastructure is not yet proof of intelligence.');
 }
 if(route.path==='/research'){
  await expect(page.locator('#recent-work')).toBeVisible();
  await expect(page.locator('.research-publication-list')).toContainText('EXP-005');
  await expect(page.locator('.research-publication-list')).toContainText('GENESIS-001');
 }
 if(route.path==='/product'){
  await expect(page.locator('.v2-systems-grid')).toBeVisible();
  await expect(page.locator('main')).toContainText('zero persisted results');
  await expect(page.locator('iframe')).toHaveCount(0);
 }
 const dims=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
 expect(dims.document).toBeLessThanOrEqual(width);
 expect(dims.body).toBeLessThanOrEqual(width);
 const brand=page.locator('.v2-brand');
 await expect(brand).toBeVisible();
 await expect(brand.locator('span')).toHaveText('Vishn');
 await expect(brand.locator('img')).toHaveAttribute('src','/vishn-mark.svg');
 const box=await brand.boundingBox();
 expect(Math.abs(box.x+box.width/2-width/2)).toBeLessThan(3);
 if(width>680){
  const left=await page.locator('.v2-nav-left').boundingBox(),right=await page.locator('.v2-nav-right').boundingBox();
  expect(left.x+left.width).toBeLessThan(box.x-18);
  expect(right.x).toBeGreaterThan(box.x+box.width+18);
  await expect(page.locator('.v2-nav-left')).toContainText('Research');
  await expect(page.locator('.v2-nav-left')).toContainText('Policy');
  await expect(page.locator('.v2-nav-right')).toContainText('Company');
  await expect(page.locator('.v2-nav-right')).toContainText('Systems');
 }
 await page.evaluate(()=>scrollTo(0,120));
 await expect.poll(()=>page.locator('.v2-header').getAttribute('class')).toContain('is-compact');
 await page.evaluate(()=>scrollTo(0,0));
 await page.screenshot({path:`artifacts/${route.name}-${width}.png`,fullPage:true,animations:'disabled'});
 if(width<=390){
  const menu=page.getByRole('button',{name:'Menu'});
  await expect(menu).toBeVisible();await menu.click();
  const nav=page.getByRole('navigation',{name:'Mobile navigation'});
  await expect(nav).toBeVisible();
  for(const label of ['Research','Policy','Company','Systems']) await expect(nav.getByRole('link',{name:label})).toBeVisible();
  await page.getByRole('button',{name:'Close'}).click();
  await expect(nav).toHaveCount(0);
 }
});
