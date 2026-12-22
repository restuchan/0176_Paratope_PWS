'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('bookmarks', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      tipe: { type: Sequelize.STRING, allowNull: false },
      item_id: { type: Sequelize.INTEGER, allowNull: false },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });

    // Satu user tidak boleh mem-bookmark item yang sama dua kali
    await queryInterface.addConstraint('bookmarks', {
      fields: ['user_id', 'tipe', 'item_id'],
      type: 'unique',
      name: 'bookmarks_user_tipe_item_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('bookmarks');
  },
};