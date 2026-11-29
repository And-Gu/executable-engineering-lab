import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { sourceLink } from './article-source-link.mjs';
import { publishedChapter } from '../site/src/data/article-source.mjs';
const cardTypes = new Map([['Concept', 'concept'], ['Explore further', 'reading']]);
export default function v3Links() {
  return (tree, file) => {
    const name = String(file.path).replaceAll('\\', '/');
    const marker = '/content/chapters/';
    if (!name.includes(marker)) return;
    const root = name.slice(0, name.indexOf(marker));
    const unpublishedTargets = new Map();
    function showWorkingPath(node, relative) {
      node.type = 'emphasis';
      node.data = { ...node.data, hName: 'span' };
      node.children.push({ type: 'text', value: ' (working-copy source: ' + relative + ')' });
    }
    function visit(node) {
      if (node.type === 'table') {
        // The reading layout scrolls wide tables horizontally on narrow screens.
        node.data ??= {};
        node.data.hProperties = { ...node.data.hProperties, tabIndex: 0 };
      }
      if (node.type === 'blockquote') {
        const label = node.children[0]?.children;
        const title = label?.length === 1 && label[0].type === 'strong' && label[0].children[0]?.value;
        const cardType = cardTypes.get(title);
        if (cardType) {
          node.data = { ...node.data, hName: 'aside', hProperties: { className: ['learning-card', cardType], ariaLabel: title } };
        }
      }
      if ((node.type === 'link' || node.type === 'definition') && !/^(?:[a-z]+:|#|\/)/i.test(node.url)) {
        const [target, fragment] = node.url.split('#');
        const resolved = path.resolve(path.dirname(name), target);
        if (!existsSync(resolved)) throw new Error(`Missing chapter source link: ${node.url}`);
        const relative = path.relative(root, resolved).replaceAll('\\', '/');
        if (relative.startsWith('content/chapters/') && resolved.endsWith('.md')) {
          const chapter = publishedChapter(readFileSync(resolved, 'utf8'), relative);
          if (!chapter) throw new Error(`Link to an unpublished chapter: ${node.url}`);
          node.url = `/executable-engineering-lab/learn/v3/${chapter.slug}/`;
        } else {
          const url = sourceLink(relative);
          if (!url) {
            if (node.type === 'definition') unpublishedTargets.set(node.identifier, relative);
            else showWorkingPath(node, relative);
            return;
          }
          node.url = url;
        }
        if (fragment) node.url += '#' + fragment;
      }
      for (const child of node.children || []) visit(child);
    }
    visit(tree);
    if (unpublishedTargets.size) {
      function markReferences(node) {
        if (node.type === 'linkReference' && unpublishedTargets.has(node.identifier)) {
          showWorkingPath(node, unpublishedTargets.get(node.identifier));
        }
        for (const child of node.children || []) markReferences(child);
      }
      markReferences(tree);
    }
  };
}
