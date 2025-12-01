const express = require('express');
const mo = require('method-override');
const path = require('path');
// Seleccionamos el puerto todavia sin usar el puerto de la variable de entorno PORT
//const PORT = process.env.PORT || 3000;
// .ENV
require("dotenv").config();
const PORT = process.env.MIPORT || '3000'; // Usamos el puerto de la variable de entorno PORT o el puerto 3000 si no existe

// Importamos las rutas
const indexRouter = require('./routes/index');
const turnsRouter = require('./routes/turns');
const acercaRouter = require('./routes/acercade');
const apiRouter = require('./routes/api');



const app = express();

// view engine setup seteando el motor de plantillas
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.use(express.json()); // para poder recibir datos en formato json
app.use(express.urlencoded({ extended: true })); // para poder recibir datos en formato urlencoded
app.use(mo("_method")); // para poder usar el método PUT y DELETE en los formularios


app.use(express.static(path.join(__dirname, "../public"))); // para poder servir archivos estáticos desde la carpeta public

// Usamos las rutas
app.use("/", indexRouter); // usamos la ruta principal que es indexRouter
app.use("/turnos", turnsRouter); // usamos la ruta de turnos
app.use("/acercade", acercaRouter); // usamos la ruta de acercade
app.use("/api", apiRouter)



/*
// Si no se encuentra la ruta, se muestra un error 404
app.use((req, res, next) => {
    res.status(404).render("error", { error: "404 Not Found" });
});
// Si hay un error en el servidor, se muestra un error 500
app.use((err, req, res, next) => {
    console.error(err.stack); // mostramos el error en la consola
    res.status(500).render("error", { error: "500 Internal Server Error" });
});
*/

app.listen(PORT, () => console.log(`Servidor escuchando en el puerto ${PORT}`)); // iniciamos el servidor y mostramos un mensaje en la consola