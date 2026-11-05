<script lang="ts">
	import type { Snippet } from 'svelte';

	// Pass `screen` and `alt` for a screenshot, or children for anything else that
	// should sit on the display.
	let {
		screen,
		alt = '',
		priority = false,
		rise = true,
		children
	}: {
		screen?: string;
		alt?: string;
		priority?: boolean;
		rise?: boolean;
		children?: Snippet;
	} = $props();
</script>

<figure class="phone" class:rise>
	<span class="key power" aria-hidden="true"></span>
	<span class="key vol-up" aria-hidden="true"></span>
	<span class="key vol-down" aria-hidden="true"></span>

	<div class="bezel">
		<div class="display">
			<div class="status" aria-hidden="true">
				<span class="time">9:41</span>
				<span class="camera"></span>
				<svg class="icons" viewBox="0 0 54 12" fill="currentColor">
					<path d="M0 10h2.4v2H0zM3.6 7.6H6V12H3.6zM7.2 5h2.4v7H7.2zM10.8 2h2.4v10h-2.4z" />
					<path d="M25 11.6 18.6 5.2a9 9 0 0 1 12.8 0z" />
					<rect x="35.5" y="1.5" width="15" height="9" rx="2.4" fill="none" stroke="currentColor" stroke-opacity=".5" />
					<rect x="37" y="3" width="10" height="6" rx="1.2" />
					<rect x="51.6" y="4.4" width="1.6" height="3.2" rx=".8" opacity=".5" />
				</svg>
			</div>

			<div class="content">
				{#if children}
					{@render children()}
				{:else}
					<img
						src="/screens/{screen}-390.webp"
						srcset="/screens/{screen}-390.webp 390w, /screens/{screen}-780.webp 780w"
						sizes="(max-width: 600px) 74vw, 320px"
						width="390"
						height="844"
						{alt}
						loading={priority ? 'eager' : 'lazy'}
						decoding={priority ? 'sync' : 'async'}
						fetchpriority={priority ? 'high' : undefined}
					/>
				{/if}
			</div>

			<span class="glass" aria-hidden="true"></span>
			<span class="home" aria-hidden="true"></span>
		</div>
	</div>
</figure>

<style>
	.phone {
		position: relative;
		margin: 0;
		width: min(100%, 20rem);
		border-radius: 14.5% / 6.8%;
		padding: 0.1875rem;
		/* Brushed metal rail around the glass. */
		background: linear-gradient(
			125deg,
			#7c8aa0 0%,
			#2c3648 14%,
			#141b29 38%,
			#465266 62%,
			#1a2231 84%,
			#8a98ad 100%
		);
		box-shadow:
			inset 0 0 0 1px rgb(255 255 255 / 0.12),
			0 50px 110px -30px rgb(6 182 212 / 0.42),
			0 30px 60px -30px rgb(0 0 0 / 0.85);
	}

	.key {
		position: absolute;
		z-index: -1;
		right: -0.1875rem;
		width: 0.25rem;
		border-radius: 0 0.2rem 0.2rem 0;
		background: linear-gradient(90deg, #1a2231, #66748a 60%, #2c3648);
	}

	.power {
		top: 27%;
		height: 11%;
	}

	.vol-up {
		top: 15%;
		height: 5.5%;
	}

	.vol-down {
		top: 21.25%;
		height: 4.5%;
	}

	.bezel {
		padding: 2.6%;
		border-radius: 13.5% / 6.3%;
		background: #04060c;
	}

	/* The screenshots are 390 wide, so one app pixel is 100cqw / 390. */
	.display {
		--px: calc(100cqw / 390);
		position: relative;
		overflow: hidden;
		container-type: inline-size;
		display: flex;
		flex-direction: column;
		border-radius: 11% / 5.1%;
		background: #070d1b;
		transform: translateZ(0);
	}

	.status {
		position: relative;
		flex: none;
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: calc(46 * var(--px));
		padding: calc(12 * var(--px)) calc(26 * var(--px)) 0;
		color: #e8eef6;
	}

	.time {
		font-family: var(--font-display);
		font-size: calc(14.5 * var(--px));
		font-weight: 600;
		line-height: 1;
		font-variant-numeric: tabular-nums;
	}

	.camera {
		position: absolute;
		top: calc(14 * var(--px));
		left: 50%;
		width: calc(21 * var(--px));
		aspect-ratio: 1;
		margin-left: calc(-10.5 * var(--px));
		border-radius: 50%;
		background: radial-gradient(circle at 38% 34%, #24344e 0 12%, #05070d 34%, #000);
		box-shadow: 0 0 0 calc(1 * var(--px)) rgb(255 255 255 / 0.05);
	}

	.icons {
		width: calc(56 * var(--px));
		height: auto;
	}

	.content {
		position: relative;
		aspect-ratio: 390 / 844;
		overflow: hidden;
	}

	img {
		width: 100%;
		background: var(--bg);
	}

	/* One diagonal strip of light across the glass. It follows the pointer when a
	   parent sets --gx and --gy. */
	.glass {
		position: absolute;
		z-index: 3;
		inset: 0;
		pointer-events: none;
		background:
			radial-gradient(70% 45% at var(--gx, 20%) var(--gy, 0%), rgb(255 255 255 / 0.1), transparent 70%),
			linear-gradient(116deg, rgb(255 255 255 / 0.06) 0 22%, transparent 22.2% 100%);
	}

	.home {
		position: absolute;
		z-index: 3;
		bottom: calc(7 * var(--px));
		left: 50%;
		width: calc(128 * var(--px));
		height: calc(4.5 * var(--px));
		margin-left: calc(-64 * var(--px));
		border-radius: 1rem;
		background: rgb(255 255 255 / 0.62);
	}

	/* A gentle lift as the phone scrolls in. The resting state is fully visible. */
	@supports (animation-timeline: view()) and (animation-range: entry) {
		@media (prefers-reduced-motion: no-preference) {
			.rise {
				animation: lift linear both;
				animation-timeline: view();
				animation-range: entry 0% entry 70%;
			}
		}
	}

	@keyframes lift {
		from {
			transform: translateY(3rem);
		}
		to {
			transform: none;
		}
	}
</style>
