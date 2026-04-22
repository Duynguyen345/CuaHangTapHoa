// Checkout Logic

document.addEventListener('DOMContentLoaded', () => {
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    renderCheckoutSummary();
    setupForm();
});

function selectPayment(element) {
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
}

function renderCheckoutSummary() {
    const container = document.getElementById('checkout-items');
    let subtotal = 0;
    
    container.innerHTML = '';

    cart.forEach(item => {
        const product = window.SportData.getProductById(item.id);
        if (!product) return;

        const price = product.salePrice || product.price;
        subtotal += price * item.quantity;

        container.innerHTML += `
            <div class="order-item">
                <img src="${product.image}" alt="" onerror="this.src='https://placehold.co/60x60/12121A/FFFFFF?text=SZ'">
                <div class="order-item-info">
                    <div class="order-item-title">${product.name}</div>
                    <div class="order-item-meta">Qty: ${item.quantity} | ${item.size}</div>
                </div>
                <div class="order-item-price">$${(price * item.quantity).toFixed(2)}</div>
            </div>
        `;
    });

    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 15.00;
    const total = subtotal + tax + shipping;

    document.getElementById('co-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('co-shipping').textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    document.getElementById('co-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('co-total').textContent = `$${total.toFixed(2)}`;
}

function setupForm() {
    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Mock processing
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        btn.disabled = true;

        setTimeout(() => {
            // Generate random order ID
            const orderId = 'SZ-' + Math.floor(100000 + Math.random() * 900000);
            document.getElementById('order-id').textContent = orderId;
            
            // Show success
            document.getElementById('success-modal').classList.add('active');
            
            // Clear cart
            localStorage.removeItem('sz_cart');
            cart = []; // empty global
        }, 1500);
    });
}
