<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<main>
	<!-- the princess bride is a goated movie ngl -->
	<h1>{page.status} — An error? Inconceivable!</h1>
	<p>You keep using that word, I do not think it means what you think it means.</p>

	<a href={resolve('/todos')}>Back to Todos</a>
</main>
