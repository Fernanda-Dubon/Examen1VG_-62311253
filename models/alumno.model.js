const mongoose = require('mongoose');

const alumnoSchema = mongoose.Schema({
  numeroCuenta: { type: String},
  nombre:{type: String},
  carrera:{type: String},
  seccion:{type: String}
},{ versionKey: false });

const alumnoModel = mongoose.model('alumno', alumnoSchema);

module.exports = alumnoModel;