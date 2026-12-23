<script lang="ts">
	import ClausePreview from './ClausePreview.svelte';
	import SheetField from '#lib/components/ui/SheetField.svelte';
	import { author } from '#lib/config/site';
	import { pointer, reveal } from '#lib/motion';
	import { pitch } from '#lib/content/pitch';

	const [lead, ...rest] = pitch.tiles;
</script>

<section id="pitch" class="hero">
	<div class="scene" use:pointer>
		<SheetField tone="day" alt={pitch.picture.alt} eager />
		<div class="inner copy">
			<h1>{#each pitch.headline as line (line)}<span><i>{line} </i></span>{/each}</h1>
			<p class="subline">{pitch.subline}</p>
			<div class="ctas">
				<a class="btn primary fx-btn" href={pitch.primaryCta.href}>{pitch.primaryCta.label}</a>
				<a class="btn secondary fx-btn" href={pitch.secondaryCta.href}>{pitch.secondaryCta.label}</a>
			</div>
		</div>
	</div>
	<div class="inner strip">
		<p>{pitch.picture.caption}</p>
		<p class="byline">
			{author.role} <strong>{author.name}</strong><br class="narrow" />
			{#if author.github}<a class="fx-link" href={author.github} target="_blank" rel="noopener">GitHub</a>{/if}
			{#if author.linkedin}<a class="fx-link" href={author.linkedin} target="_blank" rel="noopener">LinkedIn</a>{/if}
		</p>
	</div>
</section>

<ClausePreview />

<section class="figures" aria-label={pitch.tilesNote.label}>
	<div class="inner">
		<div class="lead" use:reveal>
			<p class="value">{lead.value}<span class="unit">{lead.unit}</span></p>
			<p class="label">{lead.label}</p>
		</div>
		<div class="rest">
			{#each rest as tile, i (tile.label)}
				<div use:reveal={{ step: i + 1 }}>
					<p class="value">{tile.value}{#if tile.unit}<span class="unit">{tile.unit}</span>{/if}</p>
					<p class="label">{tile.label}</p>
				</div>
			{/each}
			<a class="fx-link" href={pitch.tilesNote.href}>{pitch.tilesNote.label}</a>
		</div>
	</div>
</section>

<!-- The core idea: 4G on one side of the seam, 5G on the other. -->
<section class="problem">
	<div class="inner top">
		<h2 use:reveal>{pitch.problem.title}</h2>
		<p use:reveal={{ step: 1 }}>{pitch.problem.body}</p>
	</div>
	<div class="split">
		<p class="side old"><strong>{pitch.problem.sides.a.name}</strong> {pitch.problem.sides.a.spec}</p>
		<p class="side new"><strong>{pitch.problem.sides.b.name}</strong> {pitch.problem.sides.b.spec}</p>
		{#each pitch.problem.pairs as pair (pair.a)}
			<p class="term old"><span use:reveal={{ from: 'left' }}>{pair.a}</span></p>
			<span class="ne" use:reveal={{ from: 'pop', step: 3 }} role="img" aria-label="is not">≠</span>
			<p class="term new"><span use:reveal={{ from: 'right' }}>{pair.b}</span></p>
		{/each}
	</div>
	<div class="inner audience">
		<h3>{pitch.audience.title}</h3>
		<ul>
			{#each pitch.audience.items as item, i (item)}<li use:reveal={{ step: i }}>{item}</li>{/each}
		</ul>
	</div>
</section>

<style>
	.inner {
		width: 100%;
		max-width: var(--content-width);
		margin: 0 auto;
	}
	p {
		line-height: 1.5;
	}

	/* Hero: the picture fills the first screen, the words sit in its sky. */
	.hero {
		display: grid;
		grid-template-rows: 1fr auto;
		min-height: 100svh;
	}
	.scene {
		position: relative;
		isolation: isolate;
		min-height: 620px;
		padding: calc(var(--nav-height) + clamp(1.5rem, 4.5vh, 3.5rem)) var(--gutter) var(--space-6);
		background: #a9c7ff;
	}
	h1 {
		font-size: min(var(--text-hero), 12.2vh);
		line-height: 0.98;
		letter-spacing: -0.03em;
	}
	h1 span {
		display: block;
	}
	h1 i {
		display: inline-block;
		font-style: normal;
	}
	/* On load the words rise in reading order; on scroll they fade as the sheet passes them. */
	@media (prefers-reduced-motion: no-preference) {
		h1 i,
		.subline,
		.ctas {
			animation: rise 900ms var(--ease) backwards;
		}
		h1 span:nth-child(2) i {
			animation-delay: 90ms;
		}
		.subline {
			animation-delay: 200ms;
		}
		.ctas {
			animation-delay: 290ms;
		}
		@supports (animation-timeline: scroll()) {
			.copy {
				animation: leave linear both;
				animation-timeline: scroll(root);
				animation-range: 14svh 58svh;
			}
		}
	}
	@keyframes rise {
		from {
			opacity: 0;
			translate: 0 26px;
		}
	}
	@keyframes leave {
		to {
			opacity: 0;
			translate: 0 -30px;
		}
	}
	.subline {
		margin-top: var(--space-5);
		font-size: var(--text-lg);
		max-width: 33rem;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-top: var(--space-5);
	}
	.btn {
		display: inline-flex;
		align-items: center;
		height: 52px;
		padding: 0 24px;
		white-space: nowrap;
		border-radius: var(--radius);
		font-weight: 500;
	}
	.btn:hover {
		text-decoration: none;
	}
	.primary {
		background: var(--text);
		color: #fff;
	}
	.secondary {
		color: var(--text);
		background: #fff;
		--fill: var(--mark);
		--fill-text: var(--mark-ink);
	}
	.strip {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-2) var(--space-6);
		max-width: calc(var(--content-width) + 2 * var(--gutter));
		padding: var(--space-4) var(--gutter);
		font-size: var(--text-sm);
		color: var(--text-muted);
	}
	.byline a {
		margin-left: var(--space-3);
	}
	.narrow {
		display: none;
	}
	.byline strong {
		color: var(--text);
	}

	/* Figures: one leads, three support. */
	.figures {
		padding: var(--section-gap) var(--gutter);
	}
	.figures .inner {
		display: grid;
		grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		gap: var(--space-8);
		align-items: end;
	}
	.value {
		font-weight: 500;
		letter-spacing: -0.04em;
		line-height: 0.9;
		font-size: clamp(3rem, 5.4vw, 5.25rem);
	}
	.unit {
		margin-left: 0.45em;
		font-size: 0.42em;
		letter-spacing: -0.02em;
	}
	.lead .value {
		color: var(--accent);
		font-size: clamp(12rem, 33vw, 31rem);
		line-height: 0.74;
		margin-left: -0.04em;
	}
	.lead .unit {
		font-size: 0.24em;
		margin-left: 0.12em;
		color: var(--text);
	}
	.lead .label {
		margin-top: var(--space-7);
		font-size: var(--text-title);
		line-height: 1.25;
		color: var(--text);
		max-width: 24ch;
	}
	.label {
		color: var(--text-muted);
	}
	.rest {
		display: grid;
		gap: var(--space-7);
	}
	.rest .label {
		margin-top: var(--space-3);
		font-size: var(--text-lg);
	}

	/* The seam. */
	.top {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--space-5);
		align-items: end;
		padding: 0 var(--gutter);
		max-width: calc(var(--content-width) + 2 * var(--gutter));
		margin-bottom: var(--space-7);
	}
	h2 {
		font-size: var(--text-2xl);
		line-height: 1;
		letter-spacing: -0.03em;
	}
	.top p {
		font-size: var(--text-lg);
		color: var(--text-muted);
		max-width: 38ch;
		padding-left: var(--space-7);
	}
	.split {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 0 minmax(0, 1fr);
		align-items: center;
		row-gap: clamp(1.25rem, 3vw, 3rem);
		padding-block: var(--space-6) clamp(3rem, 6vw, 6rem);
		background: linear-gradient(90deg, #cfdfff 50%, var(--accent) 50%);
	}
	.old {
		grid-column: 1;
		padding-left: max(var(--gutter), (100vw - var(--content-width)) / 2);
	}
	.new {
		grid-column: 3;
		padding-inline: var(--space-7) var(--gutter);
		color: #fff;
	}
	.side {
		font-size: var(--text-base);
		padding-bottom: var(--space-5);
	}
	.side strong {
		margin-right: var(--space-2);
	}
	.term {
		font-family: var(--font-display);
		font-weight: 500;
		font-size: clamp(1.5rem, 7.2vw, 7.75rem);
		line-height: 1;
		letter-spacing: -0.04em;
		white-space: nowrap;
	}
	.term span {
		display: inline-block;
	}
	.ne {
		justify-self: center;
		display: grid;
		place-items: center;
		width: clamp(1.75rem, 4.6vw, 4.5rem);
		aspect-ratio: 1;
		background: var(--mark);
		color: var(--mark-ink);
		font-size: clamp(1.125rem, 3vw, 3rem);
		line-height: 1;
	}
	.audience {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-3) var(--space-7);
		max-width: calc(var(--content-width) + 2 * var(--gutter));
		padding: var(--space-7) var(--gutter) var(--section-gap);
	}
	h3 {
		font-size: var(--text-title);
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3) var(--space-6);
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: var(--text-lg);
		color: var(--text-muted);
	}

	@media (max-width: 820px) {
		/* The picture sits below the words: its lifted sheet starts about 100vw above the bottom edge. */
		.scene {
			min-height: 0;
			padding-top: calc(var(--nav-height) + var(--space-3));
			padding-bottom: 104vw;
			background: #8db4ff;
		}
		.hero {
			min-height: 0;
		}
		.subline {
			margin-top: var(--space-4);
			font-size: 1.0625rem;
		}
		h1 {
			font-size: clamp(2.5rem, 12vw, 5rem);
		}
		.figures .inner,
		.top {
			grid-template-columns: minmax(0, 1fr);
		}
		.top p {
			padding-left: 0;
		}
		.new {
			padding-left: var(--space-5);
		}
		.lead .label {
			margin-top: var(--space-6);
		}
		.narrow {
			display: block;
		}
		.byline a {
			margin: 0 var(--space-4) 0 0;
		}
	}
</style>
