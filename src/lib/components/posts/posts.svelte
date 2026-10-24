<script lang="ts">
	import type { blog_post_t } from '$lib';
	import Post from './post.svelte';
	import TopPost from './toppost.svelte';

	const { posts }: { posts: blog_post_t[] } = $props();
</script>


<div class="flex flex-col gap-4 h-full">
	{#each posts as post, i}
		{#if i == 0}
			<TopPost metadata={post.metadata} path={post.name} />
		{:else}
		<Post metadata={post.metadata} path={post.name} />
		{/if}
	{/each}
</div>