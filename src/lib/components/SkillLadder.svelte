<script lang="ts">
	import { onMount } from 'svelte';
	import { heroSkills } from '#lib/moves.ts';
	import Phone from '#lib/components/Phone.svelte';
	import StepFigure from '#lib/components/StepFigure.svelte';
	import { regionLabels, regions } from '#lib/stress.ts';
	import { stepsByTrack, type Level } from '#lib/steps.ts';
	import { tilt } from '#lib/tilt.ts';
	import { tracks, type Category } from '#lib/tracks.ts';

	const groups: { id: Category; label: string }[] = [
		{ id: 'push', label: 'Push' },
		{ id: 'pull', label: 'Pull' },
		{ id: 'coreLegs', label: 'Core & legs' },
		{ id: 'statics', label: 'Static holds' }
	];

	const levels: Record<Level, { label: string; color: string }> = {
		foundation: { label: 'Foundation', color: 'var(--lime)' },
		intermediate: { label: 'Intermediate', color: 'var(--cyan-bright)' },
		advanced: { label: 'Advanced', color: 'var(--orange)' },
		elite: { label: 'Elite', color: 'var(--violet)' }
	};

	const allSteps = Object.values(stepsByTrack).flat();
	const facts = [
		{ value: tracks.length, label: 'skills' },
		{ value: allSteps.length, label: 'mastery steps' },
		{ value: allSteps.filter((s) => s.prep).length, label: 'steps that ask for joint prep first' }
	];

	const load = ['None', 'Light', 'Moderate', 'Heavy'];
	const CLIMB = 950;

	const goal = (s: { hold: boolean; target: number }) => `${s.target}${s.hold ? ' s hold' : ' reps'}`;

	let groupId = $state<Category>('statics');
	let activeId = $state('front_lever');
	// The prerendered page shows the finished climb, so it reads fine without JS.
	let stepIndex = $state(stepsByTrack.front_lever.length - 1);
	let announcement = $state('');

	const active = $derived(tracks.find((t) => t.id === activeId)!);
	const steps = $derived(stepsByTrack[activeId]);
	const step = $derived(steps[stepIndex]);
	const inGroup = $derived(tracks.filter((t) => t.category === groupId));
	const shownRegions = $derived(regions.filter((r) => steps.some((s) => (s.stress[r] ?? 0) > 0)));

	// Only tracks whose steps are all ported poses get the figure.
	const figure = $derived.by(() => {
		const hero = heroSkills.find((h) => h.track === activeId);
		if (!hero) return null;
		const poses = steps.map((s) => hero.stages.find((st) => st.label === s.name)?.pose);
		return poses.every(Boolean) ? { poses: poses as NonNullable<(typeof poses)[number]>[], bar: hero.bar } : null;
	});

	const summary = $derived(
		`Ascend skill page for ${step.name}. Joint stress: ${shownRegions
			.filter((r) => step.stress[r])
			.map((r) => `${regionLabels[r]} ${load[step.stress[r] ?? 0].toLowerCase()}`)
			.join(', ')}.`
	);

	let root: HTMLElement;
	let timer = 0;
	let reduced = true;

	function stopClimb() {
		clearTimeout(timer);
	}

	function climb() {
		stopClimb();
		if (reduced) {
			stepIndex = steps.length - 1;
			return;
		}
		stepIndex = 0;
		const next = () => {
			if (stepIndex >= steps.length - 1) return;
			timer = window.setTimeout(() => {
				stepIndex += 1;
				next();
			}, CLIMB);
		};
		next();
	}

	function pickGroup(id: Category) {
		if (id === groupId) return;
		groupId = id;
		pickSkill(tracks.find((t) => t.category === id)!.id);
	}

	function pickSkill(id: string) {
		activeId = id;
		announcement = '';
		climb();
	}

	function pickStep(i: number) {
		stopClimb();
		stepIndex = i;
		announcement = `${steps[i].name}, step ${i + 1} of ${steps.length}. Mastery target ${goal(steps[i])}.`;
	}

	onMount(() => {
		reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const io = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				io.disconnect();
				climb();
			},
			{ threshold: 0.2 }
		);
		io.observe(root);
		return () => {
			io.disconnect();
			stopClimb();
		};
	});
</script>

<div class="explorer" bind:this={root} style:--level={levels[step.level].color}>
	<ul class="facts">
		{#each facts as f (f.label)}
			<li><b>{f.value}</b> {f.label}</li>
		{/each}
	</ul>

	<div class="main">
		<div class="tabs" role="group" aria-label="Skill family">
			{#each groups as group (group.id)}
				<button type="button" aria-pressed={group.id === groupId} onclick={() => pickGroup(group.id)}>
					{group.label}
				</button>
			{/each}
		</div>

		{#key groupId}
			<div class="chips" role="group" aria-label="Skill">
				{#each inGroup as track, i (track.id)}
					<button
						type="button"
						style:--i={i}
						aria-pressed={track.id === activeId}
						onclick={() => pickSkill(track.id)}
					>
						{track.name}
					</button>
				{/each}
			</div>
		{/key}

		<div class="view">
			<div aria-live="polite">
				<p class="count">{steps.length} steps{active.straightArm ? ' · Straight-arm' : ''}</p>
				<h3 class="title">{active.name}</h3>
				<p class="tagline">{active.tagline}</p>
			</div>

			{#key active.id}
				<ol class="climb" style="--n: {steps.length}">
					{#each steps as s, i (s.name)}
						<li
							style="--i: {i}; --tone: {levels[s.level].color}"
							class:goal={i === steps.length - 1}
							class:lit={i < stepIndex}
							class:reached={i <= stepIndex}
							class:current={i === stepIndex}
						>
							<button type="button" aria-current={i === stepIndex ? 'step' : undefined} onclick={() => pickStep(i)}>
								<span class="node" aria-hidden="true"></span>
								<span class="label">{s.name}</span>
							</button>
						</li>
					{/each}
				</ol>
			{/key}

			<p class="sr-only" aria-live="polite">{announcement}</p>

			{#key step.name}
				<article class="detail">
					<div class="target">
						<span>Mastery target</span>
						<b>{goal(step)}</b>
						<span>best single set</span>
					</div>
					<div class="about">
						<p class="meta">
							<span class="pill">{levels[step.level].label}</span>
							{#if step.prep}<span class="pill prep">Joint prep first</span>{/if}
						</p>
						<h4>{step.name}</h4>
						<p>{step.summary}</p>
						<ul class="cues">
							{#each step.cues as cue, i (cue)}
								<li style:--i={i}>{cue}</li>
							{/each}
						</ul>
					</div>
				</article>
			{/key}

			<ul class="legend">
				{#each Object.values(levels) as l (l.label)}
					<li><i style:background={l.color}></i>{l.label}</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="side">
		<span class="aura" aria-hidden="true"></span>
		<div class="device" use:tilt role="img" aria-label={summary}>
			<Phone rise={false}>
				<div class="app" aria-hidden="true">
					<header>
						<svg viewBox="0 0 24 24"><path d="M20 12H5m6-7-7 7 7 7" /></svg>
						<strong>{active.name}</strong>
					</header>

					<section class="spot">
						{#if figure}
							<div class="pose">
								<StepFigure poses={figure.poses} index={stepIndex} bar={figure.bar} />
							</div>
						{:else}
							{#key step.name}
								<ul class="spot-cues">
									{#each step.cues as cue, i (cue)}
										<li style:--i={i}>{cue}</li>
									{/each}
								</ul>
							{/key}
						{/if}
						<div class="spot-foot">
							<span>Mastery goal</span>
							<b>{step.hold ? `0s / ${step.target}s` : `0 / ${step.target} reps`}</b>
						</div>
					</section>

					<h5>Joint stress profile</h5>
					<section class="stress">
						{#each shownRegions as r (r)}
							{@const v = step.stress[r] ?? 0}
							<div class="row">
								<span>{regionLabels[r]}</span>
								<b>{load[v]}</b>
								<i class="meter"><i class="level-{v}" style:--v={v / 3}></i></i>
							</div>
						{/each}
					</section>

					<h5>Progression</h5>
					<ol class="rows" style:--shift={Math.max(0, stepIndex - 1)}>
						{#each steps as s, i (s.name)}
							<li class:on={i === stepIndex} class:past={i < stepIndex} style:--tone={levels[s.level].color}>
								<span class="dot"></span>
								<span class="row-name">{s.name}</span>
								<span class="row-goal">{s.target}{s.hold ? 's' : ' reps'}</span>
							</li>
						{/each}
					</ol>
				</div>
			</Phone>
		</div>
		<p class="note">A live preview, built here from the app’s skill catalog.</p>
	</div>
</div>

<style>
	.explorer {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 20rem;
		grid-template-areas:
			'facts facts'
			'main side';
		gap: 2rem clamp(2rem, 5vw, 5rem);
		align-items: start;
	}

	.facts {
		grid-area: facts;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 2.5rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--line);
		color: var(--muted);
		font-size: 0.9375rem;
	}

	.facts b {
		margin-right: 0.25rem;
		color: var(--text);
		font-family: var(--font-display);
		font-size: 1.75rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1;
	}

	.main {
		grid-area: main;
		display: grid;
		gap: 1rem;
		min-width: 0;
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		width: fit-content;
		max-width: 100%;
		padding: 0.25rem;
		border: 1px solid var(--line);
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.03);
	}

	.tabs button {
		min-height: 2.5rem;
		padding: 0 1rem;
		border: 0;
		border-radius: 0.75rem;
		background: transparent;
		color: var(--muted);
		font-family: var(--font-display);
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.2s ease,
			color 0.2s ease;
	}

	.tabs button:hover {
		color: var(--text);
	}

	.tabs button[aria-pressed='true'] {
		background: var(--gradient);
		color: var(--on-accent);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
	}

	.chips button {
		min-height: 2.5rem;
		padding: 0 0.875rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: transparent;
		color: var(--muted);
		font-size: 0.9375rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			background 0.15s ease,
			color 0.15s ease,
			border-color 0.15s ease;
	}

	.chips button:hover {
		border-color: var(--cyan);
		color: var(--text);
	}

	.chips button[aria-pressed='true'] {
		border-color: var(--cyan-bright);
		background: rgb(34 211 238 / 0.14);
		color: var(--cyan-bright);
		font-weight: 600;
	}

	.view {
		min-width: 0;
		margin-top: 1rem;
	}

	.count {
		color: var(--cyan-bright);
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.title {
		margin-top: 0.25rem;
		font-size: clamp(1.75rem, 1.3rem + 2vw, 2.75rem);
		font-weight: 800;
		letter-spacing: -0.03em;
	}

	.tagline {
		margin-top: 0.5rem;
		color: var(--muted);
	}

	/* Steps climb left to right, like the chain in the logo. */
	.climb {
		--rise: 3.25rem;
		--run: calc(100cqw / var(--n));
		container-type: inline-size;
		display: grid;
		grid-template-columns: repeat(var(--n), minmax(0, 1fr));
		height: calc(var(--rise) * (var(--n) - 1) + 5rem);
		margin-top: 1.5rem;
	}

	.climb > li {
		position: relative;
		align-self: end;
		height: 5rem;
		margin-bottom: calc(var(--rise) * var(--i));
		animation: step-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
		animation-delay: calc(var(--i) * 45ms);
	}

	.climb button {
		display: block;
		width: 100%;
		height: 100%;
		padding: 1.75rem 0.25rem 0 0;
		border: 0;
		background: none;
		color: var(--muted);
		text-align: left;
		cursor: pointer;
		transition: color 0.25s ease;
	}

	.climb button:hover,
	.reached button {
		color: var(--text);
	}

	.node {
		position: absolute;
		z-index: 2;
		top: 0;
		left: 0;
		width: 1.25rem;
		height: 1.25rem;
		border: 3px solid rgb(255 255 255 / 0.22);
		border-radius: 50%;
		background: var(--bg-deep);
		transition:
			border-color 0.3s ease,
			background 0.3s ease,
			box-shadow 0.3s ease,
			transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
	}

	.reached .node {
		border-color: var(--tone);
	}

	.lit .node {
		background: var(--tone);
	}

	.current .node {
		background: var(--tone);
		box-shadow: 0 0 0 6px color-mix(in srgb, var(--tone) 24%, transparent);
		transform: scale(1.2);
	}

	/* Connector from this node's centre to the next node's centre: a dim track
	   underneath and a lit copy that draws in as the climb passes. */
	.climb > li:not(.goal)::before,
	.climb > li:not(.goal)::after {
		content: '';
		position: absolute;
		top: calc(0.625rem - 1.5px);
		left: 0.625rem;
		width: hypot(var(--run), var(--rise));
		height: 3px;
		background: rgb(255 255 255 / 0.12);
		transform-origin: left center;
		transform: rotate(atan2(calc(-1 * var(--rise)), var(--run)));
	}

	.climb > li:not(.goal)::after {
		background: var(--tone);
		transform: rotate(atan2(calc(-1 * var(--rise)), var(--run))) scaleX(0);
		transition: transform 0.6s cubic-bezier(0.4, 0, 0.3, 1);
	}

	.climb > li.lit:not(.goal)::after {
		transform: rotate(atan2(calc(-1 * var(--rise)), var(--run))) scaleX(1);
	}

	.label {
		display: block;
		font-family: var(--font-display);
		font-size: 0.9375rem;
		font-weight: 600;
		line-height: 1.2;
	}

	.current .label {
		color: var(--tone);
	}

	/* Step detail */
	.detail {
		display: grid;
		grid-template-columns: 9.5rem minmax(0, 1fr);
		gap: 1.25rem;
		margin-top: 1.5rem;
		padding: 1.125rem;
		border: 1px solid var(--line);
		border-radius: 1.25rem;
		background: linear-gradient(170deg, var(--surface), #101727);
		animation: step-in 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.target {
		display: grid;
		align-content: center;
		justify-items: center;
		gap: 0.125rem;
		padding: 0.75rem 0.5rem;
		border-radius: 0.875rem;
		background: color-mix(in srgb, var(--level) 10%, transparent);
		color: var(--muted);
		font-size: 0.75rem;
		text-align: center;
	}

	.target b {
		color: var(--text);
		font-family: var(--font-display);
		font-size: 1.625rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.about {
		display: grid;
		gap: 0.375rem;
		min-width: 0;
		font-size: 0.9375rem;
		line-height: 1.45;
	}

	.about > p:not(.meta) {
		color: var(--muted);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
	}

	.pill {
		padding: 0.0625rem 0.625rem;
		border: 1px solid color-mix(in srgb, var(--level) 55%, transparent);
		border-radius: 999px;
		color: var(--text);
		font-size: 0.75rem;
		font-weight: 600;
	}

	.pill.prep {
		border-color: color-mix(in srgb, var(--orange) 55%, transparent);
	}

	h4 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.1875rem;
		font-weight: 700;
		letter-spacing: -0.015em;
		line-height: 1.2;
	}

	.cues {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1rem;
		margin-top: 0.25rem;
		color: var(--text);
		font-size: 0.8125rem;
	}

	.cues li {
		display: inline-flex;
		align-items: baseline;
		gap: 0.375rem;
		animation: step-in 0.35s ease both;
		animation-delay: calc(0.1s + var(--i) * 70ms);
	}

	.cues li::before {
		content: '';
		flex: none;
		width: 0.375rem;
		height: 0.375rem;
		border-radius: 50%;
		background: var(--level);
		transform: translateY(-0.1em);
	}

	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1rem;
		margin-top: 0.875rem;
		color: var(--subtle);
		font-size: 0.8125rem;
	}

	.legend li {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
	}

	.legend i {
		width: 0.625rem;
		height: 0.625rem;
		border-radius: 50%;
	}

	/* The phone */
	.side {
		grid-area: side;
		position: sticky;
		top: calc(var(--nav-h) + 1rem);
		display: grid;
		gap: 1rem;
		justify-items: center;
		min-width: 0;
		isolation: isolate;
	}

	.aura {
		position: absolute;
		z-index: -1;
		inset: -6% -24%;
		background: radial-gradient(closest-side, color-mix(in srgb, var(--level) 22%, transparent), transparent);
		transition: background 0.6s ease;
	}

	.device {
		display: flex;
		justify-content: center;
		width: min(100%, calc((100svh - var(--nav-h) - 5.5rem) * 0.45));
		transform: perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition: transform 0.3s ease-out;
	}

	.note {
		color: var(--subtle);
		font-size: 0.8125rem;
		text-align: center;
	}

	/* One app pixel is var(--px), so this screen scales with the device. */
	.app {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		padding: calc(10 * var(--px)) calc(20 * var(--px)) 0;
		background:
			radial-gradient(90% 40% at 100% 0, rgb(6 182 212 / 0.16), transparent 70%),
			linear-gradient(180deg, #070d1b, #0b1324);
		font-size: calc(14 * var(--px));
		line-height: 1.3;
		text-align: left;
		overflow: hidden;
	}

	.app header {
		display: flex;
		align-items: center;
		gap: calc(14 * var(--px));
		flex: none;
		margin-bottom: calc(14 * var(--px));
	}

	.app header svg {
		width: calc(24 * var(--px));
		fill: none;
		stroke: var(--text);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.app header strong {
		overflow: hidden;
		font-family: var(--font-display);
		font-size: calc(23 * var(--px));
		font-weight: 800;
		letter-spacing: -0.02em;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.spot,
	.stress {
		flex: none;
		padding: calc(14 * var(--px)) calc(16 * var(--px));
		border: 1px solid rgb(148 233 255 / 0.14);
		border-radius: calc(20 * var(--px));
		background: rgb(148 200 255 / 0.05);
	}

	.spot {
		display: grid;
		gap: calc(8 * var(--px));
	}

	.pose,
	.spot-cues {
		height: calc(136 * var(--px));
	}

	.spot-cues {
		display: grid;
		align-content: center;
		gap: calc(10 * var(--px));
	}

	.spot-cues li {
		position: relative;
		padding-left: calc(18 * var(--px));
		animation: step-in 0.3s ease both;
		animation-delay: calc(var(--i) * 70ms);
	}

	.spot-cues li::before {
		content: '';
		position: absolute;
		top: 0.45em;
		left: 0;
		width: calc(8 * var(--px));
		height: calc(8 * var(--px));
		border-radius: 50%;
		background: var(--level);
	}

	.spot-foot {
		display: flex;
		justify-content: space-between;
		color: var(--muted);
		font-size: calc(13 * var(--px));
	}

	.spot-foot b {
		color: var(--text);
		font-weight: 600;
	}

	.app h5 {
		flex: none;
		margin: calc(16 * var(--px)) 0 calc(9 * var(--px));
		font-family: var(--font-display);
		font-size: calc(18 * var(--px));
		font-weight: 700;
		letter-spacing: -0.015em;
	}

	.stress {
		display: grid;
		gap: calc(9 * var(--px));
		padding-block: calc(12 * var(--px));
	}

	.row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: calc(4 * var(--px));
		color: var(--muted);
		font-size: calc(12.5 * var(--px));
	}

	.row b {
		color: var(--text);
		font-weight: 600;
	}

	.meter {
		grid-column: 1 / -1;
		display: block;
		height: calc(6 * var(--px));
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.08);
		overflow: hidden;
	}

	.meter i {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: linear-gradient(90deg, var(--cyan), var(--lime));
		transform: scaleX(var(--v));
		transform-origin: left;
		transition: transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.meter .level-2 {
		background: linear-gradient(90deg, var(--cyan), var(--orange));
	}

	.meter .level-3 {
		background: linear-gradient(90deg, var(--cyan), var(--danger));
	}

	.rows {
		flex: 1;
		min-height: 0;
		padding-bottom: calc(18 * var(--px));
		mask-image: linear-gradient(180deg, #000 72%, transparent);
	}

	.rows li {
		display: grid;
		grid-template-columns: calc(14 * var(--px)) minmax(0, 1fr) auto;
		align-items: center;
		gap: calc(10 * var(--px));
		height: calc(44 * var(--px));
		padding-inline: calc(12 * var(--px));
		border: 1px solid transparent;
		border-radius: calc(14 * var(--px));
		color: var(--subtle);
		font-size: calc(13.5 * var(--px));
		transform: translateY(calc(var(--shift) * -44 * var(--px)));
		transition:
			transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
			color 0.25s ease,
			background 0.25s ease,
			border-color 0.25s ease;
	}

	.rows li.past {
		color: var(--muted);
	}

	.rows li.on {
		border-color: color-mix(in srgb, var(--tone) 55%, transparent);
		background: color-mix(in srgb, var(--tone) 12%, transparent);
		color: var(--text);
		font-weight: 600;
	}

	.rows .dot {
		width: calc(12 * var(--px));
		height: calc(12 * var(--px));
		border: calc(2 * var(--px)) solid var(--tone);
		border-radius: 50%;
	}

	.rows .past .dot,
	.rows .on .dot {
		background: var(--tone);
	}

	.row-name {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.row-goal {
		font-size: calc(12 * var(--px));
		font-variant-numeric: tabular-nums;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.chips button {
		animation: step-in 0.3s ease both;
		animation-delay: calc(var(--i) * 30ms);
	}

	@keyframes step-in {
		from {
			opacity: 0;
			transform: translateY(0.75rem);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	@media (max-width: 900px) {
		.facts,
		.chips,
		.meta,
		.cues,
		.legend {
			justify-content: center;
		}

		.tabs {
			justify-self: center;
		}
	}

	@media (max-width: 960px) {
		.explorer {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				'facts'
				'main'
				'side';
		}

		.side {
			position: relative;
			top: 0;
		}

		.device {
			width: min(68vw, 17rem);
		}
	}

	@media (max-width: 520px) {
		.tabs {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			width: 100%;
		}
	}

	/* On narrow screens the climb runs bottom to top. */
	@media (max-width: 760px) {
		/* The ladder is centred as a block, so labels still start beside their nodes.
		   Fit-content sizing needs the inline-size containment off. */
		.climb {
			container-type: normal;
			display: flex;
			flex-direction: column-reverse;
			width: fit-content;
			max-width: 100%;
			height: auto;
			margin-inline: auto;
		}

		.climb > li {
			align-self: stretch;
			height: 3.25rem;
			margin: 0;
		}

		.climb button {
			padding: 0 0 0 2.25rem;
		}

		.climb > li:not(.goal)::before,
		.climb > li:not(.goal)::after {
			top: auto;
			bottom: calc(100% - 0.625rem);
			left: calc(0.625rem - 1.5px);
			width: 3px;
			height: 3.25rem;
			transform: none;
		}

		.climb > li:not(.goal)::after {
			transform: scaleY(0);
			transform-origin: bottom;
		}

		.climb > li.lit:not(.goal)::after {
			transform: scaleY(1);
		}

		.detail {
			grid-template-columns: minmax(0, 1fr);
		}

		.target {
			grid-auto-flow: column;
			justify-content: center;
			align-items: baseline;
			gap: 0.5rem;
		}
	}
</style>
