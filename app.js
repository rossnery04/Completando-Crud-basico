const express = require('express')
const app = express()

app.use(express.json())
require('dotenv').config()
const mongoose = require('mongoose')

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(error => console.error('Error de conexión:', error))

const Producto = require('./models/Producto')


const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})



// TODO: POST /productos - Crear nuevo producto

// POST - Crear nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const nuevoProducto = new Producto(req.body)
        const productoGuardado = await nuevoProducto.save()
        res.status(201).json(productoGuardado)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})



// GET - Buscar producto por ID
app.get('/productos/:id', async (req, res) => {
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
})



// PUT - Actualizar producto por ID
app.put('/productos/:id', async (req, res) => {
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
})


// DELETE - Eliminar producto por ID
app.delete('/productos/:id', async (req, res) => {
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
        res.status(500).json({
            error: error.message
        })
    }
})

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})
