const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const limiter = require('./middleware/rateLimit');
const { ensureDB } = require('./utils/db');

ensureDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api', limiter);

app.use('/api/auth', require('./routes/auth'));
app.use('/api/heritage', require('./routes/heritage'));
app.use('/api/comment', require('./routes/comment'));
app.use('/api/upload', require('./routes/upload'));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ code: 500, msg: '服务器内部错误' });
});

app.listen(process.env.PORT, () => console.log(`server on ${process.env.PORT}`));