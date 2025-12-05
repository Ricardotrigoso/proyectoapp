// =========================================================
// 1. BASE DE DATOS DE PRODUCTOS
// =========================================================
const products = [
    { id: 1, name: "Camiseta Básica", price: 29.90, category: "hombre", image: "/imagenes/productos/camiseta.jpg" },
    { id: 2, name: "Cargador Rápido", price: 49.90, category: "equipo", image: "/imagenes/productos/cargador.jpg" },
    { id: 3, name: "Casaca Urbana", price: 120.00, category: "hombre", image: "/imagenes/productos/casaca.jpg" },
    { id: 4, name: "PC Gamer", price: 3500.00, category: "equipo", image: "/imagenes/productos/computadora.jpg" },
    { id: 5, name: "Falda Roja", price: 65.00, category: "mujer", image: "/imagenes/productos/falda.jpg" },
    { id: 6, name: "Gorra Clásica", price: 35.00, category: "hombre", image: "/imagenes/productos/gorra.jpg" },
    { id: 7, name: "iPhone 15", price: 4500.00, category: "equipo", image: "/imagenes/productos/iphone15.jpg" },
    { id: 8, name: "Jeans Modernos", price: 89.90, category: "mujer", image: "/imagenes/productos/jeans.jpg" },
    { id: 9, name: "Mochila Escolar", price: 55.00, category: "equipo", image: "/imagenes/productos/mochila.jpg" },
    { id: 10, name: "Reloj de Oro", price: 250.00, category: "hombre", image: "/imagenes/productos/Reloj.jpg" },
    { id: 11, name: "Zapatillas", price: 180.00, category: "equipo", image: "/imagenes/productos/zapatillas.jpg" }
];

// RECUPERAR DATOS DEL NAVEGADOR
let cart = JSON.parse(localStorage.getItem('myCart')) || [];
let currentUser = JSON.parse(localStorage.getItem('sessionUser')) || null;

// =========================================================
// 2. FUNCIONES GENERALES (Se ejecutan al cargar)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateUserHeader();

    // Si estamos en INICIO
    if (document.getElementById('product-grid')) renderProducts(products);
    
    // Si estamos en CARRITO
    if (document.getElementById('full-cart-list')) renderFullCartPage();

    // Si estamos en CHECKOUT (Total a pagar)
    if (document.getElementById('checkout-total-display')) calculateCheckoutTotal();
});

function updateCartCount() {
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = cart.length;
}

function saveCart() {
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCartCount();
}

// =========================================================
// 3. NAVEGACIÓN Y REDIRECCIONES
// =========================================================
// Esta función se llama desde los botones del header
function openAuthModal() {
    if (currentUser) {
        if(confirm("¿Cerrar sesión?")) {
            localStorage.removeItem('sessionUser');
            currentUser = null;
            window.location.reload();
        }
    } else {
        window.location.href = '/login'; // REDIRECCIÓN AL LOGIN
    }
}

function toggleCart() {
    window.location.href = '/cart'; // REDIRECCIÓN AL CARRITO
}

function updateUserHeader() {
    const userLabel = document.getElementById('user-label');
    if (userLabel) {
        userLabel.innerText = currentUser ? `Hola, ${currentUser.name}` : "Ingresar";
    }
}

// =========================================================
// 4. LÓGICA DE PRODUCTOS (Inicio)
// =========================================================
function renderProducts(lista) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = "";
    lista.forEach(prod => {
        grid.innerHTML += `
            <div class="card">
                <img src="${prod.image}" onerror="this.src='https://via.placeholder.com/150'">
                <h3>${prod.name}</h3>
                <p class="price">S/ ${prod.price.toFixed(2)}</p>
                <button class="add-btn" onclick="addToCart(${prod.id})">Agregar</button>
            </div>`;
    });
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    saveCart();
    alert("Agregado al carrito");
}

// =========================================================
// 5. LÓGICA DE PROCESAR COMPRA (La que fallaba)
// =========================================================
function startCheckout() {
    // 1. Validar si hay productos
    if (cart.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    // 2. Validar si está logueado
    if (!currentUser) {
        alert("Debes iniciar sesión para comprar.");
        window.location.href = '/login'; // Te manda al login
        return;
    }
    // 3. ¡IR A PAGAR! (Redirecciona a la ruta de app.js)
    window.location.href = '/checkout';
}

// =========================================================
// 6. LÓGICA DE PÁGINAS ESPECÍFICAS
// =========================================================

// --- PÁGINA LOGIN ---
function handleLoginPage(e) {
    e.preventDefault();
    const email = document.getElementById('pageEmail').value;
    // Simular login exitoso
    const user = { name: "Usuario", email: email };
    localStorage.setItem('sessionUser', JSON.stringify(user));
    alert("¡Bienvenido!");
    window.location.href = '/';
}

// --- PÁGINA REGISTRO ---
function handleRegisterPage(e) {
    e.preventDefault();
    alert("Registro exitoso. Ahora inicia sesión.");
    window.location.href = '/login';
}

// --- PÁGINA CARRITO (Renderizar lista) ---
function renderFullCartPage() {
    const list = document.getElementById('full-cart-list');
    const totalEl = document.getElementById('page-cart-total');
    if(!list) return;

    list.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        list.innerHTML += `
            <div style="border-bottom:1px solid #ddd; padding:10px; display:flex; justify-content:space-between;">
                <span>${item.name}</span>
                <span>S/ ${item.price.toFixed(2)} 
                    <button onclick="removeFromCart(${index})" style="color:red; margin-left:10px;">X</button>
                </span>
            </div>`;
    });
    totalEl.innerText = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    // Recargar la lista si estamos en la página del carrito
    if(document.getElementById('full-cart-list')) renderFullCartPage();
}

// --- PÁGINA CHECKOUT (Finalizar) ---
function calculateCheckoutTotal() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('checkout-total-display').innerText = total.toFixed(2); // Agrega este ID en tu checkout.ejs si falta
}

function handleCheckoutPage(e) {
    e.preventDefault();
    alert("¡Pago Procesado con Éxito! Gracias por tu compra.");
    localStorage.removeItem('myCart'); // Limpiar carrito
    window.location.href = '/'; // Volver al inicio
}