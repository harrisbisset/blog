<script lang="ts">
	import SlashLink from '$lib/components/util/slashlink.svelte';
	import Title from '$lib/components/util/title.svelte';
	import type { commentary_t } from '$lib/data/board/index.js';

	const { data } = $props();

	const component: commentary_t | undefined = $derived(
		data.boards
			.find((board) => board.title == data.board_name)
			?.comments.find((comment) => comment.name == data.comment_name)
	);
</script>

<SlashLink crumb href={`/board/${data.board_name}`}>{data.board_name}</SlashLink>

<!-- gap-4, not the usual gap-6 under a page title: as in a post, the first paragraph's
     own 8px makes up the 24px -->
<div class="flex flex-col gap-4">
	<Title>{data.title}</Title>

	<div class="copy copy-notes">
		{#if component != undefined}
			<component.component />
		{/if}
	</div>
</div>
