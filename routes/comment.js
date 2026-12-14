const router = require('express').Router();
const c = require('../controllers/commentController');
const { auth, admin } = require('../middleware/auth');
router.post('/', auth, c.create);
router.get('/pending', auth, admin, c.pending);
router.get('/heritage/:id', c.listByHeritage);
router.put('/:id/audit', auth, admin, c.audit);
module.exports = router;