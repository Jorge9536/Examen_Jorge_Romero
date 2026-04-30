const express = require('express');
const { getAll, getById, create, update, remove } = require('../controllers/usuariosController');
const { verifyToken } = require('../middlewares/authMiddleware');
const router = express.Router();

router.use(verifyToken);
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;s