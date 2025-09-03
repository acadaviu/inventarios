const { Router } = require('express');
const Inventario = require('../models/Inventario');
const { validationResult, check } = require('express-validator');

const router = Router();

router.post('/', [
    check('serial', 'Serial Invalido').not().isEmpty(),
    check('modelo', 'Modelo Invalido').not().isEmpty(),
    check('descripcion', 'Descripcion Invalida').not().isEmpty(),
    check('color', ' Color Invalido').not().isEmpty(),
    check('foto', 'Foto Invalida').not().isEmpty(),
    check('fechaCompra', ' Fecha Compra Invalida').not().isEmpty(),
    check('precio', 'Precio Invalido').not().isEmpty(),
    check('usuario', 'Usuario Invalido').not().isEmpty(),
    check('marca', 'Marca Invalida').not().isEmpty(),
    check('estadoEquipo', 'EstadoEquipo Invalido').not().isEmpty(),
    check('tipoEquipo', 'Tipo Equipo Invalido').not().isEmpty(),
], async function(req, res) {
    
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() });  
        }

        const existInventoryForSerie = await Inventario.findOne({ serial: req.body.serial });
        if (existInventoryForSerie) {
            return res.status(400).send('Serial!');
        }

        let inventario = new Inventario();
        inventario.serial = req.body.serial;
        inventario.modelo = req.body.modelo;
        inventario.descripcion = req.body.descripcion;
        inventario.color = req.body.color;
        inventario.foto = req.body.foto;
        inventario.fechaCompra = req.body.fechaCompra;
        inventario.precio = req.body.precio;
        inventario.usuario = req.body.usuario._id;
        inventario.marca = req.body.marca._id;
        inventario.estadoEquipo = req.body.estadoEquipo._id;
        inventario.tipoEquipo = req.body.tipoEquipo._id;
        inventario.fechaCreacion = new Date();
        inventario.fechaActualizacion = new Date();

        inventario = await inventario.save();
        res.send(inventario)

    } catch (error){
        console.log(error);
        res.status(500).send('message error')
    }

});

router.get('/', async function(req, res) {
    try {
        const inventories = await Inventario.find().populate([
            {
                path: 'usuario', select: 'nombre email estado'
            },

            {
                path: 'marca', select: 'nombre estado'
            },

            {
                path: 'estadoEquipo', select: 'nombre estado'
            },

            {
                path: 'tipoEquipo', select: 'nombre, estado'
            }
        ]); 
        res.send(inventories);

    } catch (error) {
        console.log(error);
        res.status(500).send('Error')
    }
});


router.put('/:inventarioId', [
    check('serial', 'Serial Invalido').not().isEmpty(),
    check('modelo', 'Modelo Invalido').not().isEmpty(),
    check('descripcion', 'Descripcion Invalida').not().isEmpty(),
    check('color', ' Color Invalido').not().isEmpty(),
    check('foto', 'Foto Invalida').not().isEmpty(),
    check('fechaCompra', ' Fecha Compra Invalida').not().isEmpty(),
    check('precio', 'Precio Invalido').not().isEmpty(),
    check('usuario', 'Usuario Invalido').not().isEmpty(),
    check('marca', 'Marca Invalida').not().isEmpty(),
    check('estadoEquipo', 'EstadoEquipo Invalido').not().isEmpty(),
    check('tipoEquipo', 'Tipo Equipo Invalido').not().isEmpty(),
], async function(req, res) {
    
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array() }); 
        }

        let inventario = await Inventario.findById(req.params.inventarioId);
        if (!inventario) {
            return res.status(400).send('No existe inventario');
        }

        const existInventoryForSerie = await Inventario.findOne({ serial: req.body.serial, _id: { $ne: inventario._id} });
        if (existInventoryForSerie) {
            return res.status(400).send('Serial!');
        }

        inventario.serial = req.body.serial;
        inventario.modelo = req.body.modelo;
        inventario.descripcion = req.body.descripcion;
        inventario.color = req.body.color;
        inventario.foto = req.body.foto;
        inventario.fechaCompra = req.body.fechaCompra;
        inventario.precio = req.body.precio;
        inventario.usuario = req.body.usuario._id;
        inventario.marca = req.body.marca._id;
        inventario.estadoEquipo = req.body.estadoEquipo._id;
        inventario.tipoEquipo = req.body.tipoEquipo._id;
        inventario.fechaActualizacion = new Date();

        inventario = await inventario.save();
        res.send(inventario)

    } catch (error){
        console.log(error);
        res.status(500).send('Error')
    }

});

router.get('/:inventarioId', async function(req, res){
    try {
        const inventario = await Inventario.findById(req.params.inventarioId);
        if(!inventario) {
            return res.status(404).send('No existe inventario');
        }
        res.send(inventario);
    } catch(error) {
        console.log(error);
        res.status(500).send('Error');
    }
});

module.exports = router;