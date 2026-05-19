 const express = require('express');
const router = express.Router();

const mysql = require('mysql2');


const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'translogistica'
});


router.get('/', (req, res) => {
    res.send("bienvenidos a la interfaz de usuarios");
});


router.get('/consultar', (req, res) => {

    conexion.query(
        "SELECT * FROM usuarios",

        (err, resultados) => {

            res.json(resultados);

        }
    );

});


router.post('/insertar', (req, res)=>{

    const nombre = req.body.nombre;
    const correo = req.body.correo;

    conexion.query(
        "INSERT INTO usuarios(nombre, correo) VALUES (?, ?)",
        [nombre, correo]
    );

    res.send("usuario insertado");

});


router.put('/update/:id', (req, res) => {

    const id = req.params.id;

    const nombre = req.body.nombre;
    const correo = req.body.correo;

    conexion.query(
        "UPDATE usuarios SET nombre=?, correo=? WHERE id=?",
        [nombre, correo, id],

        (err, resultado) => {

            if(err){
                return res.send(err);
            }

            if(resultado.affectedRows == 0){
                return res.send("usuario no encontrado");
            }

            res.send("usuario actualizado");
        }
    );

});

router.delete('/delete/:id', (req, res) => {

    const id = req.params.id;

    conexion.query(
        "DELETE FROM usuarios WHERE id=?",
        [id],

        (err, resultado) => {

            if(err){
                return res.send(err);
            }

            if(resultado.affectedRows == 0){
                return res.send("usuario no encontrado");
            }

            res.send("usuario eliminado");
        }
    );

});

module.exports = router;