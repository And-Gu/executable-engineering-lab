import { execFileSync, spawnSync } from 'node:child_process';
import { root } from './delivery-environment.mjs';

export function sourceLink(filename, directory = root) {
  const encoded = filename.split('/').map(encodeURIComponent).join('/');
  const local = process.env.ARTICLE_SOURCE_BASE_URL;
  if (local) return new URL(encoded, local.endsWith('/') ? local : local + '/').href;

  // Astro can bundle this module under a build directory. Source paths always
  // start at the repository root, including when Git was invoked below it.
  const [revision, top] = execFileSync('git', ['rev-parse', 'HEAD', '--show-toplevel'], {
    cwd: directory, encoding: 'utf8',
  }).trimEnd().split('\n');
  const options = { cwd: top, encoding: 'utf8' };
  const tracked = execFileSync('git', ['ls-tree', '--name-only', revision, '--', filename], options);
  if (!tracked.trim()) return undefined;
  const difference = spawnSync('git', ['diff', '--quiet', revision, '--', filename], options);
  if (difference.status === 1) return undefined;
  if (difference.status !== 0) throw difference.error ?? new Error(difference.stderr || 'Unable to compare source revisions');
  return 'https://github.com/And-Gu/executable-engineering-lab/blob/' + revision + '/' + encoded;
}
