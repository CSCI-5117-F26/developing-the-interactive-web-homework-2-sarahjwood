<script lang="ts">
	import { enhance } from '$app/forms';
	import type { Item } from '#lib/server/database.ts';

	interface Props {
		item: Item;
		showCategory?: boolean;
	}

	let { item, showCategory = false }: Props = $props();
</script>

<li>
	<form method="POST" action="?/toggle" use:enhance class="item-form">
		<input type="hidden" name="id" value={item.id} />
		<a href={`/todo/${item.id}`} class="item-summary">
			{item.description}
		</a>
		{#if showCategory}
			<span class="button is-primary">{item.category}</span>
		{/if}
		<button class="button" aria-label="purchased">Purchase!</button>
	</form>
</li>

<style>
	.item-summary {
		flex: 1;
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>