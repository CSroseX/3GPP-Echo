<!-- The logo mark: three lines of spec text on a flat tile (same glyph as static/favicon.svg). -->
<script lang="ts">
	let { size = 24 }: { size?: number } = $props();
</script>

<svg class="mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
	<rect width="32" height="32" rx="7" />
	<path d="M9 11h14M9 16h10M9 21h14" />
</svg>

<style>
	.mark {
		flex: none;
		display: block;
	}
	rect {
		fill: var(--accent);
	}
	path {
		stroke: var(--accent-text);
		stroke-width: 2.5;
		stroke-linecap: round;
	}
</style>
