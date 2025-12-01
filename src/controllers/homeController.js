//Creacion del controlador HomeController
module.exports = {
    home: (req, res) => {
        res.render('index', { title: 'Home Page'});
    }
}