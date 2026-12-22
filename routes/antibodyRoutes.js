const express = require('express');
const router = express.Router();
const c = require('../controller/antibodyController');
const verifyToken = require('../middleware/auth');
const authorizeRole = require('../middleware/role');

router.get('/', verifyToken, c.getAll);
router.get('/:id', verifyToken, c.getById);
router.post('/', verifyToken, authorizeRole('admin'), c.create);
router.put('/:id', verifyToken, authorizeRole('admin'), c.update);
router.delete('/:id', verifyToken, authorizeRole('admin'), c.remove);
router.put('/:id/antigens', verifyToken, authorizeRole('admin'), c.setAntigens);

module.exports = router;