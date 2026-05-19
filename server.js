 const express = require('express');
const cors = require('cors');

const pedidoRoutes = require('./Rutas/pedido');
const usuarioRoutes = require('./Rutas/usuarios');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Servidor Translogistica Activo");
});

app.use('/pedido', pedidoRoutes);
app.use('/usuario', usuarioRoutes);

app.use((req, res) => {
    res.status(404).send("Ruta no encontrada");
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});