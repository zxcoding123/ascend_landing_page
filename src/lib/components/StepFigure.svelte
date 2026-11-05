<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { bounds, easeInOut, headR, lerpPose, limbs, solve, type Pose, type Pt } from '#lib/figure.ts';

	// Morphs the app's figure between the steps of a progression.
	let { poses, index, bar }: { poses: Pose[]; index: number; bar?: Pt } = $props();

	const MORPH = 620;

	const box = $derived(bounds(poses, bar ? [bar] : [[0, 0]]));
	const pad = 0.45;
	const view = $derived(
		`${box.x0 - pad} ${box.y0 - pad} ${box.w + pad * 2} ${box.h + pad * 2}`
	);

	let shown = $state(untrack(() => poses[index]));
	const s = $derived(solve(shown));
	const l = $derived(limbs(s));

	let reduced = false;
	let frame = 0;

	onMount(() => {
		reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		return () => cancelAnimationFrame(frame);
	});

	$effect(() => {
		const target = poses[index];
		cancelAnimationFrame(frame);
		if (reduced) {
			shown = target;
			return;
		}
		// Untracked, or each frame of the morph would restart it.
		const from = untrack(() => $state.snapshot(shown)) as Pose;
		const start = performance.now();
		const tick = (now: number) => {
			const t = Math.min(1, (now - start) / MORPH);
			shown = lerpPose(from, target, easeInOut(t));
			if (t < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
	});
</script>

<svg viewBox={view} fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
	{#if bar}
		<line x1={box.x0 - pad} x2={box.x1 + pad} y1={bar[1]} y2={bar[1]} stroke="#94a3b8" stroke-width="0.07" />
	{:else}
		<line x1={box.x0 - pad} x2={box.x1 + pad} y1="0.07" y2="0.07" stroke="rgb(148 163 184 / .4)" stroke-width="0.04" />
	{/if}
	<g stroke="#3b82f6" stroke-width="0.15" opacity="0.65">
		<path d={l.farLeg} />
		<path d={l.farArm} />
	</g>
	<g stroke="#67e8f9" stroke-width="0.16">
		<path d={l.nearLeg} />
		<path d={l.torso} stroke-width="0.22" />
		<path d={l.nearArm} />
	</g>
	<circle cx={s.head[0]} cy={s.head[1]} r={headR * 1.1} fill="#ecfeff" />
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
