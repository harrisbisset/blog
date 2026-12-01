<script lang="ts">
	import { BoxCase } from '$lib';
	import Board from './board.svelte';
	import type { board_t } from '$lib/data/board';

	const { boards }: { boards: board_t[] } = $props();
</script>

{#snippet title_component()}
	<a href="/board" class="group inline-block">
		<span class="inline-block slide">boards</span>
	</a>
{/snippet}

<BoxCase colour="marigold" TitleComponent={title_component}>
	<Board {boards} level={3} />
</BoxCase>
