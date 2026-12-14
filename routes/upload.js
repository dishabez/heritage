const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const { auth, admin } = require('../middleware/auth');
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });
router.post('/', auth, admin, upload.single('file'), (req, res) => {
  res.json({ code: 0, msg: 'ok', data: { url: `/uploads/${req.file.filename}` } });
});
module.exports = router;