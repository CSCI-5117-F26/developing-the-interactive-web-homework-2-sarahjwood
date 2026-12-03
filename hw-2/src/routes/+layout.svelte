<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import { resolve } from '$app/paths';
	import type { LayoutProps } from './$types';
	import Logout from '#lib/Logout.svelte';
	import 'bulma/css/bulma.min.css';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if data.user}
	<nav>
		<a class="button is-link" href={resolve('/todos')}>Lists</a> |
		<a class="button is-link" href={resolve('/done')}>Purchased</a> |
		<Logout></Logout>
	</nav>
{/if}
<main>
	{@render children()}
</main>

<style>
	main {
		display: flex;
		justify-content: center;
	}
</style>
