import { ICONS } from './icons';

export { ICONS, type Drawing } from './icons';
export { OFFSETS } from './offsets';
export { svg } from './svg';
export { CATEGORIES, type Category } from './categories';
export { default as Laka } from './Laka.svelte';

/** Every drawing's name, in the order they were drawn. */
export const names: string[] = Object.keys(ICONS);
