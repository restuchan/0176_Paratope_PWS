const express = require('express');
const router = express.Router();
const c = require('../controller/bookmarkController');
const verifyToken = require('../middleware/auth');
const validasiId = require('../middleware/validasiId');
router.param('id', validasiId);

router.use(verifyToken);

router.get('/', c.getAll);
router.post('/', c.create);
router.delete('/:id', c.remove);

module.exports = router;