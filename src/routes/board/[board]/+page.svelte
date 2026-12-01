<script lang="ts">
	import Entry from '$lib/components/util/entry.svelte';
	import SlashLink from '$lib/components/util/slashlink.svelte';
	import Title from '$lib/components/util/title.svelte';
	import type { board_t } from '$lib/data/board/index.js';

	const { data } = $props();

	// derived, so following a link from one board to another swaps the list
	const board: board_t | undefined = $derived(
		data.boards.find((board) => board.title == data.board_name)
	);
</script>

<SlashLink crumb href="/board">boards</SlashLink>

<div class="flex flex-col gap-6">
	<Title>{data.board_name}</Title>

	<div class="flex flex-col gap-8">
		{#each board?.comments ?? [] as comment}
			<Entry
				href={`/board/${data.board_name}/${comment.name}`}
				title={comment.metadata?.title ?? comment.name}
				date={comment.metadata?.date}
				description={comment.metadata?.description}
				quoted
			/>
		{/each}
	</div>
</div>
