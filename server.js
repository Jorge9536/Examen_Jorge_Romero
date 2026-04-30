const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida');
    
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
    });

    
    app.listen(PORT, () => {
      console.log(`rutas de autenticación disponibles en http://localhost:${PORT}/api/auth`);
    });
    app.listen(PORT, () => {
      console.log(`rutas de zapatos disponibles en http://localhost:${PORT}/api/zapatos`);
    });
    app.listen(PORT, () => {
      console.log(`rutas de medias disponibles en http://localhost:${PORT}/api/medias`);
    });
    app.listen(PORT, () => {
      console.log(`rutas de usuarios disponibles en http://localhost:${PORT}/api/usuarios`);
    });
  } catch (error) {
    console.error('No fue posible conectar a la base de datos:', error.message);
    process.exit(1);
  }
};

startServer();