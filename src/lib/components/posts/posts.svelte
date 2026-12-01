<script lang="ts">
	import type { blog_post_t } from '$lib';
	import Entry from '../util/entry.svelte';

	const {
		posts,
		level = 2,
		featured = false
	}: {
		posts: blog_post_t[];
		level?: 2 | 3;
		/** give the newest post the display size */
		featured?: boolean;
	} = $props();
</script>

<div class="flex flex-col gap-8">
	{#each posts as post, i}
		<Entry
			href={`/blog/${post.name}`}
			title={post.metadata.title}
			date={post.metadata.date}
			description={post.metadata.description}
			{level}
			featured={featured && i == 0}
		/>
	{/each}
</div>
