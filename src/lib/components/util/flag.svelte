<script lang="ts">
	import type { colour_t } from '.';

	const { colour = 'cobalt' }: { colour?: colour_t } = $props();
</script>

<!-- a short run of checks sat on a rule: the underline for every title -->
<div class="flex items-end" aria-hidden="true">
	<div class="checks w-20 shrink-0" style:--check-colour={`var(--color-${colour})`}></div>
	<div class="h-0.5 flex-1 bg-ink"></div>
</div>
