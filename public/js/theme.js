(() => {
	const storageKey = 'meshcore.theme';
	const root = document.documentElement;

	const syncToggle = () => {
		const toggle = document.getElementById('nav__winter');
		if (!toggle) return;
		const winter = root.dataset.theme === 'winter';
		toggle.setAttribute('aria-pressed', String(winter));
		toggle.title = winter ? 'Przełącz na motyw klasyczny' : 'Włącz motyw zimowy';
	};

	const applyTheme = theme => {
		root.dataset.theme = theme === 'classic' ? 'classic' : 'winter';
		syncToggle();
	};

	const restoreTheme = () => {
		let theme;
		try {
			theme = localStorage.getItem(storageKey);
		} catch {
			theme = root.dataset.theme;
		}
		applyTheme(theme);
	};

	const toggleTheme = () => {
		const theme = root.dataset.theme === 'winter' ? 'classic' : 'winter';
		applyTheme(theme);
		try {
			localStorage.setItem(storageKey, theme);
		} catch (error) {
			console.warn('Nie udało się zapisać motywu.', error);
		}
	};

	restoreTheme();

	document.addEventListener('DOMContentLoaded', () => {
		syncToggle();
		document.getElementById('nav__winter')?.addEventListener('click', toggleTheme);
	});
	window.addEventListener('storage', event => {
		if (event.key === storageKey || event.key === null) restoreTheme();
	});
	window.addEventListener('pageshow', event => {
		if (event.persisted) restoreTheme();
	});
})();
