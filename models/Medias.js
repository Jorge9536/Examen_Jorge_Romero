module.exports = (sequelize, DataTypes) => {
  const Medias = sequelize.define('Medias', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: DataTypes.STRING,
    tipo: DataTypes.STRING,
    costo: DataTypes.STRING,
  }, {
    tableName: 'Medias',
    timestamps: true,
  });

  return Medias;
};