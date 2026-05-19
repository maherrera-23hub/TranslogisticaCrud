const express = require('express');
const router = express.Router();

// "Base de datos"
let pedidos = {
    1: { nombre: " ", ubicacion: "Centro", estado: "En bodega" },
    2: { nombre: " ", ubicacion: "En ruta a Santa Rosa de Cabal", estado: "En camino" },
    3: { nombre: " ", ubicacion: "Centro", estado: "En bodega" },
    4: { nombre: " ", ubicacion: "Santa Rosa de Cabal", estado: "Entregado" },
};

// GET → CONSULTAR
router.get('/:id', (req, res) => {
    const id = req.params.id;

    if (pedidos[id]) {
        res.json({ ok: true, pedido: pedidos[id] });
    } else {
        res.json({ ok: false, mensaje: "Pedido no encontrado" });
    }
});

// POST → ACTUALIZAR
router.post('/', (req, res) => {
    const { id, nombre, ubicacion, estado } = req.body;

    if (!id || !ubicacion || !estado) {
        return res.json({ ok: false, mensaje: "Faltan datos" });
    }

    pedidos[id] = {
        nombre: nombre || "cliente desconocido",
        ubicacion,
        estado
    };

    res.json({
        ok: true,
        mensaje: `Pedido ${id} actualizado`,
        pedido: pedidos[id]
    });
});


// NUEVA RUTA POST 
router.post('/saludo', (req, res) => {

    const { nombre } = req.body;

    if (!nombre) {
        return res.json({
            ok: false,
            mensaje: "Debe enviar un nombre"
        });
    }

    res.json({
        ok: true,
        mensaje:`Hola ${nombre}`
    });
    
    if (!pedidos[id]) {
        return res.json({
            ok: false,
            mensaje: "Pedido no encontrado"
        });
    }

    res.json({
        ok: true,
        pedido: pedidos[id]
    });
});

module.exports = router;