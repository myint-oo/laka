<script lang="ts">
	import { svg } from './svg';
	/** One Laka drawing. It plays while it, or its row, link or button, is pointed at, or while `go` is set.
	 *  `ui`: an interface icon (a chevron, a tab, a button's icon). Its line is a little bolder at small sizes, so it
	 *  reads beside text, and it stays still on touch screens, where a tap leaves things "pointed at". */
	let { name, size = 24, go = false, ui = false, label }: { name: string; size?: number; go?: boolean; ui?: boolean; label?: string } = $props();
	const html = $derived(svg(name));
</script>

{#if html}
	<span class="laka" class:go class:ui style:width="{size}px" style:height="{size}px" style:--laka-n={ui ? size : undefined} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>{@html html}</span>
{/if}
