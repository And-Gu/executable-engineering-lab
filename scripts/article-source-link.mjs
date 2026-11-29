import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { checkout, root } from './delivery-environment.mjs';

let state;
let committed;
export function sourceLink(filename) {
  const local = process.env.ARTICLE_SOURCE_BASE_URL;
  const encoded = filename.split('/').map(encodeURIComponent).join('/');
  if (local) return new URL(encoded, local.endsWith('/') ? local : local + '/').href;
  state ??= checkout();
  const revision = state.revision;
  let source = filename;
  if (state.dirty) {
    committed ??= execFileSync('git', ['ls-tree', '-r', '--name-only', revision], { cwd: root, encoding: 'utf8' }).trim().split('\n');
    if (!committed.includes(filename)) {
      // A local move may precede the first commit at the new path. Only link
      // to an identifiable previous source. A preview server can show the draft.
      const name = path.basename(filename);
      const candidates = committed.filter(file => path.basename(file) === name);
      let matches = candidates;
      const segments = filename.split('/');
      for (let length = 2; matches.length > 1 && length <= segments.length; length++) {
        const suffix = segments.slice(-length).join('/');
        const moreSpecific = matches.filter(file => file === suffix || file.endsWith('/' + suffix));
        if (!moreSpecific.length) break;
        matches = moreSpecific;
      }
      if (matches.length !== 1) return undefined;
      source = matches[0];
    }
  }
  return 'https://github.com/And-Gu/executable-engineering-lab/blob/' + revision + '/' +
    source.split('/').map(encodeURIComponent).join('/');
}
