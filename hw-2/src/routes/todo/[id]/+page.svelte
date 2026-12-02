<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();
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
			>{data.item.description}</textarea
		>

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
</div>
