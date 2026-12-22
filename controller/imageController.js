const { EntityImage } = require('../models');

// Cek isi file (bukan cuma ekstensi atau mimetype kiriman klien)
const SIGNATURE = {
  'image/jpeg': (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/png': (b) =>
    b.length > 8 &&
    b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  'image/webp': (b) =>
    b.length > 12 &&
    b.subarray(0, 4).toString('ascii') === 'RIFF' &&
    b.subarray(8, 12).toString('ascii') === 'WEBP',
};

const buatImageController = ({ tipe, Model, namaEntitas, path }) => ({
  upload: async (req, res, next) => {
    try {
      const entitas = await Model.findByPk(req.params.id);
      if (!entitas) {
        return res.status(404).json({
          success: false,
          message: `${namaEntitas} tidak ditemukan`,
        });
      }
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'File gambar wajib diunggah (nama field: gambar)',
        });
      }
      if (!SIGNATURE[req.file.mimetype](req.file.buffer)) {
        return res.status(400).json({
          success: false,
          message: 'Isi file tidak sesuai dengan format gambar',
        });
      }

      const payload = {
        nama_file: req.file.originalname.slice(0, 255),
        mime_type: req.file.mimetype,
        ukuran: req.file.size,
        data: req.file.buffer,
      };

      let rec = await EntityImage.findOne({ where: { tipe, entity_id: entitas.id } });
      let status = 200;
      if (rec) {
        await rec.update(payload);
      } else {
        rec = await EntityImage.create({ tipe, entity_id: entitas.id, ...payload });
        status = 201;
      }

      return res.status(status).json({
        success: true,
        message: `Gambar ${namaEntitas.toLowerCase()} berhasil diunggah`,
        data: {
          nama_file: rec.nama_file,
          mime_type: rec.mime_type,
          ukuran: rec.ukuran,
          url: `/api/${path}/${entitas.id}/image`,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  tampil: async (req, res, next) => {
    try {
      const rec = await EntityImage.findOne({
        where: { tipe, entity_id: req.params.id },
      });
      if (!rec) {
        return res.status(404).json({
          success: false,
          message: 'Gambar tidak ditemukan',
        });
      }
      res.set('Content-Type', rec.mime_type);
      res.set('Cache-Control', 'public, max-age=3600');
      return res.send(rec.data);
    } catch (error) {
      return next(error);
    }
  },

  hapus: async (req, res, next) => {
    try {
      const jumlah = await EntityImage.destroy({
        where: { tipe, entity_id: req.params.id },
      });
      if (jumlah === 0) {
        return res.status(404).json({
          success: false,
          message: 'Gambar tidak ditemukan',
        });
      }
      return res.json({ success: true, message: 'Gambar berhasil dihapus' });
    } catch (error) {
      return next(error);
    }
  },
});

module.exports = { buatImageController };