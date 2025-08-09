const conexion = require('../config/conexion');

// Para agregar un nuevo estudiante
exports.guardar = (req, res) => {
    const nombre = req.body.nombre;
    const genero = req.body.genero;
    const foto = req.body.foto;
    
    conexion.query('INSERT INTO aprendiz SET ?', {
        nombre: nombre,
        genero: genero,
        foto: foto
    }, (error, resultado) => {
        if (error) {
            throw error;
        } else {
            res.redirect('/aprendiz/listar');
        }
    });
};

// Para listar todos los estudiantes 
exports.listar = (req, res) => {
    conexion.query('SELECT * FROM aprendiz', (error, resultado) => {
        if (error) {
            throw error;
        } else {
            res.render('listar', {aprendices: resultado});
        }
    });
};

// Display edit form with existing data
exports.editar = (req, res) => {
    const id = req.params.id;
    conexion.query('SELECT * FROM aprendiz WHERE id=?', [id], (error, resultado) => {
        if (error) {
            throw error;
        } else {
            res.render('editar', {aprendiz: resultado[0]});
        }
    });
};

// Update existing student record
exports.actualizar = (req, res) => {
    const id = req.body.id;
    const nombre = req.body.nombre;
    const genero = req.body.genero;
    const foto = req.body.foto;
    
    conexion.query('UPDATE aprendiz SET ? WHERE id = ?', 
        [{nombre: nombre, genero: genero, foto: foto}, id], 
        (error, resultado) => {
            if (error) {
                console.log(error);
            } else {
                res.redirect('/aprendiz/listar');
            }
        }
    );
};

// Delete student record
exports.borrar = (req, res) => {
    const id = req.params.id;
    conexion.query('DELETE FROM aprendiz WHERE id=?', [id], (error, resultado) => {
        if (error) {
            throw error;
        } else {
            res.redirect('/aprendiz/listar');
        }
    });
};