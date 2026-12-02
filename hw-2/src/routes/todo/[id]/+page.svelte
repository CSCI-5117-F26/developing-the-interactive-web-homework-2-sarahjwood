<script>
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let { data, form } = $props();

	const categories = $derived([...new Set(['General', ...(data.categories ?? []), data.item.category])]);
	// I made this thingamado bc the category update was taking a sec to render on screen when grabbing data.item.category
	const selectedCategory = $derived(form?.category ?? data.item.category);
	let description = $state('');
	$effect(() => {
		description = form?.description ?? data.item.description;
	});
</script>

<div class="centered">
	<h1>Item Details</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	{#if form?.saved}
		<p class="success">Saved!</p>
	{/if}

	<form method="POST" action="?/update" use:enhance class="edit-form">
		<label for="description">Edit:</label>
		<textarea id="description" name="description" rows="6" required
			bind:value={description}>{data.item.description}</textarea
		>
		<label for="category">Category:</label>
		<select id="category" name="category" value={selectedCategory}>
			{#each categories as cat (cat)}
				<option value={cat}>{cat}</option>
			{/each}
		</select>
		<div class="actions">
			<button type="submit">Save</button>
		</div>
	</form>

	{#if !data.item.purchased}
		<form method="POST" action="?/done" use:enhance class="done-form">
			<button type="submit">Purchase?</button>
		</form>
	{:else}
		<p>Purchased!</p>
	{/if}
	<button type="button" onclick={() => goto(resolve('/todos'))}>Home</button>
</div>
