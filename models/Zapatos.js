module.exports = (sequelize, DataTypes) => {
  const Zapatos = sequelize.define('Zapatos', {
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
    tableName: 'Zapatos',
    timestamps: true,
  });

  return Zapatos;
};