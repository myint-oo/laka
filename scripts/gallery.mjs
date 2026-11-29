// Writes a page of every drawing (playing and still) to the given HTML path.
// Usage: node --experimental-strip-types scripts/gallery.mjs out.html
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('..', import.meta.url));
const { ICONS } = await import('../icons.ts');
const css = readFileSync(dir + 'laka.css', 'utf8');
const colors = ['#53a46a', '#a8d94a', '#3a63d8', '#f08c38', '#d4aa2e', '#e0503f', '#a87a2a', '#9b5cf0'];
const cells = Object.entries(ICONS)
	.map(([k, v], i) => {
		const c = colors[i % colors.length];
		return `<div class="cell"><span class="chip" style="color:${c};background:color-mix(in srgb,${c} 15%,#fff)"><span class="laka go" style="width:34px;height:34px"><svg viewBox="0 0 48 48" data-laka="${k}">${v.svg}</svg></span></span><span class="still" style="color:${c}"><span class="laka" style="width:34px;height:34px"><svg viewBox="0 0 48 48" data-laka="${k}">${v.svg}</svg></span></span><b>${k}</b><small>${v.label}</small></div>`;
	})
	.join('');
writeFileSync(
	process.argv[2],
	`<!doctype html><meta charset=utf-8><style>${css}
body{margin:0;padding:24px;background:#fbf8f1;font:13px -apple-system,sans-serif;color:#1d1a14}
.g{display:grid;grid-template-columns:repeat(8,1fr);gap:12px}.cell{display:grid;grid-template-columns:auto auto;gap:6px 10px;align-items:center;background:#fff;border-radius:18px;padding:12px}
.chip{width:56px;height:56px;border-radius:18px;display:grid;place-items:center}.still{opacity:.9}b,small{grid-column:1/-1}small{color:#888}</style><div class=g>${cells}</div>`
);
console.log('icons', Object.keys(ICONS).length);
