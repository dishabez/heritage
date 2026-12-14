const rateLimit = require('express-rate-limit');
module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { code: 429, msg: '请求太频繁，请稍后再试' }
});