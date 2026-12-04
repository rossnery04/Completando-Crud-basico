const express = require('express')
const app = express()

require('dotenv').config()
const mongoose = require('mongoose')

// Middleware para recibir JSON
app.use(express.json())

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.error('Error de conexión:', error))

// Importar rutas
const productoRoutes = require('./routes/productoRoutes')
const authRoutes = require('./routes/authRoutes')

// Registrar rutas
app.use('/productos', productoRoutes)
app.use('/auth', authRoutes)

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})