/**
 * Laka's drawings: drawn by hand on a 48 grid, each built from parts that move the way the thing does.
 * Coffee steams, the pot's lid rattles, the car drives with its wheels turning and the road rushing past.
 * Motion lives in laka.css and plays while the drawing, or its row, link or button, is pointed at.
 * `f` = soft fill in the drawing's colour, `k` = solid fill. Everything else is a stroke (2 unless set).
 */
export type Drawing = { label: string; svg: string };

const wheel = (x: number, y: number, r = 4, c = 'w') =>
	`<g class="${c}"><circle cx="${x}" cy="${y}" r="${r}" class="f"/><path d="M${x} ${y - r + 1}v${2 * r - 2}M${x - r + 1} ${y}h${2 * r - 2}"/></g>`;

export const ICONS: Record<string, Drawing> = {
	// ---------- Laka's own mark ----------
	laka: {
		label: 'Laka',
		svg: `<g class="moon"><path class="f" d="M27.1 11.2A14 14 0 1 0 31.3 34.6A12 12 0 0 1 27.1 11.2z"/></g>
<path d="M17 44h14"/><path class="st k" d="M39 5.5q.9 4.6 5.5 5.5q-4.6.9-5.5 5.5q-.9-4.6-5.5-5.5q4.6-.9 5.5-5.5z"/><circle class="dt k" cx="41.5" cy="23" r="1.3"/>`
	},
	// ---------- food ----------
	pot: {
		label: 'Cooking',
		svg: `<path class="f" d="M10 25h28v9a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7z"/><path d="M10 28H6M38 28h4"/>
<g class="lid"><path d="M11 22a13 6 0 0 1 26 0z" class="f"/><path d="M11 22h26"/><circle cx="24" cy="14.5" r="2" class="k"/></g>
<circle class="b1" cx="17" cy="9" r="1.6"/><circle class="b2" cx="31" cy="8" r="1.4"/><circle class="b3" cx="24" cy="6" r="1.2"/>`
	},
	fruit: {
		label: 'Fruit',
		svg: `<g class="f1"><path d="M9.4 29.8c1-5.2 3.6-9.4 8.1-12.8M20 32.4c.4-5.4-.4-10.6-2.5-15.4"/><circle class="f" cx="8.6" cy="34" r="4.2"/><circle class="f" cx="20.2" cy="36.6" r="4.2"/><path class="f" d="M17.5 17c1.6-3.2 4.8-4.3 7.6-3.3-1.2 3.2-4.4 4.5-7.6 3.3z"/></g>
<g class="f2"><g transform="translate(2.5 0)"><path d="M35 19.5c0-2.4.6-4 1.9-5.4"/><path class="f" d="M36.8 15.8c1.4-2.6 4.3-3.5 6.5-3-.8 2.5-3.4 3.9-6.5 3z"/>
<path class="f" d="M35 19.5c-2-1.6-5.4-1.8-7.4.3-2.7 2.9-2.2 8 .4 11.9 1.7 2.5 3.6 4.4 5.3 4 .7-.2 1-.6 1.7-.6s1 .4 1.7.6c1.7.4 3.6-1.5 5.3-4 2.6-3.9 3.1-9 .4-11.9-2-2.1-5.4-1.9-7.4-.3z"/></g></g>
<circle class="f4 k" cx="8" cy="12" r="1.3"/><circle class="f5 k" cx="44" cy="41" r="1.3"/>`
	},
	carrot: {
		label: 'Vegetables',
		svg: `<g class="f1"><g transform="translate(0 7)"><path class="f" d="M10.5 22h5l1 8.5h-7z"/><path class="f" d="M6 21.5a4.2 4.2 0 0 1 1.3-7.9 5.4 5.4 0 0 1 10.2-1.4 4.4 4.4 0 0 1 2.9 8.3 4 4 0 0 1-1.5 1z"/><path d="M13 22v-3.5"/></g></g>
<g class="f2"><g transform="translate(3 1)"><path d="M36 20.5c.4-3.4 2.4-5.8 5.4-6.8M35.6 21c-1.9-2.6-2.4-5.6-1.2-8.3"/>
<path class="f" d="M36.5 22c-1.5-2.4-4.6-2.8-6.6-1L21 35.8c-.8 1.5.5 2.6 1.9 1.8L35.6 28.3c2-1.5 2.7-3.8.9-6.3z"/><path d="M27.5 28l2 1.6M24.4 32.6l1.8 1.4"/></g></g>
<circle class="f4 k" cx="24" cy="10" r="1.3"/><circle class="f5 k" cx="42" cy="41" r="1.3"/>`
	},
	egg: {
		label: 'Eggs',
		svg: `<g class="e1"><path class="f" d="M16 9C21.9 9 26.5 16.9 26.5 27C26.5 33.7 21.9 39 16 39C10.1 39 5.5 33.7 5.5 27C5.5 16.9 10.1 9 16 9z"/><path d="M10.5 23.5c.5-3.4 2-5.9 4.4-7.3"/></g>
<g class="e2"><path class="f" d="M27 35.5C27 31.6 31.6 28.5 37.5 28.5C41.4 28.5 44.5 31.6 44.5 35.5C44.5 39.4 41.4 42.5 37.5 42.5C31.6 42.5 27 39.4 27 35.5z"/></g>`
	},
	drumstick: {
		label: 'Meat',
		svg: `<g class="leg"><path d="M29.0 25.1L36.3 31.2M25.9 28.7L33.2 34.8"/><circle class="f" cx="38.4" cy="32.5" r="3.1"/><circle class="f" cx="34.8" cy="36.8" r="3.1"/>
<path class="f" d="M29.4 25.4C31.2 17.0 27.4 10.6 21.5 7.5C15.6 4.5 10.8 7.1 7.9 10.5C5.0 13.9 3.3 19.1 7.4 24.4C11.4 29.7 18.3 32.3 26.3 29.1z"/><path d="M15.0 10.6C17.8 9.6 20.3 10.5 22.2 12.1"/></g>`
	},
	pantry: {
		label: 'Cooking ingredients',
		svg: `<g class="pan"><path class="f" d="M14.5 32.8L5.5 27.8a2 2 0 0 0-2 3.4l9 5"/>
<path class="f" d="M13 33l32 3-2.8 6.6c-.6 1.4-1.6 2-3.2 1.9l-20-1.5c-1.5-.1-2.4-.8-3-2z"/></g>
<g class="f1"><g transform="translate(-2 -3)"><circle class="f" cx="19.5" cy="22" r="4.8"/><circle cx="19.5" cy="22" r="2"/></g></g>
<g class="f2"><g transform="translate(-1 -1)"><circle class="f" cx="31.5" cy="25.5" r="4.4"/><path d="M29.2 21.6l2.3.9 2.3-.9"/></g></g>
<g class="f4"><g transform="translate(1 -7)"><path d="M38.6 18.8v3.2a1.7 1.7 0 0 0 3.4 0v-3.2"/><path class="f" d="M35 19a5.3 4.8 0 0 1 10.6 0z"/></g></g>
<g class="f5"><circle class="k" cx="28" cy="9" r="1.3"/><circle class="k" cx="45" cy="29" r="1.3"/></g>`
	},
	chips: {
		label: 'Snacks',
		svg: `<g class="pack"><path class="f" d="M13 10h22l-1.4 5.5c1.6 6.4 1.6 12.6 0 19L35 40H13l1.4-5.5c-1.6-6.4-1.6-12.6 0-19z"/>
<path d="M13 10l2.75 2.5L18.5 10l2.75 2.5L24 10l2.75 2.5L29.5 10l2.75 2.5L35 10M13 40l2.75-2.5L18.5 40l2.75-2.5L24 40l2.75-2.5L29.5 40l2.75-2.5L35 40"/>
<circle class="f" cx="24" cy="25" r="5"/></g>
<g class="crisp"><path class="f" d="M37.5 15c.8-2.8 4-4.6 6.6-3.6.9 2.7-.9 5.8-3.8 6.6-1.7.5-3.3-1-2.8-3z"/></g>`
	},
	cloche: {
		label: 'Meals',
		svg: `<g class="lid"><path class="f" d="M8 33a16 16 0 0 1 32 0z"/><path d="M24 15v2"/><circle class="k" cx="24" cy="13.5" r="2.4"/><path d="M14 27.5a11 11 0 0 1 5.5-5.6"/></g>
<path d="M4.5 33.5h39"/><path d="M10 38.5h28"/>
<path class="tw k" d="M40.5 3.5l1.3 3.7 3.7 1.3-3.7 1.3-1.3 3.7-1.3-3.7-3.7-1.3 3.7-1.3z"/>`
	},
	coffee: {
		label: 'Coffee',
		svg: `<path class="f" d="M11 21h22v9a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z"/><path d="M33 24h2.5a4.5 4.5 0 0 1 0 9H33M8 43h28"/>
<path class="s1" d="M17 16c-2.5-2.5 2.5-4.5 0-8"/><path class="s2" d="M22 16c-2.5-2.5 2.5-4.5 0-8"/><path class="s3" d="M27 16c-2.5-2.5 2.5-4.5 0-8"/>`
	},
	teacup: {
		label: 'Tea',
		svg: `<path class="f" d="M7 23h27c0 8.3-5.4 14-13.5 14S7 31.3 7 23z"/><path d="M34 25.5h2.2a3.6 3.6 0 0 1 0 7.2H33M5 41h33"/>
<path d="M22.5 23c0-5.6-1.8-9.6-5-11.2"/><g class="bag"><path class="f" d="M13 12h6.5v7H13z"/><path d="M14.8 15.5h3"/></g>
<path class="s1" d="M27 18c-2.2-2.2 2.2-4 0-7"/>`
	},
	bottle: {
		label: 'Water',
		svg: `<g class="body"><path class="f" d="M20.5 11.5c-3 1.6-5 4.2-5 7.8V40a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V19.3c0-3.6-2-6.2-5-7.8z"/>
<g class="wave"><path class="f" d="M15.5 25.5c2.7 1.6 5.3 1.6 8 0s5.3-1.6 8 0V40a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3z"/></g>
<path class="f" d="M19.5 4.5h9v7h-9z"/><path d="M19.5 8h9"/></g>
<path class="d1 k" d="M39 22c1.6 2 2.4 3.3 2.4 4.4a2.4 2.4 0 0 1-4.8 0c0-1.1.8-2.4 2.4-4.4z"/>`
	},
	can: {
		label: 'Soft drinks',
		svg: `<g class="tin"><path class="f" d="M14 13h20v26.5a3.5 3.5 0 0 1-3.5 3.5h-13a3.5 3.5 0 0 1-3.5-3.5z"/><path class="f" d="M14 13l1.6-4.5h16.8L34 13z"/>
<path d="M21.5 6v2.5h5"/><path d="M14 36.5h20"/><path class="k" d="M25.8 18.5l-5.6 7.3h4.2l-2.2 6.7 6.2-8.4h-4.2l2.6-5.6z"/></g>
<circle class="b1 k" cx="38.5" cy="10" r="1.4"/><circle class="b2 k" cx="41.5" cy="16" r="1.1"/><circle class="b3 k" cx="9" cy="13" r="1.2"/>`
	},
	noodles: {
		label: 'Eating out',
		svg: `<path class="f" d="M7 25h34a17 14 0 0 1-34 0z"/><path d="M18 41h12"/>
<g class="sticks"><path d="M30 6L21 27M36 8L25 27"/></g>
<path class="s1" d="M14 20c-2-2 2-3.5 0-6"/><path class="s2" d="M20 19c-2-2 2-3.5 0-6"/>`
	},
	cart: {
		label: 'Shopping cart',
		svg: `<g class="body"><path d="M4 9h5l5 22h21l5-16H11"/><path class="f" d="M12 15h28l-5 16H15z"/>
<g class="item"><circle cx="21" cy="11" r="4" class="f"/><path d="M21 7c0-2 1-3 3-3"/></g></g>
${wheel(17, 38, 3.5)}${wheel(32, 38, 3.5)}`
	},
	scooter: {
		label: 'Delivery',
		svg: `<g class="body"><rect class="f" x="7" y="13" width="12" height="10" rx="2"/><path class="f" d="M7 31a7 7 0 0 1 7-7h12v7z"/>
<path d="M26 31h6l-4-17h-4M24 14h7M14 24v-1"/></g>
${wheel(12, 36, 4.5)}${wheel(36, 36, 4.5)}
<path class="sp1" d="M0 20h5"/><path class="sp2" d="M1 27h4"/>`
	},
	// ---------- home & bills ----------
	house: {
		label: 'Home',
		svg: `<path class="f" d="M9 22L24 9l15 13v18a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2z"/><path d="M5 25L24 8l19 17"/>
<path d="M31 13V7h5v10"/><g class="door"><path class="f" d="M20 42V31h8v11"/><circle cx="26" cy="37" r="0.8" class="k"/></g>
<circle class="b1" cx="34" cy="3" r="1.6"/><circle class="b2" cx="37" cy="0" r="1.2"/>`
	},
	condo: {
		label: 'Rent',
		svg: `<g class="tower"><path class="f" d="M9 43V9.5A1.5 1.5 0 0 1 10.5 8h18A1.5 1.5 0 0 1 30 9.5V43"/><rect class="f" x="13" y="12.5" width="4.5" height="4.5" rx="0.8"/><rect class="f" x="21.5" y="12.5" width="4.5" height="4.5" rx="0.8"/><rect class="f" x="13" y="20.5" width="4.5" height="4.5" rx="0.8"/><rect class="f" x="21.5" y="20.5" width="4.5" height="4.5" rx="0.8"/><rect class="f" x="13" y="28.5" width="4.5" height="4.5" rx="0.8"/><rect class="f" x="21.5" y="28.5" width="4.5" height="4.5" rx="0.8"/><rect class="k la" x="13" y="12.5" width="4.5" height="4.5" rx="0.8"/><rect class="k lb" x="21.5" y="12.5" width="4.5" height="4.5" rx="0.8"/><rect class="k lc" x="13" y="20.5" width="4.5" height="4.5" rx="0.8"/><rect class="k ld" x="21.5" y="20.5" width="4.5" height="4.5" rx="0.8"/><rect class="k le" x="13" y="28.5" width="4.5" height="4.5" rx="0.8"/><rect class="k lf" x="21.5" y="28.5" width="4.5" height="4.5" rx="0.8"/><path d="M17 43v-6h5v6"/></g>
<g class="annex"><path class="f" d="M30 43V19.5h8.5A1.5 1.5 0 0 1 40 21v22"/><rect class="f" x="33" y="24" width="4" height="4" rx="0.8"/><rect class="f" x="33" y="31.5" width="4" height="4" rx="0.8"/><rect class="k lg" x="33" y="24" width="4" height="4" rx="0.8"/><rect class="k lh" x="33" y="31.5" width="4" height="4" rx="0.8"/></g><path d="M5 43h38"/>`
	},
	tap: {
		label: 'Water bill',
		svg: `<path class="f" d="M3.5 8.5h4v13h-4z"/><g class="handle"><path d="M17 11V6.5M12.5 6.5h9"/></g>
<path class="f" d="M7.5 11h18a8 8 0 0 1 8 8v3.5h-6.5V19a1.5 1.5 0 0 0-1.5-1.5h-18z"/>
<path class="d1 k" d="M30.2 27c1.7 2.2 2.6 3.6 2.6 4.8a2.6 2.6 0 0 1-5.2 0c0-1.2.9-2.6 2.6-4.8z"/><path class="d2 k" d="M30.2 35.5c1.4 1.8 2.1 2.9 2.1 3.9a2.1 2.1 0 0 1-4.2 0c0-1 .7-2.1 2.1-3.9z"/>
<path d="M21 43.5h18.5"/>`
	},
	router: {
		label: 'Internet bill',
		svg: `<path class="f" d="M7 29h34a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z"/><path d="M11 29V19M37 29V19"/>
<circle class="k la" cx="11" cy="35" r="1.4"/><circle class="k lb" cx="16" cy="35" r="1.4"/><circle class="k lc" cx="21" cy="35" r="1.4"/><path d="M30 35h7"/>
<path class="wv1" d="M19.5 20.5a6.5 6.5 0 0 1 9 0"/><path class="wv2" d="M15.5 16.5a12 12 0 0 1 17 0"/><path class="wv3" d="M11.5 12.5a17.5 17.5 0 0 1 25 0"/>`
	},
	sim: {
		label: 'SIM top-up',
		svg: `<path class="f" d="M13.5 5h15l9 9v26a3 3 0 0 1-3 3h-21a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/>
<path class="f" d="M18.5 25h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"/><path d="M16.5 31.5h17M25 25v13"/>
<rect class="k s1" x="16.5" y="16" width="2.6" height="3.5" rx="0.8"/><rect class="k s2" x="21" y="13.5" width="2.6" height="6" rx="0.8"/><rect class="k s3" x="25.5" y="11" width="2.6" height="8.5" rx="0.8"/>`
	},
	sofa: {
		label: 'Furniture',
		svg: `<path class="f" d="M11 16.5a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3V25H11z"/>
<g class="seat"><path class="f" d="M11 25h26v8H11z"/><path d="M24 25v8"/></g>
<path class="f" d="M5 23a3 3 0 0 1 6 0v12H5zM37 23a3 3 0 0 1 6 0v12h-6z"/><path d="M5 35h38M8 35v4M40 35v4"/>`
	},
	utensils: {
		label: 'Kitchenware',
		svg: `<g class="ladle"><path d="M19.5 27l-1.6-8"/><path class="f" d="M17.9 19c-3.6-2.4-5.6-8-4.4-12.4.8-2.6 4.4-3.3 6-1 2.4 3.6 1.4 9.6-1.6 13.4z"/><path d="M17.9 19c-1.2-3.8-1.6-8.6-.6-13.6"/></g>
<g class="spatula"><path d="M28.5 27l1.6-13.5"/><path class="f" d="M28.6 3.5h4.8a2 2 0 0 1 2 2.2l-.8 7.8h-7.2l-.8-7.8a2 2 0 0 1 2-2.2z"/></g>
<path class="f" d="M11.5 26h25l-2.2 15a2 2 0 0 1-2 1.8H15.7a2 2 0 0 1-2-1.8z"/><path d="M14 31.5h20"/>`
	},
	bus: {
		label: 'Bus',
		svg: `<g class="body"><path class="f" d="M5 10h32a6 6 0 0 1 6 6v17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z"/>
<path class="f" d="M7 14.5h7v8H7zM16.5 14.5h7v8h-7zM26 14.5h7v8h-7z"/><path d="M36 14.5h3.5a1.5 1.5 0 0 1 1.5 1.5v6.5h-5zM3 27.5h40"/><circle class="k" cx="40.5" cy="30.5" r="1.2"/></g>
${wheel(13, 36, 4.2)}${wheel(33, 36, 4.2)}`
	},
	mop: {
		label: 'Cleaning supplies',
		svg: `<g class="mopstick"><path d="M29 17L40.5 3.5"/><path class="f" d="M22.5 22.5l3.5-6.5h6.5l1 6.5z"/><path d="M25.5 22.5l1.5-4M29 22.5v-4M32.5 22.5l-.5-4"/></g>
<path class="f" d="M10 23h28l-3.2 17.5a2 2 0 0 1-2 1.6H15.2a2 2 0 0 1-2-1.6z"/><path d="M8 23h32M17 31h14"/>
<g class="suds"><circle class="f s1" cx="15" cy="17.5" r="3.2"/><circle class="f s2" cx="21.5" cy="14" r="2.4"/><circle class="f s3" cx="12" cy="10" r="1.8"/></g>`
	},
	shoe: {
		label: 'Shoes',
		svg: `<g class="sneaker"><path class="f" d="M5 33V21.5A2.5 2.5 0 0 1 7.5 19h6c1 3 4 4.5 7 4.5l9 4 8.5 2c3 .7 4.5 2 4.5 3.5z"/>
<path class="f" d="M4 33h40v2.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="M17.5 24l-2 3.5M21.5 25.5l-2 3.5M25.5 27.5l-1.8 3"/></g>`
	},
	specs: {
		label: 'Glasses',
		svg: `<g class="frame"><circle class="f" cx="14" cy="27" r="7.5"/><circle class="f" cx="34" cy="27" r="7.5"/><path d="M21.5 26c1.6-2 3.4-2 5 0M6.5 26L4 18M41.5 26L44 18"/>
<g class="shine"><path d="M10.5 26.5l3-3M30.5 26.5l3-3"/></g></g>`
	},
	watch: {
		label: 'Watch',
		svg: `<path class="f" d="M18.5 15l1.8-9h7.4l1.8 9M18.5 33l1.8 9h7.4l1.8-9"/><circle class="f" cx="24" cy="24" r="10"/><path d="M34 22v4"/>
<path d="M24 16.8v1.6M24 29.6v1.6M16.8 24h1.6M29.6 24h1.6"/><g class="hand"><circle cx="24" cy="24" r="6.5" stroke="none"/><path d="M24 24v-5.5M24 24l3.5 2.5"/></g><circle class="k" cx="24" cy="24" r="1.3"/>`
	},
	friends: {
		label: 'Friends',
		svg: `<g class="p1"><circle class="f" cx="15" cy="15" r="5"/><path class="f" d="M6 40v-5a9 9 0 0 1 18 0v5"/></g>
<g class="p2"><circle class="f" cx="33" cy="15" r="5"/><path class="f" d="M24 40v-5a9 9 0 0 1 18 0v5"/></g>`
	},
	lotion: {
		label: 'Skincare',
		svg: `<path class="f" d="M13 21h14v18a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z"/><path class="f" d="M17 17h6v4h-6z"/><path d="M16.5 30.5h7"/>
<g class="pump"><path d="M20 17v-4"/><path class="f" d="M14.5 9.5h11v3.5h-11z"/><path d="M14.5 11.2h-3.5"/></g>
<path class="d1 k" d="M10 15.5c1.3 1.6 2 2.6 2 3.5a2 2 0 0 1-4 0c0-.9.7-1.9 2-3.5z"/>
<path class="f" d="M30.5 23h10l-1.4 17.6a1.5 1.5 0 0 1-1.5 1.4h-4.2a1.5 1.5 0 0 1-1.5-1.4z"/><path class="f" d="M32.8 18.5h5.4V23h-5.4z"/>`
	},
	soap: {
		label: 'Soap',
		svg: `<g class="bar"><path class="f" d="M7 28a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z"/><path d="M12 27.5h24M13 33h7"/></g>
<g class="suds"><circle class="f s1" cx="14" cy="15.5" r="4.2"/><circle class="f s2" cx="24" cy="10.5" r="3.2"/><circle class="f s3" cx="32" cy="16" r="2.4"/><circle class="f s2" cx="38.5" cy="9" r="1.8"/>
<path class="s1" d="M12.2 14a2 2 0 0 1 1.8-1"/></g>`
	},
	famgift: {
		label: 'Gifts for family',
		svg: `<g class="p1"><circle class="f" cx="11" cy="12" r="4.5"/><path class="f" d="M3 37v-5a8 8 0 0 1 16 0v5"/></g>
<g class="p2"><circle class="f" cx="23.5" cy="20" r="3.4"/><path class="f" d="M18 37v-3a5.5 5.5 0 0 1 11 0v3"/></g>
<g class="gift"><path class="f" d="M31 29h14v10a2 2 0 0 1-2 2H33a2 2 0 0 1-2-2z"/><path class="f" d="M30 25h16v4H30z"/><path d="M38 25v16M38 25c-2-4-6.5-3-4.5 0M38 25c2-4 6.5-3 4.5 0"/></g>`
	},
	friendgift: {
		label: 'Gifts for friends',
		svg: `<g class="p1"><circle class="f" cx="9.5" cy="14" r="4.3"/><path class="f" d="M2.5 37v-4.5a7 7 0 0 1 14 0V37"/></g>
<g class="p2"><circle class="f" cx="22.5" cy="14" r="4.3"/><path class="f" d="M15.5 37v-4.5a7 7 0 0 1 14 0V37"/></g>
<g class="gift"><path class="f" d="M32 29h14v10a2 2 0 0 1-2 2H34a2 2 0 0 1-2-2z"/><path class="f" d="M31 25h16v4H31z"/><path d="M39 25v16M39 25c-2-4-6.5-3-4.5 0M39 25c2-4 6.5-3 4.5 0"/></g>`
	},
	iphone: {
		label: 'Phone',
		svg: `<g class="handset"><rect class="f" x="13.5" y="4" width="21" height="40" rx="5.5"/><rect x="17" y="10.5" width="14" height="27" rx="2"/><rect class="k glow" x="17" y="10.5" width="14" height="27" rx="2"/>
<path d="M21.5 7.5h5M34.5 14v5M13.5 13v3M13.5 18.5v3"/></g>`
	},
	headphones: {
		label: 'Gadgets',
		svg: `<g class="cans"><path d="M9 29v-4a15 15 0 0 1 30 0v4"/><path class="f" d="M6.5 27.5h6.5v13H9a2.5 2.5 0 0 1-2.5-2.5z"/><path class="f" d="M35 27.5h6.5V38a2.5 2.5 0 0 1-2.5 2.5h-4z"/></g>
<g class="note"><circle class="k" cx="21.5" cy="34.5" r="2.4"/><path d="M23.9 34.5V24.5l4 1.2"/></g>`
	},
	payday: {
		label: 'Payday',
		svg: `<g class="bill"><rect class="f" x="10" y="7" width="28" height="15" rx="1.5"/><circle cx="24" cy="14.5" r="3.2"/><path d="M14 11v.1M34 18v.1"/></g>
<path class="f" d="M5 19h38v19a2.5 2.5 0 0 1-2.5 2.5h-33A2.5 2.5 0 0 1 5 38z"/><path d="M5 19.5l19 12 19-12"/>`
	},
	notebook: {
		label: 'Stationery',
		svg: `<path class="f" d="M10 7h18a2 2 0 0 1 2 2v30a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><path d="M8 13h-2.5M8 20h-2.5M8 27h-2.5M8 34h-2.5"/>
<path d="M13.5 15h11M13.5 21h11M13.5 27h7"/>
<g class="pen"><path class="f" d="M35 13h6v22l-3 5-3-5z"/><path class="f" d="M35 7.5h6V13h-6z"/><path d="M35 35h6"/><path class="k" d="M37.2 38.6h1.6L38 40.2z"/></g>`
	},
	bulb: {
		label: 'Electricity',
		svg: `<path class="f glow" d="M24 6a12 12 0 0 0-7 21.7c1.3 1 2 2.4 2 4V34h10v-2.3c0-1.6.7-3 2-4A12 12 0 0 0 24 6z"/>
<path d="M19 39h10M21 43h6"/><path class="fil" d="M21 26l3-5 3 5"/>
<g class="rays"><path d="M24 1v-1M6 16H3M45 16h-3M10 4l2 2M38 4l-2 2"/></g>`
	},
	wifi: {
		label: 'Phone & internet',
		svg: `<circle cx="24" cy="38" r="2.6" class="k"/><path class="a1" d="M17 31a10 10 0 0 1 14 0"/><path class="a2" d="M11 25a18 18 0 0 1 26 0"/><path class="a3" d="M5 19a26 26 0 0 1 38 0"/>`
	},
	repeat: {
		label: 'Subscriptions',
		svg: `<g class="spin"><path d="M38 18A15 15 0 0 0 11 15"/><path d="M38 9v9h-9"/><path d="M10 30a15 15 0 0 0 27 3"/><path d="M10 39v-9h9"/></g>
<circle cx="24" cy="24" r="4" class="f"/>`
	},
	broom: {
		label: 'Household',
		svg: `<g class="sweep"><path d="M30 4L22 26"/><path class="f" d="M15 25l12 4-3 13H9z"/><path d="M14 33l-2 9M19 34l-2 8"/></g>
<circle class="b1" cx="36" cy="40" r="1.6"/><circle class="b2" cx="41" cy="36" r="1.2"/>`
	},
	// ---------- transport ----------
	car: {
		label: 'Car & taxi',
		svg: `<g class="body"><path class="f" d="M5 31v-6l6-9h22l8 9 2 1v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M14 17l-4 8h29l-6-8M23 17v8"/></g>
${wheel(14, 33, 4.2)}${wheel(34, 33, 4.2)}<path class="road" d="M4 43h40" stroke-dasharray="7 7"/>`
	},
	train: {
		label: 'Train & bus',
		svg: `<g class="body"><rect class="f" x="11" y="5" width="26" height="29" rx="7"/><rect x="15" y="10" width="18" height="9" rx="2"/>
<circle cx="18" cy="27" r="1.6" class="k"/><circle cx="30" cy="27" r="1.6" class="k"/></g>
<path d="M16 46l4-9M32 46l-4-9"/><path class="sl" d="M14 38h20M12 42h24M10 46h28"/>`
	},
	plane: {
		label: 'Flights',
		svg: `<g class="body"><path class="f" d="M43 24c0-1.7-1.3-3-3-3H30L20 6h-4l5 15H11l-3-5H4l2 8-2 8h4l3-5h10l-5 15h4l10-15h10c1.7 0 3-1.3 3-3z"/></g>
<path class="cl1" d="M36 9h8"/><path class="cl2" d="M2 41h9"/><path class="cl3" d="M30 43h7"/>`
	},
	fuel: {
		label: 'Fuel',
		svg: `<rect class="f" x="8" y="7" width="20" height="35" rx="3"/><rect x="12" y="12" width="12" height="8" rx="1.5"/><path d="M5 42h26"/>
<path d="M28 17h3l5 5v13a3 3 0 0 1-6 0v-5h-2"/><path class="k drop" d="M36 39c-1.6 2.2-1.6 3.8 0 4.6 1.6-.8 1.6-2.4 0-4.6z"/>`
	},
	bike: {
		label: 'Bike',
		svg: `${wheel(12, 33, 7)}${wheel(36, 33, 7)}<g class="body"><path d="M12 33l7-14h12l5 14M19 19l5 14h-12M31 19l-2-6h-4M17 15h5"/></g>`
	},
	// ---------- health & self ----------
	heart: {
		label: 'Health',
		svg: `<path class="f beat" d="M24 41S6 30 6 17.5A9.5 9.5 0 0 1 24 13a9.5 9.5 0 0 1 18 4.5C42 30 24 41 24 41z"/>
<path class="ecg" d="M2 24h9l3-6 4 12 3-6h6"/>`
	},
	dumbbell: {
		label: 'Gym & sport',
		svg: `<g class="lift"><path d="M13 24h22"/><rect class="f" x="7" y="15" width="6" height="18" rx="2"/><rect class="f" x="35" y="15" width="6" height="18" rx="2"/><path d="M4 20v8M44 20v8"/></g><path d="M8 44h32" opacity=".35"/>`
	},
	pill: {
		label: 'Doctor & pharmacy',
		svg: `<g class="h1"><path class="f" d="M24 11l-9 9a7 7 0 0 0 9.9 9.9l4.5-4.5"/><path d="M24 11l-9 9a7 7 0 0 0 9.9 9.9l4.5-4.5"/></g>
<g class="h2"><path d="M24 11a7 7 0 0 1 9.9 9.9l-4.5 4.5L24 11z"/></g><circle class="b1" cx="38" cy="34" r="1.5"/><circle class="b2" cx="33" cy="40" r="1.2"/>`
	},
	scissors: {
		label: 'Haircut & beauty',
		svg: `<g class="bl1"><path d="M17 18L40 37"/><circle class="f" cx="12" cy="14" r="5"/></g><g class="bl2"><path d="M17 30L40 11"/><circle class="f" cx="12" cy="34" r="5"/></g>`
	},
	sparkle: {
		label: 'Self-care',
		svg: `<path class="f st1" d="M20 6l3.5 9.5L33 19l-9.5 3.5L20 32l-3.5-9.5L7 19l9.5-3.5z"/><path class="f st2" d="M36 27l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle class="st3 k" cx="38" cy="10" r="2"/>`
	},
	shirt: {
		label: 'Clothes',
		svg: `<path d="M24 3a3 3 0 1 1 2 5l-2 2"/><g class="sway"><path d="M8 18l16-8 16 8"/><path class="f" d="M15 15l-8 6 4 6 4-2v17h18V25l4 2 4-6-8-6a7 7 0 0 1-18 0z"/></g>`
	},
	// ---------- work & learning ----------
	laptop: {
		label: 'Tech & tools',
		svg: `<rect class="f" x="9" y="9" width="30" height="21" rx="2.5"/><path d="M4 37h40l-3-5H7z"/>
<path class="ln1" d="M14 16h10"/><path class="ln2" d="M14 21h16"/><path class="cur" d="M33 14v6"/>`
	},
	book: {
		label: 'Books',
		svg: `<path class="f" d="M24 12C19 8 11 8 5 10v28c6-2 14-2 19 2 5-4 13-4 19-2V10c-6-2-14-2-19 2z"/><path d="M24 12v28"/>
<path class="pg f" d="M24 12c4-3 9-3.5 14-3v26c-5-.5-10 0-14 3z"/>`
	},
	cap: {
		label: 'Courses',
		svg: `<g class="toss"><path class="f" d="M24 10L3 19l21 9 21-9z"/><path d="M11 23v9c0 3 6 6 13 6s13-3 13-6v-9"/><path class="tassel" d="M42 20v11"/></g>`
	},
	briefcase: {
		label: 'Work',
		svg: `<g class="lift"><rect class="f" x="5" y="15" width="38" height="25" rx="4"/><path d="M17 15v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 25h38"/><rect x="21" y="22" width="6" height="6" rx="1.5" class="k"/></g>`
	},
	wrench: {
		label: 'Repairs',
		svg: `<g class="turn"><path class="f" d="M30 6a10 10 0 0 0-9.3 13.7L6.5 34a4 4 0 0 0 5.7 5.6L26.3 25.4A10 10 0 0 0 40 16l-6 6-6-2-2-6 6-6z"/></g>`
	},
	// ---------- fun & people ----------
	party: {
		label: 'Fun',
		svg: `<path class="f" d="M6 42l8-24 14 14z"/><path d="M11 33l4 4M9 38l2 2"/>
<path class="c1" d="M26 12l2-6"/><path class="c2" d="M32 16l6-3"/><path class="c3" d="M34 25l6 1"/><circle class="c4 k" cx="20" cy="9" r="1.8"/><circle class="c5 k" cx="40" cy="7" r="1.6"/>`
	},
	gamepad: {
		label: 'Games',
		svg: `<g class="body"><path class="f" d="M14 14h20a10 10 0 0 1 9.6 12.8l-2.3 8A5 5 0 0 1 33 37l-4-4H19l-4 4a5 5 0 0 1-8.3-2.2l-2.3-8A10 10 0 0 1 14 14z"/>
<path d="M15 21v8M11 25h8"/></g><circle class="bt1 k" cx="31" cy="23" r="2"/><circle class="bt2 k" cx="36" cy="27" r="2"/>`
	},
	clapper: {
		label: 'Movies & shows',
		svg: `<rect class="f" x="6" y="19" width="36" height="22" rx="3"/><path d="M6 27h36"/>
<g class="arm"><path class="f" d="M6 19l34-8 1.5 6-34 8z"/><path d="M15 17l4 5M25 15l4 5"/></g>`
	},
	cheers: {
		label: 'Going out',
		svg: `<g class="g1"><path class="f" d="M8 8h12l-1 14a5 5 0 0 1-10 0z"/><path d="M14 27v12M10 39h8"/></g>
<g class="g2"><path class="f" d="M28 8h12l-1 14a5 5 0 0 1-10 0z"/><path d="M34 27v12M30 39h8"/></g><circle class="b1" cx="24" cy="6" r="1.4"/><circle class="b2" cx="26" cy="2" r="1"/>`
	},
	music: {
		label: 'Hobbies',
		svg: `<g class="n1"><path d="M17 33V11l20-5v22"/><circle class="f" cx="12" cy="34" r="5"/><circle class="f" cx="32" cy="29" r="5"/></g><path class="n2" d="M42 12c2 1 3 3 2 5"/>`
	},
	hearts: {
		label: 'Partner & dates',
		svg: `<path class="f h1" d="M20 40S5 31 5 20.5A8 8 0 0 1 20 17a8 8 0 0 1 15 3.5C35 31 20 40 20 40z"/><path class="f h2" d="M37 18s-6-3.6-6-8a3.2 3.2 0 0 1 6-1.4A3.2 3.2 0 0 1 43 10c0 4.4-6 8-6 8z"/>`
	},
	gift: {
		label: 'Gifts',
		svg: `<rect class="f" x="8" y="22" width="32" height="20" rx="2"/><path d="M24 22v20"/>
<g class="lid"><rect class="f" x="5" y="15" width="38" height="7" rx="2"/><path d="M24 15c-3-6-10-8-10-3 0 3 6 3 10 3zM24 15c3-6 10-8 10-3 0 3-6 3-10 3z"/></g>`
	},
	family: {
		label: 'Family',
		svg: `<g class="p1"><circle class="f" cx="16" cy="12" r="5"/><path class="f" d="M7 40v-9a9 9 0 0 1 18 0v9"/></g>
<g class="p2"><circle class="f" cx="34" cy="20" r="4"/><path class="f" d="M27 40v-6a7 7 0 0 1 14 0v6"/></g>`
	},
	paw: {
		label: 'Pets',
		svg: `<g class="pw1"><ellipse class="f" cx="16" cy="34" rx="5" ry="4"/><circle class="k" cx="10" cy="28" r="1.8"/><circle class="k" cx="14" cy="25" r="1.8"/><circle class="k" cx="19" cy="25" r="1.8"/><circle class="k" cx="22" cy="29" r="1.8"/></g>
<g class="pw2"><ellipse class="f" cx="32" cy="18" rx="5" ry="4"/><circle class="k" cx="26" cy="12" r="1.8"/><circle class="k" cx="30" cy="9" r="1.8"/><circle class="k" cx="35" cy="9" r="1.8"/><circle class="k" cx="38" cy="13" r="1.8"/></g>`
	},
	suitcase: {
		label: 'Travel',
		svg: `<g class="body"><rect class="f" x="12" y="13" width="24" height="26" rx="4"/><path d="M19 13V8h10v5M19 20v12M29 20v12"/></g>
${wheel(17, 42, 2.4)}${wheel(31, 42, 2.4)}`
	},
	bed: {
		label: 'Hotels',
		svg: `<path class="f" d="M5 30h38v8H5z"/><path d="M5 18v24M43 30v12"/><rect class="f" x="9" y="23" width="10" height="7" rx="2"/>
<path class="z1" d="M27 18h5l-5 5h5"/><path class="z2" d="M35 9h4l-4 4h4"/>`
	},
	// ---------- money in & saving ----------
	piggy: {
		label: 'Savings',
		svg: `<g class="body"><path class="f" d="M38 22c-1-6-7-10-15-10S8 16 8 24c0 4 2 7 5 9v6h5v-3h8v3h5v-6c2-1 4-3 5-5h4v-6z"/><circle cx="33" cy="21" r="1.2" class="k"/><path d="M20 12h7"/></g>
<g class="coin"><circle class="f" cx="23.5" cy="3" r="3.5"/></g>`
	},
	growth: {
		label: 'Investments',
		svg: `<path class="f area" d="M7 40V33l10-8.5 7 5.5 10-10V40z"/><path class="line" d="M7 33l10-8.5 7 5.5L40 14" pathLength="1"/><path class="tip" d="M32.5 14H40v7.5"/>`
	},
	coins: {
		label: 'Coins',
		svg: `<ellipse class="f" cx="22" cy="38" rx="14" ry="5"/><path d="M8 32v6M36 32v6"/><ellipse class="f" cx="22" cy="32" rx="14" ry="5"/>
<g class="coin"><ellipse class="f" cx="22" cy="14" rx="8" ry="3"/><path d="M14 14v3c0 1.7 3.6 3 8 3s8-1.3 8-3v-3"/></g>`
	},
	cash: {
		label: 'Cash',
		svg: `<g class="n1"><rect class="f" x="4" y="16" width="34" height="20" rx="3"/><circle cx="21" cy="26" r="4"/></g>
<g class="n2"><rect class="f" x="10" y="10" width="34" height="20" rx="3"/><circle cx="27" cy="20" r="4"/></g>`
	},
	sprout: {
		label: 'Interest & dividends',
		svg: `<path d="M10 42h28" opacity=".4"/><path class="f" d="M14 42l2-8h16l2 8"/><path class="stem" d="M24 34V18"/>
<path class="lf1 f" d="M24 24c-6 0-10-4-10-10 6 0 10 4 10 10z"/><path class="lf2 f" d="M24 20c0-6 4-10 10-10 0 6-4 10-10 10z"/>`
	},
	refund: {
		label: 'Refunds',
		svg: `<g class="spin"><path d="M9 25a15 15 0 1 0 15-15A15 15 0 0 0 13.4 14.4L9 18.8"/><path d="M9 10.3v8.5h8.5"/></g><circle class="f" cx="24" cy="25" r="5.5"/>`
	},
	bank: {
		label: 'Bank & fees',
		svg: `<path class="f" d="M5 18L24 7l19 11z"/><path d="M5 18h38M9 22v14M17 22v14M31 22v14M39 22v14M5 40h38"/>
<g class="coin"><ellipse class="f" cx="24" cy="28" rx="4" ry="4"/></g>`
	},
	box: {
		label: 'Other',
		svg: `<path class="f" d="M7 18h34v20a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z"/><path d="M19 26h10"/>
<g class="lid"><path class="f" d="M5 11h38v7H5z"/></g>`
	},

	// ---------- interface (tiles and screens) ----------
	vault: {
		label: 'Safe',
		svg: `<rect class="f" x="5" y="7" width="38" height="32" rx="4"/><path d="M11 39v4M37 39v4M38 17v4M38 26v4"/>
<g class="dial"><circle cx="22" cy="23" r="8"/><path d="M22 15v4M22 27v4M14 23h4M26 23h4"/><circle class="k" cx="22" cy="23" r="2"/></g>`
	},
	ingot: {
		label: 'Gold bar',
		svg: `<path class="f" d="M5 30h15l3 10H2z"/><path class="f" d="M28 30h15l3 10H25z"/>
<g class="top"><path class="f" d="M16 15h16l3.5 10h-23z"/><path d="M19.5 19.5h7"/></g>`
	},
	bag: {
		label: 'Shopping bag',
		svg: `<g class="sw"><path class="f" d="M9 16h30l-2 26H11z"/><path d="M17 20v-6a7 7 0 0 1 14 0v6"/></g><circle class="b1 k" cx="38" cy="8" r="1.8"/><circle class="b2 k" cx="42" cy="13" r="1.3"/>`
	},
	pie: {
		label: 'Pie chart',
		svg: `<path class="f" d="M22 8a17 17 0 1 0 17 17H22z"/><g class="slice"><path class="f" d="M27 4v16h16A16 16 0 0 0 27 4z"/></g>`
	},
	calendar: {
		label: 'Calendar',
		svg: `<rect class="f" x="6" y="9" width="36" height="33" rx="4"/><path d="M6 18h36M15 5v8M33 5v8"/>
<g class="page"><rect class="f" x="10" y="22" width="28" height="16" rx="2"/><path d="M16 30h4M24 30h4M32 30h1"/></g>`
	},
	receipt: {
		label: 'Receipt',
		svg: `<path d="M6 10h36"/><g class="paper"><path class="f" d="M11 10v30l4-3 4 3 4-3 4 3 4-3 4 3 2-1.5V10"/><path d="M17 18h14M17 24h14M17 30h8"/></g>`
	},
	bars: {
		label: 'Bar chart',
		svg: `<path d="M5 42h38" opacity=".4"/><rect class="f b1" x="8" y="20" width="8" height="22" rx="2"/><rect class="f b2" x="20" y="10" width="8" height="32" rx="2"/><rect class="f b3" x="32" y="26" width="8" height="16" rx="2"/>`
	},
	wallet: {
		label: 'Wallet',
		svg: `<g class="card"><rect class="f" x="12" y="6" width="24" height="16" rx="2.5"/></g><rect class="f" x="5" y="14" width="38" height="28" rx="5"/>
<path d="M43 24h-9a4 4 0 0 0 0 8h9"/><circle cx="35" cy="28" r="1.4" class="k"/>`
	},
	'hand-coin': {
		label: 'Hand with coin',
		svg: `<path class="f" d="M4 34h8l8-5h9a3 3 0 0 1 0 6h-7"/><path d="M4 42h10l14-3 13-8a3 3 0 0 0-3-5l-10 5"/>
<g class="coin"><circle class="f" cx="30" cy="12" r="6"/><path d="M30 9v6"/></g>`
	},
	target: {
		label: 'Target',
		svg: `<g class="board"><circle class="f" cx="22" cy="26" r="17"/><circle cx="22" cy="26" r="10"/><circle cx="22" cy="26" r="3.5" class="k"/></g>
<g class="arrow"><path d="M22 26L42 6M36 6h6v6"/></g>`
	},
	stack: {
		label: 'Groups',
		svg: `<g class="c3"><rect class="f" x="9" y="8" width="30" height="20" rx="4"/></g><g class="c2"><rect class="f" x="7" y="14" width="34" height="22" rx="4"/></g>
<g class="c1"><rect class="f" x="5" y="20" width="38" height="22" rx="4"/><path d="M13 31h14"/></g>`
	},
	bucket: {
		label: 'Bucket',
		svg: `<g class="body"><path d="M10 19a14 12 0 0 1 28 0"/><path class="f" d="M7 19h34l-4 23a2 2 0 0 1-2 1.7H13a2 2 0 0 1-2-1.7z"/><path d="M5 19h38"/></g>
<g class="coin"><ellipse class="f" cx="24" cy="5" rx="5.5" ry="2.4"/><path d="M18.5 5v2.4c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4V5"/></g>`
	},
	tag: {
		label: 'Tag',
		svg: `<g class="sw"><path class="f" d="M24 5h15a4 4 0 0 1 4 4v15L24 43 5 24z"/><circle cx="34" cy="14" r="3"/></g>`
	},
	globe: {
		label: 'Globe',
		svg: `<circle class="f" cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c-6 6-6 30 0 36"/><g class="mer"><ellipse cx="24" cy="24" rx="8" ry="18"/></g>`
	},
	tray: {
		label: 'Tray',
		svg: `<path class="f" d="M5 30h10l3 5h12l3-5h10v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><g class="arr"><path d="M24 4v20M17 17l7 7 7-7"/></g>`
	},
	plus: {
		label: 'Add',
		svg: `<g class="turn"><path d="M24 8v32M8 24h32" stroke-width="4"/></g>`
	},
	dots: {
		label: 'More',
		svg: `<circle class="d1 k" cx="10" cy="24" r="4"/><circle class="d2 k" cx="24" cy="24" r="4"/><circle class="d3 k" cx="38" cy="24" r="4"/>`
	},
	scale: {
		label: 'Scales',
		svg: `<path d="M24 6v34M12 42h24"/><g class="beam"><path d="M8 12h32"/><path class="f" d="M8 12l-5 12h10zM40 12l-5 12h10z"/></g>`
	},
	flow: {
		label: 'Arrows',
		svg: `<g class="up"><path d="M16 40V10M8 18l8-8 8 8"/></g><g class="dn"><path d="M32 8v30M24 30l8 8 8-8"/></g>`
	},

	// ---------- accounting, office and practice ----------
	invoice: {
		label: 'Invoice',
		svg: `<path class="f" d="M12 6h24a2 2 0 0 1 2 2v32a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><circle class="k" cx="16.5" cy="13.5" r="2"/><path d="M22.5 13.5h9"/><path class="l1" pathLength="1" d="M15 21.5h18"/><path class="l2" pathLength="1" d="M15 27h18"/><path class="tot" d="M25 35h8"/>`
	},
	report: {
		label: 'Report',
		svg: `<path class="f" d="M12 6h24a2 2 0 0 1 2 2v32a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M15 12.5h9"/><path class="b1" d="M17 35v-6"/><path class="b2" d="M24 35V22"/><path class="b3" d="M31 35V18"/>`
	},
	ledger: {
		label: 'Ledger',
		svg: `<path class="f" d="M24 12c-4-3-9-3.5-15-3v28c6-.5 11 0 15 3 4-3 9-3.5 15-3V9c-6-.5-11 0-15 3z"/><path d="M24 12v28"/><path d="M13.5 17h6M13.5 23h6M13.5 29h6"/><path class="l1" pathLength="1" d="M28.5 17h6"/><path class="l2" pathLength="1" d="M28.5 23h6"/><path class="l3" pathLength="1" d="M28.5 29h6"/>`
	},
	calculator: {
		label: 'Calculator',
		svg: `<rect class="f" x="11" y="5" width="26" height="38" rx="4"/><rect x="16" y="10" width="16" height="8" rx="1.5"/><circle class="k p1" cx="18" cy="25" r="1.7"/><circle class="k p2" cx="24" cy="25" r="1.7"/><circle class="k p3" cx="30" cy="25" r="1.7"/><circle class="k p2" cx="18" cy="31" r="1.7"/><circle class="k p3" cx="24" cy="31" r="1.7"/><circle class="k p1" cx="30" cy="31" r="1.7"/><circle class="k p3" cx="18" cy="37" r="1.7"/><circle class="k p1" cx="24" cy="37" r="1.7"/><circle class="k p2" cx="30" cy="37" r="1.7"/>`
	},
	percent: {
		label: 'Tax',
		svg: `<path class="bar" d="M13 35L35 13"/><circle class="f c1" cx="14.5" cy="14.5" r="5"/><circle class="f c2" cx="33.5" cy="33.5" r="5"/>`
	},
	card: {
		label: 'Card',
		svg: `<g class="cd"><rect class="f" x="5" y="11" width="38" height="26" rx="4"/><path d="M5 19.5h38"/><rect class="k" x="10" y="25.5" width="7" height="5.5" rx="1.4"/><path d="M29 30.5h8"/></g>`
	},
	cheque: {
		label: 'Cheque',
		svg: `<rect class="f" x="4" y="12" width="40" height="24" rx="3"/><path d="M9 19.5h12"/><rect x="30" y="17" width="9.5" height="6" rx="1.2"/><path class="sig" pathLength="1" d="M9 30.5c1.6-3.6 2.8-3.6 3.6-.4s1.9 3.2 3.5-.4 2.8-3.2 3.5 0 1.8 2.8 3.4.2"/>`
	},
	stamp: {
		label: 'Approved',
		svg: `<g class="st"><path class="f" d="M24 6a5.2 5.2 0 0 1 5.2 5.2c0 3.3-2.2 5.3-2.2 9.8h-6c0-4.5-2.2-6.5-2.2-9.8A5.2 5.2 0 0 1 24 6z"/><path class="f" d="M13 21h22a2 2 0 0 1 2 2v6H11v-6a2 2 0 0 1 2-2z"/></g><path class="mk" d="M12 39h24"/>`
	},
	gauge: {
		label: 'Dashboard',
		svg: `<path class="f" d="M6.5 35a17.5 17.5 0 0 1 35 0z"/><path d="M24 22.5v-2.5M12.7 26.5l-1.8-1.5M35.3 26.5l1.8-1.5"/><path class="nd" d="M24 35l7.5-9"/><circle class="k" cx="24" cy="35" r="2.3"/>`
	},
	document: {
		label: 'Document',
		svg: `<path class="f" d="M13 6h15l9 9v25a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M28 6v9h9"/><path class="l1" pathLength="1" d="M16 23.5h16"/><path class="l2" pathLength="1" d="M16 29.5h16"/><path class="l3" pathLength="1" d="M16 35.5h9"/>`
	},
	folder: {
		label: 'Folder',
		svg: `<path class="f" d="M6 13a3 3 0 0 1 3-3h9l4 5h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/><g class="pp"><path class="f" d="M13 18h22v9H13z"/></g><path class="f fl" d="M6 24h36v13a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/>`
	},
	clipboard: {
		label: 'Notes',
		svg: `<rect class="f" x="10" y="9" width="28" height="34" rx="3.5"/><rect class="k" x="17.5" y="5.5" width="13" height="7" rx="2"/><path class="l1" pathLength="1" d="M16 21.5h16"/><path class="l2" pathLength="1" d="M16 27.5h16"/><path class="l3" pathLength="1" d="M16 33.5h9"/>`
	},
	sign: {
		label: 'Signature',
		svg: `<path d="M7 40h34"/><path class="sig" pathLength="1" d="M8 33c2.5-7 4.5-7 5.5-1.5s3 4 5-1.5 4-4 5 .5 2.5 2 4-.5"/><g class="pen"><path class="f" d="M36.5 6l5.5 5.5-11 11-6.5 1 1-6.5z"/></g>`
	},
	paperclip: {
		label: 'Attachment',
		svg: `<g class="clip"><path d="M33 17L19.5 30.5a4.3 4.3 0 0 0 6 6l15-15a8 8 0 0 0-11.3-11.3L13 26.5a11.5 11.5 0 0 0 16.3 16.3L41 31"/></g>`
	},
	printer: {
		label: 'Print',
		svg: `<path d="M14 18V7h20v11"/><g class="pp"><path class="f" d="M14 29h20v13H14z"/><path d="M18.5 38.5h11"/></g><rect class="f" x="6" y="18" width="36" height="17" rx="3.5"/><circle class="k" cx="35.5" cy="24" r="1.5"/><path d="M12 29h24"/>`
	},
	mail: {
		label: 'Mail',
		svg: `<g class="env"><rect class="f" x="5" y="11" width="38" height="26" rx="3.5"/><path d="M6.5 13.5L24 26l17.5-12.5"/></g><circle class="k nt" cx="40" cy="11" r="3.6"/>`
	},
	upload: {
		label: 'Upload',
		svg: `<path d="M7 30v8a3 3 0 0 0 3 3h28a3 3 0 0 0 3-3v-8"/><g class="up"><path d="M24 31V8M15 17l9-9 9 9"/></g>`
	},
	search: {
		label: 'Search',
		svg: `<g class="mag"><circle class="f" cx="21" cy="21" r="13"/><path class="gl" d="M14.5 20a6.5 6.5 0 0 1 6-6"/><path d="M31 31l11 11"/></g>`
	},
	gear: {
		label: 'Settings',
		svg: `<g class="cog"><path class="f" d="M36.5 20.5L41.0 21.1L41.0 26.9L36.5 27.5L35.3 30.4L38.0 33.9L33.9 38.0L30.4 35.3L27.5 36.5L26.9 41.0L21.1 41.0L20.5 36.5L17.6 35.3L14.1 38.0L10.0 33.9L12.7 30.4L11.5 27.5L7.0 26.9L7.0 21.1L11.5 20.5L12.7 17.6L10.0 14.1L14.1 10.0L17.6 12.7L20.5 11.5L21.1 7.0L26.9 7.0L27.5 11.5L30.4 12.7L33.9 10.0L38.0 14.1L35.3 17.6z"/><circle cx="24" cy="24" r="5.5"/></g>`
	},
	lock: {
		label: 'Lock',
		svg: `<path class="sh" d="M15 21v-6a9 9 0 0 1 18 0v6"/><rect class="f" x="9" y="21" width="30" height="22" rx="4"/><circle class="k" cx="24" cy="30" r="2.4"/><path d="M24 32v4.5"/>`
	},
	key: {
		label: 'Key',
		svg: `<g class="ky"><circle class="f" cx="14.5" cy="24" r="8.5"/><path d="M23 24h20M36 24v6.5M42.5 24v5"/></g>`
	},
	shield: {
		label: 'Secure',
		svg: `<g class="sd"><path class="f" d="M24 5l15 5.5v11c0 10-6.5 17-15 21-8.5-4-15-11-15-21v-11z"/></g><path class="ck" pathLength="1" d="M17 24l5 5 9.5-10.5"/>`
	},
	person: {
		label: 'Client',
		svg: `<g class="hd"><circle class="f" cx="24" cy="15" r="7.5"/></g><path class="f" d="M8.5 42c0-9 6.5-14.5 15.5-14.5S39.5 33 39.5 42z"/>`
	},
	badge: {
		label: 'ID badge',
		svg: `<path d="M16.5 5l7.5 8 7.5-8"/><g class="bd"><rect class="f" x="11" y="13" width="26" height="30" rx="3.5"/><circle cx="24" cy="24.5" r="4.5"/><path d="M17.5 36h13"/></g>`
	},
	appointment: {
		label: 'Appointment',
		svg: `<g class="cal"><rect class="f" x="7" y="10" width="34" height="32" rx="4.5"/><path d="M7 19h34M16 6v7M32 6v7"/></g><path class="ck" pathLength="1" d="M17 30.5l5 5 9.5-10.5"/>`
	},
	clock: {
		label: 'Clock',
		svg: `<circle class="f" cx="24" cy="24" r="17.5"/><path class="hh" d="M24 24h7"/><path class="mm" d="M24 24V12"/><circle class="k" cx="24" cy="24" r="1.8"/>`
	},
	stopwatch: {
		label: 'Timer',
		svg: `<g class="btn"><path d="M24 12.5V7M19.5 6.5h9"/></g><path d="M35.5 15.5l2.5-2.5"/><circle class="f" cx="24" cy="27.5" r="15"/><path class="hand" d="M24 27.5v-9"/><circle class="k" cx="24" cy="27.5" r="1.8"/>`
	},
	bell: {
		label: 'Reminder',
		svg: `<g class="bl"><path class="f" d="M24 7a11 11 0 0 1 11 11c0 7 2.5 10 4.5 12.5h-31C10.5 28 13 25 13 18A11 11 0 0 1 24 7z"/><path d="M20 35.5a4 4 0 0 0 8 0"/></g><path class="wv" d="M40 8.5c1.8 2 2.8 4.3 3 7M8 8.5c-1.8 2-2.8 4.3-3 7"/>`
	},
	checklist: {
		label: 'Tasks',
		svg: `<path class="t1" pathLength="1" d="M6 11l3.5 3.5L15.5 7.5"/><path d="M22 11h20"/><path class="t2" pathLength="1" d="M6 24l3.5 3.5 6-7"/><path d="M22 24h20"/><path class="t3" pathLength="1" d="M6 37l3.5 3.5 6-7"/><path d="M22 37h12"/>`
	},
	kanban: {
		label: 'Workflow',
		svg: `<rect x="5" y="8" width="10.5" height="32" rx="2.5"/><rect x="18.8" y="8" width="10.5" height="32" rx="2.5"/><rect x="32.5" y="8" width="10.5" height="32" rx="2.5"/><rect class="k mv" x="7.8" y="11.5" width="5" height="6" rx="1.2"/><rect class="k" x="21.5" y="20.5" width="5" height="6" rx="1.2"/><rect class="k" x="35.3" y="11.5" width="5" height="6" rx="1.2"/><rect class="k" x="35.3" y="20.5" width="5" height="6" rx="1.2"/>`
	},
	chat: {
		label: 'Messages',
		svg: `<g class="bb"><path class="f" d="M10 8h28a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H22.5l-8.5 7.5V32H10a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z"/></g><circle class="k d1" cx="17" cy="20" r="1.9"/><circle class="k d2" cx="24" cy="20" r="1.9"/><circle class="k d3" cx="31" cy="20" r="1.9"/>`
	},
	call: {
		label: 'Call',
		svg: `<g class="hs"><path class="f" d="M11 8h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1.5c1 7 6 13 15.5 15.5V32a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3C20 39 9 28 9 13v-3a2 2 0 0 1 2-2z"/></g><path class="w1" d="M27 15a6 6 0 0 1 6 6"/><path class="w2" d="M27 8.5A12.5 12.5 0 0 1 39.5 21"/>`
	},
	video: {
		label: 'Meeting',
		svg: `<rect class="f" x="5" y="13" width="26" height="22" rx="4"/><path class="f" d="M31 21l11-6v18l-11-6z"/><circle class="k rec" cx="11.5" cy="19.5" r="2.2"/>`
	},
	truck: {
		label: 'Delivery van',
		svg: `<g class="van"><rect class="f" x="4" y="12" width="23" height="21" rx="2.5"/><path class="f" d="M27 18h8l7 8v7H27z"/></g>${wheel(13, 35)}${wheel(34, 35)}<path class="road" d="M3 43h42"/>`
	},
	/* ---- interface: the small icons an app needs around its content ---- */
	apps: {
		label: 'Apps',
		svg: `<rect class="f a1" x="7" y="7" width="14" height="14" rx="3.5"/><rect class="f a2" x="27" y="7" width="14" height="14" rx="3.5"/><rect class="f a3" x="7" y="27" width="14" height="14" rx="3.5"/><rect class="f a4" x="27" y="27" width="14" height="14" rx="3.5"/>`
	},
	'chevron-right': {
		label: 'Chevron right',
		svg: `<g class="ch"><path d="M18 9l15 15-15 15"/></g>`
	},
	'chevron-left': {
		label: 'Back',
		svg: `<g class="ch"><path d="M30 9L15 24l15 15"/></g>`
	},
	'chevron-down': {
		label: 'Chevron down',
		svg: `<g class="ch"><path d="M9 17l15 15 15-15"/></g>`
	},
	'arrow-up': {
		label: 'Arrow up',
		svg: `<g class="ar"><path d="M24 40V9M12 21L24 9l12 12"/></g>`
	},
	'arrow-down': {
		label: 'Arrow down',
		svg: `<g class="ar"><path d="M24 8v31M12 27l12 12 12-12"/></g>`
	},
	'arrow-out': {
		label: 'Money out',
		svg: `<g class="ar"><path d="M13 35L35 13M17 13h18v18"/></g>`
	},
	'arrow-in': {
		label: 'Money in',
		svg: `<g class="ar"><path d="M35 13L13 35M31 35H13V17"/></g>`
	},
	close: {
		label: 'Close',
		svg: `<g class="x"><path d="M12 12l24 24M36 12L12 36"/></g>`
	},
	check: {
		label: 'Done',
		svg: `<path class="tick" pathLength="1" d="M9 25l10 10 20-21"/>`
	},
	refresh: {
		label: 'Refresh',
		svg: `<g class="spin"><path d="M39 24a15 15 0 1 1-4.4-10.6"/><path d="M35 5v8h-8"/></g>`
	},
	pencil: {
		label: 'Edit',
		svg: `<g class="pen"><path class="f" d="M30 9l9 9-20 20-11 2 2-11z"/><path d="M25.5 13.5l9 9"/></g>`
	},
	trash: {
		label: 'Delete',
		svg: `<g class="lid"><path d="M8 13h32M19 13V9.5a2.5 2.5 0 0 1 2.5-2.5h5a2.5 2.5 0 0 1 2.5 2.5V13"/></g><path class="f" d="M11.5 17h25l-2 22a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3z"/><path d="M20 23.5v12M28 23.5v12"/>`
	},
	swap: {
		label: 'Transfer',
		svg: `<g class="r1"><path d="M9 16h27M30 10l6 6-6 6"/></g><g class="r2"><path d="M39 32H12M18 26l-6 6 6 6"/></g>`
	},
	star: {
		label: 'Star',
		svg: `<path class="f st" d="M24 6l5.3 11.2 12.2 1.5-9 8.4 2.3 12.1L24 33.3l-10.8 5.9 2.3-12.1-9-8.4 12.2-1.5z"/>`
	},
	'face-id': {
		label: 'Face ID',
		svg: `<g class="fr"><path d="M7 16v-4a5 5 0 0 1 5-5h4M32 7h4a5 5 0 0 1 5 5v4M41 32v4a5 5 0 0 1-5 5h-4M16 41h-4a5 5 0 0 1-5-5v-4"/></g><g class="face"><path d="M18 18.5v3M30 18.5v3M24.5 18.5v7.5h-2.5"/><path d="M18.5 31a8 8 0 0 0 11 0"/></g>`
	},
	download: {
		label: 'Download',
		svg: `<path d="M7 30v8a3 3 0 0 0 3 3h28a3 3 0 0 0 3-3v-8"/><g class="dn"><path d="M24 8v23M15 22l9 9 9-9"/></g>`
	},
	offline: {
		label: 'Offline',
		svg: `<path class="f" d="M14 37a8 8 0 1 1 1.6-15.8A10 10 0 0 1 34.6 20a8.5 8.5 0 1 1 .4 17z"/><path class="sl" d="M8 7l32 34"/>`
	},
	copy: {
		label: 'Copy',
		svg: `<path d="M13 33h-3a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v2"/><g class="top"><rect class="f" x="17" y="15" width="24" height="27" rx="3.5"/></g>`
	},
	camera: {
		label: 'Camera',
		svg: `<path class="f" d="M7 17.5a3.5 3.5 0 0 1 3.5-3.5h5.5l3-5h10l3 5h5.5a3.5 3.5 0 0 1 3.5 3.5V36a3.5 3.5 0 0 1-3.5 3.5h-27A3.5 3.5 0 0 1 7 36z"/><g class="lens"><circle cx="24" cy="26" r="7"/></g><circle class="k fl" cx="35" cy="20" r="1.6"/>`
	},
	filter: {
		label: 'Filter',
		svg: `<path class="l1" d="M8 14h32"/><path class="l2" d="M13 24h22"/><path class="l3" d="M19 34h10"/>`
	},
	'sign-out': {
		label: 'Sign out',
		svg: `<path d="M21 8H11a3 3 0 0 0-3 3v26a3 3 0 0 0 3 3h10"/><g class="ar"><path d="M18 24h22M32 16l8 8-8 8"/></g>`
	}
};
