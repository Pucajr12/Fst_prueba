const db = require('../database/models'); // Importamos el modelo de la base de datos

module.exports = {
    index: async (req, res) => {
        const hs = ['10:30:00', '11:00:00', '11:30:00', '12:00:00', '12:30:00', '13:00:00', '13:30:00', '14:00:00', '14:30:00', '15:00:00', '15:30:00', '16:00:00', '16:30:00', '17:00:00', '17:30:00', '18:00:00', '18:30:00', '19:00:00', '19:30:00', '20:00:00', '20:30:00']
        try {
            let turnos = await db.Turn.findAll( {
                include: [
                    {model: db.Service, as: 'service'},
                    {model: db.User, as: 'user'}
                ]
            });

            res.render('turns/list', { title: 'Mis Turnos', turnos, hs });
        } catch(error) {
            console.error(error);
            res.status(500).send('Error al cargar los turnos');
        }
        
        //console.log(turns);
        
    },


    // Crear Turno
    create: async (req, res) => {
        try {
            const servicios = await db.Service.findAll();
            res.render('turns/create', { title: 'Reservar un Turno', servicios });
        } catch (error) {
            console.error(error);
            res.status(500).send('Error al cargar el formulario de reserva');
        }
        
    },


    // Guardar Turno
    store: async (req, res) => {
        // Convertir la fecha a UTC
        const fecha = new Date(req.body.date);
        const fechaUTC = new Date(fecha.getTime() + fecha.getTimezoneOffset() * 60000)

        try {
            await db.Turn.create({
                client_name: req.body.client_name,
                client_telephone: req.body.client_telephone,
                client_email: req.body.client_email,
                id_service: req.body.service,
                date: fechaUTC,
                hour: req.body.hour,
            });
            res.redirect('/turnos'); // Redirigimos a la lista de turnos
        }
        catch (error) {
            console.log(error);
            res.status(500).send('Error al guardar el turno');
        }
        
    }


};
