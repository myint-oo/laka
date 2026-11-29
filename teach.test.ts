import { describe, expect, it } from 'vitest';
import { block, forget, teach } from './bin/laka.mjs';

const b = block('node_modules/laka/GUIDE.md');

describe('laka teach', () => {
	it('adds its block to instructions that already exist, leaving them alone', () => {
		const out = teach('# My project\n\nUse tabs.\n', 'node_modules/laka/GUIDE.md');
		expect(out.startsWith('# My project\n\nUse tabs.\n')).toBe(true);
		expect(out).toContain(b);
	});
	it('starts a file when there is none', () => {
		expect(teach('', 'node_modules/laka/GUIDE.md')).toBe(b + '\n');
	});
	it('replaces its own block, never adding a second', () => {
		const once = teach('# P\n', 'old/GUIDE.md');
		const twice = teach(once, 'node_modules/laka/GUIDE.md');
		expect(twice.match(/laka:start/g)).toHaveLength(1);
		expect(twice).toContain('node_modules/laka/GUIDE.md');
		expect(twice).not.toContain('old/GUIDE.md');
		expect(teach(twice, 'node_modules/laka/GUIDE.md')).toBe(twice);
	});
	it('takes its block out again and leaves the rest as it was', () => {
		const before = '# My project\n\nUse tabs.\n';
		expect(forget(teach(before, 'x/GUIDE.md'))).toBe(before);
		expect(forget(before)).toBe(before);
	});
	it('tells the agent where the guide is and to look before drawing', () => {
		expect(b).toContain('node_modules/laka/GUIDE.md');
		expect(b).toMatch(/exists|already/i);
	});
});
