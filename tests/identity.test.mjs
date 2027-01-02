import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('V/SHN identity and old deployment glass navigation are preserved',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/preserved-navigation.css');
 assert.ok(header.includes('V/SHN'));
 assert.ok(header.includes('/vishn-mark.svg'));
 assert.ok(header.includes('is-compact'));
 assert.ok(css.includes('.vh-header.site-header.is-compact'));
 assert.ok(css.includes('left:50%!important'));
 assert.ok(css.includes('top:16px!important'));
 assert.ok(css.includes('background:#faf9f540!important'));
 assert.ok(css.includes('backdrop-filter:blur(24px) saturate(125%)!important'));
 assert.ok(css.includes('grid-template-columns:1fr 1fr!important'));
 assert.ok(header.includes('vh-menu-toggle'));
 assert.ok(header.includes('aria-controls="mobile-primary-navigation"'));
 assert.ok(header.includes('aria-expanded={menuOpen}'));
 assert.ok(header.includes('vh-mobile-nav'));
 assert.ok(css.includes('.vh-mobile-nav a'));
});

test('browser tab and social preview use the correct Vishn identity',()=>{
 const html=read('index.html');
 assert.ok(html.includes('<link rel="icon" type="image/webp" href="/vishn-logo.webp" />'));
 assert.ok(html.includes('<link rel="apple-touch-icon" href="/vishn-logo.webp" />'));
 assert.ok(html.includes('Syncopate:wght@400;700'));
});

test('primary navigation contains four sections around the centered identity',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/preserved-navigation.css');
 const nav=[...header.matchAll(/label: '([^']+)'/g)].map(x=>x[1]);
 assert.deepEqual(nav,['Research','Policy','Company','Systems']);
 assert.ok(header.includes('className="vh-brand"'));
 assert.ok(css.includes('grid-template-columns:1fr 1fr!important'));
 assert.ok(css.includes('.vh-brand-word'));
 assert.ok(css.includes('.vh-brand-logo'));
 assert.ok(header.includes('aria-controls="mobile-primary-navigation"'));
 assert.ok(header.includes('aria-expanded={menuOpen}'));
});
test('systems page explains the four engineering foundations',()=>{
 const systems=read('src/EditorialPages2027.tsx');
 for(const label of ['Persistent state','Research execution','Evidence and memory','Verification and control']) assert.ok(systems.includes(label),label);
});

test('footer routes correspondence through public channels',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 assert.ok(footer.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(footer.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(footer.includes("label: 'Email'"));
 assert.ok(footer.includes("href: '/contact'"));
 assert.ok(footer.includes('src="/vishn-mark.svg"'));
 assert.ok(!footer.includes('THE WORK'));
});
