'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('immune_mechanisms', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nama: { type: Sequelize.STRING, allowNull: false },
      kategori: { type: Sequelize.STRING, allowNull: false },
      tahapan: { type: Sequelize.JSONB, allowNull: true, defaultValue: Sequelize.literal("'[]'::jsonb") },
      deskripsi: { type: Sequelize.TEXT, allowNull: false },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('immune_mechanisms');
  },
};