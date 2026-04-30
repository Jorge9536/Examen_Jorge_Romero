const bcrypt = require('bcryptjs');
const { Usuarios } = require('../models');

const getAll = async (req, res, next) => {
  try {
    const usuarios = await Usuarios.findAll({
      attributes: { exclude: ['password'] },
    });
    return res.status(200).json(usuarios);
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const usuario = await Usuarios.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
    });

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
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
    next(error);
  }
};

const update = async (req, res, next) => {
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
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const usuario = await Usuarios.findByPk(req.params.id);

    if (!usuario) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    await usuario.destroy();
    return res.status(200).json({ message: 'Usuario eliminado' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, remove };