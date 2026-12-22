const { Op } = require('sequelize');
const { ImmuneMechanism: Model, ImmuneCell, Antigen, Reference } = require('../models');

// ===== Konfigurasi entitas =====
const NAMA_ENTITAS = 'Mekanisme imun';
const FIELD_BOLEH = ['nama', 'kategori', 'tahapan', 'deskripsi'];
const FIELD_WAJIB = ['nama', 'kategori', 'deskripsi'];
const FIELD_CARI = ['nama', 'kategori', 'deskripsi'];
const FIELD_FILTER = ['kategori'];
// ================================

const INCLUDE_DETAIL = [
  { association: 'cells', through: { attributes: [] }, attributes: ['id', 'nama', 'kategori'] },
  { association: 'antigens', through: { attributes: [] }, attributes: ['id', 'nama', 'kategori'] },
  { association: 'references', through: { attributes: [] }, attributes: ['id', 'judul', 'penulis', 'tahun'] },
];

const RELASI = [
  { field: 'cellIds', setter: 'setCells', model: ImmuneCell },
  { field: 'antigenIds', setter: 'setAntigens', model: Antigen },
  { field: 'referenceIds', setter: 'setReferences', model: Reference },
];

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

const ambilData = (body) =>
  FIELD_BOLEH.reduce((hasil, f) => {
    if (body[f] !== undefined) hasil[f] = body[f];
    return hasil;
  }, {});

const idUnik = (ids) => [...new Set(ids.map(Number))];

// Mengembalikan pesan error jika ada id relasi yang tidak valid, atau null jika aman
const cekRelasi = async (body) => {
  for (const r of RELASI) {
    if (body[r.field] === undefined) continue;
    if (!Array.isArray(body[r.field])) {
      return `${r.field} harus berupa array id`;
    }
    const ids = idUnik(body[r.field]);
    if (ids.some((n) => !Number.isInteger(n) || n < 1)) {
      return `${r.field} berisi id yang tidak valid`;
    }
    const jumlah = await r.model.count({ where: { id: ids } });
    if (jumlah !== ids.length) {
      return `Sebagian id pada ${r.field} tidak ditemukan`;
    }
  }
  return null;
};

const simpanRelasi = async (instance, body) => {
  for (const r of RELASI) {
    if (body[r.field] !== undefined) {
      await instance[r.setter](idUnik(body[r.field]));
    }
  }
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
      include: INCLUDE_DETAIL,
      distinct: true,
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

const create = async (req, res) => {
  try {
    const kosong = FIELD_WAJIB.filter((f) => !req.body[f]);
    if (kosong.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Field wajib diisi: ${kosong.join(', ')}`,
      });
    }

    const pesanRelasi = await cekRelasi(req.body);
    if (pesanRelasi) {
      return res.status(400).json({ success: false, message: pesanRelasi });
    }

    const data = await Model.create(ambilData(req.body));
    await simpanRelasi(data, req.body);
    const hasil = await Model.findByPk(data.id, { include: INCLUDE_DETAIL });

    return res.status(201).json({
      success: true,
      message: `${NAMA_ENTITAS} berhasil ditambahkan`,
      data: hasil,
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

    const pesanRelasi = await cekRelasi(req.body);
    if (pesanRelasi) {
      return res.status(400).json({ success: false, message: pesanRelasi });
    }

    await data.update(ambilData(req.body));
    await simpanRelasi(data, req.body);
    const hasil = await Model.findByPk(data.id, { include: INCLUDE_DETAIL });

    return res.json({
      success: true,
      message: `${NAMA_ENTITAS} berhasil diperbarui`,
      data: hasil,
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