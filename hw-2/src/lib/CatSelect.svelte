<script lang="ts">
	interface Props {
		categories?: string[];
		value?: string;
		name?: string;
		id?: string;
		label?: string;
		ariaLabel?: string;
	}

	let {
		categories = [],
		value = $bindable('General'),
		name = 'category',
		id = 'category',
		label = '',
		ariaLabel = 'Category'
	}: Props = $props();

	const options = $derived([
		...new Set(['General', ...categories, value].filter(Boolean))
	]);
</script>

<div class="field">
	{#if label}
		<label class="label" for={id}>{label}</label>
	{/if}
	<div class="control">
		<div class="select">
			<select {id} {name} aria-label={ariaLabel} bind:value>
				{#each options as option (option)}
					<option value={option}>{option}</option>
				{/each}
			</select>
		</div>
	</div>
</div>