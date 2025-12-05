const Product = require('../models/Product');
const User = require('../models/User');

const productController = {
    showHome: async (req, res) => {
        try {
            let query = {};
            if (req.query.search) {
                query = { name: { $regex: req.query.search, $options: 'i' } };
            }
            const products = await Product.find(query);
            res.render('pages/index', { 
                title: 'PlazaModa - Tienda Oficial', 
                products: products,
                searchQuery: req.query.search || '' 
            });
        } catch (error) {
            res.status(500).send('Error en el servidor');
        }
    },

    showProduct: async (req, res) => {
        try {
            const product = await Product.findById(req.params.id);
            res.render('pages/detail', { product });
        } catch (error) { res.redirect('/'); }
    },

    // --- SEED: CARGA EXACTA SEGÚN TUS ARCHIVOS ---
    seedDatabase: async (req, res) => {
        const products = [
            // USANDO: computadora.jpg
            { name: "Laptop Gamer Pro", category: "Tecnología", price: 4500.00, isEcoFriendly: false, image: "/img/productos/computadora.jpg", description: "Potencia extrema con luces RGB." },
            { name: "PC de Escritorio", category: "Tecnología", price: 6000.00, isEcoFriendly: false, image: "/img/productos/computadora.jpg", description: "Setup completo listo para jugar." },
            
            // USANDO: zapatillas.jpg
            { name: "Zapatillas Urbanas", category: "Calzado", price: 280.00, isEcoFriendly: false, image: "/img/productos/zapatillas.jpg", description: "Comodidad clásica." },
            { name: "Zapatillas Running", category: "Calzado", price: 320.00, isEcoFriendly: false, image: "/img/productos/zapatillas.jpg", description: "Para correr largas distancias." },
            
            // USANDO: casaca.jpg
            { name: "Casaca Impermeable", category: "Ropa", price: 190.00, isEcoFriendly: false, image: "/img/productos/casaca.jpg", description: "Ideal para el invierno." },
            
            // USANDO: camiseta.jpg
            { name: "Camiseta Gris Básica", category: "Ropa", price: 45.00, isEcoFriendly: true, image: "/img/productos/camiseta.jpg", description: "Algodón 100% orgánico." },
            
            // USANDO: Reloj.jpg (¡OJO! Con mayúscula como en tu foto)
            { name: "Reloj de Lujo Dorado", category: "Accesorios", price: 450.00, isEcoFriendly: false, image: "/img/productos/Reloj.jpg", description: "Elegancia en tu muñeca." },
            
            // USANDO: jeans.jpg
            { name: "Jeans Clásicos", category: "Ropa", price: 120.00, isEcoFriendly: false, image: "/img/productos/jeans.jpg", description: "Denim resistente." },
            
            // USANDO: gorra.jpg
            { name: "Gorra de Paja", category: "Accesorios", price: 35.00, isEcoFriendly: true, image: "/img/productos/gorra.jpg", description: "Estilo natural para el sol." }
        ];

        try {
            await Product.deleteMany({});
            await Product.insertMany(products);
            res.send(`
                <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
                    <h1 style="color: green;">¡Base de Datos Actualizada!</h1>
                    <p>Se han conectado tus fotos de la carpeta <b>/img/productos</b></p>
                    <a href="/" style="background: #e11d48; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Ver Tienda</a>
                </div>
            `);
        } catch (error) {
            res.send("Error al actualizar: " + error.message);
        }
    },

    addToCart: async (req, res) => {
        try {
            const product = await Product.findById(req.params.id);
            if (!req.session.cart) req.session.cart = [];
            req.session.cart.push(product);
            res.redirect('back');
        } catch(e) { res.redirect('/'); }
    },
    
    showCart: (req, res) => {
        res.render('pages/cart', { title: 'Mi Carrito' });
    },

    showLogin: (req, res) => { res.render('pages/login', { title: 'Iniciar Sesión' }); },
    showRegister: (req, res) => { res.render('pages/register', { title: 'Crear Cuenta' }); },

    registerUser: async (req, res) => {
        const { name, email, password } = req.body;
        if (!name || !email || !password) return res.send("Faltan datos <a href='/register'>Volver</a>");
        try {
            await User.create({ name, email, password });
            res.redirect('/login');
        } catch (error) { res.send("El correo ya existe <a href='/register'>Volver</a>"); }
    },

    loginUser: async (req, res) => {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (user) {
            req.session.user = user;
            res.redirect('/');
        } else {
            res.send("Credenciales incorrectas <a href='/login'>Volver</a>");
        }
    },

    logout: (req, res) => {
        req.session.destroy();
        res.redirect('/');
    },

    showCheckout: (req, res) => {
        if (!req.session.cart || req.session.cart.length === 0) return res.redirect('/');
        res.render('pages/checkout', { title: 'Finalizar Compra' });
    },

    processCheckout: (req, res) => {
        const { firstName, address, phone, cardNumber } = req.body;
        if(!firstName || !address || !phone || !cardNumber) return res.send("Faltan datos");
        req.session.cart = []; 
        res.render('pages/success', { title: '¡Compra Exitosa!' });
    }
};

module.exports = productController;