<script lang="ts">
	import { onMount } from 'svelte';
	import Signup from '#lib/components/Signup.svelte';
	import { headlines } from '#lib/config.ts';
	import { bounds, easeInOut, headR, lerpPose, limbs, solve, type Pose, type Pt } from '#lib/figure.ts';
	import { heroSkills, type HeroSkill } from '#lib/moves.ts';
	import { tracks, type Region } from '#lib/tracks.ts';

	const W = 900;
	const H = 720;
	const FLOOR_Y = 600;

	/** Screen placement for a skill, sized to fit every stage. */
	function fit(skill: HeroSkill) {
		const b = bounds(skill.stages.map((s) => s.pose), skill.bar ? [skill.bar] : []);
		const scale = Math.min(skill.prop === 'floor' ? 215 : 165, 720 / b.w, (skill.prop === 'floor' ? 490 : 610) / b.h);
		const cx = (b.x0 + b.x1) / 2;
		const tx = 450 - cx * scale;
		const ty = skill.prop === 'floor' ? FLOOR_Y : (650 - b.h * scale) / 2 - b.y0 * scale;
		return { scale, tx, ty };
	}

	const levelName = (n: number) => (n >= 3 ? 'Heavy' : n === 2 ? 'Moderate' : 'Light');
	const levelTone = (n: number) => (n >= 3 ? '#fb7185' : n === 2 ? '#fb923c' : '#22d3ee');

	function jointFor(region: Region, s: ReturnType<typeof solve>): Pt {
		switch (region) {
			case 'wrists':
				return s.handN;
			case 'elbows':
				return s.elbowN;
			case 'lowerBack':
				return s.hip;
			case 'knees':
				return s.kneeN;
			case 'core':
				return [(s.hip[0] + s.neck[0]) / 2, (s.hip[1] + s.neck[1]) / 2];
			case 'bicepsTendon':
				return [(s.shoulder[0] + s.elbowN[0]) / 2, (s.shoulder[1] + s.elbowN[1]) / 2];
			default:
				return s.shoulder;
		}
	}

	// The prerendered frame is the finished skill, so the page is complete without JS.
	let skillIndex = $state(0);
	let stageIndex = $state(heroSkills[0].stages.length - 1);
	let paused = $state(false);
	let animated = $state(false);
	let lockedHeadline = $state<{ skill: string; joint: string } | null>(null);

	const skill = $derived(heroSkills[skillIndex]);
	const stage = $derived(skill.stages[stageIndex]);
	const box = $derived(fit(skill));
	const track = $derived(tracks.find((t) => t.id === skill.track)!);
	const headline = $derived(lockedHeadline ?? headlines[skill.id]);
	const heat = $derived(
		skill.callouts.map((c) => {
			const level = track.stress[c.region] ?? 1;
			return { ...c, level, tone: levelTone(level), word: levelName(level) };
		})
	);

	function pathsFor(p: Pose) {
		const s = solve(p);
		return { s, l: limbs(s) };
	}

	const initial = pathsFor(heroSkills[0].stages[heroSkills[0].stages.length - 1].pose);

	let svg: SVGSVGElement;
	let dust: HTMLCanvasElement;
	let farLeg: SVGPathElement;
	let farArm: SVGPathElement;
	let nearLeg: SVGPathElement;
	let torso: SVGPathElement;
	let nearArm: SVGPathElement;
	let head: SVGCircleElement;
	let actor: SVGGElement;
	const joints: (SVGGElement | undefined)[] = [];
	const labels: (SVGGElement | undefined)[] = [];
	const leaders: (SVGLineElement | undefined)[] = [];

	function draw(p: Pose, pulse = 0) {
		const { s, l } = pathsFor(p);
		farLeg.setAttribute('d', l.farLeg);
		farArm.setAttribute('d', l.farArm);
		nearLeg.setAttribute('d', l.nearLeg);
		torso.setAttribute('d', l.torso);
		nearArm.setAttribute('d', l.nearArm);
		head.setAttribute('cx', s.head[0].toFixed(3));
		head.setAttribute('cy', s.head[1].toFixed(3));

		const { scale, tx, ty } = box;
		heat.forEach((h, i) => {
			const j = jointFor(h.region, s);
			const x = tx + j[0] * scale;
			const y = ty + j[1] * scale;
			const grow = 1 + 0.16 * Math.sin(pulse / 420 + i * 1.7);
			joints[i]?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${grow.toFixed(3)})`);
			labels[i]?.setAttribute('transform', `translate(${(x + h.dx).toFixed(1)} ${(y + h.dy).toFixed(1)})`);
			const line = leaders[i];
			if (line) {
				line.setAttribute('x1', x.toFixed(1));
				line.setAttribute('y1', y.toFixed(1));
				line.setAttribute('x2', (x + h.dx - Math.sign(h.dx) * 8).toFixed(1));
				line.setAttribute('y2', (y + h.dy).toFixed(1));
			}
		});
	}

	// Timeline
	const HOLD = 1150;
	const MOVE = 950;
	const LAST_HOLD = 2600;
	const FADE = 300;

	let advanceSkill = true;
	let phase: 'hold' | 'move' | 'out' | 'in' = 'in';
	let clock = 0;
	let wantSkill = 0;

	interface Mote {
		x: number;
		y: number;
		r: number;
		vx: number;
		vy: number;
		a: number;
		life: number;
	}
	let motes: Mote[] = [];

	function puff() {
		const { scale, tx, ty } = box;
		const s = solve(stage.pose);
		const [x, y] = [tx + s.handN[0] * scale, ty + s.handN[1] * scale];
		for (let i = 0; i < 16; i++) {
			const angle = Math.random() * Math.PI * 2;
			const speed = 0.012 + Math.random() * 0.04;
			motes.push({
				x,
				y,
				r: 1 + Math.random() * 2.4,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed - 0.015,
				a: 0.7,
				life: 900 + Math.random() * 800
			});
		}
	}

	function drawDust(dt: number) {
		const ctx = dust.getContext('2d');
		if (!ctx) return;
		const ratio = dust.width / W;
		ctx.clearRect(0, 0, dust.width, dust.height);
		motes = motes.filter((m) => {
			m.x += m.vx * dt;
			m.y += m.vy * dt;
			if (m.life !== Infinity) {
				m.life -= dt;
				if (m.life <= 0) return false;
			} else if (m.y < 20) {
				m.y = H - 60;
				m.x = 180 + Math.random() * 560;
			}
			const fade = m.life === Infinity ? 1 : Math.min(1, m.life / 500);
			ctx.globalAlpha = m.a * fade;
			ctx.beginPath();
			ctx.arc(m.x * ratio, m.y * ratio, m.r * ratio, 0, Math.PI * 2);
			ctx.fillStyle = '#d6f3fb';
			ctx.fill();
			return true;
		});
		ctx.globalAlpha = 1;
	}

	function setOpacity(v: number) {
		actor.style.opacity = String(v);
	}

	function tick(dt: number, now: number) {
		clock += dt;
		const last = skill.stages.length - 1;
		let current = skill.stages[stageIndex].pose;

		if (phase === 'in') {
			setOpacity(Math.min(1, clock / FADE));
			if (clock >= FADE) {
				phase = 'hold';
				clock = 0;
			}
		} else if (phase === 'hold') {
			if (clock >= (stageIndex === last ? LAST_HOLD : HOLD)) {
				clock = 0;
				if (stageIndex === last) {
					wantSkill = advanceSkill ? (skillIndex + 1) % heroSkills.length : skillIndex;
					phase = 'out';
				} else {
					phase = 'move';
				}
			}
		} else if (phase === 'move') {
			const t = Math.min(1, clock / MOVE);
			current = lerpPose(skill.stages[stageIndex].pose, skill.stages[stageIndex + 1].pose, easeInOut(t));
			if (t >= 1) {
				stageIndex += 1;
				current = skill.stages[stageIndex].pose;
				phase = 'hold';
				clock = 0;
				puff();
			}
		} else {
			setOpacity(Math.max(0, 1 - clock / FADE));
			if (clock >= FADE) {
				skillIndex = wantSkill;
				stageIndex = 0;
				current = heroSkills[wantSkill].stages[0].pose;
				phase = 'in';
				clock = 0;
			}
		}

		draw(current, now);
		drawDust(dt);
	}

	function pick(index: number) {
		advanceSkill = false;
		if (!animated) {
			skillIndex = index;
			stageIndex = heroSkills[index].stages.length - 1;
			return;
		}
		paused = false;
		wantSkill = index;
		phase = 'out';
		clock = 0;
	}

	onMount(() => {
		const key = new URLSearchParams(location.search).get('skill');
		if (key && headlines[key]) {
			lockedHeadline = headlines[key];
			const match = heroSkills.findIndex((s) => s.id === key);
			if (match >= 0) skillIndex = match;
			advanceSkill = false;
		}

		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			stageIndex = heroSkills[skillIndex].stages.length - 1;
			return;
		}

		const ratio = Math.min(devicePixelRatio || 1, 2);
		const resize = () => {
			dust.width = Math.round(dust.clientWidth * ratio);
			dust.height = Math.round(dust.clientHeight * ratio);
		};
		resize();
		addEventListener('resize', resize);

		for (let i = 0; i < 44; i++) {
			motes.push({
				x: 180 + Math.random() * 560,
				y: 40 + Math.random() * 600,
				r: 0.6 + Math.random() * 1.5,
				vx: (Math.random() - 0.5) * 0.008,
				vy: -0.006 - Math.random() * 0.012,
				a: 0.12 + Math.random() * 0.3,
				life: Infinity
			});
		}

		animated = true;
		stageIndex = 0;
		setOpacity(0);

		let visible = true;
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(svg);

		let frame = 0;
		let before = performance.now();
		const loop = (now: number) => {
			const dt = Math.min(50, now - before);
			before = now;
			if (visible && !document.hidden && !paused) tick(dt, now);
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(frame);
			io.disconnect();
			removeEventListener('resize', resize);
		};
	});

	$effect(() => {
		// Redraw on skill changes when nothing is animating.
		void stage;
		if (!animated && farLeg) draw(stage.pose);
	});
</script>

<section class="hero">
	<div class="beam" aria-hidden="true"></div>

	<div class="wrap grid">
		<div class="top">
			<p class="eyebrow">Android first · iOS coming soon</p>
			<h1>
				{#key headline.skill}
					<span class="line one">Get {headline.skill}.</span>
					<span class="line two gradient-text">Keep {headline.joint}.</span>
				{/key}
			</h1>
		</div>

		<div class="stage">
			<div class="canvas">
				<canvas bind:this={dust} aria-hidden="true"></canvas>
				<svg bind:this={svg} viewBox="0 0 {W} {H}" role="img" aria-label="Animated athlete moving through the {skill.name} progression, with heavily loaded joints glowing.">
					<defs>
						<filter id="bloom" filterUnits="userSpaceOnUse" x="-6" y="-8" width="12" height="10">
							<feGaussianBlur stdDeviation="0.17" />
						</filter>
						<filter id="soft" filterUnits="userSpaceOnUse" x="-6" y="-8" width="12" height="10">
							<feGaussianBlur stdDeviation="0.03" />
						</filter>
						<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
							<stop stop-color="#fff" stop-opacity=".3" />
							<stop offset=".8" stop-color="#fff" stop-opacity="0" />
						</linearGradient>
						<radialGradient id="pool">
							<stop stop-color="#22d3ee" stop-opacity=".3" />
							<stop offset="1" stop-color="#22d3ee" stop-opacity="0" />
						</radialGradient>
						<linearGradient id="post" x1="0" y1="0" x2="0" y2="1">
							<stop stop-color="#94a3b8" stop-opacity=".6" />
							<stop offset="1" stop-color="#94a3b8" stop-opacity="0" />
						</linearGradient>
						<mask id="mirror" maskUnits="userSpaceOnUse" x="0" y={FLOOR_Y} width={W} height={H - FLOOR_Y}>
							<rect x="0" y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="url(#fade)" />
						</mask>
						{#each ['#fb7185', '#fb923c', '#22d3ee'] as tone, i}
							<radialGradient id="heat{i}">
								<stop stop-color={tone} stop-opacity=".95" />
								<stop offset=".3" stop-color={tone} stop-opacity=".5" />
								<stop offset="1" stop-color={tone} stop-opacity="0" />
							</radialGradient>
						{/each}
						<g id="pose-far">
							<path bind:this={farLeg} d={initial.l.farLeg} />
							<path bind:this={farArm} d={initial.l.farArm} />
						</g>
						<g id="pose-near">
							<path bind:this={nearLeg} d={initial.l.nearLeg} />
							<path bind:this={torso} d={initial.l.torso} />
							<path bind:this={nearArm} d={initial.l.nearArm} />
						</g>
					</defs>

					<g bind:this={actor}>
						<text class="word" x="470" y="300" text-anchor="middle" textLength="790" lengthAdjust="spacingAndGlyphs">
							{skill.name.toUpperCase()}
						</text>

						{#if skill.prop === 'floor'}
							<ellipse cx="450" cy={FLOOR_Y + 6} rx="430" ry="74" fill="url(#pool)" />
							<line x1="40" x2="860" y1={FLOOR_Y} y2={FLOOR_Y} stroke="rgb(148 163 184 / .28)" stroke-width="2" />
						{:else if skill.bar}
							{@const bx = box.tx + skill.bar[0] * box.scale}
							{@const by = box.ty + skill.bar[1] * box.scale}
							<line x1={bx} y1={by} x2={bx - 250} y2={H} stroke="url(#post)" stroke-width="7" />
							<line x1={bx} y1={by} x2={bx + 250} y2={H} stroke="url(#post)" stroke-width="7" />
							<circle cx={bx} cy={by} r="18" fill="#0b1120" stroke="#cbd5e1" stroke-width="6" />
						{/if}

						<g transform="translate({box.tx} {box.ty}) scale({box.scale})" fill="none" stroke-linecap="round" stroke-linejoin="round">
							<g stroke-width="0.17">
								<!-- Light first, then the tube and its bright core. -->
								<g filter="url(#bloom)" opacity="0.85">
									<use href="#pose-far" stroke="#2563eb" />
									<use href="#pose-near" stroke="#06b6d4" />
								</g>
								<use href="#pose-far" stroke="#1e6fe0" opacity="0.8" />
								<use href="#pose-near" stroke="#22d3ee" stroke-width="0.2" />
								<use href="#pose-near" stroke="#ecfeff" stroke-width="0.075" />
								<circle bind:this={head} cx={initial.s.head[0]} cy={initial.s.head[1]} r={headR * 1.02} fill="#ecfeff" stroke="#22d3ee" stroke-width="0.06" />
							</g>
						</g>

						{#if skill.prop === 'floor'}
							<g mask="url(#mirror)">
								<g transform="translate({box.tx} {FLOOR_Y * 2 - box.ty}) scale({box.scale} {-box.scale})" fill="none" stroke-linecap="round" stroke="#22d3ee" stroke-width="0.16" filter="url(#soft)">
									<use href="#pose-far" opacity="0.5" />
									<use href="#pose-near" />
								</g>
							</g>
						{/if}

						{#each heat as h, i (h.region)}
							<g bind:this={joints[i]} class="joint">
								<circle r={26 + h.level * 15} fill="url(#heat{h.level >= 3 ? 0 : h.level === 2 ? 1 : 2})" />
								<circle r="7" fill="#fff" />
							</g>
							<line bind:this={leaders[i]} class="leader" stroke={h.tone} />
							<g bind:this={labels[i]} class="tag">
								<text text-anchor={h.dx > 0 ? 'start' : 'end'} class="tag-name">{h.label}</text>
								<text dy="1.5em" text-anchor={h.dx > 0 ? 'start' : 'end'} class="tag-level" fill={h.tone}>{h.word}</text>
							</g>
						{/each}
					</g>
				</svg>
			</div>

			<ul class="legend">
				{#each heat as h (h.region)}
					<li><i style:background={h.tone}></i>{h.label} <b style:color={h.tone}>{h.word}</b></li>
				{/each}
			</ul>

			<div class="meter">
				<div class="steps" aria-hidden="true">
					{#each skill.stages as s, i (s.label)}
						<i class:on={i <= stageIndex}></i>
					{/each}
				</div>
				<p>
					<span class="count">{stageIndex + 1}/{skill.stages.length}</span>
					{stage.label}
				</p>
				{#if animated}
					<button type="button" class="pause" onclick={() => (paused = !paused)} aria-label={paused ? 'Play animation' : 'Pause animation'}>
						<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
							{#if paused}
								<path d="M3 1.5v11l9-5.5z" fill="currentColor" />
							{:else}
								<path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" />
							{/if}
						</svg>
					</button>
				{/if}
			</div>
		</div>

		<div class="bottom">
			<div class="tabs" role="group" aria-label="Choose a skill">
				{#each heroSkills as s, i (s.id)}
					<button type="button" aria-pressed={i === skillIndex} onclick={() => pick(i)}>{s.name}</button>
				{/each}
			</div>
			<p class="lede">
				Ascend takes you from your first dead hang to the hardest skills in calisthenics, one earned
				step at a time, and warns you before a joint pays for it.
			</p>
			<div id="join" class="join"><Signup id="hero" /></div>
			<ul class="promises">
				<li>Free at every level</li>
				<li>No account</li>
				<li>Works offline</li>
			</ul>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		overflow: clip;
		isolation: isolate;
		background:
			radial-gradient(70rem 40rem at 70% 110%, rgb(59 130 246 / 0.2), transparent 70%),
			linear-gradient(180deg, #050814, #0a1226 70%, #0b1120);
	}

	/* One spotlight, over the athlete. */
	.beam {
		position: absolute;
		z-index: -1;
		top: -4rem;
		left: 71%;
		width: 74rem;
		height: 50rem;
		transform: translateX(-50%);
		background: conic-gradient(
			from 156deg at 50% 0,
			transparent 0deg,
			rgb(125 233 255 / 0.17) 11deg,
			rgb(125 233 255 / 0.17) 37deg,
			transparent 48deg
		);
		filter: blur(22px);
		mask-image: linear-gradient(180deg, #000 55%, transparent 100%);
	}

	.grid {
		display: grid;
		grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
		grid-template-rows: auto 1fr;
		grid-template-areas:
			'top stage'
			'bottom stage';
		column-gap: 1rem;
		padding-block: calc(var(--nav-h) + clamp(2.5rem, 5vh, 4.5rem)) clamp(2.5rem, 5vh, 4rem);
	}

	.top {
		grid-area: top;
		position: relative;
		z-index: 2;
		display: grid;
		gap: 1.25rem;
		align-self: end;
	}

	.bottom {
		grid-area: bottom;
		position: relative;
		z-index: 2;
		display: grid;
		gap: 1.375rem;
		align-content: start;
		margin-top: 1.5rem;
		min-width: 0;
	}

	.stage {
		grid-area: stage;
		display: grid;
		align-content: center;
		min-width: 0;
		margin-right: calc(-1 * clamp(0rem, (100vw - 74rem) / 2, 6rem));
	}

	h1 {
		display: grid;
		font-size: clamp(2.25rem, 11.4vw, 5rem);
		line-height: 1;
		letter-spacing: -0.04em;
	}

	@media (min-width: 901px) {
		h1 {
			font-size: clamp(3.25rem, 1.2rem + 3.9vw, 5rem);
			white-space: nowrap;
		}
	}

	.line {
		display: block;
	}

	@media (prefers-reduced-motion: no-preference) {
		.line {
			animation: rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
		}
		.two {
			animation-delay: 0.07s;
		}
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(0.35em);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.canvas {
		position: relative;
		aspect-ratio: 900 / 720;
	}

	canvas,
	.canvas > svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.word {
		font-family: var(--font-display);
		font-size: 170px;
		font-weight: 800;
		fill: rgb(148 233 255 / 0.075);
	}

	.leader {
		stroke-width: 1.5;
		stroke-dasharray: 3 5;
		opacity: 0.75;
	}

	.tag-name {
		font-family: var(--font-display);
		font-size: 21px;
		font-weight: 700;
		fill: #f1f5f9;
	}

	.tag-level {
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.meter {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.875rem;
		margin-top: -1rem;
		min-height: 2.25rem;
		font-family: var(--font-display);
		font-weight: 600;
	}

	.meter p {
		display: flex;
		gap: 0.5rem;
	}

	.count {
		color: var(--cyan-bright);
		font-variant-numeric: tabular-nums;
	}

	.legend {
		display: none;
	}

	.steps {
		display: flex;
		gap: 0.25rem;
	}

	.steps i {
		width: 1.25rem;
		height: 0.3rem;
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.15);
		transition: background 0.3s ease;
	}

	.steps i.on {
		background: var(--cyan-bright);
	}

	.pause {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		padding: 0;
		border: 1px solid var(--line);
		border-radius: 50%;
		background: transparent;
		color: var(--muted);
		cursor: pointer;
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tabs button {
		min-height: 2.75rem;
		padding: 0 1.125rem;
		border: 1px solid rgb(255 255 255 / 0.16);
		border-radius: 999px;
		background: rgb(255 255 255 / 0.04);
		color: var(--muted);
		font-family: var(--font-display);
		font-size: 1rem;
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
		border-color: transparent;
		background: var(--gradient);
		color: var(--on-accent);
	}

	.join {
		scroll-margin-top: calc(var(--nav-h) + 4rem);
	}

	.promises {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		color: var(--muted);
		font-size: 0.9375rem;
	}

	.promises li {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.promises li::before {
		content: '';
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--lime);
	}

	@media (max-width: 900px) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: auto;
			grid-template-areas:
				'top'
				'stage'
				'bottom';
			padding-block: calc(var(--nav-h) + 1.75rem) 2.75rem;
		}

		/* Shrink-wrapped so each line's gradient spans its text, not the full width. */
		.top,
		h1 {
			justify-items: center;
		}

		.stage {
			margin-inline: -1rem;
			margin-right: -1rem;
		}

		.beam {
			left: 50%;
			top: 4rem;
			width: 44rem;
			height: 34rem;
		}

		.tag-name,
		.tag-level,
		.leader {
			display: none;
		}

		.legend {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			gap: 0.125rem 1rem;
			margin-top: -1.25rem;
			padding-inline: 1rem;
			font-size: 0.8125rem;
			color: var(--muted);
		}

		.legend li {
			display: inline-flex;
			align-items: center;
			gap: 0.3rem;
		}

		.legend i {
			width: 0.4rem;
			height: 0.4rem;
			border-radius: 50%;
		}

		.legend b {
			font-weight: 600;
		}

		.meter {
			margin-top: 0.375rem;
		}

		.tabs {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.bottom {
			margin-top: 1rem;
		}

		.lede {
			order: 3;
		}

		.promises {
			order: 4;
			justify-content: center;
		}
	}
</style>
