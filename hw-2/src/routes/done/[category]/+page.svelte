<script>
    import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	import PurchasedItemList from '#lib/PurchasedItemList.svelte';

    const category = $derived(page.params.category);
</script>

<div class="centered">
	<h1 class="title">Purchased Items</h1>
    <h2 class="subtitle">Category: { category }</h2>

	<ul class="items">
		{#each [...page.data.items].reverse() as item (item.id)}
			{#if item.purchased && item.category === category}
				<PurchasedItemList {item} />
			{/if}
		{/each}
	</ul>
	<button class="button is-link" type="button" onclick={() => goto(resolve('/done'))}>Back</button>
</div>
