const { Router } = require('express');
const Marca = require('../models/Marca');
const { validationResult, check } = require('express-validator');

const router = Router();

router.post('/', [
    check('nombre', 'El nombre es obligatorio').not().isEmpty(),
    check('estado', 'El estado es obligatorio').isIn([ 'Activo', 'Inactivo' ]),
], async function(req, res) {
    
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() }); 
        }

        let marca = new Marca();
        marca.nombre = req.body.nombre;
        marca.estado = req.body.estado;
        marca.fechaCreacion = new Date();
        marca.fechaActualizacion = new Date();

        await marca.save();
        res.status(201).json(marca);

    } catch (error){
        console.log(error);
        res.status(500).json('Error del servidor')
    }

});

router.get('/', async function(req, res) {
    try {
        const marca = await Marca.find();  
        res.send(marca);

    } catch (error) {
        console.log(error);
        res.status(500).send('Error del servidor')
    }
});


router.put('/:marcaId', [
    check('nombre', 'El nombre es obligatorio').not().isEmpty(),
    check('estado', 'El estado es obligatorio').isIn([ 'Activo', 'Inactivo' ]),
], async function(req, res) {
    
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });  
        }

        let marca = await Marca.findById(req.params.marcaId);
        if (!marca) {
            return res.status(400).send('No existe marca');
        }
        
        marca.nombre = req.body.nombre;
        marca.estado = req.body.estado;
        marca.fechaActualizacion = new Date();

        marca = await marca.save();
        res.send(marca)

    } catch (error){
        console.log(error);
        res.status(500).send('Error')
    }

});
module.exports = router;