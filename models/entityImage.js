const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EntityImage = sequelize.define(
  'EntityImage',
  {
    tipe: { type: DataTypes.STRING, allowNull: false },
    entity_id: { type: DataTypes.INTEGER, allowNull: false },
    nama_file: { type: DataTypes.STRING, allowNull: false },
    mime_type: { type: DataTypes.STRING, allowNull: false },
    ukuran: { type: DataTypes.INTEGER, allowNull: false },
    data: { type: DataTypes.BLOB, allowNull: false },
  },
  { tableName: 'entity_images' }
);

module.exports = EntityImage;