const express = require('express');
const router = express.Router();
const c = require('../controller/immuneCellController');
const verifyToken = require('../middleware/auth');
const authorizeRole = require('../middleware/role');
const { uploadGambar } = require('../middleware/upload');
const { buatImageController } = require('../controller/imageController');
const { ImmuneCell } = require('../models');
const validasiId = require('../middleware/validasiId');
router.param('id', validasiId);



const img = buatImageController({
  tipe: 'immune_cell',
  Model: ImmuneCell,
  namaEntitas: 'Sel imun',
  path: 'immune-cells',
});

router.get('/', verifyToken, c.getAll);
router.get('/:id', verifyToken, c.getById);
router.post('/', verifyToken, authorizeRole('admin'), c.create);
router.put('/:id', verifyToken, authorizeRole('admin'), c.update);
router.delete('/:id', verifyToken, authorizeRole('admin'), c.remove);
router.get('/:id/image', img.tampil);
router.put('/:id/image', verifyToken, authorizeRole('admin'), uploadGambar, img.upload);
router.delete('/:id/image', verifyToken, authorizeRole('admin'), img.hapus);

module.exports = router;