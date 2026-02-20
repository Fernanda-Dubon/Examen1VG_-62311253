const Alumno = require('../models/alumno.model');

const crearAlumno = async (req, res) => {
  try {
    const {
      numeroCuenta = '62311253',
      nombre       = 'Fernanda',
      carrera      = 'Informática',
      seccion      = '91'
    } = req.body;

    const nuevoAlumno = new Alumno({ numeroCuenta, nombre, carrera, seccion });
    const resultado = await nuevoAlumno.save();

    res.status(201).json({ mensaje: 'Alumno creado exitosamente', alumno: resultado });
  } catch (e) {
    res.status(500).json({ error: 'Error al crear alumno: ' + e.message });
  }
};

const obtenerAlumnos = async (req, res) => {
  try {
    const alumnos = await Alumno.find();
    res.status(200).json(alumnos);
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener alumnos: ' + e.message });
  }
};

const eliminarAlumno = async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await Alumno.deleteOne({ _id: id });

    if (resultado.deletedCount === 0) {
      return res.status(404).json({ mensaje: 'Alumno no encontrado' });
    }

    res.status(200).json({ mensaje: 'Alumno eliminado exitosamente' });
  } catch (e) {
    res.status(500).json({ error: 'Error al eliminar alumno: ' + e.message });
  }
};

const actualizarAlumno = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      numeroCuenta = '12345678',
      nombre       = 'Elvin',
      carrera      = 'Informatica',
      seccion      = '91'
    } = req.body;

    const resultado = await Alumno.updateOne(
      { _id: id },
      { $set: { numeroCuenta, nombre, carrera, seccion } }
    );

    if (resultado.matchedCount === 0) {
      return res.status(404).json({ mensaje: 'Alumno no encontrado' });
    }

    res.status(200).json({ mensaje: 'Alumno actualizado exitosamente' });
  } catch (e) {
    res.status(500).json({ error: 'Error al actualizar alumno: ' + e.message });
  }
};

module.exports = { crearAlumno, obtenerAlumnos, eliminarAlumno, actualizarAlumno };