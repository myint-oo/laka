<script lang="ts">
	import { CATEGORIES, ICONS, Laka, names, svg } from 'laka';

	/** '' = the page's own ink, so it reads in light and dark. */
	const SWATCHES = ['', '#ff8fb1', '#f4c95d', '#7bd389', '#ff9f6b', '#a98bff'];
	let color = $state('');
	let stroke = $state(2);
	let playAll = $state(false);
	let q = $state('');
	/** The group chip that's on; '' = all groups. */
	let group = $state('');
	let copied = $state('');
	let page: HTMLElement;

	const drawings = names.filter((n) => n !== 'laka');
	/** Groups to show, each with the drawings that match. Search finds a drawing by its name, its label or its group. */
	const sections = $derived.by(() => {
		const t = q.trim().toLowerCase();
		return CATEGORIES.filter((c) => !group || c.name === group)
			.map((c) => ({
				name: c.name,
				drawings: !t || c.name.toLowerCase().includes(t) ? c.drawings : c.drawings.filter((n) => n.includes(t) || ICONS[n].label.toLowerCase().includes(t))
			}))
			.filter((c) => c.drawings.length);
	});

	/** The drawing with today's colour and stroke written in, so it looks right pasted anywhere. Still, no motion. */
	function standalone(name: string): string {
		const ink = color || getComputedStyle(page).getPropertyValue('--ink').trim();
		const soft = `color-mix(in srgb, ${ink} 22%, transparent)`;
		return svg(name, { size: 48 })
			.replace('<svg ', `<svg fill="none" stroke="${ink}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" `)
			.replaceAll(/class="([^"]*\b)?f(\b[^"]*)?"/g, `fill="${soft}"`)
			.replaceAll(/class="([^"]*\b)?k(\b[^"]*)?"/g, `fill="${ink}" stroke="none"`);
	}
	async function copy(name: string) {
		try {
			await navigator.clipboard.writeText(standalone(name));
			copied = name;
			setTimeout(() => copied === name && (copied = ''), 1400);
		} catch {
			copied = '';
		}
	}
</script>

<main class="page" bind:this={page} style:--laka-color={color || undefined} style:--laka-stroke={stroke}>
	<header class="hero">
		<span class="glow"><Laka name="laka" size={120} go label="Laka" /></span>
		<h1>Laka</h1>
		<p class="what">Hand-drawn icons that move the way the thing does. Point at one, tap to copy it.</p>
	</header>

	<section class="controls" aria-label="Try it">
		<div class="swatches" role="radiogroup" aria-label="Colour">
			{#each SWATCHES as c (c)}
				<button
					class="sw"
					class:on={c === color}
					class:auto={!c}
					style:--c={c || 'var(--ink)'}
					role="radio"
					aria-checked={c === color}
					aria-label={c || 'Page colour'}
					onclick={() => (color = c)}
				></button>
			{/each}
		</div>
		<label class="stroke">
			<span>Stroke</span>
			<input type="range" min="1" max="4" step="0.1" bind:value={stroke} />
			<span class="num">{stroke.toFixed(1)}</span>
		</label>
		<label class="all"><input type="checkbox" bind:checked={playAll} /> Play all</label>
		<input class="search" type="search" placeholder="Search {drawings.length} drawings or a group" bind:value={q} />
	</section>

	<nav class="groups" aria-label="Groups">
		<button class="chip" class:on={!group} onclick={() => (group = '')}>All</button>
		{#each CATEGORIES as c (c.name)}
			<button class="chip" class:on={group === c.name} onclick={() => (group = group === c.name ? '' : c.name)}>{c.name}</button>
		{/each}
	</nav>

	{#each sections as sec (sec.name)}
		<section class="sec" aria-labelledby="g-{sec.name}">
			<h2 id="g-{sec.name}">{sec.name} <span class="count">{sec.drawings.length}</span></h2>
			<ul class="grid">
				{#each sec.drawings as n (n)}
					<li>
						<button class="cell play" onclick={() => copy(n)} title="Copy {ICONS[n].label} as SVG">
							<Laka name={n} size={44} go={playAll} />
							<span class="name">{copied === n ? 'Copied' : ICONS[n].label}</span>
						</button>
					</li>
				{/each}
			</ul>
		</section>
	{:else}
		<p class="none">Nothing called “{q}”{group ? ` in ${group}` : ''} yet.</p>
	{/each}

	<footer class="more">
		<h2>Need one that isn't here?</h2>
		<p>
			Laka can't draw everything, so it teaches. The <a href="https://github.com/myint-oo/laka/blob/main/GUIDE.md">drawing guide</a> is the whole
			method: the grid, the line, the two fills, and how things should move. Follow it and your drawing sits beside these like it was always there.
		</p>
		<p>If an AI agent works on your project, run <code>npx laka teach</code> once. It tells the agent to read the guide before drawing an icon.</p>
	</footer>
</main>

<style>
	.page {
		max-width: 1100px;
		margin: 0 auto;
		padding: calc(var(--safe-top, 0px) + 48px) 16px calc(var(--safe-bottom, 0px) + 64px);
	}
	.hero {
		display: grid;
		justify-items: center;
		text-align: center;
		gap: 10px;
		margin-bottom: 36px;
	}
	.glow {
		display: grid;
		place-items: center;
		width: 180px;
		height: 180px;
		border-radius: 50%;
		background: radial-gradient(closest-side, color-mix(in srgb, var(--ink) 12%, transparent), transparent);
	}
	h1 {
		margin: 0;
		font-family: var(--font-num);
		font-size: clamp(2.6rem, 8vw, 4rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}
	.what {
		margin: 0;
		max-width: 34ch;
		color: var(--muted);
		font-size: 1.05rem;
	}
	.controls {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px 20px;
		padding: 12px 16px;
		margin: 0 -16px 20px;
		background: color-mix(in srgb, var(--sky) 88%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--line);
	}
	.swatches {
		display: flex;
		gap: 8px;
	}
	.sw {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		border: 0;
		padding: 0;
		background: var(--c);
		box-shadow: 0 0 0 1px var(--line);
		cursor: pointer;
	}
	.sw.on {
		box-shadow:
			0 0 0 2px var(--sky),
			0 0 0 4px var(--ink);
	}
	.stroke,
	.all {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--muted);
		font-size: 0.92rem;
		font-weight: 600;
	}
	.stroke input {
		width: 110px;
		accent-color: var(--ink);
	}
	.num {
		min-width: 2.2em;
		font-variant-numeric: tabular-nums;
		color: var(--ink);
	}
	.all input {
		accent-color: var(--ink);
	}
	.search {
		flex: 1 1 180px;
		min-width: 0;
		height: 40px;
		padding: 0 14px;
		border-radius: 12px;
		border: 1px solid var(--line);
		background: var(--card);
		color: var(--ink);
		font: inherit;
	}
	.groups {
		display: flex;
		gap: 8px;
		overflow-x: auto;
		margin: 0 -16px 8px;
		padding: 0 16px 4px;
		scrollbar-width: none;
	}
	.groups::-webkit-scrollbar {
		display: none;
	}
	.chip {
		flex: none;
		height: 34px;
		padding: 0 14px;
		border-radius: 17px;
		border: 1px solid var(--line);
		background: var(--card);
		color: var(--muted);
		font: inherit;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
	}
	.chip.on {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--sky);
	}
	.sec {
		margin-top: 28px;
	}
	h2 {
		display: flex;
		align-items: baseline;
		gap: 8px;
		margin: 0 0 12px;
		font-size: 1.15rem;
		font-weight: 700;
		letter-spacing: -0.01em;
	}
	.count {
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--muted);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
		gap: 12px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.cell {
		display: grid;
		justify-items: center;
		gap: 10px;
		width: 100%;
		padding: 20px 8px 14px;
		border: 0;
		border-radius: 20px;
		background: var(--card);
		color: inherit;
		font: inherit;
		cursor: pointer;
		box-shadow: 0 0 0 1px var(--line);
		transition: transform 160ms ease;
	}
	.cell:active {
		transform: scale(0.96);
	}
	.name {
		font-size: 0.8rem;
		color: var(--muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 100%;
	}
	.more {
		margin-top: 56px;
		padding: 24px;
		border-radius: 20px;
		background: var(--card);
		box-shadow: 0 0 0 1px var(--line);
	}
	.more p {
		margin: 8px 0 0;
		max-width: 62ch;
		color: var(--muted);
	}
	.more a {
		color: var(--ink);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.more code {
		padding: 2px 8px;
		border-radius: 8px;
		background: color-mix(in srgb, var(--ink) 10%, transparent);
		color: var(--ink);
		font-size: 0.92em;
	}
	.none {
		margin-top: 40px;
		text-align: center;
		color: var(--muted);
	}
	@media (max-width: 520px) {
		.grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 8px;
		}
		.stroke input {
			width: 90px;
		}
	}
</style>
