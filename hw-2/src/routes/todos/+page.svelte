<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	const categoryOptions = $derived([...new Set(['General', ...(data.categories ?? [])])]);
</script>

<div class="centered">
	<h1>My Christmas List 🎄</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	<nav class="categories" aria-label="Categories">
		{#each data.categories as category (category)}
			{#if category !== 'General'}
				<div class="category-list">
					<a href={`/todos/${category}`}>{category}</a>
					{#if category !== 'General'}
						<form method="POST" action="?/deleteCategory" use:enhance class="inline-form">
							<input type="hidden" name="category" value={category} />
							<button type="submit" aria-label={`Delete ${category} category`}>×</button>
						</form>
					{/if}
				</div>
			{/if}
		{/each}
	</nav>

	<form method="POST" action="?/createCategory" use:enhance class="category-form">
		<label for="category">New category:</label>
		<input
			id="category"
			name="category"
			autocomplete="off"
			required
		/>
		<button type="submit">Add Category</button>
	</form>

	<form method="POST" action="?/create" use:enhance>
		<label for="description">Add an item:</label>
		<div class="add-row">
			<input
				id="description"
				name="description"
				value={form?.description ?? ''}
				autocomplete="off"
				required
			/>
			<select name="category" aria-label="Category">
				{#each categoryOptions as option (option)}
					<option value={option}>{option}</option>
				{/each}
			</select>
			<button class="add-btn" type="submit">Add</button>
		</div>
	</form>

	<ul class="items">
		{#each [...data.items].filter((item) => !item.purchased).reverse() as item (item.id)}
			<li>
				<form method="POST" action="?/toggle" use:enhance class="item-form">
					<input type="hidden" name="id" value={item.id} />
					<a href={`/todo/${item.id}`} class="item-summary">
						{item.description}
					</a>
					<button aria-label="purchased">Purchased</button>
				</form>
			</li>
		{/each}
	</ul>
</div>

<style>
	.item-summary {
		flex: 1;
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
