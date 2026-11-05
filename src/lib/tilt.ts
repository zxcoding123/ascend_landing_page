// Leans an element toward the pointer. Sets --rx, --ry, --gx and --gy, so the
// element's own CSS decides how far it turns and where the light falls.
export function tilt(node: HTMLElement) {
	if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	let frame = 0;
	const reset = () => {
		cancelAnimationFrame(frame);
		for (const name of ['--rx', '--ry', '--gx', '--gy']) node.style.removeProperty(name);
	};
	const move = (e: PointerEvent) => {
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(() => {
			const box = node.getBoundingClientRect();
			const x = (e.clientX - box.left) / box.width - 0.5;
			const y = (e.clientY - box.top) / box.height - 0.5;
			node.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
			node.style.setProperty('--rx', `${(y * -10).toFixed(2)}deg`);
			node.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
			node.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
		});
	};

	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', reset);
	return {
		destroy() {
			reset();
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', reset);
		}
	};
}
