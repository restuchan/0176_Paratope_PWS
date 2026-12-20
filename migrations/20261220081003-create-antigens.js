'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('antigens', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nama: { type: Sequelize.STRING, allowNull: false },
      kategori: { type: Sequelize.STRING, allowNull: false },
      karakteristik: { type: Sequelize.TEXT, allowNull: true },
      sumber: { type: Sequelize.STRING, allowNull: true },
      deskripsi: { type: Sequelize.TEXT, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('antigens');
  },
};