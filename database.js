
const mongoose = require('mongoose');

const url= 'mongodb://127.0.0.1:27017/AsistenciaDB';

mongoose.connect(url);

const db = mongoose.connection;
db.on('Error', console.error.bind (console, 'error al conectar MOngo DB'));
db.once ('open', function callback(){
    console.log('Se ha conectado a la base de datos')
})

module.exports =db;