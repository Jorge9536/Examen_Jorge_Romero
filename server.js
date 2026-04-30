require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Sequelize, DataTypes } = require('sequelize');

const env = process.env.NODE_ENV || 'development';
const config = require('./config/config.json')[env];

const sequelize = config.use_env_variable
  ? new Sequelize(process.env[config.use_env_variable], config)
  : new Sequelize(config.database, config.username, config.password, config);

const Usuarios = sequelize.define(
  'Usuarios',
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    rol: DataTypes.STRING,
  },
  {
    tableName: 'Usuarios',
    timestamps: true,
  }
);

const Zapatos = sequelize.define(
  'Zapatos',
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: DataTypes.STRING,
    tipo: DataTypes.STRING,
    costo: DataTypes.STRING,
  },
  {
    tableName: 'Zapatos',
    timestamps: true,
  }
);

const Medias = sequelize.define(
  'Medias',
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: DataTypes.STRING,
    tipo: DataTypes.STRING,
    costo: DataTypes.STRING,
  },
  {
    tableName: 'Medias',
    timestamps: true,
  }
);

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'jwt_secret_dev';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';

app.use(cors());
app.use(express.json());

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token requerido' });
  }

  const token = authHeader.split(' ')[1];

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (_error) {
    return res.status(401).json({ message: 'Token invalido o expirado' });
  }
};

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.post('/api/auth/register', async (req, res, next) => {
  try {
    const { nombre, email, password, rol = 'usuario' } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ message: 'nombre, email y password son obligatorios' });
    }

    const usuarioExistente = await Usuarios.findOne({ where: { email } });
    if (usuarioExistente) {
      return res.status(409).json({ message: 'El email ya esta registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const usuario = await Usuarios.create({
      nombre,
      email,
      password: hashedPassword,
      rol,
    });

    return res.status(201).json({
      message: 'Usuario registrado correctamente',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/auth/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'email y password son obligatorios' });
    }

    const usuario = await Usuarios.findOne({ where: { email } });
    if (!usuario) {
      return res.status(401).json({ message: 'Credenciales invalidas' });
    }

    const esHash = typeof usuario.password === 'string' && usuario.password.startsWith('$2');
    const passwordValido = esHash
      ? await bcrypt.compare(password, usuario.password)
      : password === usuario.password;

    if (!passwordValido) {
      return res.status(401).json({ message: 'Credenciales invalidas' });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        rol: usuario.rol,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.status(200).json({
      message: 'Login exitoso',
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/usuarios', verifyToken, async (_req, res, next) => {
  try {
    const usuarios = await Usuarios.findAll({
      attributes: { exclude: ['password'] },
    });
    return res.status(200).json(usuarios);
  } catch (error) {
    return next(error);
  }
});

app.get('/api/usuarios/:id', verifyToken, async (req, res, next) => {
  try {
    const usuario = await Usuarios.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
    });

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    return next(error);
  }
});

app.post('/api/usuarios', verifyToken, async (req, res, next) => {
  try {
    const { nombre, email, password, rol = 'usuario' } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ message: 'nombre, email y password son obligatorios' });
    }

    const usuarioExistente = await Usuarios.findOne({ where: { email } });
    if (usuarioExistente) {
      return res.status(409).json({ message: 'El email ya esta registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const usuario = await Usuarios.create({
      nombre,
      email,
      password: hashedPassword,
      rol,
    });

    return res.status(201).json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    });
  } catch (error) {
    return next(error);
  }
});

app.put('/api/usuarios/:id', verifyToken, async (req, res, next) => {
  try {
    const usuario = await Usuarios.findByPk(req.params.id);

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const payload = { ...req.body };

    if (payload.email && payload.email !== usuario.email) {
      const emailEnUso = await Usuarios.findOne({ where: { email: payload.email } });
      if (emailEnUso && emailEnUso.id !== usuario.id) {
        return res.status(409).json({ message: 'El email ya esta registrado' });
      }
    }

    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, 10);
    }

    await usuario.update(payload);

    return res.status(200).json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    });
  } catch (error) {
    return next(error);
  }
});

app.delete('/api/usuarios/:id', verifyToken, async (req, res, next) => {
  try {
    const usuario = await Usuarios.findByPk(req.params.id);

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    await usuario.destroy();
    return res.status(200).json({ message: 'Usuario eliminado' });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/zapatos', verifyToken, async (_req, res, next) => {
  try {
    const zapatos = await Zapatos.findAll();
    return res.status(200).json(zapatos);
  } catch (error) {
    return next(error);
  }
});

app.get('/api/zapatos/:id', verifyToken, async (req, res, next) => {
  try {
    const zapato = await Zapatos.findByPk(req.params.id);

    if (!zapato) {
      return res.status(404).json({ message: 'Zapato no encontrado' });
    }

    return res.status(200).json(zapato);
  } catch (error) {
    return next(error);
  }
});

app.post('/api/zapatos', verifyToken, async (req, res, next) => {
  try {
    const { nombre, tipo, costo } = req.body;

    if (!nombre || !tipo || !costo) {
      return res.status(400).json({ message: 'nombre, tipo y costo son obligatorios' });
    }

    const zapato = await Zapatos.create({ nombre, tipo, costo });
    return res.status(201).json(zapato);
  } catch (error) {
    return next(error);
  }
});

app.put('/api/zapatos/:id', verifyToken, async (req, res, next) => {
  try {
    const zapato = await Zapatos.findByPk(req.params.id);

    if (!zapato) {
      return res.status(404).json({ message: 'Zapato no encontrado' });
    }

    await zapato.update(req.body);
    return res.status(200).json(zapato);
  } catch (error) {
    return next(error);
  }
});

app.delete('/api/zapatos/:id', verifyToken, async (req, res, next) => {
  try {
    const zapato = await Zapatos.findByPk(req.params.id);

    if (!zapato) {
      return res.status(404).json({ message: 'Zapato no encontrado' });
    }

    await zapato.destroy();
    return res.status(200).json({ message: 'Zapato eliminado' });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/medias', verifyToken, async (_req, res, next) => {
  try {
    const medias = await Medias.findAll();
    return res.status(200).json(medias);
  } catch (error) {
    return next(error);
  }
});

app.get('/api/medias/:id', verifyToken, async (req, res, next) => {
  try {
    const media = await Medias.findByPk(req.params.id);

    if (!media) {
      return res.status(404).json({ message: 'Media no encontrada' });
    }

    return res.status(200).json(media);
  } catch (error) {
    return next(error);
  }
});

app.post('/api/medias', verifyToken, async (req, res, next) => {
  try {
    const { nombre, tipo, costo } = req.body;

    if (!nombre || !tipo || !costo) {
      return res.status(400).json({ message: 'nombre, tipo y costo son obligatorios' });
    }

    const media = await Medias.create({ nombre, tipo, costo });
    return res.status(201).json(media);
  } catch (error) {
    return next(error);
  }
});

app.put('/api/medias/:id', verifyToken, async (req, res, next) => {
  try {
    const media = await Medias.findByPk(req.params.id);

    if (!media) {
      return res.status(404).json({ message: 'Media no encontrada' });
    }

    await media.update(req.body);
    return res.status(200).json(media);
  } catch (error) {
    return next(error);
  }
});

app.delete('/api/medias/:id', verifyToken, async (req, res, next) => {
  try {
    const media = await Medias.findByPk(req.params.id);

    if (!media) {
      return res.status(404).json({ message: 'Media no encontrada' });
    }

    await media.destroy();
    return res.status(200).json({ message: 'Media eliminada' });
  } catch (error) {
    return next(error);
  }
});

app.use((_req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || 'Error interno del servidor',
  });
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('No fue posible conectar a la base de datos:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;