// Wishlist Page Logic

document.addEventListener('DOMContentLoaded', () => {
    renderWishlist();
});

function renderWishlist() {
    const container = document.getElementById('wishlist-products');
    
    if (wishlist.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 80px 0; grid-column: 1 / -1;">
                <i class="far fa-heart" style="font-size: 4rem; color: var(--text-secondary); margin-bottom: 20px;"></i>
                <h2 style="margin-bottom: 15px;">Your wishlist is empty</h2>
                <p style="color: var(--text-secondary); margin-bottom: 30px;">Save items you love to view them later.</p>
                <a href="shop.html" class="btn btn-primary">Discover Products</a>
            </div>
        `;
        return;
    }

    // Map IDs to products
    const products = wishlist.map(id => window.SportData.getProductById(id)).filter(p => p !== undefined);

    container.innerHTML = products.map(p => window.createProductCard(p)).join('');
    
    // Re-init scroll
    if (typeof setupScrollAnimations === 'function') {
        setupScrollAnimations();
    }
}
