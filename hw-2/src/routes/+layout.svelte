<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import { resolve } from '$app/paths';
	import type { LayoutProps } from './$types';
	import Logout from '#lib/Logout.svelte';
	import 'bulma/css/bulma.min.css';
	import '#lib/styles.css';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if data.user}
	<nav class="navbar">
		<a class="navbar-item" href={resolve('/todos')}>Lists 🎁</a> 
		<a class="navbar-item" href={resolve('/done')}>Purchased 🛒</a> 

		<div class="navbar-end">
			<Logout class="navbar-item"></Logout>
		</div>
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
