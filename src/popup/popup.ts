/**
 * The popup: the small window that opens when the user clicks the toolbar icon.
 *
 * MV3 note: opening the popup counts as "invoking" the extension, so Chrome
 * grants the `activeTab` permission for the current tab until it navigates
 * away. That's what lets us read tab.url and inject a script without asking for
 * access to every site at install time.
 *
 * The popup is a normal web page (popup.html) that lives only while it's open.
 * It closes, and this script stops, as soon as the user clicks elsewhere.
 * Layout follows research/rubric.md, "Display".
 */
import { letterFor, type GradeResult, type Letter } from '../grade/grade';
import type { PageReport } from '../pipeline';

const $ = (id: string) => document.getElementById(id)!;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: (Node | string)[]) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};

const LETTERS: Letter[] = ['A', 'B', 'C', 'D', 'F'];
const SHORT: Record<Letter, string> = { A: 'Great', B: 'Good', C: 'Fair', D: 'Poor', F: 'Overpriced' };
const COLOUR: Record<string, string> = { A: '#1B7F3B', B: '#7CB342', C: '#F2C200', D: '#EF7D1A', F: '#D7361F', '✓': '#178A8A', '?': '#8A8A8E', '–': '#8A8A8E' };
const DARK_TEXT = new Set(['B', 'C']);
const TIER: Record<string, string> = { mass: 'mass-market', mid: 'mid-range', premium: 'premium', luxury: 'luxury' };
const money = (x: number) => '$' + x.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 });

function message(title: string, detail = '') {
  $('message').replaceChildren(el('strong', { textContent: title }), detail);
  $('message').hidden = false;
  $('result').hidden = true;
}

/** The letter (or ✓ ?) on the toolbar icon for this tab, on the grade's colour. */
async function badge(tabId: number, grade: string) {
  await chrome.action.setBadgeText({ tabId, text: grade === '–' ? '' : grade });
  await chrome.action.setBadgeBackgroundColor({ tabId, color: COLOUR[grade] ?? '#8A8A8E' });
  await chrome.action.setBadgeTextColor?.({ tabId, color: DARK_TEXT.has(grade) ? '#1d1d1f' : '#ffffff' });
}

function scale(g: GradeResult) {
  const letter = g.grade as Letter;
  const steps = LETTERS.map((l) =>
    el('div', { className: `step ${l}${l === letter ? ' on' : ''}`, title: SHORT[l] }, l, ...(l === letter ? [] : [el('small', { textContent: SHORT[l] })])),
  );
  // Marker at the exact gap: each step spans 10 points (A ≥ +15 … F < −15).
  // If a cap moved the letter, put it in the middle of the shown step instead.
  let x: number;
  if (g.gap != null && letterFor(g.gap) === letter) x = (25 - Math.max(-25, Math.min(25, g.gap))) / 50;
  else x = (LETTERS.indexOf(letter) + 0.5) / 5;
  x = Math.max(0.04, Math.min(0.96, x)); // keep it under the bar
  const marker = el('div', { className: 'marker', textContent: '▲' });
  marker.style.left = `${x * 100}%`;
  $('scale').replaceChildren(...steps, marker);
  $('scale').setAttribute('aria-label', `Grade ${letter}: ${g.word}`);
  $('scale').hidden = false;
  $('chip').hidden = true;
}

function chip(g: GradeResult) {
  $('chip').className = `chip ${g.grade === '✓' ? 'ok' : 'none'}`;
  $('chip').textContent = `${g.grade} ${g.word}`;
  $('chip').hidden = false;
  $('scale').hidden = true;
}

function render(r: PageReport) {
  const g = r.grade!;
  const onScale = LETTERS.includes(g.grade as Letter);
  if (onScale) scale(g);
  else chip(g);

  $('headline').replaceChildren(el('b', { textContent: `${g.word}. ` }), g.summary.endsWith('.') ? g.summary : `${g.summary}.`);

  const reasons = g.reasons.filter((x) => Math.abs(x.impact) >= 1 || x.text.startsWith('Only ')).slice(0, 3);
  $('reasons').replaceChildren(
    ...reasons.map((x) => el('li', { className: x.impact > 0 ? 'up' : x.impact < 0 ? 'down' : 'flat', textContent: x.text })),
  );

  // Facts: category, materials, price.
  const facts: [string, Node | string][] = [];
  if (r.category?.category) facts.push(['Type', r.category.category.replace(/_/g, ' ')]);
  const part = g.gradedPart;
  if (part) {
    // A fiber over its limit has two lines (within, excess): show the first rating, and say it's over.
    const ratings = new Map<string, string>();
    for (const l of g.fiberLines) {
      if (!ratings.has(l.fiber)) ratings.set(l.fiber, l.rating);
      else if (l.note?.startsWith('over')) ratings.set(l.fiber, `${ratings.get(l.fiber)}|${l.note}`);
    }
    const rows = Object.entries(part.fibers)
      .sort((a, b) => b[1] - a[1])
      .map(([f, pct]) => {
        const rating = ratings.get(f);
        return el('div', {}, `${part.estimated ? '~' : ''}${pct}% ${f}`, ...(rating
          ? [el('span', { className: `dot ${rating.split('|')[0]}` }), el('span', { className: 'rating', textContent: rating.replace('_', ' ').replace('|', ', ') })]
          : [el('span', { className: 'rating', textContent: '  (small amount, ignored)' })]));
      });
    facts.push([part.label ? part.label[0].toUpperCase() + part.label.slice(1) : 'Materials', el('div', {}, ...rows)]);
  }
  const p = r.product?.price;
  if (p?.price != null) {
    const pack = p.packSize && p.packSize > 1 ? ` (${money(g.unitPrice ?? p.price / p.packSize)} each, ${p.packSize}-pack)` : '';
    facts.push(['Price', `${money(p.price)}${pack}${g.tier ? ` · ${TIER[g.tier]}` : ''}`]);
    if (g.fullPrice) facts.push(['Full price', `${money(g.fullPrice.price)} → ${g.fullPrice.grade} (${SHORT[g.fullPrice.grade]})`]);
  }
  $('facts').replaceChildren(...facts.flatMap(([k, v]) => [el('dt', { textContent: k }), el('dd', {}, v)]));

  const caveats: string[] = [...g.caps];
  if (part?.estimated) caveats.push('The page lists fibers without percentages, so the shares are estimated.');
  else if (g.confidence !== 'high' && onScale) caveats.push('Some details were unclear: treat this as a rough guide.');
  $('caveat').textContent = caveats.join(' ');

  // Working, for debugging and for the curious.
  const main = r.product?.main;
  $('debug').textContent = [
    `title: ${r.product?.title}`,
    `category: ${r.category?.category} (${r.category?.confidence}, matched "${r.category?.matched}")`,
    `price: ${p?.price} via ${p?.source}${p?.originalPrice ? `, original ${p.originalPrice}` : ''}${p?.notes.length ? ' — ' + p.notes.join('; ') : ''}`,
    main ? `composition found in ${main.source}: "${main.snippet}"` : 'composition: none found',
    ...g.lines,
    `page: ${r.detection.reason} (${r.detection.confidence})`,
  ].join('\n');
  $('debug-box').hidden = false;

  $('message').hidden = true;
  $('result').hidden = false;
}

async function main() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url || !/^https?:/.test(tab.url)) {
    // Chrome blocks extensions from chrome:// pages, the Web Store, and other
    // extensions' pages, so there is nothing to inspect there.
    message("Can't check this page", 'Open a product page in a normal tab and click the icon again.');
    return;
  }
  try {
    // 1. Put our code into the page (see src/content/inject.ts).
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['inject.js'] });
    // 2. Call it and get the result back. `func` is serialized and run in the
    //    page, so it can only use what's already there: the global set in step 1.
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => globalThis.__apparelMaterials?.run(),
    });
    const report = injection?.result as PageReport | undefined;
    if (!report) throw new Error('No result from the page');
    if (!report.grade) {
      await badge(tab.id, '');
      message('Not a product page', 'Open a single product (not a search or category page) and click again.');
      return;
    }
    await badge(tab.id, report.grade.grade);
    render(report);
  } catch (err) {
    // Typical causes: a PDF or a browser error page, or a site that blocks script injection.
    message("Couldn't read this page", String(err instanceof Error ? err.message : err));
  }
}

void main();
