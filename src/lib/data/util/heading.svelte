<script lang="ts">
	import Title from '$lib/components/util/title.svelte';

	const {
		heading,
		heading_level,
		sub_title
	}: { heading: string; heading_level: number; sub_title?: string } = $props();
</script>

<!-- Headings inside a post. Each carries its own space, so the rhythm is the same wherever
     the author puts it: a paragraph pads itself by 8px, which brings these to 24px under
     the title's flag, and 40px above / 12px below a section heading. -->
{#if heading_level == 1}
	<div class="pb-4">
		<Title subtitle={sub_title}>{heading}</Title>
	</div>
{:else}
	<div class="flex flex-col gap-2 pt-8 pb-1">
		<svelte:element
			this={`h${heading_level}`}
			class={heading_level == 2
				? 'text-2xl font-bold tracking-tight text-balance sm:text-3xl'
				: 'text-xl font-bold'}
		>
			{heading}
		</svelte:element>

		{#if sub_title}
			<div class="subtitle">{sub_title}</div>
		{/if}
	</div>
{/if}
