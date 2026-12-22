const { Bookmark, ImmuneCell, Antibody, Antigen, ImmuneMechanism } = require('../models');

const TIPE = {
  immune_cell: ImmuneCell,
  antibody: Antibody,
  antigen: Antigen,
  mechanism: ImmuneMechanism,
};

const getAll = async (req, res, next) => {
  try {
    const where = { user_id: req.user.id };
    if (req.query.tipe) {
      if (!Object.hasOwn(TIPE, req.query.tipe)) {
        return res.status(400).json({
          success: false,
          message: `tipe harus salah satu dari: ${Object.keys(TIPE).join(', ')}`,
        });
      }
      where.tipe = req.query.tipe;
    }

    const rows = await Bookmark.findAll({ where, order: [['createdAt', 'DESC']] });

    // Ambil nama tiap item agar daftar bookmark langsung informatif
    const namaMap = {};
    for (const tipe of Object.keys(TIPE)) {
      const ids = rows.filter((r) => r.tipe === tipe).map((r) => r.item_id);
      if (ids.length === 0) continue;
      const items = await TIPE[tipe].findAll({ where: { id: ids }, attributes: ['id', 'nama'] });
      items.forEach((i) => {
        namaMap[`${tipe}:${i.id}`] = i.nama;
      });
    }

    const data = rows
      .filter((r) => namaMap[`${r.tipe}:${r.item_id}`] !== undefined)
      .map((r) => ({
        id: r.id,
        tipe: r.tipe,
        itemId: r.item_id,
        nama: namaMap[`${r.tipe}:${r.item_id}`],
        createdAt: r.createdAt,
      }));

    return res.json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const { tipe, itemId } = req.body;

    if (!tipe || itemId === undefined) {
      return res.status(400).json({
        success: false,
        message: 'tipe dan itemId wajib diisi',
      });
    }
    if (!Object.hasOwn(TIPE, tipe)) {
      return res.status(400).json({
        success: false,
        message: `tipe harus salah satu dari: ${Object.keys(TIPE).join(', ')}`,
      });
    }
    const id = Number(itemId);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: 'itemId harus berupa angka bulat positif',
      });
    }

    const item = await TIPE[tipe].findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item yang akan di-bookmark tidak ditemukan',
      });
    }

    const [bookmark, dibuat] = await Bookmark.findOrCreate({
      where: { user_id: req.user.id, tipe, item_id: id },
    });
    if (!dibuat) {
      return res.status(409).json({
        success: false,
        message: 'Item ini sudah ada di bookmark kamu',
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Bookmark berhasil ditambahkan',
      data: { id: bookmark.id, tipe, itemId: id, nama: item.nama },
    });
  } catch (error) {
    return next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    // Hanya bisa menghapus bookmark milik sendiri
    const bookmark = await Bookmark.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: 'Bookmark tidak ditemukan',
      });
    }
    await bookmark.destroy();
    return res.json({ success: true, message: 'Bookmark berhasil dihapus' });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getAll, create, remove };