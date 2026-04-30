require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const zapatosRoutes = require('./routes/zapatosRoutes');
const mediasRoutes = require('./routes/mediasRoutes');
const { errorHandler, notFound } = require('./middlewares/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/zapatos', zapatosRoutes);
app.use('/api/medias', mediasRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;