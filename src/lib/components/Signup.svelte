<script lang="ts">
	import { config, isLive, waitlistPending } from '#lib/config.ts';

	let { id }: { id: string } = $props();

	type Status = 'idle' | 'sending' | 'done' | 'failed';
	let status = $state<Status>('idle');
	let email = $state('');

	// :user-invalid drives the visuals; this keeps screen readers in step with it.
	function syncAria(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		input.setAttribute('aria-invalid', input.matches(':user-invalid') ? 'true' : 'false');
	}

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const data = new FormData(form);

		// Bots fill the hidden field. Real people never see it.
		if (data.get('company')) {
			status = 'done';
			return;
		}
		data.delete('company');

		// Keeps campaign data with the sign-up, so you can see which ad worked.
		const params = new URLSearchParams(location.search);
		for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'skill']) {
			const value = params.get(key);
			if (value) data.set(key, value);
		}

		status = 'sending';
		try {
			const response = await fetch(config.waitlistEndpoint, {
				method: 'POST',
				body: data,
				headers: { Accept: 'application/json' }
			});
			if (!response.ok) throw new Error(String(response.status));
			status = 'done';
			// Fires only if you have added Meta Pixel or Google tags yourself.
			const w = window as unknown as { fbq?: Function; gtag?: Function };
			w.fbq?.('track', 'Lead');
			w.gtag?.('event', 'generate_lead');
		} catch {
			status = 'failed';
		}
	}
</script>

{#if isLive}
	<div class="stores">
		{#if config.appStoreUrl}
			<a class="btn" href={config.appStoreUrl}>Download on the App Store</a>
		{/if}
		{#if config.playStoreUrl}
			<a class="btn" href={config.playStoreUrl}>Get it on Google Play</a>
		{/if}
	</div>
{:else if waitlistPending}
	<div class="pending">
		<span class="dot" aria-hidden="true"></span>
		<div>
			<strong>Waitlist opening soon</strong>
			<p>Ascend is coming to Android first, with iOS to follow.</p>
		</div>
	</div>
{:else if status === 'done'}
	<p class="done" role="status">You're on the list. We'll email {email} when Ascend launches.</p>
{:else}
	<form class="signup" method="post" action={config.waitlistEndpoint || undefined} onsubmit={submit}>
		<label for="{id}-email">Get an email when Ascend launches</label>
		<div class="row">
			<input
				id="{id}-email"
				type="email"
				name="email"
				bind:value={email}
				required
				autocomplete="email"
				placeholder="you@example.com"
				aria-errormessage="{id}-error"
				onblur={syncAria}
				oninput={syncAria}
			/>
			<button class="btn" type="submit" disabled={status === 'sending'}>
				{status === 'sending' ? 'Joining...' : 'Join the waitlist'}
			</button>
		</div>
		<p class="error" id="{id}-error">Enter a full email address, like you@example.com.</p>
		<fieldset class="platform">
			<legend>Your phone</legend>
			<label><input type="radio" name="platform" value="android" checked /> Android</label>
			<label><input type="radio" name="platform" value="ios" /> iPhone (soon)</label>
		</fieldset>
		<div class="trap" aria-hidden="true">
			<label>Company <input type="text" name="company" tabindex="-1" autocomplete="off" /></label>
		</div>
		<p class="note" role="status">
			{#if status === 'failed'}
				<span class="warn">We couldn't save your email. Check your connection and try again.</span>
			{:else}
				One launch email. No spam.
			{/if}
		</p>
	</form>
{/if}

<style>
	form {
		display: grid;
		gap: 0.5rem;
		max-width: 31rem;
	}

	label {
		font-weight: 600;
		font-size: 0.9375rem;
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.625rem;
	}

	input[type='email'] {
		flex: 1 1 14rem;
		min-width: 0;
		min-height: 3.25rem;
		padding: 0 1.125rem;
		border: 1px solid rgb(255 255 255 / 0.2);
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.06);
		font-size: 1.0625rem;
	}

	input::placeholder {
		color: var(--subtle);
	}

	input[type='email']:user-invalid {
		border-color: var(--danger);
	}

	.btn {
		flex: 1 0 auto;
	}

	.platform {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 1.25rem;
		margin: 0.25rem 0 0;
		padding: 0;
		border: 0;
		color: var(--muted);
		font-size: 0.9375rem;
	}

	.platform legend {
		float: left;
		margin-right: 1.25rem;
		padding: 0;
		color: var(--subtle);
	}

	.platform label {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2rem;
		font-weight: 500;
		cursor: pointer;
	}

	.platform input {
		width: 1.0625rem;
		height: 1.0625rem;
		margin: 0;
		accent-color: var(--cyan);
	}

	.error {
		display: none;
		color: var(--danger);
		font-size: 0.9375rem;
	}

	.row:has(input:user-invalid) + .error {
		display: block;
	}

	.note {
		color: var(--subtle);
		font-size: 0.9375rem;
	}

	.warn {
		color: var(--orange);
	}

	.trap {
		position: absolute;
		left: -100vw;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	.done {
		max-width: 31rem;
		padding: 1rem 1.25rem;
		border: 1px solid rgb(163 230 53 / 0.4);
		border-radius: 1rem;
		background: rgb(163 230 53 / 0.08);
		color: var(--lime);
		font-weight: 600;
		overflow-wrap: anywhere;
	}

	.pending {
		display: flex;
		gap: 0.875rem;
		max-width: 31rem;
		padding: 1rem 1.25rem;
		border: 1px solid rgb(34 211 238 / 0.3);
		border-radius: 1rem;
		background: rgb(34 211 238 / 0.08);
	}

	.pending strong {
		font-family: var(--font-display);
		font-size: 1.125rem;
		font-weight: 700;
	}

	.pending p {
		color: var(--muted);
		font-size: 0.9375rem;
	}

	.dot {
		flex: none;
		width: 0.625rem;
		height: 0.625rem;
		margin-top: 0.5rem;
		border-radius: 50%;
		background: var(--cyan-bright);
		animation: pulse 2s ease-in-out infinite;
	}

	@keyframes pulse {
		50% {
			box-shadow: 0 0 0 0.375rem rgb(34 211 238 / 0.18);
		}
	}

	.stores {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	@media (max-width: 900px) {
		form,
		.done,
		.pending {
			width: 100%;
			margin-inline: auto;
		}

		.platform,
		.stores {
			justify-content: center;
		}

		.platform legend {
			margin-right: 0;
		}

		.pending {
			flex-direction: column;
			align-items: center;
		}

		.dot {
			margin-top: 0;
		}
	}
</style>
