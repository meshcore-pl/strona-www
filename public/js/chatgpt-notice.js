const notice = document.getElementById('chatgpt-notice');

notice.addEventListener('close', () => {
	const url = new URL(location.href);
	url.searchParams.delete('utm_source');
	history.replaceState(history.state, '', url);
});

notice.showModal();
