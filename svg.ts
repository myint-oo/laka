import { ICONS } from './icons';
import { OFFSETS } from './offsets';

/** One drawing as a complete <svg>, for anything that isn't Svelte. Needs laka.css on the page to look right and move:
 *  put it inside an element with class `laka` (or use the Laka component). '' for a name Laka doesn't have. */
export function svg(name: string, { size }: { size?: number } = {}): string {
	const d = ICONS[name];
	if (!d) return '';
	const [x, y] = OFFSETS[name] ?? [0, 0];
	const wh = size ? ` width="${size}" height="${size}"` : '';
	const inner = x || y ? `<g transform="translate(${x} ${y})">${d.svg}</g>` : d.svg;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"${wh} data-laka="${name}">${inner}</svg>`;
}
