#!/usr/bin/env node
// laka teach    adds a short note to this project's AI agent instructions, pointing at Laka's drawing guide,
//               so any agent working here draws new icons the Laka way.
// laka forget   takes that note out again.
// Nothing runs on install: you choose when your files change.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const START = '<!-- laka:start -->';
const END = '<!-- laka:end -->';

/**
 * The note written into an instructions file.
 * @param {string} guide the path to GUIDE.md from the project's root
 */
export function block(guide) {
	return `${START}
## Icons: Laka

This project uses Laka for its icons: hand-drawn, each built from parts that move the way the thing does.

- **Use one that already exists first.** Laka's \`names\` and \`CATEGORIES\` list them all. Pick by what the thing is, not what it's used for.
- **If none fits, draw one the Laka way.** Read \`${guide}\` before drawing or animating anything, and follow it exactly: 48 × 48 grid, one line width, only the \`f\` and \`k\` fills, no colours, named moving parts, motion that rests as drawn.
- Never set a colour, stroke width or style inside a drawing. Restyle with \`--laka-color\`, \`--laka-stroke\` and \`--laka-fill\`.
- Where Laka drawings sit together (a list, a grid, a row of tiles), don't mix in icons from another set.
${END}`;
}

/**
 * Adds the note to a file's text, or replaces the one already there.
 * @param {string} text
 * @param {string} guide
 */
export function teach(text, guide) {
	const b = block(guide);
	const a = text.indexOf(START);
	const z = text.indexOf(END);
	if (a !== -1 && z > a) return text.slice(0, a) + b + text.slice(z + END.length);
	if (!text.trim()) return b + '\n';
	return text.replace(/\n*$/, '\n\n') + b + '\n';
}

/**
 * Takes the note out, leaving the rest of the file as it was.
 * @param {string} text
 */
export function forget(text) {
	const a = text.indexOf(START);
	const z = text.indexOf(END);
	if (a === -1 || z < a) return text;
	const before = text.slice(0, a).replace(/\n*$/, '');
	const after = text.slice(z + END.length).replace(/^\n*/, '');
	if (!before) return after;
	return before + '\n' + (after ? '\n' + after : '');
}

/** Instruction files different agents read. Every one that exists gets the note; if none does, AGENTS.md is made. */
const FILES = ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.github/copilot-instructions.md', '.cursorrules', '.windsurfrules'];

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const cmd = process.argv[2];
	const root = process.cwd();
	const here = dirname(dirname(fileURLToPath(import.meta.url)));
	const guide = relative(root, join(here, 'GUIDE.md')).split('\\').join('/');
	if (cmd === 'teach') {
		const found = FILES.filter((f) => existsSync(join(root, f)));
		const targets = found.length ? found : ['AGENTS.md'];
		for (const f of targets) {
			const p = join(root, f);
			const old = existsSync(p) ? readFileSync(p, 'utf8') : '';
			const next = teach(old, guide);
			if (next !== old) writeFileSync(p, next);
			console.log(`${next === old ? 'already up to date' : old ? 'updated' : 'created'}: ${f}`);
		}
		console.log(`Agents here will now read ${guide} before drawing an icon.`);
	} else if (cmd === 'forget') {
		for (const f of FILES) {
			const p = join(root, f);
			if (!existsSync(p)) continue;
			const old = readFileSync(p, 'utf8');
			const next = forget(old);
			if (next !== old) {
				// A file that held nothing but the note goes away with it.
				if (next.trim()) writeFileSync(p, next);
				else rmSync(p);
				console.log(`removed from: ${f}`);
			}
		}
	} else {
		console.log('laka teach    teach this project\'s AI agents to draw icons the Laka way\nlaka forget   remove that note again');
		process.exit(cmd ? 1 : 0);
	}
}
