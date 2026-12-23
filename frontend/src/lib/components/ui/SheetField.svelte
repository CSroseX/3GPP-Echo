<!--
	The site's picture: 6,124 sheets, one per indexed passage (1,568 + 2,725 + 1,831), with clause 5.9.4
	lifted out. Two registered layers, so the lifted sheet can move on its own. Files: static/hero/.
-->
<script lang="ts">
	let { tone, alt = '', eager = false }: { tone: 'day' | 'night'; alt?: string; eager?: boolean } = $props();
	const loading = $derived(eager ? 'eager' : 'lazy');
</script>

<div class="field {tone}">
	<picture>
		<source media="(max-width: 820px)" srcset="/hero/{tone}-phone-base.webp" />
		<img class="ground" src="/hero/{tone}-base.webp" {alt} {loading} fetchpriority={eager ? 'high' : 'auto'} width="2560" height="1600" />
	</picture>
	<picture class="near">
		<source media="(max-width: 820px)" srcset="/hero/{tone}-phone-sheet.webp" />
		<img class="sheet" src="/hero/{tone}-sheet.webp" alt="" {loading} width="2560" height="1600" />
	</picture>
</div>

<style>
	.field {
		position: absolute;
		inset: 0;
		z-index: -1;
		overflow: hidden;
	}
	/* The lifted sheet follows the mouse; the field leans the other way (--px, --py from motion.ts). */
	picture {
		position: absolute;
		inset: 0;
		scale: 1.015;
		translate: calc(var(--px, 0) * -5px) calc(var(--py, 0) * -3px);
		transition: translate 700ms var(--ease);
	}
	.near {
		translate: calc(var(--px, 0) * 14px) calc(var(--py, 0) * 9px);
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 72% 62%;
	}
	@media (max-width: 820px) {
		.field {
			top: auto;
			height: 144.4vw;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.day .sheet {
			animation: lift 1.5s var(--ease) 0.15s backwards;
		}
		/* The page's one big move: scrolling pulls the sheet up out of the field, which sinks behind it. */
		@supports (animation-timeline: scroll()) {
			.day .sheet {
				animation:
					lift 1.5s var(--ease) 0.15s backwards,
					pull linear both;
				animation-timeline: auto, scroll(root);
				animation-range: normal, 0 100svh;
			}
			.day .ground {
				animation: sink linear both;
				animation-timeline: scroll(root);
				animation-range: 0 100svh;
			}
		}
		/* The night sheet rises as its section scrolls into view. */
		@supports (animation-timeline: view()) {
			.night .sheet {
				animation: lift linear both;
				animation-timeline: view();
				animation-range: entry 45% cover 48%;
			}
		}
	}
	@keyframes pull {
		to {
			translate: 0 -13%;
		}
	}
	@keyframes sink {
		to {
			translate: 0 7%;
		}
	}
	@keyframes lift {
		from {
			transform: translateY(9%);
			opacity: 0;
		}
		35% {
			opacity: 1;
		}
	}
</style>
