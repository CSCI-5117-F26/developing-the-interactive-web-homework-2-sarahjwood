<script lang="ts">
	import { enhance } from '$app/forms';

	interface Props {
		categories?: string[];
		basePath: '/todos' | '/done';
		allowDelete?: boolean;
		includeGeneral?: boolean;
		ariaLabel?: string;
	}

	let {
		categories = [],
		basePath,
		allowDelete = false,
		includeGeneral = false,
		ariaLabel = 'Categories'
	}: Props = $props();

	const visibleCategories = $derived(
		[...new Set(categories)].filter((cat) => includeGeneral || cat !== 'General')
	);
</script>

<nav class="field is-grouped is-grouped-multiline mb-4" aria-label={ariaLabel}>
	{#each visibleCategories as category (category)}
		<div class="button">
			<a href={`${basePath}/${category}`} class="category-link">
				{category}
			</a>
			{#if allowDelete && category !== 'General'}
				<form method="POST" action="?/deleteCategory" use:enhance class="inline-form">
					<input type="hidden" name="category" value={category} />
					<button type="submit" aria-label={`Delete ${category} category`}>X</button>
				</form>
			{/if}
		</div>
	{/each}
</nav>

<!-- <style>
	.categories {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75em;
	}

	.category-list {
		display: flex;
		align-items: center;
		gap: 0.35em;
	}
</style> -->