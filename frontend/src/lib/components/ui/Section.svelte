<!-- Shared frame for a page section: anchor id, heading block, width, optional full-bleed backdrop. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '#lib/motion';

	let {
		id,
		title = '',
		intro = '',
		tone = 'plain',
		backdrop,
		children
	}: {
		id: string;
		title?: string;
		intro?: string;
		tone?: 'plain' | 'alt' | 'dark';
		backdrop?: Snippet;
		children: Snippet;
	} = $props();
</script>

<section {id} class="section {tone}" class:pictured={backdrop} data-tone={tone}>
	{#if backdrop}{@render backdrop()}{/if}
	<div class="inner">
		{#if title}
			<header>
				<h2 use:reveal>{title}</h2>
				{#if intro}<p class="intro" use:reveal={{ step: 1 }}>{intro}</p>{/if}
			</header>
		{/if}
		{@render children()}
	</div>
</section>

<style>
	.section {
		position: relative;
		isolation: isolate;
		padding: var(--section-gap) var(--gutter);
	}
	.alt {
		background: var(--bg-alt);
	}
	.dark {
		background: var(--bg);
		color: var(--text);
	}
	.inner {
		max-width: var(--content-width);
		margin: 0 auto;
	}
	header {
		display: grid;
		grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		gap: var(--space-5) var(--space-8);
		align-items: end;
		margin-bottom: var(--space-8);
	}
	h2 {
		font-size: var(--text-2xl);
		letter-spacing: -0.03em;
		line-height: 1;
	}
	.intro {
		color: var(--text-muted);
		font-size: var(--text-lg);
		line-height: 1.5;
	}
	/* With a picture behind it, the heading block leaves the picture room to be seen. */
	.pictured {
		padding-top: clamp(6rem, 9vw, 9rem);
	}
	.pictured header {
		grid-template-columns: minmax(0, 34rem);
		align-content: start;
		min-height: clamp(21rem, 40vw, 40rem);
		margin-bottom: 0;
	}
	@media (max-width: 820px) {
		header,
		.pictured header {
			grid-template-columns: minmax(0, 1fr);
			margin-bottom: var(--space-7);
		}
		.pictured header {
			min-height: 112vw;
			margin-bottom: 0;
		}
	}
</style>
