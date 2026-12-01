<script lang="ts">
	import type { blog_post_t } from '$lib';
	import SlashLink from '$lib/components/util/slashlink.svelte';

	const { data } = $props();

	// derived, so following a link from one post to another swaps the post
	const component: blog_post_t | undefined = $derived(
		data.posts.find((post) => post.name == data.post_name)
	);
</script>

<SlashLink crumb href="/blog">blog</SlashLink>

<!-- the post brings its own title: its first <Heading> -->
<article class="copy">
	{#if component != undefined}
		<component.component />
	{/if}
</article>
