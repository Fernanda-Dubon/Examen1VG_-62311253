const express = require('express');
require('./app.Mongo');

const app = express();
app.use(express.json());

const alumnoRoutes = require('./routes/alumno.routes');
app.use('/api/alumnos', alumnoRoutes);

const PORT = 27017;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

