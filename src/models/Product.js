const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    id: Number, // Mantenemos tu ID numérico para compatibilidad
    name: String,
    price: Number,
    category: String,
    image: String
});

module.exports = mongoose.model('Product', productSchema);