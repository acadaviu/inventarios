const mongoose = require('mongoose');

const getConnection = async () => {
    try {
        const url = 'mongodb+srv://user:aguacatote1@cluster0.kel7vrr.mongodb.net/inventory?retryWrites=true&w=majority&appName=Cluster0';

        await mongoose.connect(url);
        console.log('Conexion exitosa');
    } catch (error) {
        console.log(error);
        throw new Error('Error al iniciar la base de datos', error);
    }
}
module.exports = {
    getConnection,
}