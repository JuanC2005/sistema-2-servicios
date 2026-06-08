const db = require('../db');

module.exports = async (req, res) => {
    try {
        const { usuario_id } = req.query;

        if (!usuario_id) {
            return res.status(400).json({ error: 'usuario_id es requerido' });
        }

        const [pedidos] = await db.query(
            'SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY created_at DESC',
            [usuario_id]
        );

        res.json({ pedidos });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};
