<!-- The logo mark: a speech bubble repeated inside itself, the question and its echo (same shape as static/favicon.svg). -->
<script lang="ts">
	let { size = 24 }: { size?: number } = $props();
</script>

<svg class="mark" width={size} height={size} viewBox="16 16 224 224" aria-hidden="true">
	<path
		fill-rule="evenodd"
		d="M128 16A112 112 0 0 1 128 240H16V128A112 112 0 0 1 128 16ZM117 68A71 71 0 0 1 117 210H46V139A71 71 0 0 1 117 68ZM113 104A39 39 0 0 1 113 182H74V143A39 39 0 0 1 113 104Z"
	/>
</svg>

<style>
	.mark {
		flex: none;
		display: block;
		fill: var(--accent);
	}
</style>
