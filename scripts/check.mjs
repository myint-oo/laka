// Checks Laka: every drawing has a label and a drawing, every drawing is in exactly one group (except the mark),
// motion is only written for drawings that exist, and laka.css is built from the current laka.src.css. Usage (from anywhere): node scripts/check.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from './build-css.mjs';

const dir = fileURLToPath(new URL('..', import.meta.url));
/** @param {string} f */
const read = (f) => readFileSync(dir + f, 'utf8');

/** Drawing names, labels and drawings, read from icons.ts as text, so this runs in plain Node. */
export function drawings() {
	const src = read('icons.ts');
	return [...src.matchAll(/\n\t'?([a-z0-9-]+)'?: \{\s*label: '([^']*)',\s*svg: `([\s\S]*?)`\s*\}/g)].map((m) => ({ name: m[1], label: m[2], svg: m[3] }));
}

export function problems() {
	const out = [];
	const list = drawings();
	if (list.length === 0) out.push('icons.ts: no drawings found');
	const known = new Set(list.map((d) => d.name));
	for (const d of list) {
		if (!d.label.trim()) out.push(`${d.name}: no label`);
		if (!d.svg.includes('<')) out.push(`${d.name}: no drawing`);
	}
	const groups = read('categories.ts').split('CATEGORIES')[1] ?? '';
	const grouped = [...groups.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
	for (const d of list) {
		const n = grouped.filter((g) => g === d.name).length;
		if (d.name !== 'laka' && n === 0) out.push(`${d.name}: in no group (categories.ts)`);
		if (n > 1) out.push(`${d.name}: in ${n} groups (categories.ts)`);
	}
	for (const g of grouped) if (!known.has(g)) out.push(`categories.ts: "${g}" isn't a drawing`);
	const src = read('laka.src.css');
	for (const m of src.matchAll(/data-laka='([a-z0-9-]+)'/g)) if (!known.has(m[1])) out.push(`laka.src.css: motion for "${m[1]}", which isn't a drawing`);
	if (read('laka.css') !== build(src)) out.push('laka.css is out of date: run node scripts/build-css.mjs');
	return [...new Set(out)];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const p = problems();
	console.log(p.length ? p.join('\n') : `ok: ${drawings().length} drawings`);
	process.exit(p.length ? 1 : 0);
}
