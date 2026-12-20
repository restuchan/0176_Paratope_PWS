const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Antibody = sequelize.define(
  'Antibody',
  {
    nama: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: 'nama tidak boleh kosong' } },
    },
    struktur: { type: DataTypes.TEXT, allowNull: true },
    fungsi: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: { msg: 'fungsi tidak boleh kosong' } },
    },
    lokasi: { type: DataTypes.TEXT, allowNull: true },
    karakteristik_khusus: { type: DataTypes.TEXT, allowNull: true },
  },
  { tableName: 'antibodies' }
);

module.exports = Antibody;