// Turns a page copied from your own browser into a test fixture, for sites
// that block the automated browser (COS answers it with "Access Denied").
//
// In Chrome, on the product page: open the Console (⌥⌘J) and run
//   copy(document.documentElement.outerHTML)
// then:
//   pbpaste > /tmp/page.html
//   npm run fixture:html -- <name> /tmp/page.html <url>
//
// Strips the page the same way scripts/save-fixture.mjs does.
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { parseHTML } from 'linkedom';

const [name, file, url] = process.argv.slice(2);
if (!name || !file || !url) {
  console.error('usage: npm run fixture:html -- <name> <saved.html> <url>');
  process.exit(1);
}
const html = readFileSync(file, 'utf8');
if (!/^\s*<(!doctype|html)/i.test(html)) {
  console.error(`${file} doesn't start with <html>: is the page still on the clipboard?`);
  process.exit(1);
}
const { document } = parseHTML(html);
const keepScript = (s) =>
  /ld\+json|application\/json/.test(s.getAttribute('type') ?? '') || s.id === '__NEXT_DATA__' ||
  (!s.getAttribute('src') && /percent/i.test(s.textContent) && /material|fib(er|re)|composition/i.test(s.textContent));
for (const s of [...document.querySelectorAll('script')]) if (!keepScript(s)) s.remove();
for (const n of [...document.querySelectorAll('style, link[rel="stylesheet"], link[rel="preload"], svg, img, picture, video, iframe, noscript')]) n.remove();
for (const el of [...document.querySelectorAll('*')]) { el.removeAttribute('style'); el.removeAttribute('srcset'); }

const title = (document.title ?? '').replace(/--/g, '-');
const header = `<!-- fixture: ${name}\n     url: ${url}\n     saved: ${new Date().toISOString().slice(0, 10)}, copied from a browser, title: ${title} -->\n`;
const out = gzipSync(header + '<!doctype html>\n' + document.documentElement.outerHTML, { level: 9 });
writeFileSync(`test/fixtures/${name}.html.gz`, out);
console.log(`saved ${name} (${Math.round(out.length / 1024)} KB gzipped)`);
