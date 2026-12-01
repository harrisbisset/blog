<script lang="ts">
	import type { colour_t } from '.';
	import BoxCase from './boxcase.svelte';

	const {
		title,
		colour,
		items
	}: {
		title: string;
		colour: colour_t;
		items: { name: string; href: string; description: string; published?: string }[];
	} = $props();
</script>

<!-- a titled list of outbound links: projects and articles -->
<BoxCase TitleComponent={title} {colour}>
	<ul class="flex flex-col divide-y-2 divide-dashed divide-ink/20">
		{#each items as item}
			<li class="flex flex-col gap-1 py-4 first:pt-0 last:pb-0">
				<div class="flex flex-wrap items-baseline gap-x-2">
					<h3 class="min-w-0 text-lg" title={item.href}>
						<!-- padded out to a 40px tap target without moving the text -->
						<a
							class="-my-2 inline-block py-2 italic"
							target="_blank"
							rel="noopener noreferrer"
							href={item.href}
						>
							{item.name}
						</a>
					</h3>
					{#if item.published}
						<span class="meta">{item.published}</span>
					{/if}
				</div>
				<p>{item.description}</p>
			</li>
		{/each}
	</ul>
</BoxCase>
