import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('..',import.meta.url).pathname;
const read=p=>readFileSync(join(root,p),'utf8');

test('homepage presents an early intelligence-system effort without claiming achieved generality',()=>{
 const home=read('src/AnthropicStyleHome.tsx');
 assert.ok(home.includes('INDEPENDENT RESEARCH &amp; ENGINEERING'));
 assert.ok(home.includes('That is an objective, not a description of the current software.'));
 assert.ok(home.includes('The present work is foundational'));
 assert.ok(!home.includes('Claims should be traceable to work.'));
 assert.ok(!home.includes('Vishn studies the mechanisms'));
});

test('navigation preserves the translucent centered identity and contracts on scroll',()=>{
 const header=read('src/components/SiteHeader.tsx'),css=read('src/styles/institutional-v2.css');
 assert.ok(header.includes('v2-header')&&header.includes('v2-brand'));
 assert.ok(header.includes('/vishn-mark.svg')&&header.includes('is-compact'));
 assert.ok(css.includes('.v2-header.is-compact'));
 assert.ok(css.includes('.v2-brand img'));
});

test('public copy distinguishes ambition from demonstrated capability',()=>{
 const home=read('src/AnthropicStyleHome.tsx'),systems=read('src/ProductExperiencePage.tsx'),company=read('src/CompanyPage.tsx');
 assert.ok(home.includes('objective, not a description'));
 assert.ok(home.includes('no persisted, independently verified research executions'));
 assert.ok(systems.includes('not yet a production intelligence service'));
 assert.ok(systems.includes('continuous self-improvement'));
 assert.ok(company.includes('current foundation is early'));
});

test('footer and company page do not publish personal contact coordinates',()=>{
 const footer=read('src/components/SiteFooter.tsx'),company=read('src/CompanyPage.tsx');
 assert.ok(footer.includes('https://github.com/Vishn-AI/research'));
 assert.ok(company.includes('https://github.com/Vishn-AI/research/issues'));
 assert.ok(!footer.includes('mailto:')&&!company.includes('mailto:'));
 assert.ok(!footer.includes('dhairytopia@gmail.com')&&!company.includes('dhairytopia@gmail.com'));
});
