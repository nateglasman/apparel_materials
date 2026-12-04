import fs from 'fs'; import { parseHTML } from 'linkedom'; import { createRequire } from 'module';
const { extractFromDocument } = createRequire(import.meta.url)('./extract.js');
const R = '/Users/nateglasman/Documents/Projects/apparel_materials/research';
const F = JSON.parse(fs.readFileSync(`${R}/data/fibers.json`)), C = JSON.parse(fs.readFileSync(`${R}/data/categories.json`));
const res = JSON.parse(fs.readFileSync('out/results.json'));
const parseComp = (s) => { if (!s) return null; const { document } = parseHTML(`<html><body><p>${s}</p></body></html>`); const x = extractFromDocument(document, '', F, C); return x.compositions; };
const key = (p) => p ? Object.entries(p).sort().map(([f, v]) => `${f}${Math.round(v)}`).join(',') : '';
const blocked = (r) => r.error || r.status >= 400 || /access denied|robot|captcha|forbidden/i.test(r.pageTitle || '');
const rows = [];
for (const u of res) {
  const row = { idx: u.idx, site: u.site, known: !!u.truth };
  for (const mode of ['rendered', 'raw']) {
    const r = u[mode]; const m = mode === 'rendered' ? 'r' : 'w';
    if (blocked(r)) { row[m] = 'BLOCKED ' + (r.status || r.error?.slice(0, 30)); continue; }
    const price = r.shopifyJs?.price ?? r.price;
    let pOk = '?', cOk = '?';
    if (u.truth) {
      pOk = u.truth.price == null ? 'n/a' : price != null && Math.abs(price - u.truth.price) < 0.6 ? 'ok' : `got ${price} want ${u.truth.price}`;
      const tc = parseComp(u.truth.composition);
      const want = tc?.length ? tc.map((c) => key(c.parts)) : [];
      const got = (r.compositions || []).map((c) => key(c.parts));
      if (!u.truth.composition || !want.length) cOk = r.composition ? `got ${key(r.composition.parts)} (truth: none)` : 'none/none';
      else cOk = r.composition && want.includes(key(r.composition.parts)) ? 'ok' : got.some((g) => want.includes(g)) ? 'found-not-chosen' : r.composition ? `WRONG ${key(r.composition.parts)} want ${want[0]}` : `MISSED want ${want[0]}`;
    }
    row[m] = { pdp: r.signals?.isPDP, price, cmp: r.shopifyJs?.compareAt ?? r.compareAt, src: r.priceSource, pOk, comp: r.composition ? key(r.composition.parts) : r.namesOnly ? 'names:' + r.namesOnly : null, cOk, cat: r.category, title: r.title?.slice(0, 50) };
  }
  rows.push(row);
}
fs.writeFileSync('out/scored.json', JSON.stringify(rows, null, 1));
const known = rows.filter((r) => r.known);
for (const m of ['r', 'w']) {
  const ok = (f) => known.filter((r) => typeof r[m] === 'object' && r[m][f] === 'ok').length;
  const bl = known.filter((r) => typeof r[m] === 'string').length;
  console.log(m === 'r' ? 'RENDERED' : 'RAW HTML', `known=${known.length} blocked=${bl} price ok=${ok('pOk')} comp ok=${ok('cOk')} pdp=${known.filter((r) => r[m]?.pdp).length}`);
}
console.log('\nKNOWN, rendered: failures');
for (const r of known) { const x = r.r; if (typeof x === 'string') { console.log(r.idx, r.site, x); continue; } if (x.pOk !== 'ok' || x.cOk !== 'ok') console.log(r.idx, r.site, '|', x.title, '| price:', x.pOk, '| comp:', x.cOk); }
console.log('\nNEW SITES, rendered');
for (const r of rows.filter((r) => !r.known)) { const x = r.r; if (typeof x === 'string') { console.log(r.idx, r.site, x); continue; } console.log(r.idx, r.site, '|', x.title, '|', x.price, x.cmp ?? '', '|', x.comp, '|', x.cat, '| raw:', typeof r.w === 'string' ? r.w : `${r.w.price}/${r.w.comp}`); }
