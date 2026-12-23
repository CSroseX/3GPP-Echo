<script lang="ts">
	import { tick } from 'svelte';
	import Section from '#lib/components/ui/Section.svelte';
	import SystemMap from '#lib/components/pipeline/SystemMap.svelte';
	import NodeDetail from '#lib/components/pipeline/NodeDetail.svelte';
	import { reveal } from '#lib/motion';
	import { pipeline } from '#lib/content/pipeline';

	const groupTitle = { offline: 'Ingestion', query: 'Serving', neutral: 'Serving', warn: 'Serving' } as const;

	let selectedId = $state(pipeline.initial);
	let panel: HTMLDivElement | undefined = $state();

	// The map is taller than the screen: bring the panel into view when a box is clicked.
	async function select(id: string) {
		selectedId = id;
		await tick();
		panel?.scrollIntoView({ block: 'nearest' });
	}
	const selected = $derived(pipeline.nodes.find((n) => n.id === selectedId) ?? pipeline.nodes.find((n) => n.detail)!);
</script>

<Section id="pipeline" title={pipeline.title} intro={pipeline.intro} tone="alt">
	<div use:reveal><SystemMap {selectedId} onselect={select} /></div>
	<div bind:this={panel} use:reveal>
		<NodeDetail node={selected} laneTitle={groupTitle[selected.tone ?? 'query']} />
	</div>
</Section>
