'use strict';
// cart, saveCart(), formatPrice() and getTotalPrice() come from common.js

function showCart() {
    const cartItems = document.getElementById('cartItems');
    document.getElementById('cartTotal').textContent = formatPrice(getTotalPrice());
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty. Visit the menu to add something.</p>';
        return;
    }
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-row">
            <div>
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)} each · ${formatPrice(item.price * item.quantity)}</p>
            </div>
            <div class="cart-controls">
                <button type="button" class="qty-btn" data-action="minus" data-id="${item.id}" aria-label="Decrease quantity 
                of ${item.name}">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button type="button" class="qty-btn" data-action="plus" data-id="${item.id}" aria-label="Increase quantity of 
                ${item.name}">+</button>
                <button type="button" class="remove-item" data-action="remove" data-id="${item.id}" aria-label="Remove ${item.name} 
                from cart">Remove</button>
            </div>
        </div>`).join('');
    // the buttons are new, so give each one a click event
    cartItems.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => changeQuantity(button.dataset.id, button.dataset.action));
    });
}

// action is 'plus', 'minus' or 'remove'
function changeQuantity(id, action) {
    const item = cart.find(product => product.id === id);

    if (action === 'plus') item.quantity++;
    if (action === 'minus') item.quantity--;
    if (action === 'remove') item.quantity = 0;

    cart = cart.filter(product => product.quantity > 0);
    updatePage();
}

function clearCart() {
    cart = [];
    updatePage();
    document.getElementById('checkoutMessage').textContent = 'Cart cleared.';
}

// after every change: save, redraw, and hide the old QR code
function updatePage() {
    saveCart();
    showCart();
    hideQr();
}

function hideQr() {
    document.getElementById('qrSection').hidden = true;
}

function createOrderQr() {
    const message = document.getElementById('checkoutMessage');
    if (cart.length === 0) {
        message.textContent = 'Your cart is empty. Add products first.';
        hideQr();
        return;
    }
    if (typeof QRCode === 'undefined') {
        message.textContent = 'The QR library did not load. Check your internet and reload the page.';
        return;
    }
    const orderNumber = `LC${Date.now()}`;
    const total = getTotalPrice();
    // plain text inside the QR code
    const text = [
        `La Creme order ${orderNumber}`,
        ...cart.map(item => `${item.quantity} x ${item.name} (${item.price} KZT)`),
        `Total: ${total} KZT`
    ].join('\n');
    const qrBox = document.getElementById('orderQR');
    qrBox.innerHTML = '';
    try {
        new QRCode(qrBox, { text, width: 220, height: 220, correctLevel: QRCode.CorrectLevel.L });
    } catch (error) {
        message.textContent = 'This order is too big for one QR code. Please remove a few items.';
        hideQr();
        return;
    }
    document.getElementById('qrSection').hidden = false;
    document.getElementById('orderNumber').textContent = `Order: ${orderNumber}`;
    document.getElementById('qrTotal').textContent = `Total: ${formatPrice(total)}`;
    message.textContent = 'Your order QR code is ready. Show it to the cashier.';
}

if (document.getElementById('cartItems')) {
    showCart();
    document.getElementById('clearCart').addEventListener('click', clearCart);
    document.getElementById('checkoutButton').addEventListener('click', createOrderQr);
}
