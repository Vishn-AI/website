import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('V/SHN title resolves to the supplied mark on scroll',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/vishn-editorial-2027.css');
 assert.ok(header.includes('V/SHN')&&header.includes('vh-brand-word')&&header.includes('vh-brand-logo'));
 assert.ok(header.includes('/vishn-mark.svg')&&header.includes('is-compact'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-word'));
 assert.ok(css.includes('.vh-header.is-compact .vh-brand-logo'));
 assert.ok(css.includes('backdrop-filter:blur(20px)'));
});

test('browser tab uses the supplied dark emblem on ivory',()=>{
 const html=read('index.html');
 assert.ok(html.includes('<link rel="icon" type="image/webp" href="/vishn-logo.webp" />'));
 assert.ok(html.includes('<link rel="apple-touch-icon" href="/vishn-logo.webp" />'));
});

test('primary navigation contains only the four requested sections',()=>{
 const header=read('src/components/SiteHeader.tsx');
 const nav=header.slice(header.indexOf('const navigation'),header.indexOf('];'));
 assert.deepEqual([...nav.matchAll(/label: '([^']+)'/g)].map(x=>x[1]),['Research','Policy','Company','Systems']);
});

test('systems page does not present an unbuilt general intelligence as complete',()=>{
 const systems=read('src/PublicPages.tsx');
 assert.ok(systems.includes('Persistent execution'));
 assert.ok(systems.includes('Research infrastructure'));
 assert.ok(systems.includes('Evidence and memory'));
 assert.ok(systems.includes('Verification and control'));
 assert.ok(systems.includes('not yet an independently capable or self-improving general intelligence'));
});

test('footer contact marks point to GitHub, Discord and email',()=>{
 const footer=read('src/components/SiteFooter.tsx');
 assert.ok(footer.includes('https://github.com/Vishn-AI/VishnAI'));
 assert.ok(footer.includes('https://discord.gg/g2ZrucgvT'));
 assert.ok(footer.includes('mailto:dhairytopia@gmail.com'));
 assert.equal((footer.match(/<svg viewBox="0 0 24 24"/g)||[]).length,1);
 assert.equal((footer.match(/label: '(?:GitHub|Discord|Email)'/g)||[]).length,3);
 assert.ok(footer.includes('src="/vishn-mark.svg"'));
 assert.ok(!footer.includes('dhairytopia@gmail.com</a>'));
});
