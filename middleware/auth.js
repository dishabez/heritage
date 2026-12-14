const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.auth = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ code: 401, msg: '未登录' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ code: 401, msg: '登录已过期' });
  }
};

exports.admin = (req, res, next) => {
  if (req.user.role !== 1) return res.status(403).json({ code: 403, msg: '无权限' });
  next();
};