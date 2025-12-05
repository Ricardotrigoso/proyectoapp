const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Rutas Principales
router.get('/', productController.showHome);
router.get('/seed-products', productController.seedDatabase); // <-- Ruta mágica para actualizar productos
router.get('/product/:id', productController.showProduct);

// Rutas Carrito
router.get('/add-to-cart/:id', productController.addToCart);
router.get('/cart', productController.showCart);

// Rutas Pago (Checkout)
router.get('/checkout', productController.showCheckout);
router.post('/checkout', productController.processCheckout);

// Rutas Auth (Login/Registro)
router.get('/login', productController.showLogin);
router.post('/login', productController.loginUser);
router.get('/register', productController.showRegister); // Nueva
router.post('/register', productController.registerUser); // Nueva
router.get('/logout', productController.logout);

module.exports = router;