<script lang="ts">
	import '@fontsource-variable/outfit/wght.css';
	import '@fontsource-variable/inter/wght.css';
	import '../app.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

{@render children()}
