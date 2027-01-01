import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('Vishn wordmark resolves to the supplied mark and compacts on scroll',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/vishn-institution.css');
 assert.ok(header.includes('Vishn'));
 assert.ok(header.includes('/vishn-mark.svg'));
 assert.ok(header.includes('is-compact'));
 assert.ok(css.includes('.vishn-header.is-compact'));
 assert.ok(css.includes('backdrop-filter:blur(18px)'));
});

test('browser tab uses the supplied emblem image',()=>{
 const html=read('index.html');
 assert.ok(html.includes('<link rel="icon" type="image/webp" href="/vishn-logo.webp" />'));
 assert.ok(html.includes('<link rel="apple-touch-icon" href="/vishn-logo.webp" />'));
});

test('primary navigation contains four sections around a centered identity',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/home-rebuild.css');
 const nav=[...header.matchAll(/label: '([^']+)'/g)].map(x=>x[1]);
 assert.deepEqual(nav,['Research','Systems','Policy','Company']);
 assert.ok(header.includes('vishn-brand-centred'));
 assert.ok(css.includes('grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)'));
 assert.ok(css.includes('left:50%'));
});

test('systems page marks unfinished capabilities as unfinished',()=>{
 const systems=read('src/PublicPages.tsx');
 assert.ok(systems.includes('Persistent state'));
 assert.ok(systems.includes('Research execution'));
 assert.ok(systems.includes('Evidence and memory'));
 assert.ok(systems.includes('Verification and control'));
 assert.ok(systems.includes('The implementation remains incomplete.'));
 assert.ok(systems.includes('The implementation remains incomplete'));
});

test('footer routes correspondence through public channels',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 assert.ok(footer.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(footer.includes('https://github.com/Vishn-AI/VishnAI/issues'));
 assert.ok(footer.includes('src="/vishn-mark.svg"'));
 assert.ok(footer.includes('Research correspondence'));
});
