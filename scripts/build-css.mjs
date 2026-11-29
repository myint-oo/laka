// Expands laka.src.css into laka.css. `@P` means: this drawing's own row or tile is pointed at
// (a link, button, list row or anything with class `play`), the drawing itself is, or it is told to play (`.laka.go`).
// Usage (from anywhere): node scripts/build-css.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('..', import.meta.url));
export const P = ':is(:is(.play, a, button, li):hover, :is(.play, a, button):focus-visible, .laka:hover, .laka.go)';
/** @param {string} src */
export const build = (src) => `/* Generated from laka.src.css by scripts/build-css.mjs. Edit the source. */\n${src.replaceAll('@P ', P + ' ')}`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const out = build(readFileSync(dir + 'laka.src.css', 'utf8'));
	writeFileSync(dir + 'laka.css', out);
	console.log('laka.css', out.split('\n').length, 'lines');
}
