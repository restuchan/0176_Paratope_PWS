const express = require('express');
const router = express.Router();
const c = require('../controller/immuneMechanismController');
const verifyToken = require('../middleware/auth');
const authorizeRole = require('../middleware/role');
const validasiId = require('../middleware/validasiId');
router.param('id', validasiId);


router.get('/', verifyToken, c.getAll);
router.get('/:id', verifyToken, c.getById);
router.post('/', verifyToken, authorizeRole('admin'), c.create);
router.put('/:id', verifyToken, authorizeRole('admin'), c.update);
router.delete('/:id', verifyToken, authorizeRole('admin'), c.remove);

module.exports = router;