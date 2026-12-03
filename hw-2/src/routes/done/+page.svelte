<script>
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	import CatNav from '#lib/CatNav.svelte';
	import PurchasedItemList from '#lib/PurchasedItemList.svelte';

	let { data } = $props();
</script>

<div class="centered">
	<h1 class="title">Purchased Items</h1>

	<CatNav
		categories={data.categories}
		basePath="/done"
		ariaLabel="Purchased item categories"
	/>

	<ul class="items">
		{#each [...data.items].filter((item) => item.purchased).reverse() as item (item.id)}
			<PurchasedItemList {item} showCategory />
		{/each}
	</ul>
		
	<button class="button is-link" type="button" onclick={() => goto(resolve('/todos'))}>Home</button>
</div>
