<script>
	import { enhance } from '$app/forms';
    import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

    const category = $derived(page.params.category);
</script>

<div class="centered">
	<h1>Purchased Items</h1>
    <h2>Category: { category }</h2>

	<ul class="items">
		{#each [...page.data.items].reverse() as item (item.id)}
			{#if item.purchased && item.category === category}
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
	<button type="button" onclick={() => goto(resolve('/done'))}>Purchased Items</button>
</div>
