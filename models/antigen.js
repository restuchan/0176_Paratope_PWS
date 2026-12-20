const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Antigen = sequelize.define(
  'Antigen',
  {
    nama: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: 'nama tidak boleh kosong' } },
    },
    kategori: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: 'kategori tidak boleh kosong' } },
    },
    karakteristik: { type: DataTypes.TEXT, allowNull: true },
    sumber: { type: DataTypes.STRING, allowNull: true },
    deskripsi: { type: DataTypes.TEXT, allowNull: true },
  },
  { tableName: 'antigens' }
);

module.exports = Antigen;