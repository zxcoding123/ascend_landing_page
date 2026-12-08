<script lang="ts">
	import { onMount } from 'svelte';
	import { config, waitlistOpen, waitlistPending } from '#lib/config.ts';
	import Guardrails from '#lib/components/Guardrails.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Levels from '#lib/components/Levels.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import MoveLoop from '#lib/components/MoveLoop.svelte';
	import { demoMoves } from '#lib/moves.ts';
	import Nav from '#lib/components/Nav.svelte';
	import Phone from '#lib/components/Phone.svelte';
	import SkillLadder from '#lib/components/SkillLadder.svelte';
	import Signup from '#lib/components/Signup.svelte';
	import StressChecker from '#lib/components/StressChecker.svelte';

	const title = 'Ascend: calisthenics skill progressions that protect your joints';
	const description =
		'Free calisthenics app for Android, with iOS coming soon. 25 skill progressions, from your first hang to the planche and front lever, with built-in deloads, joint prep and overload warnings.';

	// Mobile sign-up bar: shown once the hero form has scrolled away, hidden
	// whenever a form is on screen.
	let barVisible = $state(false);

	onMount(() => {
		if (!waitlistOpen) return;
		const onScreen = new Set<Element>();
		const io = new IntersectionObserver((entries) => {
			for (const e of entries) e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target);
			barVisible = scrollY > 300 && onScreen.size === 0;
		});
		document.querySelectorAll('.signup, .hero').forEach((el) => io.observe(el));
		return () => io.disconnect();
	});

	const session = [
		['Timers that keep up', 'Hold, rest and interval timers with beeps and a voice that calls out the countdown and what’s next. The screen stays awake.'],
		['A next session, picked for you', 'Quick Start rotates to the skill you trained least recently.'],
		['Targets that build on last time', 'Rate each set from RPE 6 to 10. Easy last time? Your target goes up. Hard? You repeat it. Ascend also uses your ratings to spot building fatigue.'],
		['18 ready-made programs', 'From Beginner Foundation to Road to Planche, with EMOM and AMRAP finishers.'],
		['Your own routines', 'Build custom sessions and set reminders for your training days.'],
		['XP, levels and achievements', 'Earn XP for sets, mastered steps and personal bests. Climb from Rookie to Legend and unlock 28 achievements.'],
		['Progress you can see', 'Charts of your best set over time on every skill and exercise, with the mastery target marked.'],
		['A coach on every page', 'A rotating coach tip on Home, plus tips and tricks for every skill.']
	];

	const faqs = [
		[
			'How much does Ascend cost?',
			'Ascend is free, at every level. Every move and program is available to everyone, with no paywall.'
		],
		[
			'Do I need an account?',
			'No. There is no sign-up in the app. Your training history stays on your phone, and Ascend works offline. You can export a backup file at any time and restore it on a new phone.'
		],
		[
			'Is it good for complete beginners?',
			'Yes. Choose Beginner and you start from the first step of each progression, such as incline push-ups and dead hangs. Beginner Foundation gives you a full-body plan for three days a week.'
		],
		[
			'What equipment do I need?',
			'Many push, core and leg skills need only the floor. Pulling skills need a bar, dips need parallel bars or a sturdy equivalent, and some steps use rings, parallettes or a vertical pole.'
		],
		[
			'I’m already strong. Do I have to start from zero?',
			'No. Pick your level, or take the short placement test and Ascend recommends one. Everything below your level counts as mastered. If a step turns out too hard, step back to the one before. Ascend also steps you back on its own when your logged sets fall well short.'
		],
		[
			'Can I skip ahead to a locked step?',
			'Yes. Locks are guidance, so you can unlock a step early after acknowledging the risk. Moving past it still takes mastering that step or unlocking the next one too.'
		],
		[
			'Which phones does it run on?',
			waitlistPending
				? 'Ascend launches on Android first, and iPhone is coming soon. The waitlist opens soon.'
				: 'Ascend launches on Android first, and iPhone is coming soon. Pick your phone when you join the waitlist and we’ll email you when it’s ready for you.'
		],
		[
			'Will Ascend prevent injuries?',
			'No app can promise that. Ascend helps you manage training load, but it isn’t medical advice. If you have pain or an injury, see a doctor or physiotherapist.'
		]
	];

	const ld = JSON.stringify([
		{
			'@context': 'https://schema.org',
			'@type': 'MobileApplication',
			name: 'Ascend',
			operatingSystem: 'Android',
			applicationCategory: 'HealthApplication',
			description,
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: faqs.map(([q, a]) => ({
				'@type': 'Question',
				name: q,
				acceptedAnswer: { '@type': 'Answer', text: a }
			}))
		}
	]).replace(/</g, '\\u003c');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Ascend" />
	<meta property="og:title" content="Get the planche. Keep your wrists." />
	<meta property="og:description" content={description} />
	<meta name="twitter:card" content="summary_large_image" />
	{#if config.siteUrl}
		<link rel="canonical" href="{config.siteUrl}/" />
		<meta property="og:url" content="{config.siteUrl}/" />
		<meta property="og:image" content="{config.siteUrl}/og.png" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta name="twitter:image" content="{config.siteUrl}/og.png" />
	{/if}
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${ld}</` + `script>`}
</svelte:head>

<Nav />

<main>
	<Hero />

	<section class="facts" aria-label="What’s inside">
		<ul class="wrap">
			<li><b>25</b> skills to work toward</li>
			<li><b>133</b> exercises with animated demos</li>
			<li><b>18</b> ready-made programs</li>
			<li><b>0</b> paywalls</li>
		</ul>
	</section>

	<section id="check" class="band check">
		<div class="wrap">
			<div class="head">
				<p class="eyebrow">Try it here</p>
				<h2>What would your training plan do to your joints?</h2>
				<p class="lede">
					Pick up to three skills to train together. This is the same check Ascend runs in the app,
					with the same rules and the same warnings.
				</p>
			</div>
			<StressChecker />
			<div class="inline-cta">
				<p>Ascend runs this check every time you add a skill.</p>
				{#if !waitlistPending}
					<a class="btn" href="#join">Join the waitlist</a>
				{/if}
			</div>
		</div>
	</section>

	<section id="guardrails" class="band guardrails">
		<div class="wrap">
			<div class="head reveal">
				<p class="eyebrow">Built-in guardrails</p>
				<h2>Most apps push you harder. Ascend knows when to stop you.</h2>
				<p class="lede">
					Calisthenics skills load small joints with big forces. Ascend turns that into four simple
					rules that run in the background of every training block.
				</p>
			</div>
			<Guardrails />
		</div>
	</section>

	<section id="skills" class="band skills">
		<div class="wrap">
			<div class="head reveal">
				<p class="eyebrow">The skill tree</p>
				<h2>Every big skill is a ladder of smaller ones.</h2>
				<p class="lede">
					Hit a step’s mastery target and the next one opens. Too hard? Step back, and Ascend sets a
					higher goal on the step before so you return stronger. Pick a skill to watch the climb, or tap
					any step to see what it takes.
				</p>
			</div>
			<SkillLadder />
		</div>
	</section>

	<section class="band session">
		<div class="wrap">
			<div class="head center">
				<p class="eyebrow">At the bar</p>
				<h2>Open it, press play, train.</h2>
			</div>
			<div class="fan">
				<div class="fan-side left"><Phone screen="player" rise={false} alt="Ascend workout player with a 25 second hold target, a wrist precaution and RPE rating" /></div>
				<div class="fan-main"><Phone screen="home" rise={false} alt="Ascend home screen showing weekly training volume, a day streak and a recommended Road to Handstand session" /></div>
				<div class="fan-side right"><Phone screen="demo" rise={false} alt="Planche Lean exercise page with an animated demo and numbered instructions" /></div>
			</div>
			<ul class="perks">
				{#each session as [name, text] (name)}
					<li>
						<h3>{name}</h3>
						<p>{text}</p>
					</li>
				{/each}
			</ul>
			<div class="demos">
				<div class="demos-copy">
					<h3>133 exercises, every one demonstrated.</h3>
					<p>Each has a looping animation, numbered steps, form cues and precautions, so you always know what good looks like.</p>
				</div>
				<ul>
					{#each demoMoves as move (move.name)}
						<li><MoveLoop {move} /></li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<section id="levels" class="band levels">
		<Levels />
	</section>

	<section id="faq" class="band faq">
		<div class="wrap faq-grid">
			<h2>Questions</h2>
			<div class="faq-list">
				{#each faqs as [q, a] (q)}
					<details name="faq">
						<summary>{q}</summary>
						<p>{a}</p>
					</details>
				{/each}
			</div>
		</div>
	</section>

	<section class="band final">
		<div class="wrap final-inner">
			<h2>Your next skill is<br /><span class="gradient-text">a few steps away.</span></h2>
			<p class="lede">
				{#if !waitlistPending}
					Join the waitlist for the Android launch, or tell us you’re on iPhone and we’ll email you
					when iOS is ready.
				{/if}
				The person building Ascend trains with it every day.
			</p>
			<Signup id="final" />
		</div>
	</section>
</main>

{#if waitlistOpen}
	<div class="sticky-cta" class:show={barVisible} aria-hidden={!barVisible}>
		<a class="btn" href="#join" tabindex={barVisible ? 0 : -1}>Join the waitlist</a>
	</div>
{/if}

<footer>
	<div class="wrap foot">
		<a class="brand" href="/"><Logo size={24} />Ascend</a>
		<p>A training tool, not medical advice. Check with a professional if you have an injury.</p>
		<a href="/privacy">Privacy</a>
		<div class="credit">
			<p>Made by <b>{config.creator.name}</b></p>
			<ul>
				{#each config.creator.links as link (link.href)}
					<li><a href={link.href} target="_blank" rel="me noopener">{link.label}</a></li>
				{/each}
			</ul>
		</div>
	</div>
</footer>

<style>
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--text);
		font-family: var(--font-display);
		font-weight: 800;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	/* Facts */
	.facts {
		border-block: 1px solid var(--line);
		background: var(--bg);
	}

	.facts ul {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem 2rem;
		padding-block: clamp(1.75rem, 4vw, 3rem);
		color: var(--muted);
		font-size: 0.9375rem;
		line-height: 1.35;
	}

	.facts li {
		display: grid;
		gap: 0.125rem;
	}

	.facts b {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(2.75rem, 1.75rem + 3.4vw, 4.75rem);
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
		font-variant-numeric: tabular-nums;
	}

	.facts li:last-child b {
		background: var(--gradient);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	/* Section heads */
	.head {
		display: grid;
		gap: 1rem;
		max-width: 44rem;
		margin-bottom: clamp(2.5rem, 5vw, 4rem);
	}

	.head.center {
		justify-items: center;
		margin-inline: auto;
		text-align: center;
	}

	.check {
		background:
			radial-gradient(60rem 30rem at 85% 30%, rgb(6 182 212 / 0.1), transparent 70%), var(--bg-deep);
	}

	.inline-cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem 2rem;
		margin-top: 2.5rem;
		padding: 1.25rem 1.5rem;
		border-radius: 1.5rem;
		background: linear-gradient(100deg, rgb(6 182 212 / 0.16), rgb(59 130 246 / 0.14));
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 600;
	}

	/* Guardrails */
	.guardrails {
		overflow: clip;
		background: var(--bg);
	}

	.skills {
		overflow: clip;
		background:
			radial-gradient(50rem 30rem at 85% 40%, rgb(59 130 246 / 0.1), transparent 70%), var(--bg-deep);
	}

	/* Session */
	.session {
		overflow: clip;
		background:
			radial-gradient(70rem 36rem at 50% 30%, rgb(59 130 246 / 0.16), transparent 70%), var(--bg);
	}

	.fan {
		display: flex;
		justify-content: center;
		margin-bottom: clamp(3rem, 6vw, 5rem);
		perspective: 1600px;
	}

	.fan-main {
		position: relative;
		z-index: 2;
		flex: 0 0 min(20rem, 56vw);
	}

	.fan-side {
		flex: 0 0 min(17.5rem, 46vw);
		margin-top: 3rem;
		opacity: 0.92;
	}

	.fan-side.left {
		margin-right: -3.5rem;
		transform: rotateY(16deg) rotateZ(-3deg);
	}

	.fan-side.right {
		margin-left: -3.5rem;
		transform: rotateY(-16deg) rotateZ(3deg);
	}

	.perks {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
	}

	.perks h3 {
		margin-bottom: 0.25rem;
		font-size: 1.125rem;
	}

	.perks p {
		color: var(--muted);
		font-size: 0.9375rem;
		line-height: 1.5;
	}

	.perks {
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
	}

	.demos {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 2fr);
		gap: 2.5rem;
		align-items: center;
		margin-top: clamp(3.5rem, 7vw, 6rem);
	}

	.demos-copy {
		display: grid;
		gap: 0.75rem;
	}

	.demos-copy h3 {
		font-size: clamp(1.625rem, 1.3rem + 1.2vw, 2.25rem);
		font-weight: 800;
		letter-spacing: -0.025em;
	}

	.demos-copy p {
		color: var(--muted);
	}

	.demos ul {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}

	/* Levels */
	.levels {
		overflow: clip;
		padding-bottom: 0;
		background: var(--bg-deep);
	}

	/* FAQ */
	.faq {
		background: var(--bg);
	}

	.faq-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.6fr) minmax(0, 1.4fr);
		gap: 2.5rem;
	}

	details {
		border-bottom: 1px solid var(--line);
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1.125rem;
		font-family: var(--font-display);
		font-size: 1.1875rem;
		font-weight: 600;
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::after {
		content: '+';
		color: var(--cyan-bright);
		font-size: 1.5rem;
		font-weight: 500;
		line-height: 1;
	}

	details[open] summary::after {
		content: '−';
	}

	details p {
		padding-bottom: 1.25rem;
		color: var(--muted);
		max-width: 40rem;
	}

	/* Final */
	.final {
		background:
			radial-gradient(60rem 34rem at 30% 120%, rgb(6 182 212 / 0.32), transparent 70%), var(--bg-deep);
	}

	.final h2 {
		font-size: clamp(2.75rem, 1.5rem + 5vw, 5.25rem);
		letter-spacing: -0.04em;
	}

	.final-inner {
		display: grid;
		gap: 1.5rem;
	}

	/* Mobile sign-up bar */
	.sticky-cta {
		display: none;
	}

	@media (max-width: 900px) {
		.sticky-cta {
			position: fixed;
			z-index: 30;
			inset: auto 0 0;
			display: grid;
			padding: 0.75rem var(--gutter-r) calc(0.75rem + env(safe-area-inset-bottom, 0px)) var(--gutter);
			background: linear-gradient(180deg, transparent, rgb(5 8 20 / 0.92) 35%);
			transform: translateY(110%);
			transition: transform 0.25s ease;
		}

		.sticky-cta.show {
			transform: none;
		}

		.sticky-cta .btn {
			width: 100%;
		}
	}

	/* Footer */
	footer {
		border-top: 1px solid var(--line);
		background: var(--bg-deep);
	}

	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 2rem;
		padding-block: 1.75rem;
		color: var(--subtle);
		font-size: 0.875rem;
	}

	.foot .brand {
		font-size: 1.0625rem;
	}

	.foot > a:not(.brand) {
		color: var(--muted);
	}

	.credit {
		flex-basis: 100%;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0 2rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--line);
	}

	.credit b {
		color: var(--text);
		font-weight: 600;
	}

	.credit ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.25rem;
	}

	.credit a {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		color: var(--muted);
	}

	@media (max-width: 900px) {
		.faq-grid,
		.demos {
			grid-template-columns: minmax(0, 1fr);
		}

		.facts ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.head {
			justify-items: center;
			margin-inline: auto;
		}

		.inline-cta {
			justify-content: center;
		}

		/* Flex rather than grid, so a short last row centres too. */
		.perks {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
		}

		.perks li {
			flex: 0 1 13rem;
		}

		/* A blank slot opposite the toggle keeps the question on the centre line. */
		summary::before {
			content: '';
			flex: 0 0 1rem;
		}

		summary::after {
			flex: 0 0 1rem;
		}

		details p {
			margin-inline: auto;
		}

		.foot {
			flex-direction: column;
		}

		.credit {
			flex-basis: auto;
			justify-content: center;
			width: 100%;
		}

		.credit ul {
			justify-content: center;
		}
	}

	@media (max-width: 520px) {
		.fan {
			overflow: clip;
			overflow-clip-margin: 0;
		}

		.fan-side.left {
			margin-right: -9rem;
		}

		.fan-side.right {
			margin-left: -9rem;
		}

		.demos ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.perks li {
			flex-basis: 100%;
		}
	}
</style>
