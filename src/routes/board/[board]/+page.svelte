<script lang="ts">
	import type { board_t } from '$lib/data/board/index.js';

	const { data } = $props();

	let board: board_t | undefined = $state(undefined);

	data.boards.forEach((element) => {
		if (element.title == data.board_name) {
			board = element;
			return;
		}
	});

</script>

<div>
	<a href="/board">/ boards</a>
</div>

<div class="flex w-full justify-center">
	{#each board?.comments as comment}
		<div class="w-fit">
			<a href={`/board/${board?.title}/${comment.name}`} class="font-semibold text-lg">
				{comment.metadata.title}
			</a>
			{#if comment.metadata.date != undefined && comment.metadata.description != ''}
				<p class="text-sm italic">
					{comment.metadata.date}
				</p>
			{/if}
			{#if comment.metadata.description != undefined && comment.metadata.description != ''}
				<p class="text-sm italic">
					"{comment.metadata.description}"
				</p>
			{/if}
		</div>
	{/each}
</div>
