// Loads a saved page from test/fixtures as a DOM document (via linkedom, a
// lightweight HTML parser), plus the URL it was saved from and, for Shopify
// pages, the saved product feed.
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseHTML } from 'linkedom';
import type { ShopifyFeed } from '../src/extract/price';

const dir = new URL('./fixtures/', import.meta.url);

export function loadFixture(name: string): { document: Document; url: string; feed: ShopifyFeed | null } {
  const html = gunzipSync(readFileSync(new URL(`${name}.html.gz`, dir))).toString('utf8');
  const url = html.match(/^\s*url: (\S+)/m)?.[1];
  if (!url) throw new Error(`fixture ${name} has no url header`);
  const feedFile = new URL(`${name}.shopify.json`, dir);
  const feed = existsSync(feedFile) ? (JSON.parse(readFileSync(feedFile, 'utf8')) as ShopifyFeed) : null;
  return { document: parseHTML(html).document as unknown as Document, url, feed };
}
