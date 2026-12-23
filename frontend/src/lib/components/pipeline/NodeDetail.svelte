<!-- The panel under the diagram describing the selected step. -->
<script lang="ts">
	import type { MapNode } from '#lib/content/pipeline';

	let { node, laneTitle }: { node: MapNode; laneTitle: string } = $props();
	const d = $derived(node.detail);
</script>

<article class="detail" data-tour="pipeline-detail" aria-live="polite">
	{#key node.id}
		<div class="body">
			<div class="main">
				<h3>{node.title}</h3>
				<dl>
					{#if d}
						<dt>What it does</dt>
						<dd>{d.what}</dd>
						<dt>Why it exists</dt>
						<dd>{d.why}</dd>
					{/if}
					{#if node.sub || node.lines}
						<dt>In short</dt>
						<dd>
							{#if node.sub}{node.sub}{/if}
							{#each node.lines ?? [] as line (line)}<span class="line">{line}</span>{/each}
						</dd>
					{/if}
					{#if node.tech?.length}
						<dt>Built with</dt>
						<dd>{node.tech.join(', ')}</dd>
					{/if}
					<dt>Part of</dt>
					<dd>{laneTitle}</dd>
				</dl>
				{#if d?.points?.length}
					<ul>
						{#each d.points as point (point)}
							<li>{point}</li>
						{/each}
					</ul>
				{/if}
			</div>
			{#if d?.stat}
				<aside class="stat">
					<p class="value">{d.stat.value}</p>
					<p class="label">{d.stat.label}</p>
				</aside>
			{/if}
		</div>
	{/key}
</article>

<style>
	.detail {
		margin-top: var(--space-6);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		overflow: hidden;
	}
	.body {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 260px;
		gap: var(--space-6);
		padding: var(--space-6);
		animation: fade 260ms var(--ease);
	}
	.line {
		display: block;
	}
	h3 {
		font-size: var(--text-title);
		margin: 0 0 var(--space-5);
	}
	dl {
		display: grid;
		grid-template-columns: 9rem 1fr;
		gap: var(--space-2) var(--space-4);
		margin: 0;
	}
	dt {
		font-weight: 500;
		font-size: var(--text-sm);
		color: var(--text-muted);
		padding-top: 2px;
	}
	dd {
		margin: 0;
		max-width: 70ch;
	}
	ul {
		margin: var(--space-4) 0 0;
		padding-left: var(--space-5);
		color: var(--text-muted);
	}
	li {
		margin: var(--space-1) 0;
	}
	.stat {
		align-self: start;
		padding-left: var(--space-5);
		border-left: 1px solid var(--border);
	}
	.value {
		font-size: var(--text-figure);
		font-weight: 500;
		line-height: 1.05;
		white-space: nowrap;
		letter-spacing: -0.03em;
	}
	.label {
		font-size: var(--text-sm);
		color: var(--text-muted);
		line-height: 1.45;
		margin-top: var(--space-3);
	}
	@keyframes fade {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
	}
	@media (max-width: 760px) {
		.body {
			grid-template-columns: minmax(0, 1fr);
			padding: var(--space-5);
		}
		dl {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.stat {
			padding: var(--space-4) 0 0;
			border-left: 0;
			border-top: 1px solid var(--border);
		}
		dd {
			margin-bottom: var(--space-3);
		}
	}
</style>
