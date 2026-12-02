<script lang="ts">
	import Button from '#lib/Button.svelte';
	import { authClient } from '#lib/auth.client.ts';
	import { resolve } from '$app/paths';

	async function handleGitHubLogin() {
		await authClient.signIn.social({
			provider: 'github',
			callbackURL: '/todos'
		});
	}
</script>

<div id="home">
	<h1>Christmas List 🎄</h1>
	<p>Login to view your lists!</p>
	<Button onclick={handleGitHubLogin}>Login with GitHub</Button>
	<p>Or <a href={resolve('/account')}>sign in with email</a></p>
</div>
