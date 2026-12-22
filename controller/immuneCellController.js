const { Op } = require('sequelize');
const Model = require('../models/immuneCell');

// ===== Konfigurasi entitas (satu-satunya bagian yang berubah per entitas) =====
const INCLUDE_DETAIL = [
  { association: 'mechanisms', through: { attributes: [] }, attributes: ['id', 'nama', 'kategori'] },
];
const NAMA_ENTITAS = 'Sel imun';
const FIELD_BOLEH = ['nama', 'kategori', 'fungsi', 'karakteristik', 'deskripsi'];
const FIELD_WAJIB = ['nama', 'kategori', 'fungsi'];
const FIELD_CARI = ['nama', 'fungsi', 'karakteristik', 'deskripsi'];
const FIELD_FILTER = ['kategori'];
// ==============================================================================

const tanganiError = (res, error) => {
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Data tidak valid',
      errors: error.errors.map((e) => e.message),
    });
  }
  return res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan pada server',
    error: error.message,
  });
};

const getAll = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);

    const where = {};
    const { q } = req.query;
    if (q) {
      where[Op.or] = FIELD_CARI.map((f) => ({ [f]: { [Op.iLike]: `%${q}%` } }));
    }
    FIELD_FILTER.forEach((f) => {
      if (req.query[f]) where[f] = req.query[f];
    });

    const { count, rows } = await Model.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [['createdAt', 'DESC']],
    });

    return res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    return tanganiError(res, error);
  }
};

const getById = async (req, res) => {
  try {
    const data = await Model.findByPk(req.params.id, { include: INCLUDE_DETAIL });
    if (!data) {
      return res.status(404).json({
        success: false,
        message: `${NAMA_ENTITAS} tidak ditemukan`,
      });
    }
    return res.json({ success: true, data });
  } catch (error) {
    return tanganiError(res, error);
  }
};

const ambilData = (body) =>
  FIELD_BOLEH.reduce((hasil, f) => {
    if (body[f] !== undefined) hasil[f] = body[f];
    return hasil;
  }, {});

const create = async (req, res) => {
  try {
    const kosong = FIELD_WAJIB.filter((f) => !req.body[f]);
    if (kosong.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Field wajib diisi: ${kosong.join(', ')}`,
      });
    }
    const data = await Model.create(ambilData(req.body));
    return res.status(201).json({
      success: true,
      message: `${NAMA_ENTITAS} berhasil ditambahkan`,
      data,
    });
  } catch (error) {
    return tanganiError(res, error);
  }
};

const update = async (req, res) => {
  try {
    const data = await Model.findByPk(req.params.id);
    if (!data) {
      return res.status(404).json({
        success: false,
        message: `${NAMA_ENTITAS} tidak ditemukan`,
      });
    }
    await data.update(ambilData(req.body));
    return res.json({
      success: true,
      message: `${NAMA_ENTITAS} berhasil diperbarui`,
      data,
    });
  } catch (error) {
    return tanganiError(res, error);
  }
};

const remove = async (req, res) => {
  try {
    const data = await Model.findByPk(req.params.id);
    if (!data) {
      return res.status(404).json({
        success: false,
        message: `${NAMA_ENTITAS} tidak ditemukan`,
      });
    }
    await data.destroy();
    return res.json({
      success: true,
      message: `${NAMA_ENTITAS} berhasil dihapus`,
    });
  } catch (error) {
    return tanganiError(res, error);
  }
};

module.exports = { getAll, getById, create, update, remove };