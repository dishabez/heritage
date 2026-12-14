const router = require('express').Router();
const c = require('../controllers/heritageController');
const { auth, admin } = require('../middleware/auth');
router.get('/', c.list);
router.get('/:id', c.detail);
router.post('/', auth, admin, c.create);
router.put('/:id', auth, admin, c.update);
router.delete('/:id', auth, admin, c.remove);
module.exports = router;