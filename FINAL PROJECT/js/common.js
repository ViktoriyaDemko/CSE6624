'use strict';

// 1. CART
// One item looks like: { id: 'latte', name: 'Latte', price: 1200, quantity: 2 }
let cart = loadCart();

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem('laCremeCart'));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];   // the saved text was broken
    }
}

function saveCart() {
    localStorage.setItem('laCremeCart', JSON.stringify(cart));
    updateCartCount();
}

function formatPrice(amount) {
    return `₸ ${amount.toLocaleString('en-US')}`;
}

function getTotalPrice() {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Number next to "Cart" in the menu
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(counter => counter.textContent = count);
}

function addToCart(id, name, price) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }

    saveCart();

    const message = document.getElementById('cartMessage');
    if (message) {
        message.textContent = `${name} added to your cart!`;
        setTimeout(() => message.textContent = '', 2500);
    }
}

function setupAddButtons() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const { id, name, price } = button.dataset;
            addToCart(id, name, Number(price));
        });
    });
}

// 2. SEARCH AND FILTER
let currentCategory = 'all';

function filterProducts() {
    // data-name has no spaces, so keep only letters in the search text
    const searchText = document.getElementById('searchBox').value.toLowerCase().replace(/[^a-z]/g, '');
    let visibleCount = 0;

    document.querySelectorAll('.product-item').forEach(product => {
        const { category, name } = product.dataset;
        const matches = (currentCategory === 'all' || category === currentCategory)
            && name.includes(searchText);

        product.hidden = !matches;
        if (matches) visibleCount++;
    });

    document.getElementById('emptyMessage').hidden = visibleCount > 0;
}

function setupCatalog() {
    const searchBox = document.getElementById('searchBox');
    if (!searchBox) return;   // this page has no menu

    searchBox.addEventListener('input', filterProducts);

    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(clicked => {
        clicked.addEventListener('click', () => {
            currentCategory = clicked.dataset.filter;

            buttons.forEach(button => {
                button.classList.toggle('active', button === clicked);
                button.setAttribute('aria-pressed', button === clicked);
            });

            filterProducts();
        });
    });
}

updateCartCount();   // runs on every page