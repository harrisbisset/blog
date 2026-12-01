<script lang="ts">
	import Board from '$lib/components/board/board.svelte';
	import Title from '$lib/components/util/title.svelte';

	const { data } = $props();
</script>

<div class="flex flex-col gap-6">
	<Title>{data.title}</Title>
	<Board boards={data.boards} />
</div>
