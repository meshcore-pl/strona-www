const storageKey = 'meshcore.theme';
const toggle = document.getElementById('nav__winter');

const applyTheme = theme => {
	const winter = theme !== 'classic';
	document.documentElement.dataset.theme = winter ? 'winter' : 'classic';
	toggle.setAttribute('aria-pressed', String(winter));
	toggle.title = winter ? 'Przełącz na motyw klasyczny' : 'Włącz motyw zimowy';
};

const restoreTheme = () => {
	let theme;
	try {
		theme = localStorage.getItem(storageKey);
	} catch {
		theme = document.documentElement.dataset.theme;
	}
	applyTheme(theme);
};

restoreTheme();
toggle.hidden = false;
toggle.addEventListener('click', () => {
	const theme = document.documentElement.dataset.theme === 'winter' ? 'classic' : 'winter';
	applyTheme(theme);
	try {
		localStorage.setItem(storageKey, theme);
	} catch (error) {
		console.warn('Nie udało się zapisać motywu.', error);
	}
});

window.addEventListener('storage', event => {
	if (event.key === storageKey || event.key === null) restoreTheme();
});
window.addEventListener('pageshow', event => {
	if (event.persisted) restoreTheme();
});
