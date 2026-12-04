// Loads a saved page from test/fixtures as a DOM document (via linkedom, a
// lightweight HTML parser), plus the URL it was saved from.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseHTML } from 'linkedom';

export function loadFixture(name: string): { document: Document; url: string } {
  const html = gunzipSync(readFileSync(new URL(`./fixtures/${name}.html.gz`, import.meta.url))).toString('utf8');
  const url = html.match(/^\s*url: (\S+)/m)?.[1];
  if (!url) throw new Error(`fixture ${name} has no url header`);
  return { document: parseHTML(html).document as unknown as Document, url };
}
