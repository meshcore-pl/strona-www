import { loadTurnstile } from './lib/turnstile.js';

const DISMISSED_KEY = 'flasherTesterBannerDismissedAt';
const SIGNED_UP_KEY = 'flasherTesterSignedUp';
const DISMISS_FOR_MS = 7 * 24 * 60 * 60 * 1000;

const readStored = key => {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
};

const writeStored = (key, value) => {
	try {
		localStorage.setItem(key, value);
	} catch (err) {
		console.warn('Nie udało się zapisać stanu zapisu do testów:', err.message);
	}
};

// Zapisy do zamkniętych testów alpha MeshCore Flashera: baner otwiera okno z formularzem, który wysyła zgłoszenie do API polskiej mapy
// (tam trafiają zapisy ze wszystkich stron).
const initTesterSignup = () => {
	const $ = id => document.getElementById(id);
	const banner = $('tester-banner');
	const dialog = $('tester-dialog');
	if (!banner || !dialog) return;

	const { url, sitekey } = dialog.dataset;
	const form = $('tester-form');
	const email = $('tester-email');
	const consent = $('tester-consent');
	const captcha = $('tester-captcha');
	const status = $('tester-status');
	const submit = $('tester-submit');
	const done = $('tester-done');
	let widgetId;
	let request;
	let generation = 0;

	// Komunikaty zostają w oknie: modalny <dialog> leży w warstwie top layer, więc jego tło zasłoniłoby toasty.
	const setStatus = (message, isError = false) => {
		status.textContent = message;
		status.hidden = !message;
		status.classList.toggle('is-error', isError);
	};

	const clearChallenge = () => {
		generation++;
		request?.abort();
		request = null;
		if (widgetId != null) window.turnstile?.remove(widgetId);
		widgetId = null;
		captcha.replaceChildren();
		captcha.hidden = true;
	};

	const showError = message => {
		clearChallenge();
		submit.disabled = false;
		setStatus(message, true);
	};

	const send = async (token, attempt) => {
		if (attempt !== generation || request) return;
		request = new AbortController();
		setStatus('Zapisywanie zgłoszenia...');
		try {
			const response = await fetch(url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({ email: email.value.trim(), consent: true, token }),
				signal: request.signal,
			});
			const data = await response.json();
			if (attempt !== generation) return;
			if (!response.ok || !data.success) {
				showError(typeof data.message === 'string' ? data.message : 'Nie udało się zapisać zgłoszenia. Spróbuj ponownie.');
				return;
			}

			writeStored(SIGNED_UP_KEY, '1');
			banner.remove();
			clearChallenge();
			$('tester-fields').hidden = true;
			submit.hidden = true;
			setStatus('Dziękujemy za zgłoszenie! Twój adres e-mail został zapisany. Wkrótce otrzymasz wiadomość z informacjami dotyczącymi udziału w testach.');
			done.hidden = false;
			done.focus();
		} catch (err) {
			if (attempt === generation && err.name !== 'AbortError') {
				console.error('Nie udało się wysłać zgłoszenia do testów:', err);
				showError('Nie udało się zapisać zgłoszenia. Spróbuj ponownie.');
			}
		} finally {
			if (attempt === generation) request = null;
		}
	};

	const startChallenge = async () => {
		clearChallenge();
		const attempt = generation;
		submit.disabled = true;
		captcha.hidden = false;
		try {
			await loadTurnstile();
			if (attempt !== generation) return;
			widgetId = window.turnstile.render(captcha, {
				sitekey,
				action: 'tester-signup',
				theme: 'dark',
				size: captcha.clientWidth < 300 ? 'compact' : 'normal',
				callback: token => void send(token, attempt),
				'error-callback': () => { if (attempt === generation) showError('Weryfikacja Cloudflare Turnstile nie powiodła się. Spróbuj ponownie.'); },
				'expired-callback': () => { if (attempt === generation) showError('Weryfikacja wygasła. Spróbuj ponownie.'); },
				'timeout-callback': () => { if (attempt === generation) showError('Weryfikacja wygasła. Spróbuj ponownie.'); },
			});
		} catch (err) {
			console.error('Nie udało się załadować Turnstile:', err);
			if (attempt === generation) showError('Nie udało się załadować Cloudflare Turnstile. Sprawdź połączenie z internetem oraz ustawienia blokowania treści i spróbuj ponownie.');
		}
	};

	form.addEventListener('submit', event => {
		event.preventDefault();
		if (submit.disabled) return;
		const emailOk = email.value.trim() && email.checkValidity();
		if (!emailOk || !consent.checked) {
			setStatus('Podaj poprawny adres e-mail i zaznacz wymaganą zgodę.', true);
			(emailOk ? consent : email).focus();
			return;
		}
		void startChallenge();
	});

	dialog.addEventListener('close', () => {
		clearChallenge();
		submit.disabled = false;
		setStatus('');
		if (banner.isConnected) {
			banner.hidden = false;
			$('tester-join').focus();
		}
	});
	$('tester-close').addEventListener('click', () => dialog.close());
	done.addEventListener('click', () => dialog.close());

	if (readStored(SIGNED_UP_KEY) || Date.now() - Number(readStored(DISMISSED_KEY)) < DISMISS_FOR_MS) return;

	$('tester-join').addEventListener('click', () => {
		banner.hidden = true;
		dialog.showModal();
		email.focus();
	});
	$('tester-dismiss').addEventListener('click', () => {
		writeStored(DISMISSED_KEY, String(Date.now()));
		banner.remove();
	});
	banner.hidden = false;
};

initTesterSignup();
