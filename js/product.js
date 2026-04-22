// Product Detail Page Logic

let currentProduct = null;
let selectedSize = null;
let selectedColor = null;

document.addEventListener('DOMContentLoaded', () => {
    initProductPage();
});

function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        window.location.href = 'shop.html';
        return;
    }

    currentProduct = window.SportData.getProductById(productId);

    if (!currentProduct) {
        document.getElementById('product-container').innerHTML = `
            <div style="text-align:center; padding: 50px;">
                <h2 style="margin-bottom:20px;">Product Not Found</h2>
                <a href="shop.html" class="btn btn-primary">Back to Shop</a>
            </div>
        `;
        return;
    }

    // Set defaults
    selectedSize = currentProduct.sizes[0];
    selectedColor = currentProduct.colors[0];

    renderProductDetails();
    renderSimilarProducts();
}

function renderProductDetails() {
    const container = document.getElementById('product-container');
    const price = currentProduct.salePrice || currentProduct.price;
    const hasSale = currentProduct.salePrice !== null;
    const isWishlisted = wishlist.includes(currentProduct.id);

    // Create Color Options HTML
    const colorOptions = currentProduct.colors.map(color => {
        // Map color name to hex for dot display
        let hex = '#fff';
        const colorLower = color.toLowerCase();
        if(colorLower.includes('black')) hex = '#222';
        else if(colorLower.includes('white')) hex = '#fff';
        else if(colorLower.includes('red')) hex = '#FF3366';
        else if(colorLower.includes('blue')) hex = '#0066FF';
        else if(colorLower.includes('green') || colorLower.includes('neon')) hex = '#00FF88';
        else if(colorLower.includes('grey') || colorLower.includes('silver')) hex = '#9BA1A6';
        else if(colorLower.includes('navy')) hex = '#0A1B3F';
        else if(colorLower.includes('gold')) hex = '#FFD700';
        else if(colorLower.includes('purple')) hex = '#9C27B0';
        else if(colorLower.includes('teal')) hex = '#009688';
        else if(colorLower.includes('olive')) hex = '#556B2F';

        const isActive = color === selectedColor ? 'active' : '';
        return `<div class="color-dot ${isActive}" style="background-color: ${hex};" title="${color}" onclick="selectColor('${color}')"></div>`;
    }).join('');

    // Create Size Options HTML
    const sizeOptions = currentProduct.sizes.map(size => {
        const isActive = size === selectedSize ? 'active' : '';
        return `<button class="option-btn ${isActive}" onclick="selectSize('${size}')">${size}</button>`;
    }).join('');

    container.innerHTML = `
        <div class="product-grid">
            <!-- Left: Gallery -->
            <div class="product-gallery animate-slide-right">
                ${currentProduct.isNew ? '<span class="badge badge-new" style="position:absolute; top:20px; left:20px; z-index:10;">New</span>' : ''}
                ${hasSale ? '<span class="badge badge-sale" style="position:absolute; top:20px; left:20px; z-index:10;">Sale</span>' : ''}
                
                <div class="main-image-container">
                    <img src="${currentProduct.image}" alt="${currentProduct.name}" class="main-image" onerror="this.src='https://placehold.co/600x600/12121A/FFFFFF?text=SportZone'">
                </div>
                <div class="thumbnail-list">
                    <div class="thumbnail active"><img src="${currentProduct.image}" alt="Thumb" onerror="this.src='https://placehold.co/100x100/12121A/FFFFFF?text=SZ'"></div>
                    <!-- Mock thumbnails -->
                    <div class="thumbnail"><img src="${currentProduct.image}" alt="Thumb" style="filter:grayscale(1)" onerror="this.src='https://placehold.co/100x100/1A1A24/FFFFFF?text=SZ'"></div>
                    <div class="thumbnail"><img src="${currentProduct.image}" alt="Thumb" style="filter:sepia(1)" onerror="this.src='https://placehold.co/100x100/222233/FFFFFF?text=SZ'"></div>
                </div>
            </div>

            <!-- Right: Info -->
            <div class="product-info-wrapper animate-slide-left">
                <div class="breadcrumb">
                    <a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <a href="shop.html?category=${currentProduct.category}" style="text-transform:capitalize;">${currentProduct.category}</a> / ${currentProduct.name}
                </div>
                
                <h1 class="pd-title">${currentProduct.name}</h1>
                
                <div class="pd-rating">
                    <div>
                        ${getStarsHTML(currentProduct.rating)}
                    </div>
                    <span>${currentProduct.rating} (${currentProduct.reviews} reviews)</span>
                </div>

                <div class="pd-price">
                    $${price.toFixed(2)}
                    ${hasSale ? `<span class="old-price">$${currentProduct.price.toFixed(2)}</span>` : ''}
                </div>

                <p class="pd-description">${currentProduct.description}</p>

                <div class="option-group">
                    <div class="option-title"><span>Color: <span id="selected-color-text" style="color:var(--text-secondary); font-weight:400;">${selectedColor}</span></span></div>
                    <div class="options-list" id="color-options">
                        ${colorOptions}
                    </div>
                </div>

                <div class="option-group">
                    <div class="option-title">
                        <span>Size: <span id="selected-size-text" style="color:var(--text-secondary); font-weight:400;">${selectedSize}</span></span>
                        <a href="#" style="font-size:0.9rem; color:var(--primary-color); font-weight:400;">Size Guide</a>
                    </div>
                    <div class="options-list" id="size-options">
                        ${sizeOptions}
                    </div>
                </div>

                <div class="action-row">
                    <div class="qty-selector">
                        <button onclick="changeQty(-1)"><i class="fas fa-minus"></i></button>
                        <input type="text" id="pd-qty" value="1" readonly>
                        <button onclick="changeQty(1)"><i class="fas fa-plus"></i></button>
                    </div>
                    <button class="btn btn-primary btn-add" onclick="handleAddToCart()">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-wishlist ${isWishlisted ? 'active' : ''}" onclick="handleWishlistToggle(this)">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>

                <div class="features-grid">
                    <div class="feature-item"><i class="fas fa-truck-fast"></i> Free shipping over $100</div>
                    <div class="feature-item"><i class="fas fa-rotate-left"></i> 30-day free returns</div>
                    <div class="feature-item"><i class="fas fa-shield-halved"></i> 1 year warranty</div>
                    <div class="feature-item"><i class="fas fa-headset"></i> 24/7 Support</div>
                </div>
            </div>
        </div>
    `;
}

function selectSize(size) {
    selectedSize = size;
    document.getElementById('selected-size-text').textContent = size;
    // Update active class
    const btns = document.getElementById('size-options').querySelectorAll('.option-btn');
    btns.forEach(btn => {
        if (btn.textContent === size) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

function selectColor(color) {
    selectedColor = color;
    document.getElementById('selected-color-text').textContent = color;
    // Update active class
    const dots = document.getElementById('color-options').querySelectorAll('.color-dot');
    dots.forEach(dot => {
        if (dot.title === color) dot.classList.add('active');
        else dot.classList.remove('active');
    });
}

function changeQty(delta) {
    const input = document.getElementById('pd-qty');
    let val = parseInt(input.value) + delta;
    if (val < 1) val = 1;
    if (val > 10) val = 10;
    input.value = val;
}

function handleAddToCart() {
    const qty = parseInt(document.getElementById('pd-qty').value);
    addToCart(currentProduct.id, qty, selectedSize, selectedColor);
}

function handleWishlistToggle(btnElement) {
    toggleWishlist(currentProduct.id, btnElement);
}

function getStarsHTML(rating) {
    let html = '';
    for(let i=1; i<=5; i++) {
        if (rating >= i) html += '<i class="fas fa-star"></i>';
        else if (rating >= i - 0.5) html += '<i class="fas fa-star-half-alt"></i>';
        else html += '<i class="far fa-star"></i>';
    }
    return html;
}

function renderSimilarProducts() {
    const container = document.getElementById('similar-products');
    // Get products in same category, exclude current
    let similar = window.SportData.getProductsByCategory(currentProduct.category)
                    .filter(p => p.id !== currentProduct.id)
                    .slice(0, 4);
    
    // If not enough, pad with others
    if (similar.length < 4) {
        const others = window.SportData.products
                        .filter(p => p.category !== currentProduct.category && p.id !== currentProduct.id)
                        .slice(0, 4 - similar.length);
        similar = [...similar, ...others];
    }

    container.innerHTML = similar.map(p => window.createProductCard(p)).join('');
}
