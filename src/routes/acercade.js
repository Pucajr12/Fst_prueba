const express = require('express');
const router = express.Router();

const controller = require('../controllers/acercadeController'); // importamos el controlador de acercade

router.get('/', controller.index); // obtenemos la vista de acercade


module.exports = router; // exportamos el router para poder usarlo en app.js