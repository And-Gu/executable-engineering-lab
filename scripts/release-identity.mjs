import path from 'node:path';
import { root, json, requireRevision } from './delivery-environment.mjs';

export function assertManifest(manifest, expected) {
  if (!/^[a-f0-9]{40}$/.test(expected || '') || manifest?.schema_version !== 1 || manifest.source_commit !== expected || !Number.isFinite(Date.parse(manifest.built_at))) throw new Error('Missing, invalid or stale build revision. Build the clean expected commit before release verification.');
  return manifest;
}
export function localIdentity(expected, directory = root) {
  const revision = requireRevision(expected, directory);
  return assertManifest(json(path.join(directory, 'dist/build-information.json')), revision);
}

const retired = [
  '01-engineering-intent', '02-engineering-information-models', '03-digital-threads',
  '04-executable-models', '05-experimentation', '06-verification-evidence',
  '07-agentic-engineering', '08-engineering-context', '09-continuous-engineering',
  '10-governance-assurance', '11-engineering-knowledge', '12-integrated-environment',
  'v2/05-engineering-data',
].map(slug => 'learn/' + slug + '/');
const wrapUp = 'learn/v3/14-from-engineering-intent-to-continuous-integration/';
const redirects = new Map([
  ['learn/v2/01-new-engineering-paradigm/', 'learn/v3/01-the-new-engineering-paradigm/'],
  ['learn/v3/14-managing-engineering-knowledge-at-scale/', wrapUp],
  ['learn/v3/15-choosing-the-next-engineering-capability/', wrapUp],
]);

function links(html, absolute, base) {
  const found = [];
  for (const match of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), absolute);
    if (url.origin === base.origin && url.pathname.startsWith(base.pathname) && url.pathname.endsWith('/')) {
      found.push({ route: url.pathname.slice(base.pathname.length), fragment: decodeURIComponent(url.hash.slice(1)) });
    }
  }
  return found;
}

export async function verifyHosted(target, expected, record, fetcher = fetch) {
  const base = new URL(target);
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash || !base.pathname.endsWith('/')) throw new Error('Supply the public HTTPS base URL including its trailing slash.');
  async function get(route, status = 200) {
    const url = new URL(route, base);
    url.searchParams.set('verification', String(Date.now()));
    const response = await fetcher(url, { redirect: 'error', signal: AbortSignal.timeout(15000), cache: 'no-store' });
    record.requests.push({ url: url.href, status: response.status, checked_at: new Date().toISOString() });
    if (response.status !== status) throw new Error(`${url.pathname}: HTTP ${response.status}, expected ${status}`);
    return response;
  }

  record.before = assertManifest(await (await get('build-information.json')).json(), expected);
  const slugs = record.before.chapter_slugs;
  if (!Array.isArray(slugs) || !slugs.length || slugs.some(slug => typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) || new Set(slugs).size !== slugs.length) {
    throw new Error('Build manifest lacks a valid list of published chapter slugs.');
  }
  const chapters = slugs.map(slug => 'learn/v3/' + slug + '/');
  const companion = 'bonus/building-the-machine-that-builds-the-machine/';
  const routes = new Set(['', 'learn/', 'lab/', 'reference/', companion, ...chapters, ...redirects.values()]);
  const idsByRoute = new Map(), targets = [];
  for (const route of routes) {
    if (retired.includes(route) || redirects.has(route)) throw new Error(`Current navigation links to a retired page: ${route}`);
    const html = await (await get(route)).text();
    if (!/<html[\s>]/i.test(html) || !/<title>[^<]+<\/title>/i.test(html) || !html.includes(base.pathname)) throw new Error(`${route || '/'} did not return the expected site HTML/base path.`);
    idsByRoute.set(route, new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), m => m[1])));
    const outgoing = links(html, new URL(route, base), base);
    if (route === 'learn/') {
      const listed = new Set(outgoing.map(link => link.route).filter(path => path.startsWith('learn/v3/')));
      for (const chapter of chapters) if (!listed.has(chapter)) throw new Error(`Missing published chapter on Learn: ${chapter}`);
      for (const chapter of listed) if (!chapters.includes(chapter)) throw new Error(`Unexpected chapter on Learn: ${chapter}`);
    }
    for (const link of outgoing) {
      routes.add(link.route);
      if (link.fragment) targets.push(link);
    }
  }
  for (const { route, fragment } of targets) {
    if (!idsByRoute.get(route)?.has(fragment)) throw new Error(`Missing fragment ${route}#${fragment}`);
  }
  for (const route of retired) {
    const html = await (await get(route, 404)).text();
    if (!links(html, new URL(route, base), base).some(link => link.route === 'learn/')) throw new Error(`404 lacks a link to Learn: ${route}`);
  }
  for (const [old, current] of redirects) {
    const html = await (await get(old)).text();
    const refresh = html.match(/<meta\s+http-equiv="refresh"\s+content="0;\s*url=([^"]+)"/i)?.[1];
    if (!refresh || new URL(refresh, new URL(old, base)).href !== new URL(current, base).href) throw new Error(`Incorrect redirect: ${old}`);
  }
  record.after = assertManifest(await (await get('build-information.json')).json(), expected);
}
