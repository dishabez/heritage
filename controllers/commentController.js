const { readDB, writeDB, nextId } = require('../utils/db');

exports.create = (req, res, next) => {
  try {
    const { heritage_id, content } = req.body;
    if (!heritage_id || !content) return res.status(400).json({ code: 400, msg: '参数不全' });
    const db = readDB();
    const user = db.users.find(u => u.id === req.user.id);
    db.comments.push({
      id: nextId(db, 'comment'),
      heritage_id: Number(heritage_id),
      user_id: req.user.id,
      nickname: user?.nickname || '匿名',
      content,
      status: 0,
      created_at: new Date().toISOString()
    });
    writeDB(db);
    res.json({ code: 0, msg: '留言已提交，等待审核' });
  } catch (e) { next(e); }
};

exports.pending = (req, res, next) => {
  try {
    const db = readDB();
    const list = db.comments.filter(c => c.status === 0).map(c => {
      const h = db.heritages.find(x => x.id === c.heritage_id);
      return { ...c, heritage_title: h?.title || '已删除' };
    });
    res.json({ code: 0, msg: 'ok', data: list });
  } catch (e) { next(e); }
};

exports.listByHeritage = (req, res, next) => {
  try {
    const db = readDB();
    const list = db.comments.filter(c => c.heritage_id === Number(req.params.id) && c.status === 1);
    res.json({ code: 0, msg: 'ok', data: list });
  } catch (e) { next(e); }
};

exports.audit = (req, res, next) => {
  try {
    const db = readDB();
    const c = db.comments.find(x => x.id === Number(req.params.id));
    if (!c) return res.status(404).json({ code: 404, msg: '不存在' });
    c.status = Number(req.body.status);
    writeDB(db);
    res.json({ code: 0, msg: 'ok' });
  } catch (e) { next(e); }
};