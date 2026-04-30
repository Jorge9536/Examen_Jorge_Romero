const { Medias } = require('../models');

const getAll = async (req, res, next) => {
  try {
    const medias = await Medias.findAll();
    return res.status(200).json(medias);
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const media = await Medias.findByPk(req.params.id);

    if (!media) {
      return res.status(404).json({ message: 'Media no encontrada' });
    }

    return res.status(200).json(media);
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

    const media = await Medias.create({ nombre, tipo, costo });
    return res.status(201).json(media);
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const media = await Medias.findByPk(req.params.id);

    if (!media) {
      return res.status(404).json({ message: 'Media no encontrada' });
    }

    await media.update(req.body);
    return res.status(200).json(media);
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const media = await Medias.findByPk(req.params.id);

    if (!media) {
      return res.status(404).json({ message: 'Media no encontrada' });
    }

    await media.destroy();
    return res.status(200).json({ message: 'Media eliminada' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, remove };