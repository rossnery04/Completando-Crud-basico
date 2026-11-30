const mongoose = require('mongoose')

const productoSchema = new mongoose.Schema({
    id: Number,
    nombre: String,
    descripcion: String,
    precio: Number
})

module.exports = mongoose.model('Producto', productoSchema, 'Productos')