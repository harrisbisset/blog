<script lang="ts">
	import { type blog_post_t, BoxCase } from '$lib';
	import Posts from './posts.svelte';

	const { posts }: { posts: blog_post_t[] } = $props();
</script>

{#snippet title_component()}
	<span>latest</span>
	<a href="/blog" class="group inline-block">
		<span class="inline-block slide">posts</span>
	</a>
{/snippet}

<BoxCase colour="cobalt" TitleComponent={title_component}>
	<Posts {posts} level={3} featured />
</BoxCase>
