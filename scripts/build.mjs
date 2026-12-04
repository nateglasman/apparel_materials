// Bundles the TypeScript entry points into dist/ and copies the static files.
// Load dist/ in Chrome: chrome://extensions → Developer mode → Load unpacked.
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const watch = process.argv.includes('--watch');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('static', 'dist', { recursive: true });

const options = {
  entryPoints: { inject: 'src/content/inject.ts', popup: 'src/popup/popup.ts' },
  outdir: 'dist',
  bundle: true,
  // inject.js is run by chrome.scripting.executeScript, which needs a classic
  // script, so everything is bundled as a self-contained IIFE.
  format: 'iife',
  target: 'chrome120',
  sourcemap: watch ? 'inline' : false,
  logLevel: 'info',
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log('Watching for changes. Static files are copied once; restart after editing static/.');
} else {
  await esbuild.build(options);
}
