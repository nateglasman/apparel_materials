// Builds the extension and zips dist/ for upload to the Chrome Web Store:
// release/blend-check-<version>.zip (version from static/manifest.json).
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';

const { version, name } = JSON.parse(readFileSync('static/manifest.json', 'utf8'));
if (/dev/i.test(name)) throw new Error(`manifest name is "${name}": remove "(dev)" before packaging`);
execFileSync('node', ['scripts/build.mjs'], { stdio: 'inherit' });
mkdirSync('release', { recursive: true });
const zip = `release/blend-check-${version}.zip`;
rmSync(zip, { force: true });
// -X: no extra file attributes; run inside dist/ so manifest.json sits at the zip's root.
execFileSync('zip', ['-r', '-X', `../${zip}`, '.', '-x', '.DS_Store'], { cwd: 'dist', stdio: 'inherit' });
console.log(`\n${zip} is ready to upload.`);
