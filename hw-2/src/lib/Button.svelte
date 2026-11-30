<script lang="ts">
	let { variant = 'primary', size = 'md', children, ...restProps } = $props();
</script>

<button class="btn {variant} {size}" {...restProps}>
	{@render children?.()}
</button>

<style>
	/*TODO: add sizes (sm, med, large) & variants (disabled/enabled)*/
</style>
