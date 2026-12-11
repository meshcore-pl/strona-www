let toastModule;

// The toast module comes from the CDN on first use; without it the message falls back to alert().
const loadToasts = () => toastModule ??= import(`${document.body.dataset.cdn}/js/meshcore/toast.js`).catch(err => {
	console.error('Nie udało się załadować modułu powiadomień:', err);
	toastModule = undefined;
	return null;
});

export const notify = async (message, type) => {
	const toast = await loadToasts();
	if (toast) {
		try {
			toast.showToast(message, type, { duration: 8000 });
			return;
		} catch (err) {
			console.error('Nie udało się wyświetlić powiadomienia:', err);
		}
	}
	window.alert(message);
};
