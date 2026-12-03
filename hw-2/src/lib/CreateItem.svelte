<script lang="ts">
	import { enhance } from '$app/forms';
	import CategorySelect from './CatSelect.svelte';

	interface Props {
		form?: { error?: string; description?: string } | null;
		categories?: string[];
		showCategorySelect?: boolean;
	}

	let {
		form = null,
		categories = [],
		showCategorySelect = false
	}: Props = $props();
</script>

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
		{#if showCategorySelect}
			<CategorySelect {categories} id="item-category" />
		{/if}
		<button class="add-btn" type="submit">Add</button>
	</div>
</form>