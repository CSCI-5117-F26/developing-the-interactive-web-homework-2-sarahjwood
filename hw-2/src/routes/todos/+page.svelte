<script>
	import { enhance } from '$app/forms';
	import CatNav from '#lib/CatNav.svelte';
	import CreateItem from '#lib/CreateItem.svelte';
	import ItemList from '#lib/ItemList.svelte';

	let { data, form } = $props();
</script>

<div class="centered">
	<h1 class="title">{data.user?.name ? `${data.user.name}'s` : 'My'} Christmas List 🎄</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	<CatNav categories={data.categories} basePath="/todos" allowDelete />

	<form method="POST" action="?/createCategory" use:enhance class="category-form">
		<label for="category">New category:</label>
		<input class="input" id="category" name="category" autocomplete="off" required />
		<button class="button" type="submit">Add Category</button>
	</form>

	<CreateItem {form} categories={data.categories} showCategorySelect />

	<ul class="items">
		{#each [...data.items].filter((item) => !item.purchased).reverse() as item (item.id)}
			<ItemList {item} showCategory />
		{/each}
	</ul>
</div>

<style>
.category-form{
	display: flex;
	align-items: center;
	gap: 0.35em;
}
</style>


