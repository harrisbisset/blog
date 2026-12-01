<script>
	const { children } = $props();
</script>

<div class="my-4 w-fit max-w-measure bg-marigold px-2 py-1 font-bold">
	{@render children?.()}
</div>
