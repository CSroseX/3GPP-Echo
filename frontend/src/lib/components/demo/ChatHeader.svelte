<!-- Top bar of the chat window: name, server state, budget, new chat. -->
<script lang="ts">
	import Mark from '#lib/components/ui/Mark.svelte';
	import { demo } from '#lib/content/demo';
	import { chat } from '#lib/stores/chat.svelte';
	import { server } from '#lib/stores/backend.svelte';

	const statusText = $derived(
		server.status === 'ready' ? demo.server.ready : server.status === 'offline' ? demo.server.offline : demo.server.waking
	);
</script>

<header class="bar">
	<div class="who">
		<Mark size={32} />
		<div>
			<p class="name">{demo.chat.title}</p>
			<p class="status {server.status}">
				<span class="dot" aria-hidden="true"></span>{statusText}
				{#if server.status === 'offline'}<button class="link" onclick={() => server.wake()}>Retry</button>{/if}
			</p>
		</div>
	</div>
	<div class="right">
		{#if server.budgetExhausted}
			<span class="budget out">{demo.errors.budget_exhausted}</span>
		{:else}
			{#if server.questionsLeft !== null && server.questionsPerDay}
				<span class="quota" class:out={server.questionsLeft === 0} data-tour="demo-quota">
					{server.questionsLeft === 0 ? demo.quota.exhausted : demo.quota.questions(server.questionsLeft, server.questionsPerDay)}
				</span>
			{/if}
			{#if server.budgetUsd !== null}
				<span class="budget mono">{demo.quota.budget(server.budgetUsd)}</span>
			{/if}
		{/if}
		<button class="new fx-btn" onclick={() => chat.clear()} disabled={chat.busy || chat.messages.length === 0}>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
			{demo.chat.newChat}
		</button>
	</div>
</header>

<style>
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		padding: var(--space-3) var(--space-5);
		border-bottom: 1px solid var(--border);
		background: var(--surface-2);
	}
	.who {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}
	.name {
		font-weight: 500;
		font-size: var(--text-sm);
	}
	.status {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: var(--text-xs);
		color: var(--text-muted);
	}
	.dot {
		flex: none;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--warn);
		animation: blink 1.2s ease-in-out infinite;
	}
	.ready .dot {
		background: var(--ok);
		animation: none;
	}
	.offline .dot {
		background: var(--stop);
		animation: none;
	}
	.right {
		display: flex;
		align-items: center;
		gap: var(--space-4);
	}
	.budget {
		font-size: var(--text-xs);
		color: var(--text-muted);
	}
	.quota {
		font-size: var(--text-xs);
		color: var(--text);
	}
	.quota.out {
		color: var(--stop);
	}
	.budget.out {
		color: var(--stop);
		font-weight: 500;
	}
	.new {
		white-space: nowrap;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: transparent;
		color: var(--text);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-sm);
		--fill: var(--accent);
		--fill-text: var(--accent-text);
		padding: 4px 12px;
		font-size: var(--text-xs);
		cursor: pointer;
	}
	.new:hover:not(:disabled) svg {
		rotate: 90deg;
	}
	.new:disabled {
		opacity: 0.7;
		color: var(--text-muted);
		border-color: var(--border);
		cursor: not-allowed;
	}
	.new svg {
		transition: rotate 350ms var(--ease);
		width: 16px;
		height: 16px;
		stroke: currentColor;
		stroke-width: 1.5;
		fill: none;
	}
	.link {
		background: none;
		border: 0;
		color: var(--accent);
		cursor: pointer;
		font-size: inherit;
		padding: 0;
	}
	@keyframes blink {
		50% {
			opacity: 0.35;
		}
	}
	@media (max-width: 560px) {
		.bar {
			flex-wrap: wrap;
			padding: var(--space-3) var(--space-4);
		}
		.right {
			width: 100%;
			justify-content: space-between;
		}
		.budget {
			display: none;
		}
	}
</style>
