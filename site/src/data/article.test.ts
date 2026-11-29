import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { chapters, articleChapters } from './article';
import { chapterSections } from './chapter-sections';
import { publishedChapter } from './article-source.mjs';

describe('published article navigation and models', () => {
  it('keeps the chapter addresses from the November 2026 migration', () => {
    const original = [
      '01-the-new-engineering-paradigm',
      '02-introducing-the-engineering-challenge',
      '03-planning-under-uncertainty',
      '04-engineering-knowledge-as-code',
      '05-learning-through-models-and-prototypes',
      '06-engineering-data-from-measurements-to-decisions',
      '07-spec-driven-development-without-waterfall',
      '08-directing-ai-engineering-agents',
      '09-engineering-in-small-reviewable-increments',
      '10-from-models-to-an-integrated-product',
      '11-verification-validation-and-engineering-evidence',
      '12-governance-and-engineering-authority',
      '13-continuously-integrated-engineering',
      '14-from-engineering-intent-to-continuous-integration',
    ];
    expect(chapters.map(chapter => chapter.slug)).toEqual(expect.arrayContaining(original));
  });

  it('keeps the executable markers in their published chapters', () => {
    const slots: Record<string, string[]> = {
      '01': ['investment-feedback'],
      '02': ['intersection-structure', 'arrival-patterns'],
      '04': ['intersection-structure', 'change-impact-figure'],
      '05': ['engineering-loop', 'initiative-before', 'intersection-model', 'initiative-after'],
      '06': ['two-cycle-experiment'],
      '09': ['digital-thread'],
      '11': ['integrated-change'],
      '13': ['release-readiness'],
      '14': ['engineering-capability-flow', 'evidence-handoffs'],
    };
    for (const chapter of chapters) {
      const source = readFileSync(new URL('../../../content/chapters/' + chapter.filename, import.meta.url), 'utf8');
      const activities = slots[chapter.number] ?? [];
      const found = chapterSections(source, activities).filter(s => s.kind === 'activity');
      expect(found.map(s => s.content)).toEqual(activities);
    }
  });

  it('rejects missing, repeated or unregistered model views', () => {
    const mark = '<!-- interactive: intersection-model -->';
    expect(() => chapterSections('prose', ['intersection-model'])).toThrow(/Missing/);
    expect(() => chapterSections(mark + mark, ['intersection-model'])).toThrow(/repeated/);
    expect(() => chapterSections(mark, [])).toThrow(/Unexpected/);
  });

  it('reads publication state and keeps slug independent of title or filename', () => {
    const source = '---\npublication: published\nid: fixture\ntitle: New title\npart: I — Example\nchapter: 1\nslug: stable-address\n---\n';
    expect(articleChapters({ 'renamed.md': source }, '/base/')[0].url).toBe('/base/learn/v3/stable-address/');
    expect(publishedChapter(source.replace('published', 'unpublished'), 'draft.md')).toBeUndefined();
    for (const field of ['id', 'chapter', 'slug']) {
      const next = source.replace('id: fixture', 'id: second').replace('chapter: 1', 'chapter: 2').replace('slug: stable-address', 'slug: second');
      const key = new RegExp('^' + field + ': .+$', 'm');
      const duplicate = next.replace(key, source.match(key)![0]);
      expect(() => articleChapters({ 'one.md': source, 'two.md': duplicate }, '/')).toThrow('Duplicate published chapter ' + field);
    }
  });
});
