const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ImmuneCell = sequelize.define(
  'ImmuneCell',
  {
    nama: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: 'nama tidak boleh kosong' } },
    },
    kategori: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [['innate', 'adaptive']],
          msg: 'kategori harus innate atau adaptive',
        },
      },
    },
    fungsi: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: { msg: 'fungsi tidak boleh kosong' } },
    },
    karakteristik: { type: DataTypes.TEXT, allowNull: true },
    deskripsi: { type: DataTypes.TEXT, allowNull: true },
  },
  { tableName: 'immune_cells' }
);

module.exports = ImmuneCell;