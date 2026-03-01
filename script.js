// Initial Data
let products = [
    {
        id: 1,
        name: "Neon Mechanical Keyboard",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Ultra-wide Monitor",
        price: 499.00,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Pro Gaming Mouse",
        price: 79.50,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Premium Noise-Canceling Headphones",
        price: 249.00,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const inventoryList = document.getElementById('inventory-list');
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.querySelector('.cart-count');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const addProductForm = document.getElementById('add-product-form');
const toastEl = document.getElementById('toast');

// Views
const btnShop = document.getElementById('btn-shop');
const btnAdmin = document.getElementById('btn-admin');
const viewShop = document.getElementById('view-shop');
const viewAdmin = document.getElementById('view-admin');

// Initialization
function init() {
    renderProducts();
    renderInventory();
    setupEventListeners();
}

function setupEventListeners() {
    // Navigation
    btnShop.addEventListener('click', () => switchView('shop'));
    btnAdmin.addEventListener('click', () => switchView('admin'));

    // Cart Modal
    cartIcon.addEventListener('click', () => cartModal.classList.add('open'));
    closeCartBtn.addEventListener('click', () => cartModal.classList.remove('open'));

    // Add Product Form
    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('p-name').value;
        const price = parseFloat(document.getElementById('p-price').value);
        const image = document.getElementById('p-image').value;

        const newProduct = {
            id: Date.now(),
            name,
            price,
            image
        };

        products.push(newProduct);
        renderProducts();
        renderInventory();
        addProductForm.reset();
        showToast('Product added successfully!');
    });
}

function switchView(view) {
    if (view === 'shop') {
        btnShop.classList.add('active');
        btnAdmin.classList.remove('active');
        viewShop.classList.add('active');
        viewAdmin.classList.remove('active');
    } else {
        btnAdmin.classList.add('active');
        btnShop.classList.remove('active');
        viewAdmin.classList.add('active');
        viewShop.classList.remove('active');
    }
}

// Render logic
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <div class="product-title">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn-primary" onclick="addToCart(${product.id})">
                    <ion-icon name="cart"></ion-icon> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function renderInventory() {
    if (products.length === 0) {
        inventoryList.innerHTML = '<p style="color: var(--text-muted)">Your inventory is empty.</p>';
        return;
    }
    
    inventoryList.innerHTML = products.map(product => `
        <div class="inventory-item">
            <div class="inventory-details">
                <img src="${product.image}" alt="${product.name}" class="inventory-img">
                <div>
                    <div><strong>${product.name}</strong></div>
                    <div style="color: var(--text-muted)">$${product.price.toFixed(2)}</div>
                </div>
            </div>
            <button class="btn-danger" onclick="deleteProduct(${product.id})">
                <ion-icon name="trash-outline"></ion-icon>
            </button>
        </div>
    `).join('');
}

// Actions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartUI();
        showToast(`${product.name} added to cart!`);
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    cartCount.innerText = cart.length;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color: var(--text-muted); margin-top: 2rem;">Your cart is empty.</p>';
        cartTotalPrice.innerText = '0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">
                <ion-icon name="trash"></ion-icon>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalPrice.innerText = total.toFixed(2);
}

function deleteProduct(productId) {
    products = products.filter(p => p.id !== productId);
    // Remove all instances of this product from cart
    cart = cart.filter(p => p.id !== productId);
    
    renderProducts();
    renderInventory();
    updateCartUI();
    showToast('Product deleted.');
}

function showToast(message) {
    toastEl.innerText = message;
    toastEl.classList.add('show');
    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

// Make functions available globally for inline handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.deleteProduct = deleteProduct;

// Run init
init();
