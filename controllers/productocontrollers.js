const Producto = require('../models/Producto')

// GET - Listar todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// POST - Crear producto
const crearProducto = async (req, res) => {
    try {
        const nuevoProducto = new Producto(req.body)
        const productoGuardado = await nuevoProducto.save()
        res.status(201).json(productoGuardado)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// GET - Buscar producto por ID
const obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.findOne({
            id: Number(req.params.id)
        })

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json(producto)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// PUT - Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        const productoActualizado = await Producto.findOneAndUpdate(
            { id: Number(req.params.id) },
            req.body,
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json(productoActualizado)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// DELETE - Eliminar producto
const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Producto.findOneAndDelete({
            id: Number(req.params.id)
        })

        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json({
            mensaje: 'Producto eliminado correctamente',
            producto: productoEliminado
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// Exportar funciones
module.exports = {
    obtenerProductos,
    crearProducto,
    obtenerProductoPorId,
    actualizarProducto,
    eliminarProducto
}