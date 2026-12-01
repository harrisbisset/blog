<script lang="ts">
	import { page } from '$app/state';
	import SlashLink from '../util/slashlink.svelte';

	const routes = ['blog', 'board'];
</script>

<header class="sticky top-0 z-50 bg-paper">
	<nav class="shell flex h-16 items-center justify-between">
		<!-- the wordmark: a SlashLink in shape, but a size up and its slash is always cobalt -->
		<a class="group flex py-2.5 pr-1 text-lg font-bold tracking-tight" href="/">
			<span class="text-cobalt">/</span>
			<span class="slide">bisset.dev</span>
		</a>

		<!-- -mr-1 takes back the last link's pr-1 (room for its slide), so its text ends on
		     the content edge -->
		<div class="-mr-1 flex gap-5">
			{#each routes as route}
				<SlashLink
					href={`/${route}`}
					aria-current={page.url.pathname.startsWith(`/${route}`) ? 'page' : undefined}
				>
					{route}
				</SlashLink>
			{/each}
		</div>
	</nav>
</header>

<!-- The rule under the nav fades in over the first few pixels of scroll, with nothing tied
     to the scroll position: the rule is always there, stuck just below the header (top-16
     matches the nav's h-16), and a paper-coloured cover that scrolls away with the page
     hides it at the top. The cover only ever overlaps main's empty top padding. -->
<div class="pointer-events-none sticky top-16 z-40 -mb-0.5 h-0.5 bg-ink" aria-hidden="true"></div>
<div
	class="rule-cover pointer-events-none absolute inset-x-0 top-16 z-45 h-4.5"
	aria-hidden="true"
></div>

<style>
	/* solid over the 2px rule, then fading out, so the rule fades in over 16px of scroll */
	.rule-cover {
		background: linear-gradient(var(--color-paper) 2px, transparent);
	}
</style>
