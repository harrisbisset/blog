<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { colour_t } from '.';
	import Flag from './flag.svelte';

	const {
		children,
		level = 1,
		colour = 'cobalt',
		subtitle
	}: {
		children: Snippet;
		level?: 1 | 2;
		colour?: colour_t;
		subtitle?: string;
	} = $props();
</script>

<!-- Every title on the site, sat on its flag: a page's h1, or a home section's h2.
     The gap to the flag scales with the heading (16px under the display size, 8px under
     a section heading). -->
<div class={['flex flex-col', level == 1 ? 'gap-4' : 'gap-2']}>
	<svelte:element
		this={`h${level}`}
		class={level == 1 ? 'title-display' : 'title-section lowercase'}
	>
		{@render children()}
	</svelte:element>

	{#if subtitle}
		<!-- pulled up so it groups with the title, and the flag underlines the pair.
		     A div, not a p: inside a post, `.copy p` would pad it. -->
		<div class="-mt-2 subtitle">{subtitle}</div>
	{/if}

	<Flag {colour} />
</div>
