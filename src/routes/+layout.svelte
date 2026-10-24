<script lang="ts">
	import Nav from '$lib/components/nav/nav.svelte';
	import '../app.css';
	// import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<title>bisset.dev</title>
	<!-- <link rel="icon" href={favicon} /> -->
</svelte:head>

<Nav />
<div class="pt-26 md:pt-[100px] md:px-10">
	{@render children?.()}
</div>