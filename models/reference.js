const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Reference = sequelize.define(
  'Reference',
  {
    judul: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: 'judul tidak boleh kosong' } },
    },
    penulis: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: 'penulis tidak boleh kosong' } },
    },
    tahun: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        isInt: { msg: 'tahun harus berupa angka' },
        min: { args: [1900], msg: 'tahun minimal 1900' },
        max: { args: [2100], msg: 'tahun maksimal 2100' },
      },
    },
    sumber: { type: DataTypes.STRING, allowNull: true },
    doi: { type: DataTypes.STRING, allowNull: true },
    url: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: { isUrl: { msg: 'url tidak valid' } },
    },
  },
  { tableName: 'scientific_references' }
);

module.exports = Reference;