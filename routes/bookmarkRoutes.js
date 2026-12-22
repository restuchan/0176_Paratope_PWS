const express = require('express');
const router = express.Router();
const c = require('../controller/bookmarkController');
const verifyToken = require('../middleware/auth');

router.use(verifyToken);

router.get('/', c.getAll);
router.post('/', c.create);
router.delete('/:id', c.remove);

module.exports = router;