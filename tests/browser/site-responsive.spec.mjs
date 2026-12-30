import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
const release=process.env.RELEASE_ID||'local';
const viewports=[1440,768,390];
const routes=[
 {path:'/',name:'home',marker:'We investigate how intelligent systems work',title:'Home / Vishn'},
 {path:'/product',name:'product',marker:'A workspace for business questions grounded in records.',title:'Systems / Vishn'},
 {path:'/research',name:'research',marker:'How intelligent systems represent the world, acquire capabilities and act under uncertainty.',title:'Research / Vishn'},
 {path:'/research/general-intelligence',name:'general-intelligence',marker:'What would it take to build general intelligence?',title:'General intelligence / Research / Vishn'},
 {path:'/research/exp-002',name:'exp-002',marker:'Evidence-bound operational decisions under delayed corrections',title:'EXP-002 / Research / Vishn'},
 {path:'/research/exp-003',name:'exp-003',marker:'Bitemporal authority selection: a counterexample study',title:'EXP-003 / Research / Vishn'},
 {path:'/research/exp-004',name:'exp-004',marker:'Correlated evidence and false independence',title:'EXP-004 / Research / Vishn'},
 {path:'/research/exp-006',name:'exp-006',marker:'Provenance-aware operational state under temporal and source faults',title:'EXP-006 / Research / Vishn'},
 {path:'/research/vishn-r001',name:'vishn-r001',marker:'Evidence status',title:'VISHN-R001 / Research / Vishn'},
 {path:'/research/exp-005',name:'exp-005',marker:'Decision validity at the boundary of action',title:'EXP-005 / Research / Vishn'},
 {path:'/research/comp-001',name:'comp-001',marker:'Compositional program induction in a finite transformation language',title:'COMP-001 / Research / Vishn'},
 {path:'/research/genesis-001/',name:'genesis-001',marker:'An evidence-gated runtime for controlled research',title:'GENESIS-001 / Research / Vishn'},
 {path:'/research/vsk-001/',name:'vsk-001',marker:'A bounded kernel for objective-bearing task execution',title:'VSK-001 / Research / Vishn'},
 {path:'/research/ced-001/',name:'ced-001',marker:'A declarative formalism for entities, state and dynamics',title:'CED-001 / Research / Vishn'},
 {path:'/research/evidence-gated-evolution',name:'evidence-gated-evolution',marker:'Evidence-gated evolution of operational decision policies',title:'Evidence-gated evolution / Research / Vishn'},
 {path:'/company',name:'company',marker:'An independent research organisation working across mathematical theory and executable systems.',title:'Company / Vishn'},
 {path:'/contact',name:'contact',marker:'Research questions, technical feedback and corrections.',title:'Contact / Vishn'}
];
for(const route of routes) for(const width of viewports) test(`${route.name} renders at ${width}px without horizontal overflow`,async({page})=>{
 await page.setViewportSize({width,height:1000});
 const url=new URL(route.path,baseURL);url.searchParams.set('release',release);
 const response=await page.goto(url.toString(),{waitUntil:'domcontentloaded'});
 expect(response?.status()).toBe(200);await expect(page).toHaveTitle(route.title);
 await expect(page.locator('main h1').first()).toBeVisible();await expect(page.locator('main')).toContainText(route.marker);
 if(route.path==='/'){await expect(page.locator('.vhome-programmes')).toHaveCount(0);await expect(page.locator('.vhome-feature')).toHaveCount(0);await expect(page.locator('main')).not.toContainText('EXP-004');}
 if(route.path==='/research'){await expect(page.locator('#publications')).toBeVisible();await expect(page.locator('.research-publication-list')).toContainText('EXP-005');await expect(page.locator('.research-publication-list')).toContainText('GENESIS-001');}
 if(route.path==='/product'){
  const workspace=page.locator('iframe[title="Live business operations workspace"]');
  await expect(workspace).toBeVisible();await expect(workspace).toHaveAttribute('src','https://vidh.pages.dev/');
  await expect(page.locator('.fp-frame-bar')).toContainText('PUBLIC EVALUATION ENVIRONMENT');
  await expect(page.locator('.fp-boundaries')).toContainText('Use synthetic records only');
  const app=page.frameLocator('iframe[title="Live business operations workspace"]');
  await expect(app.locator('#welcome')).toContainText('Good work begins with clear evidence.');
  const health=await app.locator('body').evaluate(async()=>{const r=await fetch('/api/health');return {status:r.status,body:await r.json()};});
  expect(health.status).toBe(200);expect(health.body.ok).toBe(true);
 }
 const dims=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
 expect(dims.document).toBeLessThanOrEqual(width);expect(dims.body).toBeLessThanOrEqual(width);
 const brand=page.locator('.vh-brand');await expect(brand).toBeVisible();
 await expect(brand.locator('.vh-brand-word')).toHaveText('V/SHN');
 await expect(brand.locator('.vh-brand-logo')).toHaveAttribute('src','/vishn-mark.svg');
 const box=await brand.boundingBox();expect(Math.abs(box.x+box.width/2-width/2)).toBeLessThan(3);
 if(width>680){const left=await page.locator('.vh-nav-left').boundingBox(),right=await page.locator('.vh-nav-right').boundingBox();expect(left.x+left.width).toBeLessThan(box.x-18);expect(right.x).toBeGreaterThan(box.x+box.width+18);}
 await page.evaluate(()=>scrollTo(0,120));await expect.poll(()=>page.locator('.vh-header').getAttribute('class')).toContain('is-compact');
 await expect(brand.locator('.vh-brand-logo')).toBeVisible();
 await page.evaluate(()=>scrollTo(0,0));
 await page.screenshot({path:`artifacts/${route.name}-${width}.png`,fullPage:true,animations:'disabled'});
 if(width<=390){const menu=page.getByRole('button',{name:'Menu'});await expect(menu).toBeVisible();await menu.click();const nav=page.getByRole('navigation',{name:'Mobile navigation'});await expect(nav).toBeVisible();await expect(nav.getByRole('link',{name:/Research/})).toBeVisible();await expect(nav.getByRole('link',{name:/Systems/})).toBeVisible();await page.getByRole('button',{name:'Close'}).click();await expect(nav).toHaveCount(0);}
});
