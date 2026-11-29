<script lang="ts">
	import 'laka/laka.css';
	let { children } = $props();
</script>

<svelte:head><title>Laka</title></svelte:head>

<div class="laka-site">{@render children()}</div>

<style>
	.laka-site {
		/* Light blue, Moon's favourite. */
		--sky: #e6f3ff;
		--ink: #173a5e;
		--muted: #56789a;
		--card: #ffffff;
		--line: color-mix(in srgb, var(--ink) 12%, transparent);
		min-height: 100dvh;
		background: var(--sky);
		color: var(--ink);
	}
	:global([data-theme='dark']) .laka-site {
		--sky: #0d1b2c;
		--ink: #b9e0ff;
		--muted: #7fa2c2;
		--card: #15283e;
	}
	:global(html:has(.laka-site)),
	:global(html:has(.laka-site) body) {
		background: var(--sky, #e6f3ff);
	}
	:global(html[data-theme='dark']:has(.laka-site)),
	:global(html[data-theme='dark']:has(.laka-site) body) {
		background: #0d1b2c;
	}
</style>
