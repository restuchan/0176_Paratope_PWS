const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bookmark = sequelize.define(
  'Bookmark',
  {
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    tipe: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [['immune_cell', 'antibody', 'antigen', 'mechanism']],
          msg: 'tipe bookmark tidak valid',
        },
      },
    },
    item_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: 'bookmarks' }
);

module.exports = Bookmark;