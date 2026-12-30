import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = path => readFileSync(join(root, path), 'utf8');

test('all published research records have dedicated routes and full-text pages', () => {
  const app = read('src/App.tsx');
  const articles = read('src/ResearchArticles.tsx');
  const index = read('src/ResearchPublicationIndex.tsx');
  for (const slug of ['exp-005', 'comp-001', 'r001', 'evidence-gated-evolution']) {
    assert.ok(app.includes('/research/' + slug), slug + ' route');
  }
  for (const phrase of [
    'Research question', 'Task definition', 'Baseline and metrics', 'Reproduction',
    'Temporal outcome verification under incomplete evidence',
    'Incorrect closure rate', 'False non-closure rate', 'independently implemented evaluator',
    'Falsifiable hypothesis', 'Evaluation protocol', 'Limitations and safeguards'
  ]) assert.ok(articles.includes(phrase), phrase);
  for (const slug of ['/research/comp-001', '/research/r001', '/research/evidence-gated-evolution', '/research/exp-005']) {
    assert.ok(index.includes(slug), slug + ' publication link');
  }
});

test('R001 public copy does not present unsupported benchmark results', () => {
  const home = read('src/AnthropicStyleHome.tsx');
  const articles = read('src/ResearchArticles.tsx');
  assert.ok(home.includes('2,500'));
  assert.ok(home.includes('No policy winner is claimed'));
  assert.ok(!home.includes('9,000'));
  assert.ok(!home.includes('100%'));
  assert.ok(articles.includes('No policy winner or confirmatory performance result is claimed'));
  assert.ok(articles.includes('computational cost units are an ordinal accounting convention'));
});

test('each publication has a dated, distinct page metadata record and static output route', () => {
  const app = read('src/App.tsx');
  const prerender = read('scripts/prerender-routes.mjs');
  for (const path of ['/research/exp-005', '/research/comp-001', '/research/r001', '/research/evidence-gated-evolution']) {
    assert.ok(app.includes("'" + path + "'"), path + ' client metadata');
    assert.ok(prerender.includes(path), path + ' prerender route');
  }
  for (const tag of ['og:title', 'og:description', 'og:image', 'twitter:card', 'article:published_time']) {
    assert.ok(prerender.includes(tag), tag);
  }
  assert.ok(prerender.includes('index.html'));
});

test('research illustrations are original and described accessibly', () => {
  for (const path of [
    'public/artwork/comp-001-composition.svg',
    'public/artwork/r001-evidence-timeline.svg',
    'public/artwork/evolution-gate.svg'
  ]) {
    const svg = read(path);
    assert.ok(svg.includes('<title'));
    assert.ok(svg.includes('<desc'));
    assert.ok(svg.includes('<svg'));
  }
  const articles = read('src/ResearchArticles.tsx');
  assert.ok(articles.includes('imageAlt'));
  assert.ok(articles.includes('figureCaption'));
});

test('publication discovery supports accessible search and category filtering', () => {
  const index = read('src/ResearchPublicationIndex.tsx');
  assert.ok(index.includes('aria-label="Filter publications by type"'));
  assert.ok(index.includes('aria-pressed={filter === value}'));
  assert.ok(index.includes('type="search"'));
  assert.ok(index.includes('aria-live="polite"'));
  assert.ok(index.includes('dateTime={item.date}'));
});
