<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let email = $state('');
	let pass = $state('');
	let remember_me = $state(false);
</script>

<div>
	<h1 class="title">Sign In</h1>
	<div class="box">
		<div class="field">
			<label class="label">Email</label>
				<input bind:value={email} class="input" placeholder="email" />
			<div class="control">
			</div>
		</div>
		<div class="field">
			<label class="label">Password</label>
			<div class="control">
				<input bind:value={pass} class="input" placeholder="password" type="password" />
			</div>
		</div>
		<label class="remember-me">
			<p>Remember me?</p>
			<input type="checkbox" bind:checked={remember_me} />
		</label>
		<button
			class="button is-primary"
			onclick={async () => {
				const { error } = await authClient.signIn.email({
					email,
					password: pass,
					rememberMe: remember_me
				});
				if (!error) {
					await goto(resolve('/todos'), { invalidateAll: true });
				}
			}}
		>
			Log in
		</button>
		<div class="block">
			<p>Don't have an account?</p>
			<a class="button" href={resolve('/account/register')}>Sign up</a>
		</div>
		<button class="button is-link"ype="button" onclick={() => goto(resolve('/'))}>Back</button>
	</div>
</div>

<style>
.remember-me{
	display: flex;
	align-items: center;
	gap: 0.35em;
}
</style>
      