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
	<div class="item-row">
		<span>{item.description}</span>
		{#if showCategory}
			<span class="item-category">{item.category}</span>
		{/if}
		<div class="actions">
			<form method="POST" action="?/toggle" use:enhance class="item-form">
				<input type="hidden" name="id" value={item.id} />
				<button type="submit" aria-label="undo">Undo</button>
			</form>
			<form method="POST" action="?/delete" use:enhance class="item-form">
				<input type="hidden" name="id" value={item.id} />
				<button type="submit" aria-label="delete">Delete</button>
			</form>
		</div>
	</div>
</li>