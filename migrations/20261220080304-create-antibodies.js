'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('antibodies', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      nama: { type: Sequelize.STRING, allowNull: false },
      struktur: { type: Sequelize.TEXT, allowNull: true },
      fungsi: { type: Sequelize.TEXT, allowNull: false },
      lokasi: { type: Sequelize.TEXT, allowNull: true },
      karakteristik_khusus: { type: Sequelize.TEXT, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('antibodies');
  },
};