import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { root, checkout } from './delivery-environment.mjs';
import { publishedChapter } from '../site/src/data/article-source.mjs';

const chapterDirectory = path.join(root, 'content/chapters');
const chapterSlugs = readdirSync(chapterDirectory).filter(file => file.endsWith('.md')).flatMap(filename => {
  const source = readFileSync(path.join(chapterDirectory, filename), 'utf8');
  const chapter = publishedChapter(source, filename);
  return chapter ? [chapter.slug] : [];
});
const state = checkout();
writeFileSync(path.join(root, 'dist/build-information.json'), JSON.stringify({
  schema_version: 1, source_commit: state.dirty ? null : state.revision, built_at: new Date().toISOString(),
  chapter_slugs: chapterSlugs,
}, null, 2) + '\n');
console.log(`Build revision: ${state.dirty ? 'working-tree preview' : state.revision}`);
