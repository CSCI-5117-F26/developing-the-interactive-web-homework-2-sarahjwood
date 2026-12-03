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
	<div class="item">
		<span>{item.description}</span>
		{#if showCategory}
			<span class="tag is-medium">{item.category}</span>
		{/if}
		<div class="actions">
			<form method="POST" action="?/toggle" use:enhance class="item-form">
				<input type="hidden" name="id" value={item.id} />
				<button type="submit" aria-label="undo" class="button is-warning">Undo</button>
			</form>
			<form method="POST" action="?/delete" use:enhance class="item-form">
				<input type="hidden" name="id" value={item.id} />
				<button type="submit" aria-label="delete" class="button is-danger">Delete</button>
			</form>
		</div>
	</div>
</li>

<style>
.item{
    display: flex;
	align-items: center;
	gap: 0.35em;
}
.actions{
    display: flex;
	align-items: center;
	gap: 0.35em;
}
.item-form {
		display: flex;
		align-items: center;
		margin: 0;
		padding: 0;
		width: auto;
	}
</style>