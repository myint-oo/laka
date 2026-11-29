<script lang="ts">
	import { svg } from './svg';

	/** One Laka drawing. It plays while it, or its row, link or button, is pointed at, or while `go` is set. */
	let { name, size = 24, go = false, label }: { name: string; size?: number; go?: boolean; label?: string } = $props();
	const html = $derived(svg(name));
</script>

{#if html}
	<span class="laka" class:go style:width="{size}px" style:height="{size}px" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>{@html html}</span>
{/if}
