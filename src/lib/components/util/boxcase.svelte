<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { colour_t } from '.';
	import Title from './title.svelte';

	let {
		children,
		TitleComponent,
		colour
	}: {
		children: Snippet;
		TitleComponent: Snippet | string;
		colour: colour_t;
	} = $props();
</script>

<section class="flex flex-col gap-4">
	<Title level={2} {colour}>
		{#if typeof TitleComponent === 'string'}
			{TitleComponent}
		{:else}
			{@render TitleComponent()}
		{/if}
	</Title>
	{@render children?.()}
</section>
