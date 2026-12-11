import './loadEnv.js';
import express from 'express';
import helmet from 'helmet';
import pkg from './package.json' with { type: 'json' };
import './global/database/mongoose.js';

// Routes
import ApiRouter from './routes/Api.js';
import WebRouter from './routes/Web.js';

// Middleware imports
import timeout from './middlewares/timeout.js';
import cors from './middlewares/cors.js';
import blockAiBots from './middlewares/blockAiBots.js';
import chatgptNotice from './middlewares/chatgptNotice.js';
import logger from './global/middlewares/morgan.js';
import * as limiter from './middlewares/ratelimit.js';

// Utils
import RenderError from './utils/renderError.js';
import buildSeo from './utils/seo.js';
import { DEFAULT_THEME_COLOR } from './utils/seoImage.js';
import noindex from './global/middlewares/noindex.js';
import pluralizePolish from './utils/pluralizePolish.js';

const { version } = pkg;
const { DOMAIN, NODE_ENV, PORT, CDN_SEFINEK_URL } = process.env;
const isProd = NODE_ENV === 'production';
if (!CDN_SEFINEK_URL) throw new Error('Missing required environment variable: CDN_SEFINEK_URL');

// Zapisy do testów MeshCore Flashera trafiają do API polskiej mapy; bez klucza witryny widżetu MeshCore Testers baner się nie pokazuje.
const TESTER_SIGNUP_URL = 'https://mapa.meshcorepolska.org/api/v1/tester-signup';
const { TESTERS_TURNSTILE_SITEKEY } = process.env;

// Create an Express app
const app = express();

// Configure the app
if (isProd) app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.locals.domain = `${DOMAIN}${isProd ? '' : `:${PORT}`}`;
app.locals.cdn = CDN_SEFINEK_URL;
app.locals.testerSignup = TESTERS_TURNSTILE_SITEKEY ? { url: TESTER_SIGNUP_URL, sitekey: TESTERS_TURNSTILE_SITEKEY } : null;
const [releaseVersion, buildMetadata] = version.split('+');
const buildDate = (/^(\d{4})(\d{2})(\d{2})$/).exec(buildMetadata || '');
app.locals.v = releaseVersion;
app.locals.versionDate = '';
if (buildDate) {
	const [, year, month, day] = buildDate;
	const isoDate = `${year}-${month}-${day}`;
	const date = new Date(`${isoDate}T00:00:00Z`);
	if (!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === isoDate) app.locals.versionDate = `${day}.${month}.${year}`;
}
app.locals.buildSeo = buildSeo;
app.locals.defaultThemeColor = DEFAULT_THEME_COLOR;
app.locals.pluralizePolish = pluralizePolish;

// Use middlewares
app.use(helmet({
	crossOriginResourcePolicy: false,
	referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
	contentSecurityPolicy: {
		useDefaults: false,
		directives: {
			defaultSrc: ['\'self\''],
			baseUri: ['\'self\''],
			objectSrc: ['\'none\''],
			scriptSrc: ['\'self\'', CDN_SEFINEK_URL, 'https://cdn.jsdelivr.net', 'https://challenges.cloudflare.com'],
			styleSrc: ['\'self\'', CDN_SEFINEK_URL, 'https://fonts.googleapis.com'],
			fontSrc: ['\'self\'', 'https://fonts.gstatic.com'],
			imgSrc: ['\'self\'', 'https://flasher.meshcore.io', 'https://blog.meshcore.io'],
			connectSrc: ['\'self\'', 'https://challenges.cloudflare.com', 'https://cdn.jsdelivr.net', new URL(TESTER_SIGNUP_URL).origin],
			frameSrc: ['https://challenges.cloudflare.com'],
			workerSrc: ['\'self\''],
			manifestSrc: ['\'self\''],
			frameAncestors: ['\'self\''],
			formAction: ['\'self\''],
		},
	},
}));
app.use(express.static('public'));
app.use(logger);
app.use('/api/v1', cors);
app.use('/api', noindex);
if (isProd) app.use(limiter.global);
app.use(timeout());
app.use(blockAiBots);
app.use(chatgptNotice);
app.use(express.urlencoded({ extended: false, limit: '8kb' }));


app.use('/api/v1', ApiRouter);
app.use(WebRouter);


// Error handling
app.use((req, res) => RenderError(res, 404));
app.use((err, req, res, next) => {
	if (res.headersSent) return next(err);
	const status = err.status >= 400 && err.status < 600 ? err.status : 500;
	RenderError(res, status, status >= 500 ? err : null);
});

// Start the server
app.listen(PORT, () => process.send ? process.send('ready') : console.log(`Server running at ${DOMAIN}:${PORT}`));
