<script>
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let { data } = $props();
	const categories = $derived([...new Set(data.categories ?? [])]);
</script>

<div class="centered">
	<h1>Purchased Items</h1>

	<nav class="categories" aria-label="Purchased item categories">
		{#each categories as category (category)}
			{#if category !== 'General'}
				<a href={`/done/${category}`} class="category-link">{category}</a>
			{/if}
		{/each}
	</nav>

	<ul class="items">
		{#each [...data.items].reverse() as item (item.id)}
			{#if item.purchased}
				<li>
					<div class="item-row">
						<span>{item.description}</span>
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
			{/if}
		{/each}
	</ul>
	<button type="button" onclick={() => goto(resolve('/todos'))}>Home</button>
</div>
