<script lang="ts">
	let { size = 30 }: { size?: number } = $props();
</script>

<!-- The app icon's rising chain, redrawn so it stays crisp at nav size. -->
<svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
	<path d="M6 25 15 18 24 9" stroke="#22D3EE" stroke-width="2.6" />
	<circle cx="6" cy="25" r="3.4" fill="#0B1120" stroke="#22D3EE" stroke-width="2.4" />
	<circle cx="15" cy="18" r="3.8" fill="#0B1120" stroke="#06B6D4" stroke-width="2.6" />
	<circle cx="23.5" cy="9.5" r="7.5" fill="#2F8FEF" />
	<path
		d="m20.2 9.8 2.3 2.2 4-4.4"
		stroke="#fff"
		stroke-width="2.1"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>
