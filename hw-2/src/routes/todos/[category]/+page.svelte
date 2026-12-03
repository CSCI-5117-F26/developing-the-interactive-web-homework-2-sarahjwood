<script lang="ts">
    import { page } from '$app/state';
    import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

    import CreateItem from '#lib/CreateItem.svelte';
	import ItemList from '#lib/ItemList.svelte';

    let { form } = $props();
    const category = $derived(page.params.category);
</script>

<div>
    <h1 class="title">My Christmas List 🎄</h1>
    <h2 class="subtitle">Category: { category }</h2>

    {#if form?.error}
    <p class="error">{form.error}</p>
    {/if}

    <CreateItem {form} />

	<ul class="items">
		{#each [...page.data.items].filter((item) => !item.purchased && item.category === category).reverse() as item (item.id)}
			<ItemList {item} />
		{/each}
	</ul>

	<button class="button is-link" type="button" onclick={() => goto(resolve('/todos'))}>Back</button>
</div>