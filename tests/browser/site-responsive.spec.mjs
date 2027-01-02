import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
const release=process.env.RELEASE_ID||'local';
const viewports=[1440,1280,768,390,360];
const routes=[
 {path:'/',name:'home',title:'Home / Vishn'},
 {path:'/systems',name:'systems',title:'Systems / Vishn'},
 {path:'/research',name:'research',title:'Research / Vishn'},
 {path:'/research/decision-validity',name:'decision-validity',title:'Decision validity / Vishn'},
 {path:'/research/exp-002',name:'exp-002',title:'Evidence-bound decisions / Vishn'},
 {path:'/research/exp-003',name:'exp-003',title:'Bitemporal authority selection / Vishn'},
 {path:'/research/exp-004',name:'exp-004',title:'Correlated evidence / Vishn'},
 {path:'/research/exp-005',name:'exp-005',title:'Decision validity / Vishn'},
 {path:'/research/exp-006',name:'exp-006',title:'Provenance-aware operational state / Vishn'},
 {path:'/research/vishn-r001',name:'vishn-r001',title:'Temporal outcome verification under incomplete evidence / Vishn'},
 {path:'/research/comp-001',name:'comp-001',title:'Compositional program induction in a finite transformation language / Vishn'},
 {path:'/research/genesis-001',name:'genesis-001',title:'An evidence-gated runtime for controlled research / Vishn'},
 {path:'/research/vsk-001',name:'vsk-001',title:'A bounded kernel for objective-bearing task execution / Vishn'},
 {path:'/research/ced-001',name:'ced-001',title:'A declarative formalism for entities, state and dynamics / Vishn'},
 {path:'/research/evidence-gated-evolution',name:'evidence-gated-evolution',title:'Evidence-gated evolution of operational decision policies / Vishn'},
 {path:'/research/general-intelligence',name:'general-intelligence',title:'General intelligence / Vishn'},
 {path:'/conjectures',name:'conjectures',title:'Conjectures / Vishn'},
 {path:'/company',name:'company',title:'Company / Vishn'},
 {path:'/policy',name:'policy',title:'Policy / Vishn'},
 {path:'/contact',name:'contact',title:'Contact / Vishn'}
];
const primary=['Research','Policy','Company','Systems'];
const imageHosts=[];

test('browser tab uses the official Vishn emblem',async({page,request})=>{
 const response=await request.get(new URL('/vishn-logo.webp',baseURL).toString());
 expect(response.status()).toBe(200);
 expect(response.headers()['content-type']).toContain('image/webp');
 await page.goto(baseURL,{waitUntil:'domcontentloaded'});
 await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href','/vishn-logo.webp');
});

for(const route of routes) for(const width of viewports) test(route.name+' renders at '+width+'px without overflow',async({page,request})=>{
 await page.setViewportSize({width,height:1000});
 const url=new URL(route.path,baseURL);url.searchParams.set('release',release);
 const response=await page.goto(url.toString(),{waitUntil:'domcontentloaded'});
 expect(response?.status()).toBe(200);
 await expect(page).toHaveTitle(/Vishn/);
 const heading=page.locator('main h1').first();
 await expect(heading).toBeVisible();
 expect((await heading.innerText()).trim().length).toBeGreaterThan(8);

 const imageNodes=await page.locator('main img').evaluateAll(images=>images.map(img=>({alt:img.getAttribute('alt'),src:img.getAttribute('src')})));
 expect(imageNodes.every(img=>Boolean(img.alt?.trim()))).toBe(true);
 expect(imageNodes.every(img=>Boolean(img.src?.trim()))).toBe(true);
 for(const image of imageNodes){
  const parsed=new URL(image.src,baseURL);
  if(parsed.origin===new URL(baseURL).origin){
   const asset=await request.get(parsed.toString());
   expect(asset.status()).toBe(200);
   expect(asset.headers()['content-type']).toMatch(/image\/(svg\+xml|webp|png)/);
  }else{
   expect(parsed.protocol).toBe('https:');
   expect(imageHosts).toContain(parsed.hostname);
  }
 }
 for(const image of await page.locator('main img').all()){
  await image.scrollIntoViewIfNeeded();
  await expect.poll(()=>image.evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true);
 }
 if(!route.path.startsWith('/research')&&route.path!=='/'){
  expect(imageNodes).toHaveLength(0);
 }
 await page.evaluate(()=>scrollTo(0,0));

 const dims=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
 expect(dims.document).toBeLessThanOrEqual(width);
 expect(dims.body).toBeLessThanOrEqual(width);

 const header=page.locator('.vh-header');
 await expect(header).toBeVisible();
 const brand=page.locator('.vh-brand');
 await expect(brand).toBeVisible();
 await expect(brand.locator('.vh-brand-word')).toHaveText('V/SHN');
 await expect(brand.locator('.vh-brand-logo')).toHaveAttribute('src','/vishn-mark.svg');
 await expect(page.locator('.site-footer')).toBeVisible();
 for(const label of ['GitHub','Discord','Email']) await expect(page.locator('.vh-footer-social a[aria-label="'+label+'"]')).toBeVisible();
 expect(await page.getByText('Skip to content',{exact:false}).count()).toBe(0);

 if(width>680){
  const navLabels=await page.locator('.vh-nav a').allTextContents();
  expect(navLabels).toEqual(primary);
 }else{
  await expect(page.locator('.vh-nav').first()).toBeHidden();
  await expect(page.locator('.vh-nav-right')).toBeHidden();
  const menu=page.getByRole('button',{name:'Menu'});
  await expect(menu).toBeVisible();
  await menu.click();
  const mobileNav=page.locator('#mobile-primary-navigation');
  await expect(mobileNav).toBeVisible();
  for(const label of primary) await expect(mobileNav.getByRole('link',{name:new RegExp(label)})).toBeVisible();
  await page.getByRole('button',{name:'Close'}).click();
  await expect(mobileNav).toHaveCount(0);
 }

 if(route.path==='/'){
  await expect(heading).toContainText('An intelligence must know when the grounds for its decisions have changed.');
  await expect(page.locator('.vh-re-grid article')).toHaveCount(2);
  await expect(page.locator('.vh-home-image img')).toHaveAttribute('src','/artwork/decision-validity-plate.svg');
 }
 if(route.path==='/research'){
  await expect(heading).toContainText('What would it take for an intelligence to know when it is wrong?');
  await expect(page.locator('.ve-publication')).toHaveCount(3);
  await expect(page.locator('.ve-publication-list .ve-publication')).toHaveCount(3);
  await expect(page.locator('.ve-publication-art img').first()).toHaveAttribute('src','/artwork/decision-validity-plate.svg');
  await expect(page.locator('main input, main [type="search"]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('Search the papers');
 }
 if(route.path.startsWith('/research/')&&route.path!=='/research'){
  await expect(page.locator('.rp-header h1')).toBeVisible();
  await expect(page.locator('.research-feature-scene, .ar-article-image').first()).toBeVisible();
  await expect(page.locator('.research-feature-scene img, .ar-article-image img').first()).toBeVisible();
  await expect(page.locator('.rp-reading-layout, .rp-body').first()).toBeVisible();
  if(['/research/decision-validity','/research/exp-002','/research/exp-004','/research/evidence-bound-decisions','/research/correlated-evidence'].includes(route.path)) await expect(page.locator('.rp-toc')).toBeVisible();
 }
 if(route.path==='/'||route.path==='/research'||route.path==='/company'||route.path==='/systems'){
  await page.evaluate(()=>scrollTo(0,120));
  await expect.poll(()=>header.getAttribute('class')).toContain('is-compact');
  await page.evaluate(()=>scrollTo(0,0));
 }
 if((route.path==='/'||route.path==='/research'||route.path==='/company'||route.path==='/systems')&&(width===1440||width===390))
  await page.screenshot({path:'artifacts/'+route.name+'-'+width+'.png',fullPage:false,animations:'disabled'});
});

test('navigation theme switch changes the full palette and persists the choice',async({page})=>{
 await page.goto(baseURL,{waitUntil:'domcontentloaded'});
 const root=page.locator('html');
 const before=await root.getAttribute('data-theme');
 const switcher=page.locator('.vh-theme-switch');
 await expect(switcher).toBeVisible();
 await switcher.click();
 const after=await root.getAttribute('data-theme');
 expect(after).toBe(before==='dark'?'light':'dark');
 const nav=page.locator('.vh-header');
 const navText=await nav.locator('.vh-nav a').first().evaluate(el=>getComputedStyle(el).color);
 const pageText=await page.locator('main h1').first().evaluate(el=>getComputedStyle(el).color);
 const pageBackground=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
 expect(navText).not.toBe('rgba(0, 0, 0, 0)');
 expect(pageText).not.toBe('rgba(0, 0, 0, 0)');
 expect(pageBackground).not.toBe('rgba(0, 0, 0, 0)');
 await page.reload({waitUntil:'domcontentloaded'});
 await expect(root).toHaveAttribute('data-theme',after);
});
