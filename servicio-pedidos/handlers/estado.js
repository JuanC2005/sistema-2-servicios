const db = require('../db');

module.exports = async (req, res) => {
    try {
        const { id, estado } = req.body;

        if (!id || !estado) {
            return res.status(400).json({ error: 'id y estado son requeridos' });
        }

        const estadosValidos = ['Pendiente', 'Enviado', 'Recogido'];
        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({
                error: 'Estado inválido. Valores permitidos: Pendiente, Enviado, Recogido'
            });
        }

        const [result] = await db.query('UPDATE pedidos SET estado = ? WHERE id = ?', [estado, id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Pedido no encontrado' });
        }

        res.json({ message: 'Estado actualizado exitosamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};
