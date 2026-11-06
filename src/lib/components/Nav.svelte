<script lang="ts">
	import { onMount } from 'svelte';
	import Logo from '#lib/components/Logo.svelte';
	import { waitlistPending } from '#lib/config.ts';

	const links = [
		{ id: 'check', label: 'Skill check' },
		{ id: 'guardrails', label: 'Safety' },
		{ id: 'skills', label: 'Skills' },
		{ id: 'levels', label: 'Levels' },
		{ id: 'faq', label: 'FAQ' }
	];

	let active = $state('');
	let menuOpen = $state(false);
	let menu: HTMLDivElement;

	onMount(() => {
		// A thin band across the middle of the screen picks the current section.
		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) active = entry.target.id;
					else if (active === entry.target.id) active = '';
				}
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		for (const { id } of links) {
			const section = document.getElementById(id);
			if (section) io.observe(section);
		}
		return () => io.disconnect();
	});

	const closeMenu = () => menu.hidePopover();
</script>

<header class="nav">
	<div class="bar">
		<a class="brand" href="/" aria-label="Ascend home"><Logo size={28} /><span>Ascend</span></a>

		<nav class="links" aria-label="Page sections">
			{#each links as link (link.id)}
				<a href="#{link.id}" class:active={active === link.id} aria-current={active === link.id ? 'true' : undefined}>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="actions">
			{#if waitlistPending}
				<span class="soon">Waitlist opening soon</span>
			{:else}
				<a class="cta" href="#join">Join the waitlist</a>
			{/if}
			<button class="burger" class:open={menuOpen} type="button" popovertarget="site-menu" aria-label="Menu">
				<i></i><i></i>
			</button>
		</div>
	</div>
</header>

<div
	bind:this={menu}
	id="site-menu"
	class="menu"
	popover="auto"
	ontoggle={(e) => (menuOpen = (e as ToggleEvent).newState === 'open')}
>
	<nav aria-label="Menu">
		{#each links as link (link.id)}
			<a href="#{link.id}" onclick={closeMenu} aria-current={active === link.id ? 'true' : undefined}>{link.label}</a>
		{/each}
	</nav>
	{#if waitlistPending}
		<p class="menu-soon">Waitlist opening soon</p>
	{:else}
		<a class="btn" href="#join" onclick={closeMenu}>Join the waitlist</a>
	{/if}
	<p>Android first · iOS coming soon</p>
</div>

<style>
	.nav {
		position: fixed;
		z-index: 40;
		inset: 0.625rem 0 auto;
		padding-left: var(--gutter);
		padding-right: var(--gutter);
		pointer-events: none;
	}

	/* The resting look is the glass bar. Where scroll-driven animation exists, it
	   starts clear over the hero and turns to glass as the page moves. */
	.bar {
		display: flex;
		align-items: center;
		gap: 1rem;
		max-width: var(--page);
		height: 3.5rem;
		margin-inline: auto;
		padding-inline: 0.75rem 0.5rem;
		border: 1px solid rgb(255 255 255 / 0.1);
		border-radius: 1.25rem;
		background: rgb(13 21 38 / 0.72);
		box-shadow: 0 16px 40px -20px rgb(0 0 0 / 0.8);
		-webkit-backdrop-filter: blur(18px) saturate(1.4);
		backdrop-filter: blur(18px) saturate(1.4);
		pointer-events: auto;
	}

	@supports (animation-timeline: scroll()) and (animation-range: 0px 100px) {
		@media (prefers-reduced-motion: no-preference) {
			.bar {
				animation: settle linear both;
				animation-timeline: scroll();
				animation-range: 0px 140px;
			}
		}
	}

	@keyframes settle {
		from {
			border-color: transparent;
			background: rgb(13 21 38 / 0);
			box-shadow: none;
			-webkit-backdrop-filter: blur(0) saturate(1);
			backdrop-filter: blur(0) saturate(1);
		}
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--text);
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 800;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	.links {
		display: flex;
		gap: 0.125rem;
		margin-inline: auto;
	}

	.links a {
		padding: 0.4375rem 0.875rem;
		border-radius: 0.75rem;
		color: var(--muted);
		font-size: 0.9375rem;
		font-weight: 500;
		text-decoration: none;
		transition:
			background 0.2s ease,
			color 0.2s ease;
	}

	.links a:hover {
		background: rgb(255 255 255 / 0.07);
		color: var(--text);
	}

	.links a.active {
		background: rgb(34 211 238 / 0.14);
		color: var(--cyan-bright);
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.cta {
		display: inline-flex;
		align-items: center;
		min-height: 2.5rem;
		padding-inline: 1rem;
		border-radius: 0.875rem;
		background: var(--gradient);
		color: var(--on-accent);
		font-family: var(--font-display);
		font-size: 0.9375rem;
		font-weight: 700;
		text-decoration: none;
		white-space: nowrap;
		transition: filter 0.15s ease;
	}

	.cta:hover {
		filter: brightness(1.12);
	}

	.soon {
		display: inline-flex;
		align-items: center;
		min-height: 2.5rem;
		padding-inline: 1rem;
		border: 1px solid rgb(34 211 238 / 0.3);
		border-radius: 0.875rem;
		color: var(--cyan-bright);
		font-family: var(--font-display);
		font-size: 0.9375rem;
		font-weight: 600;
		white-space: nowrap;
	}

	.burger {
		display: none;
		position: relative;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		border-radius: 0.875rem;
		background: rgb(255 255 255 / 0.07);
		cursor: pointer;
	}

	.burger i {
		position: absolute;
		left: 0.8125rem;
		width: 1.125rem;
		height: 2px;
		border-radius: 1px;
		background: var(--text);
		transition:
			top 0.2s ease,
			rotate 0.2s ease;
	}

	.burger i:first-child {
		top: 1.0625rem;
	}

	.burger i:last-child {
		top: 1.5625rem;
	}

	.burger.open i {
		top: 1.3125rem;
		rotate: 45deg;
	}

	.burger.open i:last-child {
		rotate: -45deg;
	}

	/* Phone menu, in the top layer. The browser handles Esc and outside taps. */
	.menu {
		position: fixed;
		inset: 4.625rem var(--gutter-r) auto var(--gutter);
		width: auto;
		margin: 0;
		padding: 0.75rem;
		border: 1px solid rgb(255 255 255 / 0.12);
		border-radius: 1.25rem;
		background: #0f1829;
		color: var(--text);
		box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.9);
		opacity: 0;
		translate: 0 -0.5rem;
		transition:
			opacity 0.18s ease,
			translate 0.18s ease,
			display 0.18s allow-discrete,
			overlay 0.18s allow-discrete;
	}

	.menu:popover-open {
		opacity: 1;
		translate: 0;
	}

	@starting-style {
		.menu:popover-open {
			opacity: 0;
			translate: 0 -0.5rem;
		}
	}

	.menu::backdrop {
		background: rgb(5 8 20 / 0.5);
	}

	.menu nav {
		display: grid;
		margin-bottom: 0.75rem;
	}

	.menu nav a {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 3rem;
		padding-inline: 0.75rem;
		border-radius: 0.75rem;
		color: var(--text);
		font-family: var(--font-display);
		font-size: 1.1875rem;
		font-weight: 600;
		text-decoration: none;
	}

	.menu nav a[aria-current='true'] {
		background: rgb(34 211 238 / 0.14);
		color: var(--cyan-bright);
	}

	.menu .btn {
		width: 100%;
	}

	.menu .menu-soon {
		color: var(--cyan-bright);
		font-family: var(--font-display);
		font-weight: 600;
	}

	.menu p {
		margin-top: 0.75rem;
		color: var(--subtle);
		font-size: 0.875rem;
		text-align: center;
	}

	@media (max-width: 900px) {
		.links {
			display: none;
		}

		.burger {
			display: block;
		}

		.actions {
			margin-left: auto;
		}
	}

	@media (max-width: 400px) {
		.cta,
		.soon {
			display: none;
		}
	}
</style>
