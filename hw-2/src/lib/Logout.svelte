<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	async function handleLogout() {
		await authClient.signOut();
		await goto(resolve('/'), { invalidateAll: true });
	}
</script>

<button class="button is-link" type="button" onclick={handleLogout}>Log out</button>
