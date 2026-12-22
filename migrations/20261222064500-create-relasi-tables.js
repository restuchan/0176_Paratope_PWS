'use strict';

const kolomFk = (Sequelize, tabel) => ({
  type: Sequelize.INTEGER,
  allowNull: false,
  primaryKey: true,
  references: { model: tabel, key: 'id' },
  onUpdate: 'CASCADE',
  onDelete: 'CASCADE',
});

const DAFTAR_RELASI = [
  // [nama tabel, kolom A, tabel A, kolom B, tabel B]
  ['mechanism_cells', 'mechanism_id', 'immune_mechanisms', 'cell_id', 'immune_cells'],
  ['mechanism_antigens', 'mechanism_id', 'immune_mechanisms', 'antigen_id', 'antigens'],
  ['antibody_antigens', 'antibody_id', 'antibodies', 'antigen_id', 'antigens'],
  ['mechanism_references', 'mechanism_id', 'immune_mechanisms', 'reference_id', 'scientific_references'],
];

module.exports = {
  async up(queryInterface, Sequelize) {
    for (const [nama, kolomA, tabelA, kolomB, tabelB] of DAFTAR_RELASI) {
      await queryInterface.createTable(nama, {
        [kolomA]: kolomFk(Sequelize, tabelA),
        [kolomB]: kolomFk(Sequelize, tabelB),
        createdAt: { allowNull: false, type: Sequelize.DATE },
        updatedAt: { allowNull: false, type: Sequelize.DATE },
      });
    }
  },

  async down(queryInterface) {
    for (const [nama] of [...DAFTAR_RELASI].reverse()) {
      await queryInterface.dropTable(nama);
    }
  },
};