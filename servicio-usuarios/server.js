const express = require('express');
const cors = require('cors');
const registerHandler = require('./handlers/register');
const loginHandler = require('./handlers/login');
const perfilHandler = require('./handlers/perfil');
const auth = require('./middleware/auth');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/register', registerHandler);
app.post('/api/login', loginHandler);
app.get('/api/perfil', perfilHandler);

app.listen(PORT, () => {
    console.log(`Servicio Usuarios corriendo en puerto ${PORT}`);
});
