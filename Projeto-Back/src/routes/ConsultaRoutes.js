const express = require('express');
const rota = express.Router();

const ConsultaController = require('../controller/ConsultaController');

const ConsultaValida = require('../middlewares/ConsultaValida');

rota.post('/',ConsultaValida, ConsultaController.criar);

module.exports = rota;
