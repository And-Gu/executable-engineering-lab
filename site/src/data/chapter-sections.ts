export function chapterSections<View extends string>(html: string, views: Readonly<Record<View, unknown>>) {
  const seen = new Set<string>();
  // Astro escapes comments in code examples and preserves real manuscript markers.
  return html.split(/<!--\s*interactive:([\s\S]*?)-->/g).map((content, index) => {
    if (index % 2 === 0) return { kind: 'prose' as const, content };
    const name = content.trim();
    if (!Object.hasOwn(views, name)) throw new Error(`Unknown chapter activity: ${name}`);
    if (seen.has(name)) throw new Error(`Repeated chapter activity: ${name}`);
    seen.add(name);
    return { kind: 'activity' as const, content: name as View };
  });
}
