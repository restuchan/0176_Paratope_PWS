'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('entity_images', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      tipe: { type: Sequelize.STRING, allowNull: false },
      entity_id: { type: Sequelize.INTEGER, allowNull: false },
      nama_file: { type: Sequelize.STRING, allowNull: false },
      mime_type: { type: Sequelize.STRING, allowNull: false },
      ukuran: { type: Sequelize.INTEGER, allowNull: false },
      data: { type: Sequelize.BLOB, allowNull: false },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });

    // Satu entitas hanya punya satu gambar
    await queryInterface.addConstraint('entity_images', {
      fields: ['tipe', 'entity_id'],
      type: 'unique',
      name: 'entity_images_tipe_entity_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('entity_images');
  },
};