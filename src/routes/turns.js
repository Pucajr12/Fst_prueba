const express = require('express');
const router = express.Router();

const controller = require('../controllers/turnsController'); // importamos el controlador de turns

router.get('/', controller.index); // obtenemos la vista de turnos listados

router.get('/create', controller.create); // obtenemos la vista de crear un turno
router.post('/', controller.store); // guardamos el turno en la base de datos





module.exports = router; // exportamos el router para poder usarlo en app.js