const { readDB, writeDB, nextId } = require('../utils/db');

exports.list = (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 10));
    const db = readDB();
    const all = db.heritages.filter(h => h.status === 1);
    const start = (page - 1) * size;
    res.json({
      code: 0, msg: 'ok',
      data: { list: all.slice(start, start + size), total: all.length, page, size }
    });
  } catch (e) { next(e); }
};

exports.detail = (req, res, next) => {
  try {
    const db = readDB();
    const h = db.heritages.find(x => x.id === Number(req.params.id));
    if (!h) return res.status(404).json({ code: 404, msg: '不存在' });
    res.json({ code: 0, msg: 'ok', data: h });
  } catch (e) { next(e); }
};

exports.create = (req, res, next) => {
  try {
    const db = readDB();
    const item = {
      id: nextId(db, 'heritage'),
      title: req.body.title || '',
      category: req.body.category || '',
      region: req.body.region || '',
      summary: req.body.summary || '',
      cover: req.body.cover || '',
      status: 1,
      created_at: new Date().toISOString(),
      images: [],
      timeline: [],
      narration: null
    };
    db.heritages.push(item);
    writeDB(db);
    res.json({ code: 0, msg: 'ok', data: { id: item.id } });
  } catch (e) { next(e); }
};

exports.update = (req, res, next) => {
  try {
    const db = readDB();
    const h = db.heritages.find(x => x.id === Number(req.params.id));
    if (!h) return res.status(404).json({ code: 404, msg: '不存在' });
    Object.assign(h, {
      title: req.body.title ?? h.title,
      category: req.body.category ?? h.category,
      region: req.body.region ?? h.region,
      summary: req.body.summary ?? h.summary,
      cover: req.body.cover ?? h.cover,
      status: req.body.status ?? h.status
    });
    writeDB(db);
    res.json({ code: 0, msg: 'ok' });
  } catch (e) { next(e); }
};

exports.remove = (req, res, next) => {
  try {
    const db = readDB();
    db.heritages = db.heritages.filter(x => x.id !== Number(req.params.id));
    writeDB(db);
    res.json({ code: 0, msg: 'ok' });
  } catch (e) { next(e); }
};