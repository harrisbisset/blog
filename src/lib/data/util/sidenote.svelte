<script lang="ts">
	const { children } = $props();
</script>

<!-- in the text column (and held to its measure) until there is room to float beside it -->
<aside
	class="my-4 max-w-measure border-l-4 border-cobalt pl-3 text-base lg:float-right lg:clear-right lg:ml-8 lg:w-80"
>
	<div class="text-sm font-bold text-cobalt">Side note</div>

	{@render children?.()}
</aside>
