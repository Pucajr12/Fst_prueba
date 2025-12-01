const express = require('express');
const router = express.Router();

// importamos el controlador de la Home page
const homeCont = require('../controllers/homeController');


// obtenemos la Home page
router.get('/home', homeCont.home)
router.get('/', homeCont.home)
/*
router.get('/v2', (req, res) => {
    res.render('index', { title: 'Home' });
});
*/




module.exports = router; // exportamos el router para poder usarlo en app.js