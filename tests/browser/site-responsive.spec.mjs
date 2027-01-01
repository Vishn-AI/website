import {test,expect} from '@playwright/test';
const baseURL=process.env.BASE_URL||'https://vishn.pages.dev';
const release=process.env.RELEASE_ID||'local';
const viewports=[1440,768,390];
const routes=[
 {path:'/',name:'home',title:'Home / Vishn'},
 {path:'/systems',name:'systems',title:'Systems / Vishn'},
 {path:'/research',name:'research',title:'Research / Vishn'},
 {path:'/research/exp-002',name:'exp-002',title:'Evidence-bound decisions / Vishn'},
 {path:'/research/exp-003',name:'exp-003',title:'EXP-003 / Vishn'},
 {path:'/research/exp-004',name:'exp-004',title:'Correlated evidence / Vishn'},
 {path:'/research/exp-005',name:'exp-005',title:'Decision validity / Vishn'},
 {path:'/research/exp-006',name:'exp-006',title:'EXP-006 / Vishn'},
 {path:'/research/vishn-r001',name:'vishn-r001',title:'VISHN-R001 / Vishn'},
 {path:'/research/comp-001',name:'comp-001',title:'COMP-001 / Vishn'},
 {path:'/research/genesis-001',name:'genesis-001',title:'GENESIS-001 / Vishn'},
 {path:'/research/vsk-001',name:'vsk-001',title:'VSK-001 / Vishn'},
 {path:'/research/ced-001',name:'ced-001',title:'CED-001 / Vishn'},
 {path:'/research/evidence-gated-evolution',name:'evidence-gated-evolution',title:'Evidence-gated evolution / Vishn'},
 {path:'/research/general-intelligence',name:'general-intelligence',title:'General intelligence / Vishn'},
 {path:'/conjectures',name:'conjectures',title:'Conjectures / Vishn'},
 {path:'/company',name:'company',title:'Company / Vishn'},
 {path:'/policy',name:'policy',title:'Policy / Vishn'},
];
const primary=['Research','Policy','Company','Systems'];

test('browser favicon is the supplied emblem image',async({page,request})=>{
 const response=await request.get(new URL('/vishn-logo.webp',baseURL).toString());
 expect(response.status()).toBe(200);
 expect(response.headers()['content-type']).toContain('image/webp');
 await page.goto(baseURL,{waitUntil:'domcontentloaded'});
 await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href','/vishn-logo.webp');
});

for(const route of routes) for(const width of viewports) test(`${route.name} renders at ${width}px without overflow`,async({page})=>{
 await page.setViewportSize({width,height:1000});
 const url=new URL(route.path,baseURL);url.searchParams.set('release',release);
 const response=await page.goto(url.toString(),{waitUntil:'domcontentloaded'});
 expect(response?.status()).toBe(200);
 await expect(page).toHaveTitle(route.title);
 const heading=page.locator('main h1').first();
 await expect(heading).toBeVisible();
 expect((await heading.innerText()).trim().length).toBeGreaterThan(8);
 const visual=page.locator('main .vh-artwork-canvas, main img').first();
 await expect(visual).toBeVisible();
 const externalImages=await page.locator('main img').evaluateAll(images=>images.map(img=>img.getAttribute('src')).filter(src=>src&&src.startsWith('http')));
 expect(externalImages.every(src=>src.startsWith('https://images.unsplash.com/'))).toBe(true);
 const remoteImageNodes=await page.locator('main img').evaluateAll(images=>images.filter(img=>img.getAttribute('src')?.startsWith('https://')).map(img=>({alt:img.getAttribute('alt'),src:img.getAttribute('src')})));
 expect(remoteImageNodes.every(img=>Boolean(img.alt?.trim()))).toBe(true);

 if(route.path==='/'){
  await expect(page.locator('main h1')).toContainText('What does it take for a system to reason about a world that keeps changing?');
  await expect(page.locator('main')).toContainText('Vishn investigates how intelligent systems represent what they observe');
  await expect(page.locator('.home-area-card')).toHaveCount(4);
  await expect(page.locator('.vishn-study-card').first()).toContainText('EXP-005');
 }
 if(route.path==='/research'){
  await expect(page.locator('#publications')).toBeVisible();
  await expect(page.locator('.research-area-card')).toHaveCount(4);
  await expect(page.locator('.research-publication-card')).toHaveCount(12);
  await expect(page.locator('.research-publication-card').first()).toContainText('EXP-005');
  await expect(page.locator('.research-publication-card').last()).toContainText('VAI-GIR');
 }
 const dims=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
 expect(dims.document).toBeLessThanOrEqual(width);
 expect(dims.body).toBeLessThanOrEqual(width);
 const brand=page.locator('.vh-brand');
 await expect(brand).toBeVisible();
 await expect(brand.locator('.vh-brand-word')).toHaveText('V/SHN');
 await expect(brand.locator('.vh-brand-logo')).toHaveAttribute('src','/vishn-mark.svg');
 const social=page.locator('.vh-footer-social a');
 await expect(social).toHaveCount(3);
 await expect(page.locator('.vh-footer-main')).toBeVisible();
 await expect(social.nth(0)).toHaveAttribute('href','https://github.com/Vishn-AI/VishnAI');
 await expect(social.nth(1)).toHaveAttribute('href','https://discord.gg/g2ZrucgvT');
 await expect(social.nth(2)).toHaveAttribute('href','mailto:dhairytopia@gmail.com');
 if(width>700){
  const navLabels=[...(await page.locator('.vh-nav').first().locator('a').allTextContents()),...(await page.locator('.vh-nav-right a').allTextContents())];
  expect(navLabels).toEqual(primary);
 }else{
  const menu=page.getByRole('button',{name:'Menu'});
  await expect(menu).toBeVisible();
  await menu.click();
  const nav=page.locator('#mobile-primary-navigation');
  await expect(nav).toBeVisible();
  for(const label of primary) await expect(nav.getByRole('link',{name:new RegExp(label)})).toBeVisible();
  await page.getByRole('button',{name:'Close'}).click();
  await expect(nav).toHaveCount(0);
 }
 if(route.path==='/'||route.path==='/research'){
  await page.evaluate(()=>scrollTo(0,120));
  await expect.poll(()=>page.locator('.vh-header').getAttribute('class')).toContain('is-compact');
  await page.evaluate(()=>scrollTo(0,0));
 }
 if(['/','/research','/systems','/company','/policy'].includes(route.path)&&(width===1440||width===390))
  await page.screenshot({path:`artifacts/${route.name}-${width}.png`,fullPage:false,animations:'disabled'});
});
