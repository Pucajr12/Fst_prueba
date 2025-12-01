const express = require("express");
const router = express.Router();

const apiController = require('../controllers/apiController');

router.get('/horarios-disponibles', apiController.hdis); // Obtener horas disponibles


module.exports = router;