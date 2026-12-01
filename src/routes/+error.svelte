<script lang="ts">
	import { page } from '$app/state';
	import SlashLink from '$lib/components/util/slashlink.svelte';
	import Title from '$lib/components/util/title.svelte';
</script>

<SlashLink crumb href="/">home</SlashLink>

<div class="flex flex-col gap-6">
	<Title>{page.status}</Title>
	<p class="text-lg lowercase">{page.error?.message}</p>
</div>
