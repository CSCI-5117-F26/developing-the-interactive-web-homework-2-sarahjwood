<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const session = authClient.useSession();

	$effect(() => {
		if ($session.data) {
			goto(resolve('/todos'));
		}
	});

	let name = $state('');
	let email = $state('');
	let pass = $state('');
	let remember_me = $state(false);

	let errorMessage = $state('');
	let missingFields = $state<{ name?: boolean; email?: boolean; pass?: boolean }>({});
	let isSubmitting = $state(false);

	function validateRequiredFields() {
		const missing: { name?: boolean; email?: boolean; pass?: boolean } = {};
		if (!name.trim()) missing.name = true;
		if (!email.trim()) missing.email = true;
		if (!pass) missing.pass = true;

		missingFields = missing;

		const labels: string[] = [];
		if (missing.name) labels.push('Name');
		if (missing.email) labels.push('Email');
		if (missing.pass) labels.push('Password');

		if (labels.length > 0) {
			errorMessage = `${labels.join(', ')} ${labels.length === 1 ? 'is' : 'are'} required.`;
			return false;
		}

		errorMessage = '';
		return true;
	}

	async function handleEmailSignUp(event: SubmitEvent) {
		event.preventDefault();
		if (!validateRequiredFields()) return;

		isSubmitting = true;
		errorMessage = '';

		const { error } = await authClient.signUp.email({
			name: name.trim(),
			email: email.trim(),
			password: pass,
			rememberMe: remember_me
		});

		isSubmitting = false;

		if (error) {
			errorMessage = error.message ?? 'Could not create account.';
			return;
		}

		await goto(resolve('/todos'), { invalidateAll: true });
	}

	async function handleGitHubSignUp() {
		isSubmitting = true;
		errorMessage = '';
		missingFields = {};

		const { error } = await authClient.signIn.social({
			provider: 'github',
			callbackURL: '/todos'
		});

		isSubmitting = false;

		if (error) {
			errorMessage = error.message ?? 'GitHub sign-up failed.';
		}
	}
</script>

<div>
	<h1 class="title">Sign Up</h1>

	<div class="box">
		{#if errorMessage}
			<div class="notification is-danger is-light" role="alert">
				{errorMessage}
			</div>
		{/if}

		<form onsubmit={handleEmailSignUp} novalidate>
			<div class="field">
				<label class="label" for="signup-name">Name</label>
				<div class="control">
					<input
						id="signup-name"
						bind:value={name}
						oninput={() => {
							if (missingFields.name && name.trim()) {
								missingFields = { ...missingFields, name: false };
							}
						}}
						class="input"
						class:is-danger={missingFields.name}
						placeholder="name"
						required
					/>
				</div>
				{#if missingFields.name}
					<p class="help is-danger">Name is required.</p>
				{/if}
			</div>

			<div class="field">
				<label class="label" for="signup-email">Email</label>
				<div class="control">
					<input
						id="signup-email"
						bind:value={email}
						oninput={() => {
							if (missingFields.email && email.trim()) {
								missingFields = { ...missingFields, email: false };
							}
						}}
						class="input"
						class:is-danger={missingFields.email}
						type="email"
						placeholder="email"
						required
					/>
				</div>
				{#if missingFields.email}
					<p class="help is-danger">Email is required.</p>
				{/if}
			</div>

			<div class="field">
				<label class="label" for="signup-password">Password</label>
				<div class="control">
					<input
						id="signup-password"
						bind:value={pass}
						oninput={() => {
							if (missingFields.pass && pass) {
								missingFields = { ...missingFields, pass: false };
							}
						}}
						class="input"
						class:is-danger={missingFields.pass}
						placeholder="password"
						type="password"
						required
					/>
				</div>
				{#if missingFields.pass}
					<p class="help is-danger">Password is required.</p>
				{/if}
			</div>

			<div class="field">
				<label class="checkbox">
					<input type="checkbox" bind:checked={remember_me} />
					<span>Remember me?</span>
				</label>
			</div>

			<div class="field is-grouped is-grouped-multiline">
				<div class="control">
					<button class="button is-primary" type="submit" disabled={isSubmitting}>
						Sign up
					</button>
				</div>
				<div class="control">
					<button
						class="button is-dark"
						type="button"
						disabled={isSubmitting}
						onclick={handleGitHubSignUp}
					>
						Continue with GitHub
					</button>
				</div>
			</div>
		</form>

		<div class="block mt-4">
			<p>Already have an account?</p>
			<a class="button" href={resolve('/account')}>Sign in</a>
		</div>

		<button class="button is-link" type="button" onclick={() => goto(resolve('/'))}>
			Back
		</button>
	</div>
</div>

<style>
	.remember-me {
		display: flex;
		align-items: center;
		gap: 0.35em;
	}
</style>