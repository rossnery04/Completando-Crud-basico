const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// REGISTRO DE USUARIO
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Verificar si el correo ya existe
        const usuarioExistente = await Usuario.findOne({ email })

        if (usuarioExistente) {
            return res.status(400).json({
                mensaje: 'El correo ya está registrado'
            })
        }

        // Encriptar contraseña
        const passwordEncriptada = await bcrypt.hash(password, 10)

        // Crear usuario
        const nuevoUsuario = new Usuario({
            nombre,
            email,
            password: passwordEncriptada
        })

        await nuevoUsuario.save()

        res.status(201).json({
            mensaje: 'Usuario registrado correctamente'
        })

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// INICIO DE SESIÓN
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        // Buscar usuario por correo
        const usuario = await Usuario.findOne({ email })

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas'
            })
        }

        // Comparar contraseña con el hash almacenado
        const passwordValida = await bcrypt.compare(
            password,
            usuario.password
        )

        if (!passwordValida) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas'
            })
        }

        // Generar token JWT
        const token = jwt.sign(
            { id: usuario._id, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.json({
            mensaje: 'Inicio de sesión exitoso',
            token
        })

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// EXPORTAR FUNCIONES
module.exports = {
    registrarUsuario,
    iniciarSesion
}