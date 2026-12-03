<script lang="ts">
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
	<button class="button"onclick={handleGitHubLogin}>Login with GitHub</button>
	<p><a class="button" href={resolve('/account')}>sign in with email</a></p>
</div>
