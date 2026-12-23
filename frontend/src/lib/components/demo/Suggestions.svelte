<!-- Empty-chat state: a greeting and suggestion cards. -->
<script lang="ts">
	import { demo, exampleQuestion } from '#lib/content/demo';

	let { disabled, onpick }: { disabled: boolean; onpick: (q: string) => void } = $props();
</script>

<div class="empty">
	<h3>{demo.chat.greeting}</h3>
	<div class="grid" data-tour="demo-examples">
		{#each demo.examples as ex, i (ex.lead)}
			<button class="card fx-btn" style="--i: {i}" {disabled} onclick={() => onpick(exampleQuestion(ex))}>
				<span class="lead">{ex.lead}</span>
				<span class="rest">{ex.rest}</span>
			</button>
		{/each}
	</div>
</div>

<style>
	.empty {
		margin: auto 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}
	h3 {
		font-size: var(--text-lg);
		font-weight: 500;
	}
	.grid {
		width: 100%;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-3);
	}
	.card {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
		text-align: left;
		padding: var(--space-3) var(--space-4);
		background: transparent;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		color: var(--text);
		cursor: pointer;
		--fill: var(--surface-2);
		--fill-text: var(--text);
	}
	.card:hover:not(:disabled) {
		border-color: var(--accent);
	}
	@media (prefers-reduced-motion: no-preference) {
		.card,
		h3 {
			animation: arrive 500ms var(--ease) calc(var(--i, 0) * 70ms) backwards;
		}
	}
	@keyframes arrive {
		from {
			opacity: 0;
			translate: 0 12px;
		}
	}
	.card:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	.lead {
		font-weight: 500;
		font-size: var(--text-sm);
	}
	.rest {
		font-size: var(--text-sm);
		color: var(--text-muted);
	}
	@media (max-width: 560px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
