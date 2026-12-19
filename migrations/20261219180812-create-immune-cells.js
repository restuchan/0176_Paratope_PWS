'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('immune_cells', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nama: { type: Sequelize.STRING, allowNull: false },
      kategori: { type: Sequelize.STRING, allowNull: false },
      fungsi: { type: Sequelize.TEXT, allowNull: false },
      karakteristik: { type: Sequelize.TEXT, allowNull: true },
      deskripsi: { type: Sequelize.TEXT, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('immune_cells');
  },
};