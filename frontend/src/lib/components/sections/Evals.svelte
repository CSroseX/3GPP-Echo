<script lang="ts">
	import Section from '#lib/components/ui/Section.svelte';
	import { reveal } from '#lib/motion';
	import { evals } from '#lib/content/evals';

	const statusClass = { met: 'ok', tight: 'warn', missed: 'stop' } as const;
</script>

<Section id="evals" title={evals.title} intro={evals.intro}>
	<div class="block">
		<h3>{evals.testSet.title}</h3>
		<p class="caption">{evals.testSet.total} questions</p>
		<div class="groups">
			{#each evals.testSet.groups as g, i (g.label)}
				<div class="group g{i}" style="--n: {g.count}" use:reveal={{ step: i * 2 }}>
					<div class="sheets" aria-hidden="true">{#each { length: g.count }, k (k)}<i style="--k: {k}"></i>{/each}</div>
					<p class="count">{g.count}</p>
					<p class="glabel">{g.label}</p>
					<p class="example">“{g.example}”</p>
				</div>
			{/each}
		</div>
	</div>

	<div class="block" data-tour="evals-criteria">
		<h3>{evals.criteria.title}</h3>
		<p class="caption">{evals.criteria.caption}</p>
		<div class="table-wrap">
			<table>
				<thead>
					<tr>
						<th scope="col">Rule</th>
						<th scope="col">Target</th>
						<th scope="col">Run 1</th>
						<th scope="col">Run 2</th>
						<th scope="col">Result</th>
					</tr>
				</thead>
				<tbody>
					{#each evals.criteria.rows as row, i (row.label)}
						<tr use:reveal class:missed={row.status === 'missed'} data-tour={row.status === 'tight' && i === evals.criteria.rows.findIndex((r) => r.status === 'tight') ? 'evals-tight' : undefined}>
							<th scope="row">{row.label}</th>
							<td class="mono" data-label="Target">{row.target}</td>
							<td class="mono" data-label="Run 1">{row.run1}</td>
							<td class="mono" data-label="Run 2">{row.run2}</td>
							<td data-label="Result"><span class="pill {statusClass[row.status]}">{evals.criteria.statusLabels[row.status]}</span></td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="note">{evals.criteria.note}</p>
	</div>

	<div class="block">
		<h3>{evals.progress.title}</h3>
		<p class="caption">{evals.progress.caption}</p>
		<ol class="bars">
			{#each evals.progress.steps as step, i (step.label)}
				<li class:now={i === evals.progress.steps.length - 1}>
					<span class="bar-label">{step.label}</span>
					<span class="track" aria-hidden="true">{#each { length: evals.progress.max }, k (k)}<i class:hit={k < step.value} style="--k: {k}"></i>{/each}</span>
					<span class="bar-value">{step.value}<span class="of">/{evals.progress.max}</span></span>
				</li>
			{/each}
		</ol>
	</div>

	<div class="closing">
		<div use:reveal>
			<h3>{evals.limits.title}</h3>
			<ul>
				{#each evals.limits.items as item (item)}<li>{item}</li>{/each}
			</ul>
		</div>
		<div use:reveal={{ step: 2 }}>
			<h3>{evals.dropped.title}</h3>
			<ul>
				{#each evals.dropped.items as d (d.what)}<li><strong>{d.what}</strong>{d.why}</li>{/each}
			</ul>
		</div>
	</div>
</Section>

<style>
	.block {
		margin-bottom: var(--section-gap-s);
	}
	h3 {
		font-size: var(--text-title);
		margin-bottom: var(--space-2);
	}
	.caption {
		font-size: var(--text-base);
		color: var(--text-muted);
		margin: 0 0 var(--space-5);
	}

	/* 40 questions, 40 sheets: the width of each group is its share. */
	.groups {
		display: grid;
		grid-template-columns: 21fr 8fr 11fr;
		gap: var(--space-5) clamp(1rem, 2.4vw, 2.25rem);
	}
	.sheets {
		display: grid;
		grid-template-columns: repeat(var(--n), minmax(0, 1fr));
		gap: 4px;
		height: clamp(8rem, 15vw, 14rem);
		margin-bottom: var(--space-5);
	}
	.sheets i {
		background: var(--accent);
		transform: skewY(-14deg);
		transform-origin: 0 100%;
	}
	/* The sheets stand up one after another; the one under the mouse is lifted out. */
	@media (prefers-reduced-motion: no-preference) {
		.sheets i {
			transition:
				translate 350ms var(--ease),
				clip-path 700ms var(--ease) calc(var(--k) * 28ms);
			clip-path: inset(0 0 0 0);
		}
		.group:global([data-reveal]:not([data-reveal='in'])) .sheets i {
			clip-path: inset(96% 0 0 0);
		}
	}
	.sheets i:hover {
		translate: 0 -14px;
	}
	.g1 .sheets i {
		background: var(--mark);
	}
	.g2 .sheets i {
		background: var(--text);
	}
	.count {
		font-size: clamp(3.5rem, 6.4vw, 6.25rem);
		letter-spacing: -0.04em;
		line-height: 0.9;
		font-weight: 500;
	}
	.glabel {
		margin-top: var(--space-3);
		font-size: var(--text-lg);
		line-height: 1.3;
		font-weight: 500;
	}
	.example {
		margin-top: var(--space-2);
		color: var(--text-muted);
		line-height: 1.5;
		max-width: 34ch;
	}

	.note {
		margin-top: var(--space-2);
		font-size: var(--text-xs);
		color: var(--text-muted);
	}
	.table-wrap {
		overflow-x: auto;
		border-top: 1px solid var(--border-strong);
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--text-sm);
	}
	th,
	td {
		padding: var(--space-4) var(--space-4) var(--space-4) 0;
		text-align: left;
		border-bottom: 1px solid var(--border);
		vertical-align: middle;
	}
	thead th {
		font-size: var(--text-xs);
		color: var(--text-muted);
	}
	tbody th {
		font-weight: 500;
	}
	tbody tr:last-child > * {
		border-bottom: 0;
	}
	tbody tr:hover > * {
		background: var(--surface-2);
	}
	tbody tr > * {
		transition: background-color var(--dur) var(--ease);
	}
	tr.missed {
		background: var(--stop-soft);
	}
	td.mono {
		white-space: nowrap;
	}
	.pill {
		display: inline-block;
		padding: 2px 8px;
		border-radius: var(--radius-xs);
		font-size: var(--text-xs);
		font-weight: 500;
		white-space: nowrap;
	}
	.pill.ok {
		background: var(--ok-soft);
		color: var(--ok);
	}
	.pill.warn {
		background: var(--warn-soft);
		color: var(--warn);
	}
	.pill.stop {
		background: var(--stop-soft);
		color: var(--stop);
	}

	.bars {
		display: grid;
		gap: var(--space-6);
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.bars li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-2) var(--space-6);
		align-items: end;
	}
	.bar-label {
		grid-column: 1 / -1;
		font-size: var(--text-lg);
	}
	.track {
		display: grid;
		grid-template-columns: repeat(29, minmax(0, 1fr));
		gap: clamp(2px, 0.4vw, 6px);
		height: clamp(3rem, 5.4vw, 5rem);
	}
	.track i {
		background: var(--bg-alt);
	}
	.track .hit {
		background: #a9c4fb;
		transition: background-color 250ms var(--ease);
	}
	li:hover .hit {
		background: var(--accent);
	}
	.now .hit {
		background: var(--accent);
	}
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.track .hit {
				animation: fill linear both;
				animation-timeline: view();
				animation-range: entry calc(20% + var(--k) * 3%) entry calc(80% + var(--k) * 4%);
			}
		}
	}
	@keyframes fill {
		from {
			transform: scaleY(0.12);
			transform-origin: 0 100%;
		}
		to {
			transform: none;
			transform-origin: 0 100%;
		}
	}
	.bar-value {
		min-width: 2.6em;
		text-align: right;
		font-size: clamp(2.5rem, 5.4vw, 5rem);
		line-height: 0.85;
		font-weight: 500;
		letter-spacing: -0.04em;
	}
	.of {
		font-size: 0.42em;
		letter-spacing: 0;
		color: var(--text-muted);
	}

	.closing {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--space-8);
		padding: clamp(1.5rem, 5vw, 4.5rem);
		background: var(--bg-alt);
		border-radius: var(--radius-lg);
	}
	.closing ul {
		display: grid;
		gap: var(--space-5);
		list-style: none;
		margin: var(--space-5) 0 0;
		padding: 0;
	}
	.closing li {
		line-height: 1.55;
	}
	.closing strong {
		display: block;
	}
	/* Phones: each rule becomes a small card instead of a wide table row. */
	@media (max-width: 640px) {
		thead {
			display: none;
		}
		table,
		tbody,
		tr,
		th,
		td {
			display: block;
		}
		tr {
			padding: var(--space-3) 0;
			border-bottom: 1px solid var(--border);
		}
		tbody th,
		td {
			border: 0;
			padding: 2px 0;
		}
		tbody th {
			font-weight: 500;
			margin-bottom: var(--space-1);
		}
		td {
			display: flex;
			justify-content: space-between;
		}
		td::before {
			content: attr(data-label);
			color: var(--text-muted);
			font-family: var(--font-sans);
		}
	}
	@media (max-width: 820px) {
		.groups,
		.closing {
			grid-template-columns: minmax(0, 1fr);
		}
		.sheets {
			height: 5.5rem;
			width: calc(var(--n) / 21 * 100%);
			margin-bottom: var(--space-4);
		}
		.bars li {
			column-gap: var(--space-3);
		}
	}
</style>
