const { Zapatos } = require('../models');

const getAll = async (req, res, next) => {
  try {
    const zapatos = await Zapatos.findAll();
    return res.status(200).json(zapatos);
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const zapato = await Zapatos.findByPk(req.params.id);

    if (!zapato) {
      return res.status(404).json({ message: 'Zapato no encontrado' });
    }

    return res.status(200).json(zapato);
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const { nombre, tipo, costo } = req.body;

    if (!nombre || !tipo || !costo) {
      return res.status(400).json({ message: 'nombre, tipo y costo son obligatorios' });
    }

    const zapato = await Zapatos.create({ nombre, tipo, costo });
    return res.status(201).json(zapato);
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const zapato = await Zapatos.findByPk(req.params.id);

    if (!zapato) {
      return res.status(404).json({ message: 'Zapato no encontrado' });
    }

    await zapato.update(req.body);
    return res.status(200).json(zapato);
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const zapato = await Zapatos.findByPk(req.params.id);

    if (!zapato) {
      return res.status(404).json({ message: 'Zapato no encontrado' });
    }

    await zapato.destroy();
    return res.status(200).json({ message: 'Zapato eliminado' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, remove };