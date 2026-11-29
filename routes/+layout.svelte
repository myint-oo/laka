<script lang="ts">
	import 'laka/laka.css';
	let { children } = $props();
</script>

<svelte:head><title>Laka</title></svelte:head>

<div class="laka-site">{@render children()}</div>

<style>
	.laka-site {
		--sky: #f6f2ff;
		--ink: #2b2350;
		--muted: #6b628f;
		--card: #ffffff;
		--line: color-mix(in srgb, var(--ink) 12%, transparent);
		min-height: 100dvh;
		background: var(--sky);
		color: var(--ink);
	}
	:global([data-theme='dark']) .laka-site {
		--sky: #15122b;
		--ink: #f4e7b0;
		--muted: #a99fd0;
		--card: #211c42;
	}
	:global(html:has(.laka-site)),
	:global(html:has(.laka-site) body) {
		background: var(--sky, #f6f2ff);
	}
	:global(html[data-theme='dark']:has(.laka-site)),
	:global(html[data-theme='dark']:has(.laka-site) body) {
		background: #15122b;
	}
</style>
