<script lang="ts">
	import { formatDate } from '.';

	const {
		href,
		title,
		date,
		description,
		level = 2,
		featured = false,
		quoted = false
	}: {
		href: string;
		title: string;
		date?: string;
		description?: string;
		/** heading level: 2 under a page's h1, 3 under a home section's h2 */
		level?: 2 | 3;
		/** the lead entry: display-size title */
		featured?: boolean;
		/** board notes describe themselves with a quip rather than a summary */
		quoted?: boolean;
	} = $props();
</script>

<!-- a dated, titled link in a list: blog posts and board notes -->
<a {href} class={['group flex max-w-measure flex-col', featured ? 'gap-2' : 'gap-1']}>
	{#if date}
		<time class="meta" datetime={date}>{formatDate(date)}</time>
	{/if}

	<svelte:element
		this={`h${level}`}
		class={['slide', featured ? 'title-display' : 'title-section']}
	>
		{title}
	</svelte:element>

	{#if description}
		{#if quoted}
			<q class="quip">{description}</q>
		{:else}
			<p>{description}</p>
		{/if}
	{/if}
</a>
