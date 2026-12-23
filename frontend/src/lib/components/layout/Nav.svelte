<script lang="ts">
	import Mark from '#lib/components/ui/Mark.svelte';
	import { nav, site } from '#lib/config/site';

	let scrolled = $state(false);
	let open = $state(false);
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 8)} />

<nav class:scrolled>
	<div class="inner">
		<a class="brand" href="#top" onclick={() => (open = false)}>
			<Mark />
			{site.name}
		</a>
		<button class="menu" class:open aria-label="Menu" aria-expanded={open} onclick={() => (open = !open)}>
			<span></span><span></span><span></span>
		</button>
		<ul class:open>
			{#each nav as link (link.href)}
				<li>
					<a
						href={link.href}
						target={link.external ? '_blank' : undefined}
						rel={link.external ? 'noopener' : undefined}
						class={link.href === '#demo' ? 'cta fx-btn' : 'fx-link'}
						onclick={() => (open = false)}
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</div>
	<span class="progress" aria-hidden="true"></span>
</nav>

<style>
	nav {
		position: fixed;
		inset: 0 0 auto;
		z-index: 50;
		height: var(--nav-height);
		padding: 0 var(--gutter);
		transition: background-color var(--dur) var(--ease);
	}
	nav.scrolled {
		background: var(--bg);
		box-shadow: 0 1px 0 var(--border);
	}
	.inner {
		max-width: var(--content-width);
		height: 100%;
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		font-family: var(--font-display);
		font-size: 1.375rem;
		letter-spacing: -0.02em;
		font-weight: 600;
		color: var(--text);
		text-decoration: none;
	}
	ul {
		display: flex;
		gap: var(--space-5);
		list-style: none;
		margin: 0;
		padding: 0;
		align-items: center;
	}
	ul a {
		color: var(--text);
		font-weight: 500;
		font-size: 1rem;
	}
	ul a:hover {
		color: var(--accent);
		text-decoration: none;
	}
	ul a.cta {
		display: block;
		color: #fff;
		background: var(--text);
		padding: 10px 18px;
		border-radius: var(--radius);
	}
	ul a.cta:hover {
		color: #fff;
	}
	/* How far down the page the reader is. */
	.progress {
		position: absolute;
		inset: auto 0 0;
		height: 3px;
		background: var(--accent);
		transform: scaleX(0);
		transform-origin: 0 50%;
	}
	@supports (animation-timeline: scroll()) {
		.progress {
			animation: progress linear both;
			animation-timeline: scroll(root);
		}
	}
	@keyframes progress {
		to {
			transform: scaleX(1);
		}
	}
	.menu {
		display: none;
		background: none;
		border: 0;
		padding: var(--space-2);
		cursor: pointer;
	}
	.menu span {
		display: block;
		width: 20px;
		height: 2px;
		margin: 4px 0;
		background: var(--text);
		transition:
			transform 300ms var(--ease),
			opacity 200ms var(--ease);
	}
	.menu.open span:nth-child(1) {
		transform: translateY(6px) rotate(45deg);
	}
	.menu.open span:nth-child(2) {
		opacity: 0;
	}
	.menu.open span:nth-child(3) {
		transform: translateY(-6px) rotate(-45deg);
	}
	@media (max-width: 640px) {
		.menu {
			display: block;
		}
		ul {
			visibility: hidden;
			opacity: 0;
			translate: 0 -10px;
			transition:
				opacity 250ms var(--ease),
				translate 250ms var(--ease),
				visibility 250ms;
			position: absolute;
			top: var(--nav-height);
			left: 0;
			right: 0;
			flex-direction: column;
			align-items: stretch;
			gap: 0;
			background: var(--surface);
			border-bottom: 1px solid var(--border);
			padding: var(--space-2) var(--gutter) var(--space-4);
		}
		ul.open {
			visibility: visible;
			opacity: 1;
			translate: none;
		}
		ul a {
			display: block;
			padding: var(--space-3) 0;
		}
		ul a.cta {
			text-align: center;
			margin-top: var(--space-2);
		}
	}
</style>
