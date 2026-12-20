'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('scientific_references', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      judul: { type: Sequelize.STRING, allowNull: false },
      penulis: { type: Sequelize.STRING, allowNull: false },
      tahun: { type: Sequelize.INTEGER, allowNull: true },
      sumber: { type: Sequelize.STRING, allowNull: true },
      doi: { type: Sequelize.STRING, allowNull: true },
      url: { type: Sequelize.TEXT, allowNull: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('scientific_references');
  },
};