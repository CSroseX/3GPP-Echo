<!--
	The system map: groups, boxes and right-angled arrows drawn on a fixed
	canvas from content/pipeline.ts, scaled to fit. Hover traces a box's
	connections; click selects it.
-->
<script lang="ts">
	import { pipeline, type MapNode } from '#lib/content/pipeline';
	import { route } from '#lib/map';

	let { selectedId, onselect }: { selectedId: string; onselect: (id: string) => void } = $props();

	const { width: W, height: H } = pipeline.canvas;
	const byId = new Map(pipeline.nodes.map((n) => [n.id, n]));
	const routes = pipeline.edges
		.map((e, i) => ({ e, i, r: route(e, byId) }))
		.filter((x): x is typeof x & { r: NonNullable<typeof x.r> } => x.r !== null);

	let hoverId = $state<string | null>(null);
	const focusId = $derived(hoverId);
	const linked = $derived.by(() => {
		if (!focusId) return null;
		const ids = new Set([focusId]);
		for (const { e } of routes) {
			if (e.from === focusId) ids.add(e.to);
			if (e.to === focusId) ids.add(e.from);
		}
		return ids;
	});
	const edgeOn = (from: string, to: string) => !focusId || from === focusId || to === focusId;

	// Scale the fixed canvas to the container; below a minimum, scroll sideways instead.
	let boxWidth = $state(W);
	const MIN = 0.8;
	const scale = $derived(Math.max(MIN, Math.min(1.1, (boxWidth - 2) / W)));

	/** Boxes with anything to say open the detail panel; the map itself carries names only. */
	const opens = (n: MapNode) => Boolean(n.detail || n.sub || n.lines);
	/** The one-line summary shows only where it stays readable; the panel always has it. */
	const showSub = (n: MapNode) => n.kind === 'mini' || (Boolean(n.sub) && !n.tech?.length && n.kind !== 'io' && n.h >= 80);
	/** Labels on a straight horizontal arrow sit above it, so the arrowhead stays visible. */
	const above = (e: (typeof pipeline.edges)[number]) => !e.via && e.fromSide !== 'b' && e.fromSide !== 't';
	const toneClass = (n: MapNode) => (n.tone ? `t-${n.tone}` : '');
</script>

<div class="frame" bind:clientWidth={boxWidth}>
	<div class="scroller">
		<div class="sizer" style="width: {W * scale}px; height: {H * scale}px">
			<div class="canvas diagram" role="group" aria-label="Diagram of the whole system" style="width: {W}px; height: {H}px; transform: scale({scale})">
				{#each pipeline.groups as g (g.id)}
					<div
						class="group g-{g.tone}"
						style="left: {g.x}px; top: {g.y}px; width: {g.w}px; height: {g.h}px"
						data-tour="group-{g.id}"
					>
						<span class="group-title">{g.title}</span>
					</div>
				{/each}

				<svg class="edges" width={W} height={H} viewBox="0 0 {W} {H}" aria-hidden="true">
					<defs>
						{#each ['main', 'branch', 'data'] as k (k)}
							<marker id="arrow-{k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
								<path d="M0 0 L10 5 L0 10 z" class="head-{k}" />
							</marker>
						{/each}
					</defs>
					{#each routes as { e, r, i } (i)}
						<path d={r.d} class="edge e-{e.kind}" class:dim={!edgeOn(e.from, e.to)} class:hot={focusId && edgeOn(e.from, e.to)} marker-end="url(#arrow-{e.kind})" />
					{/each}
				</svg>

				{#each routes as { e, r, i } (i)}
					{#if r.label}
						<span class="elabel l-{e.kind}" class:above={above(e)} class:dim={!edgeOn(e.from, e.to)} style="left: {r.label[0]}px; top: {r.label[1]}px">{e.label}</span>
					{/if}
				{/each}

				{#each pipeline.nodes as n (n.id)}
					<button
						class="node k-{n.kind} {toneClass(n)}"
						class:selected={selectedId === n.id}
						class:clickable={opens(n)}
						class:dim={linked && !linked.has(n.id)}
						style="left: {n.x}px; top: {n.y}px; width: {n.w}px; height: {n.h}px"
						data-tour="node-{n.id}"
						onmouseenter={() => (hoverId = n.id)}
						onmouseleave={() => (hoverId = null)}
						onfocus={() => (hoverId = n.id)}
						onblur={() => (hoverId = null)}
						onclick={() => opens(n) && onselect(n.id)}
						tabindex={opens(n) ? 0 : -1}
						aria-pressed={opens(n) ? selectedId === n.id : undefined}
					>
						{#if n.kind === 'decision'}
							<svg class="diamond" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
								<polygon points="50,2 98,50 50,98 2,50" />
							</svg>
							<span class="dtext">{n.title}</span>
						{:else}
							<span class="title">{n.title}</span>
							{#if showSub(n)}<span class="sub">{n.sub}</span>{/if}
							{#if n.tech?.length}
								<span class="tech">
									{#each n.tech as t (t)}<span class="chip">{t}</span>{/each}
								</span>
							{/if}
						{/if}
					</button>
				{/each}

			</div>
		</div>
	</div>
	<div class="legend">
		{#each pipeline.legend as item (item.kind)}
			<span class="lg"><svg width="34" height="10" aria-hidden="true"><path d="M1 5 H33" class="edge e-{item.kind}" /></svg>{item.label}</span>
		{/each}
		<span class="lg"><span class="lg-end">end</span>Run ends here</span>
	</div>
</div>

<style>
	.frame {
		width: 100%;
	}
	.scroller {
		overflow-x: auto;
		overflow-y: hidden;
		border-radius: var(--radius-lg);
		background: var(--surface);
		border: 1px solid var(--border);
	}
	.sizer {
		position: relative;
		overflow: hidden;
	}
	.canvas {
		position: absolute;
		top: 0;
		left: 0;
		transform-origin: 0 0;
		font-size: 15px;
	}

	/* Groups */
	.group {
		position: absolute;
		border: 1px solid var(--gc);
		border-radius: 12px;
		background: color-mix(in srgb, var(--gc) 4%, transparent);
	}
	.g-offline {
		--gc: var(--lane-offline);
	}
	.g-query {
		--gc: var(--lane-query);
	}
	.g-neutral {
		--gc: var(--border-strong);
		background: color-mix(in srgb, var(--surface) 70%, transparent);
		border-style: solid;
	}
	.group-title {
		position: absolute;
		top: -12px;
		left: 16px;
		padding: 0 8px;
		background: var(--surface);
		color: var(--gc);
		font-weight: 500;
		font-size: 16px;
		line-height: 1.4;
	}
	.g-neutral .group-title {
		color: var(--text-muted);
	}

	/* Edges */
	.edges {
		position: absolute;
		inset: 0;
		overflow: visible;
		pointer-events: none;
	}
	.edge {
		fill: none;
		stroke-width: 1.6;
		transition: opacity var(--dur) var(--ease), stroke-width var(--dur);
	}
	.e-main {
		stroke: var(--lane-query);
	}
	.e-branch {
		stroke: var(--text-faint);
		stroke-dasharray: 6 4;
	}
	.e-data {
		stroke: var(--lane-offline);
		stroke-dasharray: 2 4;
		stroke-linecap: round;
	}
	.head-main {
		fill: var(--lane-query);
	}
	.head-branch {
		fill: var(--text-faint);
	}
	.head-data {
		fill: var(--lane-offline);
	}
	.edge.hot {
		stroke-width: 2.6;
	}
	/* While a box is hovered, its connections run in the direction of the data. */
	@media (prefers-reduced-motion: no-preference) {
		.edge.hot {
			stroke-dasharray: 9 5;
			animation: run 600ms linear infinite;
		}
	}
	@keyframes run {
		to {
			stroke-dashoffset: -14;
		}
	}
	.dim {
		opacity: 0.15;
	}
	.elabel {
		position: absolute;
		transform: translate(-50%, -50%);
		padding: 0 2px;
		font-size: 14px;
		line-height: 1.3;
		font-weight: 500;
		background: var(--surface);
		color: var(--text-muted);
		white-space: nowrap;
		pointer-events: none;
		transition: opacity var(--dur);
	}
	.elabel.above {
		transform: translate(-50%, calc(-100% - 2px));
		background: none;
	}
	.l-main {
		color: var(--lane-query);
	}
	.l-data {
		color: var(--lane-offline);
	}

	/* Nodes */
	.node {
		position: absolute;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
		padding: 8px 12px;
		text-align: left;
		font: inherit;
		color: var(--text);
		background: var(--surface);
		border: 1px solid var(--nc, var(--border-strong));
		border-radius: 8px;
		cursor: default;
		transition:
			opacity var(--dur) var(--ease),
			background-color var(--dur) var(--ease),
			box-shadow 250ms var(--ease),
			scale 250ms var(--ease);
		overflow: hidden;
	}
	.node.clickable {
		cursor: pointer;
	}
	.node.clickable:hover {
		background: var(--surface-2);
		scale: 1.03;
		box-shadow: 0 10px 24px -10px rgba(20, 48, 120, 0.45);
	}
	.node.clickable:active {
		scale: 0.98;
	}
	.node.selected {
		box-shadow: 0 0 0 2px var(--nc, var(--accent));
		background: color-mix(in srgb, var(--nc, var(--accent)) 7%, var(--surface));
	}
	.t-offline {
		--nc: var(--lane-offline);
	}
	.t-query {
		--nc: var(--lane-query);
	}
	.t-warn {
		--nc: var(--stop);
	}
	.title {
		font-weight: 600;
		font-size: 17px;
		line-height: 1.25;
	}
	.sub {
		font-size: 14.5px;
		line-height: 1.35;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
		color: var(--text-muted);
	}
	.tech {
		margin-top: auto;
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
	}
	.chip {
		font-size: 14px;
		font-weight: 500;
		padding: 0 4px;
		border-radius: 4px;
		background: color-mix(in srgb, var(--nc, var(--text-muted)) 12%, transparent);
		color: var(--nc, var(--text-muted));
		white-space: nowrap;
	}

	/* Database-style boxes */
	.k-store {
		border-radius: 50% / 14px;
		padding-top: 20px;
	}
	/* Start / finish boxes */
	.k-io {
		border-radius: 999px;
		padding-left: 24px;
		padding-right: 24px;
		justify-content: center;
		background: color-mix(in srgb, var(--nc, var(--accent)) 8%, var(--surface));
	}
	/* Decision diamonds */
	.k-decision {
		background: transparent;
		border: 0;
		box-shadow: none;
		padding: 0;
		align-items: center;
		justify-content: center;
		overflow: visible;
	}
	.diamond {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.diamond polygon {
		fill: var(--surface-2);
		stroke: var(--text-faint);
		stroke-width: 1;
		vector-effect: non-scaling-stroke;
	}
	.dtext {
		position: relative;
		font-size: 14.5px;
		font-weight: 600;
		text-align: center;
		line-height: 1.2;
		padding: 0 12px;
	}
	/* Ends */
	.k-end {
		border-radius: 999px;
		align-items: center;
		justify-content: center;
		padding: 0 8px;
		background: var(--text);
		border-color: var(--text);
		color: var(--surface);
	}
	.k-end .title {
		white-space: nowrap;
		font-size: 14.5px;
		font-weight: 500;
	}
	/* Edge-case notes */
	.k-note {
		background: var(--surface-2);
		border: 1px solid var(--border);
	}
	.k-note .title {
		font-size: 17px;
	}
	/* Small observability boxes */
	.k-mini {
		flex-direction: row;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-style: dashed;
		box-shadow: none;
	}
	.k-mini .sub {
		white-space: nowrap;
	}

	/* Legend */
	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-5);
		margin-top: var(--space-3);
		font-size: var(--text-xs);
		color: var(--text-muted);
	}
	.lg {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.lg-end {
		display: inline-block;
		width: 34px;
		text-align: center;
		font-size: 12px;
		border-radius: 999px;
		background: var(--text);
		color: var(--surface);
	}
</style>
