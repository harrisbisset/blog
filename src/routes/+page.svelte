<script lang="ts">
	import HomeBoard from '$lib/components/board/homeboard.svelte';
	import HomePosts from '$lib/components/posts/homeposts.svelte';
	import LinkList from '$lib/components/util/linklist.svelte';

	const { data } = $props();
</script>

<h1 class="sr-only">bisset.dev</h1>

<!-- Every section is 48px from the next, at every width.
     phone: one column. tablet: posts, then boards, then projects beside articles.
     desktop: posts beside a column of the other three. -->
<div
	class="grid grid-cols-1 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16 xl:gap-x-24"
>
	<HomePosts posts={data.posts} />

	<div class="flex flex-col gap-12 md:grid md:grid-cols-2 md:gap-x-16 lg:flex">
		<div class="md:col-span-2">
			<HomeBoard boards={data.boards} />
		</div>
		<LinkList title="featured projects" colour="cobalt" items={data.projects} />
		<LinkList title="interesting articles" colour="marigold" items={data.articles} />
	</div>
</div>
