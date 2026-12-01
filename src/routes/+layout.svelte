<script lang="ts">
	import { page } from '$app/state';
	import Nav from '$lib/components/nav/nav.svelte';
	import '../app.css';

	let { children } = $props();

	// pages name themselves by returning `title` from their load
	const title = $derived(page.error ? String(page.status) : page.data.title);
</script>

<svelte:head>
	<title>{title ? `${title} | bisset.dev` : 'bisset.dev'}</title>
</svelte:head>

<Nav />

<!-- Every page is this one column. Nothing below narrows it: text holds itself to the
     reading measure, so each page's title rule runs the same width as the nav. -->
<main class="shell pt-6 pb-24 md:pt-12">
	{@render children?.()}
</main>
