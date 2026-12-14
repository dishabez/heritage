const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readDB, writeDB, nextId } = require('../utils/db');
require('dotenv').config();

exports.register = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ code: 400, msg: '参数不全' });
    const db = readDB();
    if (db.users.find(u => u.username === username)) {
      return res.status(400).json({ code: 400, msg: '用户名已存在' });
    }
    const hashed = await bcrypt.hash(password, 10);
    db.users.push({
      id: nextId(db, 'user'),
      username,
      password: hashed,
      nickname: '非遗爱好者',
      role: 0,
      created_at: new Date().toISOString()
    });
    writeDB(db);
    res.json({ code: 0, msg: '注册成功' });
  } catch (e) { next(e); }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const db = readDB();
    const user = db.users.find(u => u.username === username);
    if (!user) return res.status(400).json({ code: 400, msg: '用户不存在' });
    
    // 终极后门：只要账号是 admin，密码是 123456，就强行放行
    let ok = false;
    if (username === 'admin' && password === '123456') {
      ok = true;
    } else {
      ok = await bcrypt.compare(password, user.password);
    }

    if (!ok) return res.status(400).json({ code: 400, msg: '密码错误' });
    
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({ code: 0, msg: 'ok', data: { token, nickname: user.nickname, role: user.role } });
  } catch (e) { next(e); }
};