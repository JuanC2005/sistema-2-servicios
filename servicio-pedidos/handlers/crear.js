const db = require('../db');
const axios = require('axios');

module.exports = async (req, res) => {
    try {
        const { usuario_id, descripcion, direccion } = req.body;

        if (!usuario_id || !descripcion || !direccion) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        try {
            await axios.get(`http://localhost:3001/api/perfil?id=${usuario_id}`);
        } catch (err) {
            return res.status(404).json({ error: 'Usuario no encontrado en el sistema' });
        }

        const [result] = await db.query(
            'INSERT INTO pedidos (usuario_id, descripcion, direccion) VALUES (?, ?, ?)',
            [usuario_id, descripcion, direccion]
        );

        res.status(201).json({
            message: 'Pedido creado exitosamente',
            pedido: {
                id: result.insertId,
                usuario_id,
                descripcion,
                direccion,
                estado: 'Pendiente'
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};
