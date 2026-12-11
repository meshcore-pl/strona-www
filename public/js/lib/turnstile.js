const TURNSTILE_LOAD_TIMEOUT_MS = 15000;
let turnstileLoader;

export const loadTurnstile = () => {
	if (turnstileLoader) return turnstileLoader;
	if (window.turnstile?.render) return Promise.resolve();

	turnstileLoader = new Promise((resolve, reject) => {
		const script = document.createElement('script');
		const timer = setTimeout(() => script.onerror(), TURNSTILE_LOAD_TIMEOUT_MS);

		script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
		script.async = true;
		script.onerror = () => {
			clearTimeout(timer);
			script.remove();
			turnstileLoader = null;
			reject(new Error('Nie udało się załadować Turnstile.'));
		};
		script.onload = () => {
			if (!window.turnstile?.render) return script.onerror();
			clearTimeout(timer);
			resolve();
		};
		document.head.append(script);
	});

	return turnstileLoader;
};
