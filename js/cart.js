// Cart Page Logic

document.addEventListener('DOMContentLoaded', () => {
    renderCartPage();
});

function renderCartPage() {
    const container = document.getElementById('cart-page-content');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; color: var(--text-secondary); margin-bottom: 20px;"></i>
                <h2 style="margin-bottom: 15px;">Your cart is empty</h2>
                <p style="color: var(--text-secondary); margin-bottom: 30px;">Looks like you haven't added anything to your cart yet.</p>
                <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        return;
    }

    let subtotal = 0;
    
    let tableHTML = `
        <div style="overflow-x: auto;">
            <table class="cart-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
    `;

    cart.forEach((item, index) => {
        const product = window.SportData.getProductById(item.id);
        if (!product) return;

        const price = product.salePrice || product.price;
        const total = price * item.quantity;
        subtotal += total;

        tableHTML += `
            <tr>
                <td>
                    <div class="cart-product">
                        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/100x100/12121A/FFFFFF?text=SZ'">
                        <div class="cart-product-info">
                            <a href="product.html?id=${product.id}"><h4>${product.name}</h4></a>
                            <p>Size: ${item.size} | Color: ${item.color}</p>
                        </div>
                    </div>
                </td>
                <td class="td-price">$${price.toFixed(2)}</td>
                <td class="td-qty">
                    <div class="qty-input">
                        <button onclick="updatePageQuantity(${index}, -1)"><i class="fas fa-minus"></i></button>
                        <span>${item.quantity}</span>
                        <button onclick="updatePageQuantity(${index}, 1)"><i class="fas fa-plus"></i></button>
                    </div>
                </td>
                <td class="td-total" style="font-weight:700; color:var(--secondary-color);">$${total.toFixed(2)}</td>
                <td>
                    <button class="btn-remove" onclick="removePageItem(${index})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });

    tableHTML += `</tbody></table></div>`;

    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 15.00;
    const finalTotal = subtotal + tax + shipping;

    const summaryHTML = `
        <div class="cart-summary">
            <h3 style="margin-bottom: var(--space-lg);">Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax (8%)</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-total">
                <span>Total</span>
                <span>$${finalTotal.toFixed(2)}</span>
            </div>
            <a href="checkout.html" class="btn btn-primary" style="width:100%; margin-top:var(--space-lg); padding: 15px;">Proceed to Checkout</a>
            <div style="margin-top:15px; text-align:center; color:var(--text-secondary); font-size:0.9rem;">
                <i class="fas fa-lock"></i> Secure Checkout
            </div>
        </div>
    `;

    container.innerHTML = tableHTML + summaryHTML;
}

function updatePageQuantity(index, delta) {
    updateQuantity(index, delta); // Call main.js function
    renderCartPage(); // Re-render this page
}

function removePageItem(index) {
    removeFromCart(index); // Call main.js function
    renderCartPage(); // Re-render this page
}
