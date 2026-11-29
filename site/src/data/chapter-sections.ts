export function chapterSections(html: string, activities: readonly string[]) {
  const missing = new Set(activities);
  // Astro has already resolved links and images. A standalone Markdown comment
  // survives compilation; the same text in a fenced example is HTML-escaped.
  const sections = html.split(/<!--\s*interactive:\s*([\w-]+)\s*-->/g).map((content, index) => {
    if (index % 2 === 0) return { kind: 'prose' as const, content };
    if (!missing.delete(content)) throw new Error(`Unexpected or repeated activity: ${content}`);
    return { kind: 'activity' as const, content };
  });
  if (missing.size) throw new Error(`Missing chapter activity: ${[...missing].join(', ')}`);
  return sections;
}
