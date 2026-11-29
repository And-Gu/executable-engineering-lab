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

  it('takes model views from the manuscript when a view moves between chapters', () => {
    const views = { 'intersection-model': true, 'digital-thread': true };
    const model = '<!-- interactive: intersection-model -->';
    const thread = '<!-- interactive: digital-thread -->';
    const placed = (html: string) => chapterSections(html, views)
      .filter(section => section.kind === 'activity').map(section => section.content);
    expect([placed(model), placed(thread)]).toEqual([['intersection-model'], ['digital-thread']]);
    expect([placed(''), placed(thread + model)]).toEqual([[], ['digital-thread', 'intersection-model']]);
  });

  it('rejects unknown and repeated views while keeping code examples as prose', () => {
    const views = { 'intersection-model': true };
    const mark = '<!-- interactive: intersection-model -->';
    expect(() => chapterSections(mark + mark, views)).toThrow(/Repeated/);
    for (const name of ['misspelled', 'intersection model', 'constructor']) {
      expect(() => chapterSections(`<!-- interactive: ${name} -->`, views)).toThrow(/Unknown/);
    }
    const example = '<code>&lt;!-- interactive: example --&gt;</code>';
    expect(chapterSections(example, views)).toEqual([{ kind: 'prose', content: example }]);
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
