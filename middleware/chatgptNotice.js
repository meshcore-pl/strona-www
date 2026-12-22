export default (req, res, next) => {
	res.locals.chatgptNotice = req.query.utm_source === 'chatgpt.com';
	next();
};
