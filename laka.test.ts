import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CATEGORIES, ICONS, names, OFFSETS, svg } from './index';
import { problems } from './scripts/check.mjs';

describe('laka', () => {
	it('has every drawing, each with a label and a drawing', () => {
		expect(names.length).toBe(151);
		for (const n of names) {
			expect(ICONS[n].label, n).toBeTruthy();
			expect(ICONS[n].svg, n).toContain('<');
		}
	});
	it('draws a complete svg that names its drawing and carries its centring', () => {
		const s = svg('coffee', { size: 32 });
		expect(s).toMatch(/^<svg [^>]*viewBox="0 0 48 48"/);
		expect(s).toContain('data-laka="coffee"');
		expect(s).toContain('width="32"');
		const shifted = Object.keys(OFFSETS)[0];
		expect(svg(shifted)).toContain(`translate(${OFFSETS[shifted][0]} ${OFFSETS[shifted][1]})`);
	});
	it('puts every drawing but the mark in exactly one group', () => {
		const grouped = CATEGORIES.flatMap((c) => c.drawings);
		expect(new Set(grouped).size).toBe(grouped.length);
		expect([...grouped].sort()).toEqual(names.filter((n) => n !== 'laka').sort());
	});
	it('draws nothing for a name it does not have', () => {
		expect(svg('no-such-thing')).toBe('');
	});
	it('passes its own check: labels, motion for real drawings, built css up to date', () => {
		expect(problems()).toEqual([]);
	});
	it('names nothing after where it came from', () => {
		const css = readFileSync(new URL('./laka.css', import.meta.url), 'utf8');
		expect(css).not.toMatch(/\.ai\b|data-i=|\bai-[a-z]/);
	});
});
