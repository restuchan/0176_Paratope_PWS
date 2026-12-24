const User = require('./user');
const ImmuneCell = require('./immuneCell');
const Antibody = require('./antibody');
const Antigen = require('./antigen');
const ImmuneMechanism = require('./immuneMechanism');
const Reference = require('./reference');
const Bookmark = require('./bookmark');
const EntityImage = require('./entityImage');

// Mekanisme <-> Sel imun
ImmuneMechanism.belongsToMany(ImmuneCell, {
  through: 'mechanism_cells', foreignKey: 'mechanism_id', otherKey: 'cell_id', as: 'cells',
});
ImmuneCell.belongsToMany(ImmuneMechanism, {
  through: 'mechanism_cells', foreignKey: 'cell_id', otherKey: 'mechanism_id', as: 'mechanisms',
});

// Mekanisme <-> Antigen
ImmuneMechanism.belongsToMany(Antigen, {
  through: 'mechanism_antigens', foreignKey: 'mechanism_id', otherKey: 'antigen_id', as: 'antigens',
});
Antigen.belongsToMany(ImmuneMechanism, {
  through: 'mechanism_antigens', foreignKey: 'antigen_id', otherKey: 'mechanism_id', as: 'mechanisms',
});

// Antibodi <-> Antigen
Antibody.belongsToMany(Antigen, {
  through: 'antibody_antigens', foreignKey: 'antibody_id', otherKey: 'antigen_id', as: 'antigens',
});
Antigen.belongsToMany(Antibody, {
  through: 'antibody_antigens', foreignKey: 'antigen_id', otherKey: 'antibody_id', as: 'antibodies',
});

// Mekanisme <-> Referensi
ImmuneMechanism.belongsToMany(Reference, {
  through: 'mechanism_references', foreignKey: 'mechanism_id', otherKey: 'reference_id', as: 'references',
});
Reference.belongsToMany(ImmuneMechanism, {
  through: 'mechanism_references', foreignKey: 'reference_id', otherKey: 'mechanism_id', as: 'mechanisms',
});

// Pengguna <-> Bookmark
User.hasMany(Bookmark, { foreignKey: 'user_id', as: 'bookmarks', onDelete: 'CASCADE' });
Bookmark.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Bersihkan bookmark dan gambar saat data utama dihapus
const BERSIH_SAAT_HAPUS = [
  [ImmuneCell, 'immune_cell'],
  [Antibody, 'antibody'],
  [Antigen, 'antigen'],
  [ImmuneMechanism, 'mechanism'],
];

BERSIH_SAAT_HAPUS.forEach(([Model, tipe]) => {
  Model.addHook('afterDestroy', async (instance) => {
    await Bookmark.destroy({ where: { tipe, item_id: instance.id } });
    await EntityImage.destroy({ where: { tipe, entity_id: instance.id } });
  });
});

module.exports = { User, ImmuneCell, Antibody, Antigen, ImmuneMechanism, Reference, Bookmark, EntityImage };