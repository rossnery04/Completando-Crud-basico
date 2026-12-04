const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    // Obtener el token del encabezado
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Acceso denegado. Token no proporcionado'
        })
    }

    // Extraer el token
    const token = authHeader.split(' ')[1]

    try {
        // Verificar el token
        const verificado = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        req.usuario = verificado

        next()

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token inválido o expirado'
        })
    }
}

module.exports = verificarToken