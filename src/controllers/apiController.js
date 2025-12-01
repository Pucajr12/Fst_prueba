const { where } = require('sequelize');
const db = require('../database/models');

module.exports = {
    hdis: async (req, res) => {
        let fecha = req.query.date; // Obtener la fecha de la consulta
        // Validá la fecha
        if (!fecha) return res.status(400).json({ error: 'Fecha requerida' });

        const horarios = ['10:30:00', '11:00:00', '11:30:00', '12:00:00', '12:30:00', '13:00:00', '13:30:00', '14:00:00', '14:30:00', '15:00:00', '15:30:00', '16:00:00', '16:30:00', '17:00:00', '17:30:00', '18:00:00', '18:30:00', '19:00:00', '19:30:00', '20:00:00', '20:30:00']
        //const fechaRig = fecha.substring(0, 10); // Extrae la parte de la fecha (YYYY-MM-DD)
        try {
            const turnosOcupados = await db.Turn.findAll({
                where: { date: fecha },
                attributes: ['hour', [db.sequelize.fn('COUNT', db.sequelize.col('hour')), 'count']],
                group: ['hour'],
            });

            // Extrae las horas ocupadas
            const horasOcupadas = turnosOcupados.reduce((acc, turno) => {
                acc[turno.hour] = parseInt(turno.dataValues.count, 10);
                return acc;
            }, {}); // Proporciona un objeto vacío como valor inicial


            const horasDisponibles = horarios.filter( hora => !horasOcupadas[hora] || horasOcupadas[hora] < 2 );
            // Devuelve las horas disponibles
            res.json({ date: fecha, availableHours: horasDisponibles });
            
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al obtener los turnos ocupados' })
        } 
    }

}