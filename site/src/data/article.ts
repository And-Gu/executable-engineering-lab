import { publishedChapter } from './article-source.mjs';

const manuscripts = import.meta.glob<string>('../../../content/chapters/*.md', {
  query: '?raw', eager: true, import: 'default',
});

export function articleChapters(sources: Record<string, string>, base: string) {
  const entries = Object.entries(sources).flatMap(([path, source]) => {
    const filename = path.split('/').at(-1)!;
    const meta = publishedChapter(source, filename);
    if (!meta) return [];
    return [{
      ...meta, filename, number: String(meta.chapter).padStart(2, '0'),
      url: `${base}learn/v3/${meta.slug}/`,
    }];
  }).sort((a, b) => a.chapter - b.chapter);

  if (!entries.length) throw new Error('No published article chapters');
  for (const key of ['id', 'slug', 'chapter'] as const) {
    if (new Set(entries.map(entry => entry[key])).size !== entries.length) {
      throw new Error(`Duplicate published chapter ${key}`);
    }
  }
  return entries;
}

export const chapters = articleChapters(manuscripts, import.meta.env.BASE_URL);
export const parts: { title: string; chapters: typeof chapters }[] = [];
for (const chapter of chapters) {
  if (parts.at(-1)?.title !== chapter.part) parts.push({ title: chapter.part, chapters: [] });
  parts.at(-1)!.chapters.push(chapter);
}
