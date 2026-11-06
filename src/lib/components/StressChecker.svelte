<script lang="ts">
	import { tracks, type Category } from '#lib/tracks.ts';
	import {
		analyze,
		maxActiveSkills,
		maxLoad,
		overloadThreshold,
		recommendedActiveSkills,
		regionLabels,
		regions,
		slotDenial
	} from '#lib/stress.ts';

	const groups: { id: Category; label: string }[] = [
		{ id: 'push', label: 'Push' },
		{ id: 'pull', label: 'Pull' },
		{ id: 'coreLegs', label: 'Core & legs' },
		{ id: 'statics', label: 'Static holds' }
	];

	// Opens on a pairing plenty of people try, so the first view shows the check at work.
	let selectedIds = $state(['planche', 'front_lever']);
	let notice = $state('');

	const selected = $derived(selectedIds.map((id) => tracks.find((t) => t.id === id)!));
	const report = $derived(analyze(selected));

	function toggle(id: string) {
		if (selectedIds.includes(id)) {
			selectedIds = selectedIds.filter((s) => s !== id);
			notice = '';
			return;
		}
		const denial = slotDenial(selected, tracks.find((t) => t.id === id)!);
		if (denial) {
			notice = denial;
			return;
		}
		selectedIds = [...selectedIds, id];
		notice =
			selectedIds.length > recommendedActiveSkills
				? 'This fills your final slot. Three skills is the maximum, and the app only recommends it after a year or more of consistent training.'
				: '';
	}

	const tone = (load: number) => (load >= overloadThreshold ? 'high' : load >= 5 ? 'mid' : 'low');
</script>

<div class="checker">
	<div class="picker">
		{#each groups as group (group.id)}
			<fieldset>
				<legend>{group.label}</legend>
				<div class="chips">
					{#each tracks.filter((t) => t.category === group.id) as track (track.id)}
						<button
							type="button"
							class="chip"
							aria-pressed={selectedIds.includes(track.id)}
							onclick={() => toggle(track.id)}
						>
							{track.name}
						</button>
					{/each}
				</div>
			</fieldset>
		{/each}
	</div>

	<div class="result" aria-live="polite">
		<div class="slots">
			<span class="pips" aria-hidden="true">
				{#each { length: maxActiveSkills } as _, i}
					<i class:on={i < selected.length}></i>
				{/each}
			</span>
			<strong>{selected.length} of {maxActiveSkills} skill slots used</strong>
		</div>

		{#if notice}
			<p class="notice">{notice}</p>
		{/if}

		{#if selected.length === 0}
			<p class="empty">Pick a skill to see what it asks of your joints.</p>
		{:else}
			<ul class="bars" aria-label="Joint load">
				{#each regions.filter((r) => report.load[r] > 0) as region (region)}
					<li>
						<span class="name">{regionLabels[region]}</span>
						<span class="track">
							<span
								class="fill {tone(report.load[region])}"
								style:width="{(report.load[region] / maxLoad) * 100}%"
							></span>
							<span class="limit" style:left="{(overloadThreshold / maxLoad) * 100}%"></span>
						</span>
						<span class="value {tone(report.load[region])}">{report.load[region]}</span>
					</li>
				{/each}
			</ul>
			<p class="key">Load adds up across your skills. The app flags any joint that reaches 7.</p>

			{#if report.warnings.length}
				<ul class="warnings">
					{#each report.warnings as warning (warning.title)}
						<li class={warning.severity}>
							<h3>{warning.title}</h3>
							<p>{warning.message}</p>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="clear">No overlap. These skills work well in the same training block.</p>
			{/if}
		{/if}
	</div>
</div>

<style>
	.checker {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: clamp(2rem, 4vw, 4rem);
		align-items: start;
	}

	.picker {
		display: grid;
		gap: 1.5rem;
	}

	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}

	legend {
		padding: 0;
		margin-bottom: 0.625rem;
		color: var(--subtle);
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.chip {
		min-height: 2.75rem;
		padding: 0 1rem;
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

	.chip:hover {
		border-color: var(--cyan);
		color: var(--text);
	}

	.chip[aria-pressed='true'] {
		border-color: var(--cyan-bright);
		background: rgb(34 211 238 / 0.14);
		color: var(--cyan-bright);
		font-weight: 600;
	}

	.result {
		display: grid;
		gap: 1.25rem;
		min-width: 0;
		padding: clamp(1.25rem, 3vw, 2rem);
		border: 1px solid var(--line);
		border-radius: 1.75rem;
		background: linear-gradient(170deg, var(--surface), #101727);
	}

	.slots {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-family: var(--font-display);
		font-size: 1.125rem;
	}

	.pips {
		display: inline-flex;
		gap: 0.3rem;
	}

	.pips i {
		width: 1.5rem;
		height: 0.4rem;
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.14);
		transition: background 0.2s ease;
	}

	.pips i.on {
		background: var(--lime);
	}

	.notice {
		padding: 0.75rem 1rem;
		border-radius: 0.875rem;
		background: rgb(251 146 60 / 0.12);
		color: #fdba74;
		font-size: 0.9375rem;
	}

	.empty {
		color: var(--muted);
	}

	.bars {
		display: grid;
		gap: 0.625rem;
	}

	.bars li {
		display: grid;
		grid-template-columns: 7.75rem minmax(0, 1fr) 1.25rem;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.9375rem;
	}

	.name {
		color: var(--muted);
	}

	.track {
		position: relative;
		height: 0.5rem;
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.08);
	}

	.fill {
		position: absolute;
		inset: 0 auto 0 0;
		border-radius: 1rem;
		transition: width 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.fill.low {
		background: var(--cyan);
	}
	.fill.mid {
		background: var(--orange);
	}
	.fill.high {
		background: var(--danger);
	}

	.limit {
		position: absolute;
		top: -0.25rem;
		bottom: -0.25rem;
		width: 1px;
		background: rgb(255 255 255 / 0.45);
	}

	.value {
		font-family: var(--font-display);
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		text-align: right;
	}

	.value.mid {
		color: var(--orange);
	}
	.value.high {
		color: var(--danger);
	}

	.key {
		color: var(--subtle);
		font-size: 0.875rem;
	}

	.warnings {
		display: grid;
		gap: 0.75rem;
	}

	.warnings li {
		padding: 0.875rem 1rem;
		border-radius: 0.875rem;
		background: rgb(251 146 60 / 0.1);
	}

	.warnings li.high {
		background: rgb(251 113 133 / 0.12);
	}

	.warnings h3 {
		margin-bottom: 0.2rem;
		color: var(--orange);
		font-size: 1rem;
	}

	.warnings li.high h3 {
		color: var(--danger);
	}

	.warnings p {
		color: var(--muted);
		font-size: 0.9375rem;
		line-height: 1.5;
	}

	.clear {
		color: var(--lime);
		font-weight: 600;
	}

	@media (max-width: 900px) {
		legend {
			margin-inline: auto;
		}

		.chips,
		.slots {
			justify-content: center;
		}

		/* Row labels line up with their bars. */
		.name {
			text-align: left;
		}
	}

	@media (max-width: 860px) {
		.checker {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 420px) {
		.bars li {
			grid-template-columns: 6.5rem minmax(0, 1fr) 1.25rem;
		}
	}
</style>
