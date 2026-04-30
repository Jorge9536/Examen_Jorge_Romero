const { Sequelize, DataTypes } = require('sequelize');
const env = process.env.NODE_ENV || 'development';
const config = require('../config/config.json')[env];

const sequelize = config.use_env_variable
  ? new Sequelize(process.env[config.use_env_variable], config)
  : new Sequelize(config.database, config.username, config.password, {
      ...config,
      port: config.port || 5432
    });

const Usuarios = require('./Usuarios')(sequelize, DataTypes);
const Zapatos = require('./Zapatos')(sequelize, DataTypes);
const Medias = require('./Medias')(sequelize, DataTypes);

const db = {
  sequelize,
  Sequelize,
  Usuarios,
  Zapatos,
  Medias
};

module.exports = db;