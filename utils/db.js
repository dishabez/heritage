const fs = require('fs');
const path = require('path');
const DB_PATH = path.join(__dirname, '../data/db.json');

const defaultData = {
  users: [
    {
      id: 1,
      username: 'admin',
      password: '$2b$10$EPYc1q5D5g7P9wZ8K5v9OeXq3rT8wZ1yQ2m3n4o5p6q7r8s9t0u1v',
      nickname: '管理员',
      role: 1,
      created_at: new Date().toISOString()
    }
  ],
  heritages: [
    {
      id: 1,
      title: '苏绣',
      category: '传统技艺',
      region: '江苏苏州',
      summary: '苏绣是苏州地区刺绣产品的总称，以针法活泼、色彩清雅著称。',
      cover: '',
      status: 1,
      created_at: new Date().toISOString(),
      images: [],
      timeline: [
        { year: '宋代', event: '苏绣已具相当规模' },
        { year: '明清', event: '苏绣进入鼎盛期' }
      ],
      narration: null
    }
  ],
  comments: [],
  _nextId: { user: 2, heritage: 2, comment: 1 }
};

function ensureDB() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), 'utf8');
  }
}
function readDB() {
  ensureDB();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}
function nextId(db, key) {
  const id = db._nextId[key] || 1;
  db._nextId[key] = id + 1;
  return id;
}

module.exports = { readDB, writeDB, ensureDB, nextId };