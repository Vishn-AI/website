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
 assert.ok(css.includes('rgba(250,249,245,.25)')&&css.includes('blur(24px)'));
});
test('primary navigation contains only the four requested sections',()=>{
 const header=read('src/components/SiteHeader.tsx');const nav=header.slice(header.indexOf('const navigation'),header.indexOf('];'));
 assert.deepEqual([...nav.matchAll(/label: '([^']+)'/g)].map(x=>x[1]),['Research','Intelligence','Safety','Company','Product']);
});
test('systems page does not present a disconnected product as an autonomous operator',()=>{
 const systems=read('src/SystemsPage.tsx');
 assert.ok(systems.includes('not a general-purpose autonomous researcher'));assert.ok(systems.includes('not yet a self-improving neural intelligence'));
 assert.ok(systems.includes('an autonomous company operator'));assert.ok(systems.includes('Those are longer-term objectives, not current capabilities.'));
});
test('footer email is a direct contact link',()=>{
 const footer=read('src/components/SiteFooter.tsx');assert.ok(footer.includes('mailto:dhairytopia@gmail.com'));assert.ok(!footer.includes('/contact#email'));
});
