(() => {
	const PULSE_MS = 10;
	const TARGETS = 'button, a[href], summary, [role="button"], input[type="checkbox"], input[type="radio"], input[type="range"], .stats-map__area, .prose img, .lightbox';

	if (typeof navigator.vibrate !== 'function') return;

	document.addEventListener('click', e => {
		const target = e.target.closest?.(TARGETS);
		if (target && !target.disabled && target.getAttribute('aria-disabled') !== 'true') navigator.vibrate(PULSE_MS);
	}, { capture: true, passive: true });
})();
