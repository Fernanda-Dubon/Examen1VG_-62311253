const express = require('express');
const router = express.Router();
const {
  crearAlumno,
  obtenerAlumnos,
  eliminarAlumno,
  actualizarAlumno
} = require('../controllers/alumno.controller');

//Metodos
router.post('/',      crearAlumno);
router.get('/',       obtenerAlumnos);
router.delete('/:id', eliminarAlumno);
router.put('/:id',    actualizarAlumno);

module.exports = router;



r

