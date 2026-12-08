<script>
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	import CatSelect from '#lib/CatSelect.svelte';

	let { data, form } = $props();

	// I made this thingamado bc the category update was taking a sec to render on screen when grabbing data.item.category
	let selectedCategory = $derived(form?.category ?? data.item.category);
	let description = $derived(form?.description ?? data.item.description);
</script>

<div class="centered">
	<h1 class="title">Item Details</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	{#if form?.saved}
		<p class="success">Saved!</p>
	{/if}

	<form id="edit-form" method="POST" action="?/update" use:enhance class="edit-form">
		<label for="description"><strong>Edit:</strong></label>
		<textarea
			class="textarea"
			id="description"
			name="description"
			rows="3"
			required
			bind:value={description}
		></textarea>

		<CatSelect
			categories={data.categories}
			bind:value={selectedCategory}
			label="Category:"
		/>
	</form>

	<div class="actions">
		<button class="button" type="submit" form="edit-form">Save</button>

		{#if !data.item.purchased}
			<form method="POST" action="?/done" use:enhance class="done-form">
				<button class="button" type="submit">Purchase?</button>
			</form>
		{:else}
			<span>Purchased!</span>
		{/if}
	</div>

	<button class="button is-link" type="button" onclick={() => goto(resolve('/todos'))}>Back</button>
</div>

<style>
	.actions{
		display: flex;
		align-items: center;
		gap: 0.35em;
	}
</style>