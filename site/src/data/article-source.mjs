import { parse } from 'yaml';
import { z } from 'zod';

const word = z.string().trim().min(1);
const published = z.object({
  id: word,
  chapter: z.number().int().positive(),
  part: word,
  title: word,
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: word.optional(),
});

export function publishedChapter(source, filename) {
  const header = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!header) throw new Error(`Missing manuscript metadata in ${filename}`);
  const metadata = parse(header[1]);
  if (metadata?.publication === 'unpublished') return undefined;
  if (metadata?.publication !== 'published') throw new Error(`Unknown publication status in ${filename}`);
  const result = published.safeParse(metadata);
  if (!result.success) throw new Error(`Invalid metadata in ${filename}: ${result.error.message}`);
  return result.data;
}
