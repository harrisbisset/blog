<script lang="ts">
	import Posts from '$lib/components/posts/posts.svelte';
	import Title from '$lib/components/util/title.svelte';

	const { data } = $props();
</script>

<div class="flex flex-col gap-6">
	<Title>{data.title}</Title>
	<Posts posts={data.posts} />
</div>
