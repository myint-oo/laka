import type { AppManifest } from '#platform/types.ts';

// Laka's own page on madebymo. Not part of the library (see package.json "files").
export const app: AppManifest = {
	id: 'laka',
	name: 'Laka',
	tagline: 'Hand-drawn icons that move',
	icon: 'sparkles',
	// The logo as solid shapes, for the tile and the tab icon.
	glyph: '<path d="M132.8 55.5A74.7 74.7 0 1 0 155.2 180.3A64.0 64.0 0 0 1 132.8 55.5z"/><path d="M196.3 25.1Q201.1 49.6 225.6 54.4Q201.1 59.2 196.3 83.7Q191.5 59.2 166.9 54.4Q191.5 49.6 196.3 25.1z"/><circle cx="209.6" cy="118.4" r="8.5"/><rect x="78.9" y="223.5" width="74.7" height="13.9" rx="6.9"/>',
	colors: ['#9ad4ff', '#4ea6ea'],
	ink: '#ffffff',
	status: 'live'
	// Private until the public release. Then add: visibility: 'public'
};
