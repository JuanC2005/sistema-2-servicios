const express = require('express');
const cors = require('cors');
const crearHandler = require('./handlers/crear');
const listarHandler = require('./handlers/listar');
const estadoHandler = require('./handlers/estado');

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

app.post('/api/crear', crearHandler);
app.get('/api/listar', listarHandler);
app.put('/api/estado', estadoHandler);

app.listen(PORT, () => {
    console.log(`Servicio Pedidos corriendo en puerto ${PORT}`);
});
