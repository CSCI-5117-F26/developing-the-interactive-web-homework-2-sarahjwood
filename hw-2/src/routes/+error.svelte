<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
</script>

<main>
	<!-- the princess bride is a goated movie ngl -->
	<h1 class="title">{page.status} — An error? Inconceivable!</h1>
	<p class="subtitle">You keep using that word, I do not think it means what you think it means.</p>

	<button class="button" type="button" onclick={() => goto(resolve('/todos'))}>Home</button>
</main>
