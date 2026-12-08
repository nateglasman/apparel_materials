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
 *
 * Design: "Night" (design/README.md). Few words, the verdict big. The
 * step-by-step working is logged to the page's console by inject.ts instead.
 */
import type { GradeResult } from '../grade/grade';
import type { PageReport } from '../pipeline';
import { SHORT_NAMES, shortName } from '../categorize/names';

const $ = (id: string) => document.getElementById(id)!;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: (Node | string)[]) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};

// Same values as popup.css. The badge can't read CSS variables.
const COLOUR: Record<string, string> = {
  A: '#4CC38A', B: '#A6CF6B', C: '#F0C64E', D: '#F29A4E', F: '#F0645A', '✓': '#4FC1D6', '?': '#8E9297', '–': '#8E9297',
};
const VAR: Record<string, string> = { A: '--A', B: '--B', C: '--C', D: '--D', F: '--F', '✓': '--ok', '?': '--none', '–': '--none' };
const RATING_COLOUR: Record<string, string> = { premium: 'var(--A)', standard: 'var(--B)', acceptable: 'var(--C)', red_flag: 'var(--F)' };
const LETTERS = 'ABCDF';
const money = (x: number) => '$' + x.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 });

/** The letter (or ✓ ?) on the toolbar icon for this tab, on the grade's colour. */
async function badge(tabId: number, grade: string) {
  await chrome.action.setBadgeText({ tabId, text: grade === '–' ? '' : grade });
  await chrome.action.setBadgeBackgroundColor({ tabId, color: COLOUR[grade] ?? COLOUR['?'] });
  // These colours are light, so dark text reads best on all of them.
  await chrome.action.setBadgeTextColor?.({ tabId, color: '#15171A' });
}

function verdict(letter: string, word: string, line: string, grade = '?') {
  document.documentElement.style.setProperty('--grade', `var(${VAR[grade] ?? '--none'})`);
  $('letter').textContent = letter;
  $('letter').hidden = !letter;
  $('word').textContent = word;
  $('line').textContent = line;
}

/** Pin position: each step spans 10 points of gap (A ≥ +15 … F < −15). */
function pinAt(g: GradeResult): number {
  const step = LETTERS.indexOf(g.grade);
  let x = g.gap != null ? (25 - Math.max(-25, Math.min(25, g.gap))) / 50 : (step + 0.5) / 5;
  // A cap (e.g. "mostly cheap fibers: at best C") can move the letter off its gap: keep the pin in the shown step.
  x = Math.max(step / 5 + 0.02, Math.min((step + 1) / 5 - 0.02, x));
  return Math.max(0.03, Math.min(0.97, x));
}

function render(r: PageReport) {
  const g = r.grade!;
  const onScale = LETTERS.includes(g.grade);
  const line = g.summary.replace(/\.$/, '');
  verdict(g.grade, g.word, g.gradedPart?.estimated ? line.replace(/^(\d)/, '~$1') : line, g.grade);

  $('scale').hidden = !onScale;
  if (onScale) $('pin').style.left = `${pinAt(g) * 100}%`;

  // Materials: one row each, biggest first. Cheap fibers in the warning colour.
  const part = g.gradedPart;
  const rating = new Map<string, string>();
  // A fiber partly over its limit keeps its main rating (24% nylon is "acceptable", not red).
  for (const l of g.fiberLines) if (!rating.has(l.fiber)) rating.set(l.fiber, l.rating);
  const rows = part
    ? Object.entries(part.fibers)
        .sort((a, b) => b[1] - a[1])
        .map(([fiber, pct]) => {
          const rt = rating.get(fiber);
          const fill = g.grade === '✓' ? 'var(--ok)' : rt ? RATING_COLOUR[rt] : 'var(--none)';
          const bar = el('span', { className: 'bar' }, el('i'));
          (bar.firstChild as HTMLElement).style.cssText = `width:${pct}%;background:${fill}`;
          return el('div', { className: `fiber${rt === 'red_flag' && g.grade !== '✓' ? ' bad' : rt ? '' : ' minor'}` },
            el('b', { textContent: `${part.estimated ? '~' : ''}${Math.round(pct)}%` }), el('span', { textContent: fiber }), bar);
        })
    : [];
  $('fibers').replaceChildren(...rows);

  const p = r.product?.price;
  $('foot').hidden = p?.price == null;
  if (p?.price != null) {
    const each = p.packSize && p.packSize > 1 ? ` · ${money(g.unitPrice ?? p.price / p.packSize)} each` : '';
    $('price').textContent = money(p.price) + each;
    const fp = g.fullPrice;
    $('sale').textContent = fp ? `Full price ${money(Math.round(fp.price))}: ${fp.grade === g.grade ? `still ${fp.grade}` : fp.grade}` : '';
  }

  $('fine').hidden = !onScale;
  $('note').hidden = !part?.estimated;
  $('note').textContent = part?.estimated ? 'Percentages not listed: estimated from the order.' : '';
}

// ---------- "Graded as ▾": fixing a wrong category ----------
//
// The choice is remembered per product page (origin + path, so colour and size
// changes keep it) in the extension's own localStorage. No permission needed.
// Only the last 200 choices are kept.

const STORE = 'blendcheck.chosen';
const pageKey = (url: string) => { const u = new URL(url); return u.origin + u.pathname; };
const loadChoices = (): [string, string][] => { try { return JSON.parse(localStorage.getItem(STORE) ?? '[]'); } catch { return []; } };
const remembered = (url: string) => loadChoices().find(([k]) => k === pageKey(url))?.[1] ?? null;
function remember(url: string, category: string | null) {
  const rest = loadChoices().filter(([k]) => k !== pageKey(url));
  localStorage.setItem(STORE, JSON.stringify((category ? [[pageKey(url), category], ...rest] : rest).slice(0, 200)));
}

const BACK = '__guess';

/** The menu under the verdict. Shown whenever it's a product page, even when we couldn't tell or skipped it. */
function kindMenu(r: PageReport, onPick: (category: string | null) => void) {
  const sel = $('kind') as HTMLSelectElement;
  const c = r.category;
  $('kindRow').hidden = !c;
  if (!c) return;
  const opts = SHORT_NAMES.map(([id, name]) => el('option', { value: id, textContent: name }));
  if (!c.category) opts.unshift(el('option', { value: '', textContent: 'Pick one', disabled: true }));
  if (c.matched === 'chosen by you') {
    const guess = shortName(c.guessed);
    opts.push(el('option', { value: BACK, textContent: guess ? `Back to our guess (${guess})` : 'Back to our guess' }));
  }
  sel.replaceChildren(...opts);
  sel.value = c.category ?? '';
  sel.onchange = () => onPick(sel.value === BACK ? null : sel.value);
}

// ---------- running the check ----------

async function check(tabId: number, url: string) {
  // Call the code put into the page (inject.js) and get the result back. `func`
  // is serialized and run in the page, so it can only use what's already there:
  // the global inject.js set, and the JSON-able `args`.
  const [injection] = await chrome.scripting.executeScript({
    target: { tabId },
    func: (chosen: string | null) => globalThis.__apparelMaterials?.run(chosen),
    args: [remembered(url)],
  });
  const report = injection?.result as PageReport | undefined;
  if (!report) throw new Error('No result from the page');
  if (!report.grade) {
    await badge(tabId, '–');
    verdict('', 'Not a product page', 'Open a single product and click again.');
    return;
  }
  await badge(tabId, report.grade.grade);
  render(report);
  kindMenu(report, (category) => {
    remember(url, category);
    void check(tabId, url).catch(showError);
  });
}

function showError(err: unknown) {
  // Typical causes: a PDF or a browser error page, or a site that blocks script injection.
  verdict('', "Couldn't read this page", String(err instanceof Error ? err.message : err));
}

async function main() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url || !/^https?:/.test(tab.url)) {
    // Chrome blocks extensions from chrome:// pages, the Web Store, and other extensions' pages.
    verdict('', "Can't check this page", 'Open a product page and click again.');
    return;
  }
  try {
    // Put our code into the page (see src/content/inject.ts), then run it.
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['inject.js'] });
    await check(tab.id, tab.url);
  } catch (err) {
    showError(err);
  }
}

void main();
