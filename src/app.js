const express = require('express');
const path = require('path');
const app = express();

// =========================================================
// 1. CONFIGURACIÓN DE ARCHIVOS ESTÁTICOS
// =========================================================
app.use(express.static(path.join(__dirname, '../public')));


// =========================================================
// 2. CONFIGURACIÓN DEL MOTOR DE VISTAS (EJS)
// =========================================================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));


// =========================================================
// 3. RUTAS (PÁGINAS)
// =========================================================

// Página de Inicio (Catálogo)
app.get('/', (req, res) => {
    console.log('👀 Visitando página de Inicio');
    res.render('pages/inicio');
});

// Página de Login
app.get('/login', (req, res) => {
    console.log('🔐 Visitando página de Login');
    res.render('pages/login');
});

// Página de Registro
app.get('/register', (req, res) => {
    console.log('📝 Visitando página de Registro');
    res.render('pages/register');
});

// Página del Carrito
app.get('/cart', (req, res) => {
    console.log('🛒 Visitando página del Carrito');
    res.render('pages/cart');
});

// Página de Pago (Checkout)
app.get('/checkout', (req, res) => {
    console.log('💳 Visitando página de Checkout');
    res.render('pages/checkout');
});


// =========================================================
// 4. INICIAR SERVIDOR
// =========================================================
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});