const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ImmuneMechanism = sequelize.define(
  'ImmuneMechanism',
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
    tahapan: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
      validate: {
        harusArray(value) {
          if (value !== null && !Array.isArray(value)) {
            throw new Error('tahapan harus berupa array');
          }
        },
      },
    },
    deskripsi: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: { msg: 'deskripsi tidak boleh kosong' } },
    },
  },
  { tableName: 'immune_mechanisms' }
);

module.exports = ImmuneMechanism;