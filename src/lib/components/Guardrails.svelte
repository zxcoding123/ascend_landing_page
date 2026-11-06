<script lang="ts">
	import { onMount } from 'svelte';
	import Phone from '#lib/components/Phone.svelte';
	import { overloadThreshold, regions } from '#lib/stress.ts';
	import { tilt } from '#lib/tilt.ts';

	// Callout x and y are percentages of the phone, read off the screenshots.
	const rules = [
		{
			value: 6,
			before: '',
			after: ' weeks',
			tone: 'danger',
			name: 'Deloads you can’t skip',
			text: 'Ascend opens a deload window after 4 straight training weeks. After 6, your next session won’t start until you take the lighter week: half the sets at about 80% intensity. If your effort ratings run high, the prompt comes sooner.',
			note: 'A deload is not lost time. It is when your last 4 to 6 weeks of work turn into strength.',
			screen: 'deload',
			alt: 'Ascend home screen showing a Mandatory deload banner after 7 consecutive training weeks',
			callouts: [
				{ label: 'Next session is locked', x: 13, y: 53, side: 'left' },
				{ label: 'Half the sets, about 80% intensity', x: 60, y: 61, side: 'right' }
			]
		},
		{
			value: 2,
			before: '',
			after: ' hours',
			tone: 'orange',
			name: 'Joint prep before heavy work',
			text: 'High-stress sessions open with a checklist built for the joints they load, and it stays valid for 2 hours. Tell the pain check something hurts and today’s session drops to deload intensity.',
			note: 'Wrist prep is non-negotiable before planche and handstand work. 3 minutes saves months.',
			screen: 'prep',
			alt: 'Ascend Joint Prep screen with a pain check and a required drill checklist',
			callouts: [
				{ label: 'Any pain? Today drops to deload', x: 76, y: 41, side: 'right' },
				{ label: 'Drills matched to today’s joints', x: 11, y: 58, side: 'left' },
				{ label: 'Work stays locked until it’s done', x: 84, y: 91, side: 'right' }
			]
		},
		{
			value: 3,
			before: '',
			after: ' skills',
			tone: 'lime',
			name: 'Fewer skills, trained properly',
			text: 'A training block runs 6 or 8 weeks with 2 active skills recommended and 3 at most, only 2 of them static holds. Before you add one, Ascend shows its joint stress profile and what it overlaps with.',
			note: 'Leave 48 hours between heavy straight-arm sessions for the same pattern.',
			screen: 'overlap',
			alt: 'Planche skill page warning of overlap with Handstand and Front Lever, above a joint stress profile',
			callouts: [
				{ label: 'Overlap flagged before you commit', x: 10, y: 32, side: 'left' },
				{ label: 'Every joint rated, skill by skill', x: 90, y: 62, side: 'right' }
			]
		},
		{
			value: 10,
			before: '+',
			after: '%',
			tone: 'cyan',
			name: 'A ceiling on weekly volume',
			text: 'Your recent weeks set a safe weekly ceiling, 10% above your average. Ascend tracks your sets, reps and hold times against it, and warns you when a week spikes.',
			note: 'Quality beats volume: 5 perfect 8 s holds beat 3 ugly 15 s holds.',
			screen: 'progress',
			alt: 'Ascend Progress screen with a weekly volume chart, safe ceiling line and deload status',
			callouts: [
				{ label: '7 of 6 weeks: deload required', x: 10, y: 20, side: 'left' },
				{ label: 'Your ceiling moves with your training', x: 90, y: 47, side: 'right' }
			]
		}
	];

	const stats = [
		{ value: regions.length, unit: '', label: 'joint regions rated for every skill' },
		{ value: 10, unit: '', label: 'prep drills matched to each session' },
		{ value: overloadThreshold, unit: '', label: 'combined load flags a joint as overloaded' },
		{ value: 48, unit: ' h', label: 'between heavy straight-arm sessions' }
	];

	// Sample weeks: the first bar group mirrors the app's deload rules.
	const weeks = [
		{ n: 1, h: 66, kind: 'train' },
		{ n: 2, h: 72, kind: 'train' },
		{ n: 3, h: 78, kind: 'train' },
		{ n: 4, h: 84, kind: 'train' },
		{ n: 5, h: 90, kind: 'open' },
		{ n: 6, h: 96, kind: 'open' },
		{ n: 7, h: 48, kind: 'deload' }
	];

	const drills = [
		['Wrist Circles', '30 s each way'],
		['Palm-Down & Palm-Up Rocks', '10 each'],
		['Elbow Pit Rotations', '10 reps'],
		['Shoulder Dislocates', '10 reps']
	];

	// The app averages your last 3 trained weeks: (42 + 46 + 48) / 3 + 10% = 50.
	const volume = [42, 46, 48, 60];
	const ceiling = 50;
	const scale = 70;

	let active = $state(0);
	let reached = $state(-1);
	let armed = $state(false);
	let steps: HTMLElement[] = $state([]);
	let stats_el: HTMLElement;
	let statsSeen = $state(false);

	const tone = $derived(rules[active].tone);

	function count(node: HTMLElement, params: { to: number; go: boolean }) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let played = params.go;
		const play = (to: number) => {
			played = true;
			const start = performance.now();
			const tick = (now: number) => {
				const t = Math.min(1, (now - start) / 1000);
				node.textContent = String(Math.round(to * (1 - (1 - t) ** 3)));
				if (t < 1) requestAnimationFrame(tick);
			};
			requestAnimationFrame(tick);
		};
		if (!played) node.textContent = '0';
		return {
			update(next: { to: number; go: boolean }) {
				if (next.go && !played) play(next.to);
			}
		};
	}

	onMount(() => {
		armed = !matchMedia('(prefers-reduced-motion: reduce)').matches;

		// A line across the middle of the viewport decides which rule is current.
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (!e.isIntersecting) continue;
					active = steps.indexOf(e.target as HTMLElement);
					reached = Math.max(reached, active);
				}
			},
			{ rootMargin: '-50% 0px -50% 0px' }
		);
		steps.forEach((s) => io.observe(s));

		const statsIo = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) statsSeen = true;
			},
			{ threshold: 0.4 }
		);
		statsIo.observe(stats_el);

		return () => {
			io.disconnect();
			statsIo.disconnect();
		};
	});
</script>

<div class="scrolly" class:armed>
	<div class="steps" style:--progress={(active + 1) / rules.length}>
		<span class="line" aria-hidden="true"><span class="fill"></span></span>

		<ol>
		{#each rules as rule, i (rule.screen)}
			<li
				bind:this={steps[i]}
				class="step tone-{rule.tone}"
				class:active={i === active}
				class:waiting={armed && i > reached}
			>
				<span class="node" aria-hidden="true"></span>
				<p class="index">Guardrail {i + 1} of {rules.length}</p>
				<p class="rule">
					{rule.before}<span use:count={{ to: rule.value, go: i <= reached }}>{rule.value}</span>{rule.after}
				</p>
				<h3>{rule.name}</h3>
				<p class="body">{rule.text}</p>

				<div class="inline-phone"><Phone screen={rule.screen} alt={rule.alt} /></div>

				{#if i === 0}
					<figure class="viz">
						<figcaption>How the deload rule plays out</figcaption>
						<ol class="weeks" aria-label="Seven example training weeks">
							{#each weeks as w, j (w.n)}
								<li class={w.kind} style:--i={j} style:--h="{w.h}%">
									{#if w.n === 5}<span class="flag">Window opens</span>{/if}
									{#if w.n === 7}<span class="flag">Required</span>{/if}
									<span class="bar"></span>
									<span class="wk">W{w.n}</span>
								</li>
							{/each}
						</ol>
						<ul class="key">
							<li><i class="train"></i>Training</li>
							<li><i class="open"></i>Deload window</li>
							<li><i class="deload"></i>Deload week, half the sets</li>
						</ul>
					</figure>
				{:else if i === 1}
					<figure class="viz prep">
						<figcaption>A wrist and elbow session, cleared</figcaption>
						<div class="prep-grid">
							<ul class="drills">
								{#each drills as [name, dose], j (name)}
									<li style:--i={j}>
										<span class="tick" aria-hidden="true">
											<svg viewBox="0 0 12 12"><path d="M2.5 6.5 5 9l4.5-5.5" /></svg>
										</span>
										<span class="drill">{name}</span>
										<span class="dose">{dose}</span>
									</li>
								{/each}
							</ul>
							<div class="clock">
								<svg viewBox="0 0 80 80" aria-hidden="true">
									<circle cx="40" cy="40" r="34" />
									<circle class="sweep" cx="40" cy="40" r="34" pathLength="100" />
								</svg>
								<p><b>2 h</b>cleared</p>
							</div>
						</div>
					</figure>
				{:else if i === 2}
					<figure class="viz">
						<figcaption>Trying to add a third static hold</figcaption>
						<ul class="slots">
							<li style:--i={0}><span>Static hold</span>Planche</li>
							<li style:--i={1}><span>Static hold</span>Front Lever</li>
							<li class="third" style:--i={2}><span>Blocked</span><s>Human Flag</s></li>
						</ul>
						<p class="verdict">Two static holds is the limit. Pick a bent-arm or core skill instead.</p>
					</figure>
				{:else}
					<figure class="viz">
						<figcaption>Sample sets per week</figcaption>
						<div class="chart" style:--ceiling="{(ceiling / scale) * 100}%">
							{#each volume as sets, j (j)}
								<div class="col" class:over={sets > ceiling} style:--i={j} style:--h="{(sets / scale) * 100}%">
									<span class="sets">{sets}</span>
									<span class="bar"></span>
								</div>
							{/each}
							<span class="limit" aria-hidden="true"><span>Ceiling {ceiling}</span></span>
						</div>
						<p class="maths">
							Last 3 weeks average 45 sets, plus 10% is 50. A week 30% over your average gets a spike warning.
						</p>
					</figure>
				{/if}

				<blockquote>{rule.note}</blockquote>
			</li>
		{/each}
		</ol>
	</div>

	<div class="stage">
		{#each rules as rule, i (rule.screen)}
			<span class="aura tone-{rule.tone}" class:on={i === active} aria-hidden="true"></span>
		{/each}
		<span class="halo" aria-hidden="true"></span>

		<div class="float">
			<div class="device tone-{tone}" use:tilt>
				<Phone rise={false}>
					{#each rules as rule, i (rule.screen)}
						<img
							class="layer"
							class:on={i === active}
							src="/screens/{rule.screen}-390.webp"
							srcset="/screens/{rule.screen}-390.webp 390w, /screens/{rule.screen}-780.webp 780w"
							sizes="320px"
							width="390"
							height="844"
							alt={i === active ? rule.alt : ''}
							loading="lazy"
							decoding="async"
						/>
					{/each}
					{#key active}
						<span class="scan" aria-hidden="true"></span>
					{/key}
				</Phone>

				{#each rules as rule, i (rule.screen)}
					{#each rule.callouts as c, j (c.label)}
						<div
							class="callout {c.side} tone-{rule.tone}"
							class:on={i === active}
							style:--x="{c.x}%"
							style:--y="{c.y}%"
							style:--i={j}
							aria-hidden="true"
						>
							<span class="dot"></span>
							<span class="lead"></span>
							<span class="tag">{c.label}</span>
						</div>
					{/each}
				{/each}
			</div>
		</div>
	</div>
</div>

<p class="sample">Screens are from the app, shown with sample training data.</p>

<ul class="stats" bind:this={stats_el} class:armed class:waiting={armed && !statsSeen}>
	{#each stats as s, i (s.label)}
		<li style:--i={i}>
			<b><span use:count={{ to: s.value, go: statsSeen }}>{s.value}</span>{s.unit}</b>
			{s.label}
		</li>
	{/each}
</ul>

<style>
	.tone-danger {
		--tone: var(--danger);
	}
	.tone-orange {
		--tone: var(--orange);
	}
	.tone-lime {
		--tone: var(--lime);
	}
	.tone-cyan {
		--tone: var(--cyan-bright);
	}

	.scrolly {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: clamp(2rem, 4vw, 4rem);
		align-items: start;
	}

	/* The rules, on a line that fills as you read. */
	.steps {
		position: relative;
		padding-left: clamp(1.75rem, 4vw, 3.25rem);
		view-timeline: --rules block;
	}

	.line {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0.5rem;
		width: 3px;
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.08);
		overflow: hidden;
	}

	.fill {
		display: block;
		height: 100%;
		background: linear-gradient(180deg, var(--danger), var(--orange) 36%, var(--lime) 66%, var(--cyan-bright));
		/* Clipped rather than scaled, so each colour stays beside its own rule. */
		clip-path: inset(0 0 calc(100% - var(--progress) * 100%) 0);
		transition: clip-path 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	@supports (animation-timeline: view()) and (animation-range: entry) {
		@media (prefers-reduced-motion: no-preference) {
			.fill {
				animation: fill-line linear both;
				animation-timeline: --rules;
				animation-range: cover 11% cover 89%;
			}
		}
	}

	@keyframes fill-line {
		from {
			clip-path: inset(0 0 100% 0);
		}
		to {
			clip-path: inset(0);
		}
	}

	.step {
		position: relative;
		display: grid;
		gap: 0.75rem;
		align-content: center;
		min-width: 0;
		min-height: 92svh;
		padding-block: 2.5rem;
		transition: opacity 0.4s ease;
	}

	.armed .step:not(.active) {
		opacity: 0.32;
	}

	.node {
		position: absolute;
		top: 50%;
		left: calc(-1 * clamp(1.75rem, 4vw, 3.25rem) + 0.15625rem);
		width: 1.0625rem;
		height: 1.0625rem;
		margin-top: -0.53rem;
		border: 3px solid rgb(255 255 255 / 0.2);
		border-radius: 50%;
		background: var(--bg);
		transition:
			border-color 0.3s ease,
			box-shadow 0.3s ease;
	}

	.step.active .node {
		border-color: var(--tone);
		box-shadow: 0 0 0 6px color-mix(in srgb, var(--tone) 22%, transparent);
	}

	.index {
		color: var(--subtle);
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.rule {
		color: var(--tone);
		font-family: var(--font-display);
		font-size: clamp(3.75rem, 2rem + 6vw, 6.5rem);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		letter-spacing: -0.045em;
		line-height: 0.95;
		text-shadow: 0 0 60px color-mix(in srgb, var(--tone) 45%, transparent);
	}

	.step h3 {
		font-size: 1.625rem;
	}

	.body {
		color: var(--muted);
		max-width: var(--measure);
	}

	blockquote {
		margin: 0.25rem 0 0;
		padding-left: 0.875rem;
		border-left: 2px solid var(--tone);
		color: var(--text);
		font-size: 0.9375rem;
		line-height: 1.5;
		max-width: var(--measure);
	}

	.inline-phone {
		display: none;
	}

	/* Rule demos */
	.viz {
		display: grid;
		gap: 0.875rem;
		margin: 0.5rem 0 0.25rem;
		padding: 1rem 1.125rem 1.125rem;
		border: 1px solid var(--line);
		border-radius: 1.25rem;
		background: linear-gradient(170deg, var(--surface), #101727);
		max-width: var(--measure);
	}

	figcaption {
		color: var(--subtle);
		font-size: 0.8125rem;
		font-weight: 600;
	}

	.bar {
		display: block;
		border-radius: 4px 4px 0 0;
		transform-origin: bottom;
		transition: transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1);
		transition-delay: calc(var(--i) * 90ms);
	}

	.waiting .bar {
		transform: scaleY(0);
	}

	.weeks {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 2px;
		height: 8.5rem;
	}

	.weeks li {
		position: relative;
		display: grid;
		grid-template-rows: minmax(0, 1fr) auto;
		align-items: end;
		gap: 0.25rem;
		padding-top: 1.25rem;
	}

	.weeks .bar {
		height: var(--h);
		background: var(--cyan);
	}

	.weeks .open .bar {
		background: var(--orange);
	}

	.weeks .deload .bar {
		background: var(--lime);
	}

	.flag {
		position: absolute;
		top: 0;
		left: 0;
		color: var(--text);
		font-size: 0.6875rem;
		font-weight: 600;
		line-height: 1.2;
		white-space: nowrap;
	}

	.weeks .deload .flag {
		right: 0;
		left: auto;
	}

	.wk {
		color: var(--subtle);
		font-size: 0.6875rem;
		font-variant-numeric: tabular-nums;
		text-align: center;
	}

	.key {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1rem;
		color: var(--muted);
		font-size: 0.8125rem;
	}

	.key li {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
	}

	.key i {
		width: 0.625rem;
		height: 0.625rem;
		border-radius: 3px;
		background: var(--cyan);
	}

	.key i.open {
		background: var(--orange);
	}

	.key i.deload {
		background: var(--lime);
	}

	.prep-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 1rem;
		align-items: center;
	}

	.drills {
		display: grid;
		gap: 0.5rem;
	}

	.drills li {
		display: grid;
		grid-template-columns: 1.25rem minmax(0, 1fr);
		column-gap: 0.625rem;
		align-items: center;
		font-size: 0.875rem;
		line-height: 1.3;
		transition: opacity 0.3s ease;
		transition-delay: calc(var(--i) * 260ms);
	}

	.tick {
		grid-row: span 2;
		display: grid;
		place-items: center;
		width: 1.25rem;
		height: 1.25rem;
		border-radius: 0.375rem;
		background: var(--orange);
		transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
		transition-delay: calc(var(--i) * 260ms);
	}

	.tick svg {
		width: 0.75rem;
		fill: none;
		stroke: var(--on-accent);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.drill {
		font-weight: 500;
	}

	.dose {
		color: var(--subtle);
		font-size: 0.75rem;
	}

	.waiting .drills li {
		opacity: 0.4;
	}

	.waiting .tick {
		transform: scale(0);
	}

	.clock {
		position: relative;
		width: 5.5rem;
	}

	.clock svg {
		display: block;
		transform: rotate(-90deg);
	}

	.clock circle {
		fill: none;
		stroke: rgb(255 255 255 / 0.1);
		stroke-width: 6;
	}

	.clock .sweep {
		stroke: var(--orange);
		stroke-linecap: round;
		stroke-dasharray: 100;
		transition: stroke-dashoffset 1s ease 1.1s;
	}

	.waiting .sweep {
		stroke-dashoffset: 100;
	}

	.clock p {
		position: absolute;
		inset: 0;
		display: grid;
		place-content: center;
		color: var(--subtle);
		font-size: 0.6875rem;
		line-height: 1.2;
		text-align: center;
	}

	.clock b {
		color: var(--text);
		font-family: var(--font-display);
		font-size: 1.125rem;
		font-weight: 700;
	}

	.slots {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.slots li {
		display: grid;
		gap: 0.125rem;
		padding: 0.625rem 0.75rem;
		border: 1px solid color-mix(in srgb, var(--lime) 45%, transparent);
		border-radius: 0.75rem;
		background: color-mix(in srgb, var(--lime) 9%, transparent);
		font-family: var(--font-display);
		font-size: 0.9375rem;
		font-weight: 600;
		line-height: 1.2;
		transition:
			opacity 0.35s ease,
			transform 0.45s cubic-bezier(0.3, 1.4, 0.5, 1);
		transition-delay: calc(var(--i) * 140ms);
	}

	.slots span {
		color: var(--muted);
		font-family: var(--font-body);
		font-size: 0.6875rem;
		font-weight: 600;
	}

	.slots .third {
		border-style: dashed;
		border-color: var(--danger);
		background: color-mix(in srgb, var(--danger) 10%, transparent);
		color: var(--muted);
	}

	.slots .third s {
		text-decoration-color: var(--danger);
	}

	.slots .third span {
		color: var(--danger);
	}

	.waiting .slots li {
		opacity: 0;
		transform: translateY(0.625rem) scale(0.92);
	}

	.armed .step:not(.waiting) .third {
		animation: denied 0.5s ease 0.75s;
	}

	@keyframes denied {
		20%,
		60% {
			translate: -5px 0;
		}
		40%,
		80% {
			translate: 5px 0;
		}
	}

	.verdict,
	.maths {
		color: var(--muted);
		font-size: 0.875rem;
		line-height: 1.45;
	}

	.chart {
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.5rem;
		height: 8.5rem;
		padding-right: 4.75rem;
	}

	.col {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: 0.125rem;
	}

	.col .bar {
		height: var(--h);
		background: var(--cyan);
	}

	.col.over .bar {
		background: var(--danger);
	}

	/* Inside the bar, so the ceiling line never crosses a number. */
	.sets {
		position: absolute;
		z-index: 1;
		inset: auto 0 0.375rem;
		color: var(--on-accent);
		font-family: var(--font-display);
		font-size: 0.875rem;
		font-weight: 700;
		text-align: center;
		transition: opacity 0.3s ease 0.5s;
	}

	.waiting .sets {
		opacity: 0;
	}

	.limit {
		position: absolute;
		left: 0;
		right: 0;
		bottom: var(--ceiling);
		border-top: 2px dashed var(--orange);
		transform-origin: left;
		transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s;
	}

	.limit span {
		position: absolute;
		right: 0;
		bottom: 0.125rem;
		color: var(--text);
		font-size: 0.75rem;
		font-weight: 600;
		white-space: nowrap;
	}

	.waiting .limit {
		transform: scaleX(0);
	}

	/* The sticky stage */
	.stage {
		position: sticky;
		top: calc(var(--nav-h) + 1rem);
		display: grid;
		place-items: center;
		height: calc(100svh - var(--nav-h) - 2rem);
		min-width: 0;
		isolation: isolate;
	}

	.aura {
		position: absolute;
		z-index: -2;
		inset: -8% -14%;
		background: radial-gradient(closest-side, color-mix(in srgb, var(--tone) 30%, transparent), transparent);
		opacity: 0;
		transition: opacity 0.7s ease;
	}

	.aura.on {
		opacity: 1;
	}

	.halo {
		position: absolute;
		z-index: -1;
		width: min(30rem, 110%);
		aspect-ratio: 1;
		border-radius: 50%;
		background: conic-gradient(from 0deg, transparent 0 55%, rgb(255 255 255 / 0.12) 72%, transparent 88%);
		mask-image: radial-gradient(closest-side, transparent 69%, #000 70% 71%, transparent 72%);
	}

	.float {
		width: min(19rem, calc((100svh - var(--nav-h) - 4.5rem) * 0.45));
		perspective: 1400px;
	}

	.device {
		position: relative;
		display: flex;
		justify-content: center;
		transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transform-style: preserve-3d;
		transition: transform 0.3s ease-out;
	}

	.layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transform: scale(1.05);
		transition:
			opacity 0.45s ease,
			transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.layer.on {
		opacity: 1;
		transform: none;
	}

	.scan {
		position: absolute;
		z-index: 2;
		left: 0;
		right: 0;
		top: 0;
		height: 22%;
		background: linear-gradient(
			180deg,
			transparent,
			color-mix(in srgb, var(--tone) 20%, transparent) 88%,
			var(--tone) 99%,
			transparent
		);
		opacity: 0;
		pointer-events: none;
	}

	@media (prefers-reduced-motion: no-preference) {
		.halo {
			animation: spin 16s linear infinite;
		}

		.float {
			animation: float 8s ease-in-out infinite;
		}

		.scan {
			animation: scan 0.8s cubic-bezier(0.3, 0, 0.5, 1);
		}
	}

	@keyframes spin {
		to {
			rotate: 1turn;
		}
	}

	@keyframes float {
		50% {
			translate: 0 -0.625rem;
		}
	}

	@keyframes scan {
		from {
			opacity: 1;
			transform: translateY(-100%);
		}
		to {
			opacity: 1;
			transform: translateY(460%);
		}
	}

	/* Callouts point at the real controls on the current screen. */
	.callout {
		position: absolute;
		top: var(--y);
		left: 0;
		right: 0;
		height: 0;
		opacity: 0;
		transform: translateZ(36px);
		transition: opacity 0.3s ease;
		pointer-events: none;
	}

	.callout.on {
		opacity: 1;
		transition-delay: calc(0.3s + var(--i) * 160ms);
	}

	.dot {
		position: absolute;
		left: var(--x);
		width: 0.75rem;
		height: 0.75rem;
		margin: -0.375rem;
		border-radius: 50%;
		background: var(--tone);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--tone) 30%, transparent);
	}

	.callout.on .dot {
		animation: ping 2.2s ease-out infinite;
	}

	@keyframes ping {
		0% {
			box-shadow: 0 0 0 0 color-mix(in srgb, var(--tone) 55%, transparent);
		}
		70%,
		100% {
			box-shadow: 0 0 0 0.75rem transparent;
		}
	}

	.lead {
		position: absolute;
		top: -0.5px;
		height: 1px;
		background: var(--tone);
		transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
		transition-delay: calc(0.3s + var(--i) * 160ms);
	}

	.right .lead {
		left: var(--x);
		right: -1rem;
		transform-origin: left;
	}

	.left .lead {
		left: -1rem;
		right: calc(100% - var(--x));
		transform-origin: right;
	}

	.callout:not(.on) .lead {
		transform: scaleX(0);
	}

	.tag {
		position: absolute;
		width: max-content;
		max-width: 9rem;
		padding: 0.375rem 0.625rem;
		border: 1px solid color-mix(in srgb, var(--tone) 55%, transparent);
		border-radius: 0.625rem;
		background: rgb(11 17 32 / 0.92);
		color: var(--text);
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.25;
		transform: translateY(-50%);
	}

	.right .tag {
		left: calc(100% + 1rem);
	}

	.left .tag {
		right: calc(100% + 1rem);
	}

	.sample {
		margin-top: 1.5rem;
		color: var(--subtle);
		font-size: 0.875rem;
		text-align: center;
	}

	/* Numbers behind the rules */
	.stats {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem 2rem;
		margin-top: clamp(2.5rem, 5vw, 4rem);
		padding-top: clamp(1.75rem, 3vw, 2.5rem);
		border-top: 1px solid var(--line);
		color: var(--muted);
		font-size: 0.9375rem;
		line-height: 1.35;
	}

	.stats li {
		display: grid;
		gap: 0.25rem;
		align-content: start;
		transition:
			opacity 0.5s ease,
			transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
		transition-delay: calc(var(--i) * 90ms);
	}

	.stats.waiting li {
		opacity: 0;
		transform: translateY(1rem);
	}

	.stats b {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 1.75rem + 2.4vw, 3.75rem);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		letter-spacing: -0.04em;
		line-height: 1;
	}

	@media (max-width: 1180px) {
		.callout {
			display: none;
		}
	}

	/* On phones each rule carries its own device, and the stage steps aside. */
	@media (max-width: 900px) {
		.scrolly {
			grid-template-columns: minmax(0, 1fr);
		}

		.stage {
			display: none;
		}

		.step {
			min-height: 0;
			gap: 0.875rem;
			padding-block: 2rem;
		}

		.armed .step:not(.active) {
			opacity: 1;
		}

		/* The side rail would push every rule off the centre line. */
		.steps {
			padding-left: 0;
		}

		.line,
		.node {
			display: none;
		}

		.step {
			justify-items: center;
		}

		blockquote {
			margin-inline: auto;
			padding: 0.75rem 0 0;
			border-top: 2px solid var(--tone);
			border-left: 0;
		}

		.viz {
			width: 100%;
			margin-inline: auto;
		}

		.key {
			justify-content: center;
		}

		.prep-grid {
			grid-template-columns: minmax(0, 1fr);
			justify-items: center;
		}

		/* The checklist reads as a list: centred as a block, left-aligned inside. */
		.drills {
			text-align: left;
		}

		/* The first three bars stop under the ceiling, so its label can sit mid-line
		   and the bars no longer need a gutter on the right. */
		.chart {
			padding-right: 0;
		}

		.limit span {
			left: 0;
		}

		.inline-phone {
			position: relative;
			display: flex;
			justify-content: center;
			margin-block: 0.75rem;
			isolation: isolate;
		}

		.inline-phone::before {
			content: '';
			position: absolute;
			z-index: -1;
			inset: 4% -12%;
			background: radial-gradient(closest-side, color-mix(in srgb, var(--tone) 28%, transparent), transparent);
		}

		.inline-phone :global(.phone) {
			width: min(68vw, 17rem);
		}

		.stats {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 420px) {
		.slots li {
			padding: 0.5rem;
			font-size: 0.8125rem;
		}
	}
</style>
