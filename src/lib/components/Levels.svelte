<script lang="ts">
	import MoveLoop from '#lib/components/MoveLoop.svelte';
	import { levelMoves } from '#lib/moves.ts';

	// Copy and benchmarks from the app's level_selector.dart.
	const levels = [
		{
			name: 'Beginner',
			color: '#a3e635',
			text: 'New to calisthenics or back after a long break.',
			marks: ['Under 10 push-ups', 'No strict pull-up yet'],
			opens: 'The full guided path from the very first step'
		},
		{
			name: 'Intermediate',
			color: '#22d3ee',
			text: 'Solid basics, chasing your first skills.',
			marks: ['10+ push-ups, 5+ pull-ups', '10+ dips, 30 s hollow hold'],
			opens: 'Pull-ups, dips, L-sit, planche lean, tuck back lever, wall handstand'
		},
		{
			name: 'Advanced',
			color: '#fb923c',
			text: 'Strong base, training static holds and dynamic skills.',
			marks: ['10+ pull-ups, 15+ dips', '20 s L-sit, 45 s wall handstand'],
			opens: 'Tuck planche and front lever, straddle back lever, muscle-up, wall HSPU, pistol'
		},
		{
			name: 'Elite',
			color: '#c084fc',
			text: 'Holding advanced statics, chasing the full versions.',
			marks: ['Muscle-ups for reps', 'Advanced tuck planche or front lever'],
			opens: 'Everything, including straddle and full statics, one-arm work and the V-sit'
		}
	];
</script>

<div class="wrap">
	<div class="head reveal">
		<p class="eyebrow">Your level</p>
		<h2>Start where you actually are.</h2>
		<p class="lede">
			Pick your level the first time you open Ascend, or take a short placement test of push-ups,
			pull-ups, dips and holds and let it recommend one. Your level sets what’s open from day one,
			and you can change it anytime.
		</p>
	</div>

	<ol class="stairs">
		{#each levels as level, i (level.name)}
			<li style:--c={level.color} style:--i={i}>
				<div class="athlete">
					<MoveLoop move={levelMoves[i]} color={level.color} bare />
				</div>
				<article class="step">
					<h3>{level.name}</h3>
					<p class="text">{level.text}</p>
					<h4>You can do</h4>
					<ul>
						{#each level.marks as mark (mark)}
							<li>{mark}</li>
						{/each}
					</ul>
					<h4>Opens from day one</h4>
					<p class="opens">{level.opens}</p>
				</article>
			</li>
		{/each}
	</ol>
</div>

<style>
	.head {
		position: relative;
		z-index: 1;
		display: grid;
		gap: 1rem;
		max-width: 33rem;
		margin-bottom: 2.5rem;
	}

	.stairs {
		--step: 3.75rem;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		align-items: end;
		/* The tall end of the staircase rises beside the heading. */
		margin-top: calc(var(--step) * -2.1);
	}

	.stairs > li {
		display: grid;
		min-width: 0;
	}

	.athlete {
		width: 12.5rem;
		max-width: 100%;
		margin-inline: auto;
	}

	.step {
		display: grid;
		align-content: start;
		gap: 0.375rem;
		min-height: calc(23rem + var(--step) * var(--i));
		padding: 1.5rem 1.375rem 2rem;
		border-top: 2px solid var(--c);
		border-left: 1px solid color-mix(in srgb, var(--c) 30%, transparent);
		background: linear-gradient(
			180deg,
			color-mix(in srgb, var(--c) 15%, transparent),
			color-mix(in srgb, var(--c) 3%, transparent) 72%,
			transparent
		);
		box-shadow: 0 -18px 50px -24px color-mix(in srgb, var(--c) 55%, transparent);
		transition: background-color 0.2s ease;
	}

	.stairs > li:first-child .step {
		border-top-left-radius: 1.25rem;
	}

	.stairs > li:last-child .step {
		border-top-right-radius: 1.25rem;
	}

	.step:hover {
		background-color: color-mix(in srgb, var(--c) 7%, transparent);
	}

	h3 {
		color: var(--c);
		font-size: 1.625rem;
		font-weight: 800;
		letter-spacing: -0.025em;
	}

	.text {
		min-height: 3rem;
		color: var(--text);
		font-size: 0.9375rem;
		line-height: 1.55;
	}

	h4 {
		margin: 0.75rem 0 0.125rem;
		color: var(--subtle);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.step ul {
		display: grid;
		gap: 0.25rem;
	}

	.step ul li,
	.opens {
		color: var(--muted);
		font-size: 0.9375rem;
		line-height: 1.45;
	}

	.step ul li {
		display: flex;
		gap: 0.5rem;
	}

	.step ul li::before {
		content: '';
		flex: none;
		width: 0.375rem;
		height: 0.375rem;
		margin-top: 0.5rem;
		border-radius: 50%;
		background: var(--c);
	}

	@media (max-width: 1080px) {
		.stairs {
			grid-template-columns: minmax(0, 1fr);
			gap: 1rem;
			margin-top: 0;
		}

		.head {
			max-width: 44rem;
		}

		.stairs > li {
			grid-template-columns: minmax(0, 1fr) 7.5rem;
			align-items: center;
			padding-left: calc(var(--i) * 0.75rem);
		}

		.athlete {
			grid-column: 2;
			grid-row: 1;
			width: 7.5rem;
			margin: 0;
		}

		.step {
			grid-column: 1 / -1;
			grid-row: 1;
			min-height: 0;
			padding: 1.25rem 7.5rem 1.5rem 1.25rem;
			border-left: 0;
			border-radius: 1.25rem;
		}

		.text {
			min-height: 0;
		}
	}

	/* Each athlete stands centred on top of its card, with no staircase indent. */
	@media (max-width: 900px) {
		.head {
			justify-items: center;
			margin-inline: auto;
		}

		.stairs > li {
			grid-template-columns: minmax(0, 1fr);
			padding-left: 0;
		}

		.athlete {
			grid-column: 1;
			grid-row: 1;
			margin-inline: auto;
		}

		.step {
			grid-column: 1;
			grid-row: 2;
			padding-inline: 1.25rem;
		}

		.step ul li {
			justify-content: center;
		}
	}
</style>
