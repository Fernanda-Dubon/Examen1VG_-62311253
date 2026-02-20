const mongoose = require('mongoose');

const url = 'mongodb://localhost:27017/AsistenciaDB';

mongoose.connect(url)
  .then(() => console.log('Conectado a BD Mongo!'))
  .catch((e) => console.log('Error: ' + e));

module.exports = mongoose;