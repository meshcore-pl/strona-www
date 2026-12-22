import createTimeout from '../global/middleware/timeout.js';
import RenderError from '../utils/renderError.js';

export default () => createTimeout({ ms: 15 * 1000, onTimeout: (req, res) => RenderError(res, 503) });
