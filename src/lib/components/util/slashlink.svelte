<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	const {
		children,
		crumb = false,
		class: extra,
		...rest
	}: HTMLAnchorAttributes & { crumb?: boolean } = $props();
</script>

<!-- The site's one navigation link: /label, sliding on hover, with a cobalt slash when it
     is the current route. The nav uses it as is; `crumb` is the way back up, above a
     page's title.

     py-3 makes it a 48px tap target. In the nav that sits inside the 64px header; a crumb
     gives the top half back with -mt-3 so its text starts where the page starts, and
     pb-3 + mb-3 leaves 24px to the title below. -->
<a class={['group flex w-fit py-3 pr-1 font-bold', crumb && '-mt-3 mb-3', extra]} {...rest}>
	<span class="group-aria-[current=page]:text-cobalt">/</span>
	<span class="slide">{@render children?.()}</span>
</a>
