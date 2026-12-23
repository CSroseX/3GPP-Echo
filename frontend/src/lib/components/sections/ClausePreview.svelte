<!-- One recorded answer beside the clause it came from. Pick a part: its words light up in the clause. -->
<script lang="ts">
	import { demo } from '#lib/content/demo';
	import { reveal } from '#lib/motion';
	import { pitch } from '#lib/content/pitch';

	const p = pitch.preview;
	let active = $state(p.answer.parts[0].term);

	/** Splits "<A> := <B>" into tokens so each field can light up on its own. */
	const tokens = (line: string) => line.split(/(<[^>]+>)/).filter(Boolean);
	const lit = (line: string, token: string) =>
		token === `<${active}>` || (line.startsWith(`<${active}>`) && token !== ' ');
</script>

<section class="evidence" aria-label={p.title}>
	<div class="answer">
		<h2 use:reveal>{p.title}</h2>
		<p class="question" use:reveal={{ step: 1 }}>{p.question}</p>
		<p>{p.answer.lead}</p>
		<div class="parts" use:reveal={{ step: 2 }}>
			{#each p.answer.parts as part (part.term)}
				<button
					class:on={active === part.term}
					aria-pressed={active === part.term}
					onclick={() => (active = part.term)}
					onpointerenter={() => (active = part.term)}
				>
					<span class="mono">{part.term}</span>
					<span>{part.text}</span>
				</button>
			{/each}
		</div>
		<p class="caption"><span class="status">{demo.status.answered.label}</span>{p.caption}</p>
	</div>

	<div class="desk">
		<div class="page" use:reveal={{ step: 1 }}>
			<p class="running"><span>{p.source.spec}</span><span>{p.source.page}</span></p>
			<p class="heading"><span class="num">{p.source.clause}</span><span>{p.source.title}</span></p>
			{#each p.source.lines as line (line.text)}
				<p class:formula={line.mark}>
					{#if line.mark}
						{#each tokens(line.text) as t, i (i)}<span class="token" class:lit={lit(line.text, t)}>{t}</span>{/each}
					{:else}{line.text}{/if}
				</p>
			{/each}
		</div>
	</div>
</section>

<style>
	.evidence {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		border-top: 1px solid var(--border);
	}
	.answer {
		justify-self: end;
		width: 100%;
		max-width: calc(var(--content-width) / 2 + var(--gutter));
		padding: var(--section-gap-s) var(--space-8) var(--section-gap-s) var(--gutter);
	}
	h2 {
		font-size: var(--text-2xl);
		line-height: 1;
		letter-spacing: -0.03em;
	}
	.question {
		margin: var(--space-7) 0 var(--space-3);
		font-size: var(--text-xl);
		line-height: 1.3;
		font-weight: 500;
	}
	.parts {
		display: grid;
		gap: var(--space-2);
		margin: var(--space-4) calc(-1 * var(--space-4)) var(--space-5);
	}
	button {
		display: grid;
		gap: var(--space-1);
		padding: var(--space-4);
		text-align: left;
		line-height: 1.5;
		color: var(--text-muted);
		background: none;
		border: 0;
		border-radius: var(--radius);
		cursor: pointer;
		transition:
			background-color 250ms var(--ease),
			scale 180ms var(--ease);
	}
	button .mono {
		justify-self: start;
		padding: 0 6px;
		margin-left: -6px;
		font-size: 1.0625rem;
		font-weight: 500;
		color: var(--text);
	}
	button:active {
		scale: 0.985;
	}
	button .mono {
		transition: background-color 250ms var(--ease);
	}
	button.on {
		background: var(--surface-2);
		color: var(--text);
	}
	button.on .mono,
	.lit {
		background: var(--mark);
		color: var(--mark-ink);
	}
	.caption {
		font-size: var(--text-xs);
		line-height: 1.5;
		color: var(--text-muted);
	}
	.status {
		margin-right: var(--space-2);
		font-weight: 500;
		color: var(--ok);
	}

	/* The sheet from the hero, now close enough to read. */
	.desk {
		display: grid;
		align-items: center;
		padding: var(--space-8) clamp(1rem, 5vw, 5.5rem);
		background: linear-gradient(200deg, #7fabff, #c9dcff);
		overflow: hidden;
	}
	.page {
		width: 100%;
		max-width: 36rem;
		margin-inline: auto;
		min-height: 40rem;
		padding: clamp(1.5rem, 3.6vw, 3.5rem);
		background: var(--paper);
		box-shadow:
			0 2px 3px rgba(20, 48, 120, 0.2),
			-30px 50px 70px -10px rgba(23, 60, 160, 0.5);
		transform: rotate(1.6deg);
		transition:
			transform 700ms var(--ease),
			box-shadow 700ms var(--ease),
			opacity 700ms var(--ease),
			translate 700ms var(--ease);
		font-family: var(--font-spec);
		font-size: clamp(1.0625rem, 1.45vw, 1.3125rem);
	}
	/* Picked up: the sheet straightens and rises off the desk. */
	.desk:hover .page {
		transform: rotate(0deg) translateY(-8px);
		box-shadow:
			0 2px 3px rgba(20, 48, 120, 0.16),
			-40px 70px 90px -14px rgba(23, 60, 160, 0.5);
	}
	.page p {
		line-height: 1.5;
	}
	.page p + p {
		margin-top: var(--space-4);
	}
	.running {
		display: flex;
		justify-content: space-between;
		font: 400 0.875rem/1.4 var(--font-spec-head);
		color: var(--text-muted);
		padding-bottom: var(--space-2);
		border-bottom: 1px solid var(--border-strong);
	}
	.page .heading {
		display: flex;
		gap: var(--space-5);
		margin-block: var(--space-6) var(--space-5);
		font: 400 clamp(1.25rem, 1.9vw, 1.75rem) / 1.25 var(--font-spec-head);
	}
	.formula {
		padding-left: var(--space-5);
		font-size: 1.2em;
	}
	.token {
		padding: 0.1em 0.12em;
		transition: background-color 220ms var(--ease);
	}

	@media (max-width: 900px) {
		.evidence {
			grid-template-columns: minmax(0, 1fr);
		}
		.answer {
			max-width: none;
			padding-inline: var(--gutter);
		}
		.page {
			min-height: 0;
			padding-bottom: var(--space-7);
		}
		.formula {
			padding-left: var(--space-2);
		}
	}
</style>
