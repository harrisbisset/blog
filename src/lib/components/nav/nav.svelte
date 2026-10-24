<script lang="ts">
	import { onMount } from 'svelte';

	let navbar: HTMLElement;
	onMount(() => {
		document.addEventListener('scroll', function (e) {
			if (navbar == null) return;

			if (window.pageYOffset > 15) {
				navbar.style.boxShadow = '0px 8px 6px -8px var(--color-highlight-2)';
			} else {
				navbar.style.boxShadow = '';
			}
		});
	});

	const routes = ['', 'blog', 'board'];
</script>

<div class="fixed z-50 flex w-full items-center justify-center">
	<nav
		class="flex w-5/6 flex-col items-center justify-center gap-2 bg-white px-2 py-2 md:h-16 md:w-1/2 md:flex-row md:gap-8 md:px-10 md:py-0.5"
		bind:this={navbar}
	>
		<div class="flex flex-row gap-2">
			{#each routes as route}
				<a class="group flex flex-nowrap px-1 italic" href={`/${route}`}>
					<span>/</span><span class="pl-0 transition-all group-hover:pl-1">
						{#if route != ''}
							{route}
						{:else}
							bisset.dev
						{/if}
					</span>
					<div class="pl-1 transition-all group-hover:pl-0"></div>
				</a>
			{/each}
		</div>
	</nav>
</div>
