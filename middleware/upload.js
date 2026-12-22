const multer = require('multer');

const FORMAT_BOLEH = ['image/jpeg', 'image/png', 'image/webp'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 }, // maksimal 2 MB
  fileFilter: (req, file, cb) => {
    if (FORMAT_BOLEH.includes(file.mimetype)) return cb(null, true);
    const error = new Error('Format file harus JPG, PNG, atau WebP');
    error.status = 400;
    return cb(error);
  },
});

module.exports = { uploadGambar: upload.single('gambar') };