const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Conexión a tu base de datos local llamada 'mi-ecommerce'
        await mongoose.connect('mongodb://127.0.0.1:27017/mi-ecommerce');
        console.log('🌱 MongoDB Conectado Exitosamente');
    } catch (error) {
        console.error('❌ Error de conexión a MongoDB:', error);
        process.exit(1);
    }
};

module.exports = connectDB;