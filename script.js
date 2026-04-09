// Product Data (Mock Database)
const products = [
    { id: 1, name: "Premium Red Hoodie", price: 89.99, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Classic White Tee", price: 35.00, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Urban Jacket", price: 120.00, img: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "Sport Sneakers", price: 150.00, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80" }
];

let cart = [];

// DOM Elements
const productList = document.getElementById('product-list');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total-price');

const userIcon = document.getElementById('user-icon');
const loginModal = document.getElementById('login-modal');
const closeModal = document.getElementById('close-modal');

// 1. Render Products
function renderProducts() {
    products.forEach(product => {
        const div = document.createElement('div');
        div.classList.add('product-card');
        div.innerHTML = `
            <img src="${product.img}" alt="${product.name}" class="product-img">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="btn-primary" onclick="addToCart(${product.id})" style="padding: 10px 20px; font-size: 0.8rem;">Add to Cart</button>
        `;
        productList.appendChild(div);
    });
}

// 2. Cart Logic
window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
    
    // Auto open cart for UX
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
}

function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p style="color: var(--primary-red);">$${item.price.toFixed(2)}</p>
            </div>
            <i class="fas fa-trash" style="cursor:pointer; color: var(--text-gray);" onclick="removeFromCart(${index})"></i>
        `;
        cartItemsContainer.appendChild(div);
    });
    
    cartCount.innerText = cart.length;
    totalPriceEl.innerText = total.toFixed(2);
}

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCart();
}

// 3. UI Interactions (Modals & Sidebar)
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
});

closeCart.addEventListener('click', closeAllModals);
overlay.addEventListener('click', closeAllModals);

userIcon.addEventListener('click', () => {
    loginModal.classList.add('active');
    overlay.classList.add('active');
});

closeModal.addEventListener('click', closeAllModals);

function closeAllModals() {
    cartSidebar.classList.remove('open');
    loginModal.classList.remove('active');
    overlay.classList.remove('active');
}

// Initialize
renderProducts();
