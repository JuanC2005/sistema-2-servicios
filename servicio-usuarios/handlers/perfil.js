const db = require('../db');

module.exports = async (req, res) => {
    try {
        const userId = req.query.id || req.user?.id;

        if (!userId) {
            return res.status(400).json({ error: 'ID de usuario requerido' });
        }

        const [users] = await db.query(
            'SELECT id, nombre, email, created_at FROM usuarios WHERE id = ?',
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json({ usuario: users[0] });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};
