<script lang="ts">
	import { onMount } from 'svelte';
	import { bounds, easeInOut, headR, lerpPose, limbs, solve } from '#lib/figure.ts';
	import type { Move } from '#lib/moves.ts';

	let {
		move,
		color = '#67e8f9',
		bare = false
	}: { move: Move; color?: string; bare?: boolean } = $props();

	const HOLD = 650;
	const TRAVEL = 950;

	const extra = $derived(move.anchor ? [move.anchor] : []);
	const b = $derived(bounds(move.frames, move.floor ? [...extra, [0, 0]] : extra));
	const size = $derived(Math.max(b.w, b.h) + 0.5);
	const vx = $derived((b.x0 + b.x1) / 2 - size / 2);
	// On the staircase the step is the floor, so the figure sits on the bottom edge.
	const vy = $derived(bare ? (move.floor ? 0.1 : b.y1) - size : (b.y0 + b.y1) / 2 - size / 2);

	const first = $derived(limbs(solve(move.frames[move.frames.length - 1])));
	const firstHead = $derived(solve(move.frames[move.frames.length - 1]).head);

	let svg: SVGSVGElement;
	let farLeg: SVGPathElement;
	let farArm: SVGPathElement;
	let nearLeg: SVGPathElement;
	let torso: SVGPathElement;
	let nearArm: SVGPathElement;
	let head: SVGCircleElement;

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let visible = false;
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '80px' });
		io.observe(svg);

		const n = move.frames.length - 1;
		const steps: [number, number, number][] = [];
		for (let i = 0; i < n; i++) steps.push([i, i, HOLD / (i ? 3 : 1)], [i, i + 1, TRAVEL]);
		steps.push([n, n, HOLD]);
		for (let i = n; i > 0; i--) steps.push([i, i - 1, TRAVEL]);
		const total = steps.reduce((sum, s) => sum + s[2], 0);

		let frame = 0;
		const loop = (now: number) => {
			if (visible && !document.hidden) {
				let ms = now % total;
				let pose = move.frames[0];
				for (const [from, to, d] of steps) {
					if (ms <= d) {
						pose = lerpPose(move.frames[from], move.frames[to], from === to ? 0 : easeInOut(ms / d));
						break;
					}
					ms -= d;
				}
				const s = solve(pose);
				const l = limbs(s);
				farLeg.setAttribute('d', l.farLeg);
				farArm.setAttribute('d', l.farArm);
				nearLeg.setAttribute('d', l.nearLeg);
				torso.setAttribute('d', l.torso);
				nearArm.setAttribute('d', l.nearArm);
				head.setAttribute('cx', s.head[0].toFixed(3));
				head.setAttribute('cy', s.head[1].toFixed(3));
			}
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);
		return () => {
			cancelAnimationFrame(frame);
			io.disconnect();
		};
	});
</script>

<figure class:bare style:--glow={color}>
	<svg bind:this={svg} viewBox="{vx} {vy} {size} {size}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		{#if move.floor && !bare}
			<line x1={vx} x2={vx + size} y1="0.08" y2="0.08" stroke="rgb(148 163 184 / .35)" stroke-width="0.04" />
		{/if}
		{#if move.rig === 'bar' && move.anchor}
			{#if bare}
				<path d="M{move.anchor[0] - 1.05} {vy + size}L{move.anchor[0]} {move.anchor[1]}L{move.anchor[0] + 1.05} {vy + size}" stroke="#94a3b8" stroke-width="0.05" opacity="0.5" />
			{/if}
			<circle cx={move.anchor[0]} cy={move.anchor[1]} r="0.1" fill="#0b1120" stroke="#cbd5e1" stroke-width="0.06" />
		{:else if move.rig === 'box' && move.anchor}
			<rect x={move.anchor[0] - 0.28} y={move.anchor[1]} width="1" height={-move.anchor[1]} rx="0.08" stroke="#94a3b8" stroke-width="0.05" opacity="0.7" />
		{:else if move.rig === 'dip' && move.anchor}
			<path d="M{move.anchor[0] - 0.5} {move.anchor[1]}h1M{move.anchor[0] - 0.35} {move.anchor[1]}V0M{move.anchor[0] + 0.35} {move.anchor[1]}V0" stroke="#94a3b8" stroke-width="0.05" opacity="0.7" />
		{/if}
		<g stroke={color} stroke-width="0.15" opacity="0.4">
			<path bind:this={farLeg} d={first.farLeg} />
			<path bind:this={farArm} d={first.farArm} />
		</g>
		<g stroke={color} stroke-width="0.15">
			<path bind:this={nearLeg} d={first.nearLeg} />
			<path bind:this={torso} d={first.torso} stroke-width="0.21" />
			<path bind:this={nearArm} d={first.nearArm} />
		</g>
		<circle bind:this={head} cx={firstHead[0]} cy={firstHead[1]} r={headR * 1.1} fill={color} />
	</svg>
	{#if !bare}
		<figcaption>{move.name}</figcaption>
	{/if}
</figure>

<style>
	figure {
		display: grid;
		gap: 0.75rem;
		margin: 0;
		padding: 1rem 1rem 1.125rem;
		border: 1px solid var(--line);
		border-radius: 1.5rem;
		background: radial-gradient(120% 90% at 50% 100%, rgb(6 182 212 / 0.16), transparent 70%), #0d1526;
	}

	.bare {
		padding: 0;
		border: 0;
		background: none;
	}

	.bare svg {
		overflow: visible;
		filter: drop-shadow(0 0 7px color-mix(in srgb, var(--glow) 60%, transparent));
	}

	svg {
		display: block;
		width: 100%;
		aspect-ratio: 1;
	}

	figcaption {
		font-family: var(--font-display);
		font-weight: 600;
		text-align: center;
	}
</style>
