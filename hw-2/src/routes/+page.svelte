<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';
	import { resolve } from '$app/paths';

	let errorMessage = $state('');

	async function handleGitHubLogin() {
		errorMessage = '';
		const { error } = await authClient.signIn.social({
			provider: 'github',
			callbackURL: '/todos'
		});
		if (error) {
			errorMessage = error.message ?? 'GitHub login failed.';
		}
	}
</script>

<div id="home">
	<h1 class="title">Christmas List 🎄</h1>
	<p class="subtitle">Login to view your lists!</p>

	{#if errorMessage}
		<p class="notification is-danger is-light">{errorMessage}</p>
	{/if}

	<div class="block">
		<button class="button"onclick={handleGitHubLogin}>Login with GitHub</button>
	</div>
	<div class="block">
		<p><a class="button" href={resolve('/account')}>Login with email</a></p>
	</div>
	<div class="block">
		<p>Don't have an account?</p>
		<a class="button" href={resolve('/account/register')}>Sign up</a>
	</div>
</div>
