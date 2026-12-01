<script lang="ts">
	import type { board_t } from '$lib/data/board';

	const {
		boards,
		level = 2
	}: {
		boards: board_t[];
		/** heading level: 2 under a page's h1, 3 under a home section's h2 */
		level?: 2 | 3;
	} = $props();
</script>

<!-- as many 8rem-or-wider columns as fit: two side by side even on a 320px phone, and
     every column the same width however long a note's description is -->
<div class="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] items-start gap-6">
	{#each boards as board}
		<div class="flex min-w-0 flex-col gap-2">
			<svelte:element this={`h${level}`} class="text-lg font-bold">
				<a class="group block" href={`/board/${board.title}`}>
					<span class="inline-block slide">{board.title}</span>
				</a>
			</svelte:element>

			{#each board.comments.slice(0, 3) as comment}
				<div>
					<!-- padded out to fill the row pitch as a tap target, without moving the text -->
					<a href={`/board/${board.title}/${comment.name}`} class="-my-1 inline-block py-1 italic">
						{comment.name}
					</a>
					{#if comment.metadata?.description}
						<q class="block quip">{comment.metadata.description}</q>
					{/if}
				</div>
			{/each}
		</div>
	{/each}
</div>
