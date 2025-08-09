const express = require('express');
const router = express.Router();
const Aprendiz = require('./controllers/Aprendiz');

// Display registration form
router.get('/', (req, res) => {
    res.render('insertar');
});

// Process new student registration
router.post('/aprendiz/guardar', Aprendiz.guardar);

// Display all students
router.get('/aprendiz/listar', Aprendiz.listar);

// Display edit form
router.get('/aprendiz/editar/:id', Aprendiz.editar);

// Process student update
router.post('/aprendiz/actualizar', Aprendiz.actualizar);

// Delete student record
router.get('/aprendiz/borrar/:id', Aprendiz.borrar);

// JSON data
router.get('/api', (req, res) => {
    const conexion = require('./config/conexion');
    conexion.query('SELECT * FROM aprendiz', (error, resultado) => {
        if (error) {
            throw error;
        } else {
            res.json(resultado);
        }
    });
});

module.exports = router;