const DISMISSED_KEY = 'flasherPlayBannerDismissedAt';
const DISMISS_FOR_MS = 30 * 24 * 60 * 60 * 1000;

const readDismissedAt = () => {
	try {
		return Number(localStorage.getItem(DISMISSED_KEY));
	} catch {
		return 0;
	}
};

const initPlayBanner = () => {
	const banner = document.getElementById('play-banner');
	const ios = (/iPad|iPhone|iPod/).test(navigator.userAgent);
	if (!banner || ios || matchMedia('(display-mode: standalone)').matches || Date.now() - readDismissedAt() < DISMISS_FOR_MS) return;

	const close = () => {
		try {
			localStorage.setItem(DISMISSED_KEY, String(Date.now()));
		} catch (err) {
			console.warn('Nie udało się zapisać stanu banera:', err.message);
		}
		banner.remove();
	};
	document.getElementById('play-banner-dismiss').addEventListener('click', close);
	document.getElementById('play-banner-link').addEventListener('click', close);
	banner.hidden = false;
};

initPlayBanner();
