require('dotenv').config();
const mongoose = require('mongoose');

// --- INTENTAMOS CARGAR EL MODELO ---
// Si tu archivo de modelo se llama diferente, ajusta esta línea.
// Por defecto buscamos en './models/Product'
let Product;
try {
    Product = require('./models/Product');
} catch (error) {
    console.error('❌ ERROR: No encuentro el archivo del modelo Product.js en src/models/');
    console.error('   Asegúrate de que existe la carpeta "src/models" y el archivo "Product.js"');
    process.exit(1);
}

// --- DATOS A INSERTAR ---
const productosParaInsertar = [
    { name: "Camiseta Básica", price: 29.90, category: "hombre", image: "/imagenes/productos/camiseta.jpg", description: "Algodón 100%", featured: true },
    { name: "Cargador Rápido", price: 49.90, category: "equipo", image: "/imagenes/productos/cargador.jpg", description: "Carga rápida", featured: true },
    { name: "Casaca Urbana", price: 120.00, category: "hombre", image: "/imagenes/productos/casaca.jpg", description: "Invierno", featured: true },
    { name: "PC Gamer", price: 3500.00, category: "equipo", image: "/imagenes/productos/computadora.jpg", description: "Potencia total", featured: false },
    { name: "Falda Roja", price: 65.00, category: "mujer", image: "/imagenes/productos/falda.jpg", description: "Moda mujer", featured: false },
    { name: "iPhone 15", price: 4500.00, category: "equipo", image: "/imagenes/productos/iphone15.jpg", description: "Apple", featured: true }
];

// --- CONEXIÓN DIRECTA Y EJECUCIÓN ---
const runSeed = async () => {
    try {
        // 1. URL de conexión (Intenta leer del .env, si no usa localhost por defecto)
        const dbURL = process.env.MONGO_URI || 'mongodb://localhost:27017/plazamoda';
        
        console.log(`🔌 Conectando a: ${dbURL}...`);
        
        // Conexión sin opciones obsoletas (Mongoose 6+)
        await mongoose.connect(dbURL);
        console.log('✅ ¡Conectado a MongoDB!');

        // 2. Limpieza
        console.log('🧹 Borrando productos antiguos...');
        await Product.deleteMany({});

        // 3. Inserción
        console.log('📦 Insertando productos...');
        await Product.insertMany(productosParaInsertar);

        console.log('🎉 ¡ÉXITO! Se insertaron 6 productos en la base de datos.');
        console.log('   Ve a MongoDB Compass y dale al botón "Refresh" 🔄');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ ERROR GRAVE:', error.message);
        process.exit(1);
    }
};

runSeed();