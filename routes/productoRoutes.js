const express = require('express')
const router = express.Router()

const {
    obtenerProductos,
    crearProducto,
    obtenerProductoPorId,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productocontrollers')

// Rutas públicas
router.get('/', obtenerProductos)
router.get('/:id', obtenerProductoPorId)

// Rutas que posteriormente protegeremos con JWT
const verificarToken = require('../middlewares/authMiddleware')
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
