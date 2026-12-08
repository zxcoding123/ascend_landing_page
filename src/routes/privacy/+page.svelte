<script lang="ts">
	import { config, waitlistOpen } from '#lib/config.ts';
	import Logo from '#lib/components/Logo.svelte';
</script>

<svelte:head>
	<title>Privacy | Ascend</title>
	<meta name="description" content="How Ascend handles your data." />
	{#if config.siteUrl}
		<link rel="canonical" href="{config.siteUrl}/privacy" />
	{/if}
</svelte:head>

<main class="wrap">
	<a class="brand" href="/"><Logo />Ascend</a>
	<h1>Privacy</h1>
	<p class="date">Last updated November 5, 2026</p>

	<h2>The app</h2>
	<p>
		Ascend doesn't have accounts and doesn't send your training data anywhere. Your level, workouts,
		routines and reminders are stored on your phone. Deleting the app deletes them. If you export a
		backup, the file goes only where you choose to save or share it.
	</p>
	<p>
		The app contains no ads or third-party analytics. If you allow notifications, reminders are
		scheduled on your device.
	</p>

	{#if waitlistOpen}
	<h2>The waitlist</h2>
	<p>
		If you join the waitlist, we collect your email address, the phone type you choose and, if you
		arrived from a campaign link, which campaign it was. We use your email only to tell you when Ascend is available for your phone. It is stored with
		our email provider and you can unsubscribe at any time.
	</p>

	{/if}

	<h2>This website</h2>
	<p>This site sets no cookies of its own.</p>

	{#if config.contactEmail}
		<h2>Contact</h2>
		<p>Questions or deletion requests: {config.contactEmail}</p>
	{/if}
</main>

<style>
	main {
		display: grid;
		gap: 1rem;
		max-width: calc(42rem + var(--gutter) + var(--gutter-r));
		padding-block: 3rem 5rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 2rem;
		color: var(--text);
		font-family: var(--font-display);
		font-size: 1.3rem;
		font-weight: 800;
		text-decoration: none;
	}

	h1 {
		font-size: 3rem;
	}

	h2 {
		margin-top: 1.5rem;
		font-size: 1.5rem;
		letter-spacing: -0.02em;
	}

	p {
		color: var(--muted);
	}

	.date {
		color: var(--subtle);
		font-size: 0.9375rem;
	}

	@media (max-width: 900px) {
		.brand {
			justify-self: center;
		}
	}
</style>
