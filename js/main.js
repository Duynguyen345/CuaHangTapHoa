// Main Shared Logic for SportZone

// State
let cart = JSON.parse(localStorage.getItem('sz_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('sz_wishlist')) || [];

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initCartSidebar();
    initSearch();
    updateCartCount();
    setupScrollAnimations();
});

// --- NAVBAR LOGIC ---
function initNavbar() {
    const header = document.querySelector('.header');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.add('scrolled'); // Always keep a bit of background for dark theme, or toggle
            // header.classList.remove('scrolled');
        }
    });

    // Mobile Menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

// --- CART LOGIC ---
function initCartSidebar() {
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartSidebar = document.getElementById('cart-sidebar');

    if (!cartBtn || !cartSidebar) return;

    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        renderCartItems();
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });

    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
}

// --- SEARCH LOGIC ---
function initSearch() {
    // Inject search overlay HTML
    const searchHTML = `
        <div class="search-overlay" id="search-overlay">
            <div class="search-container">
                <button class="close-search" id="close-search"><i class="fas fa-times"></i></button>
                <form id="search-form" class="search-form">
                    <input type="text" id="search-input" placeholder="Search for products..." autocomplete="off" required>
                    <button type="submit" class="search-submit"><i class="fas fa-search"></i></button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', searchHTML);

    const searchOverlay = document.getElementById('search-overlay');
    const closeSearch = document.getElementById('close-search');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');

    // Find search buttons in header
    const searchBtns = document.querySelectorAll('.header-actions .action-btn i.fa-search');
    searchBtns.forEach(icon => {
        const btn = icon.parentElement;
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            searchOverlay.classList.add('open');
            setTimeout(() => searchInput.focus(), 100);
        });
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('open');
    });

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.classList.remove('open');
        }
    });

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = \`shop.html?search=\${encodeURIComponent(query)}\`;
        }
    });
}

function addToCart(productId, quantity = 1, size = null, color = null) {
    const product = window.SportData.getProductById(productId);
    if (!product) return;

    // Check if item already exists with same size/color
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && 
        item.size === size && 
        item.color === color
    );

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({
            id: productId,
            quantity: quantity,
            size: size || product.sizes[0],
            color: color || product.colors[0]
        });
    }

    saveCart();
    updateCartCount();
    showToast('Added to Cart', `${product.name} has been added.`);
    
    // Optionally open cart
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    if (cartSidebar && !cartSidebar.classList.contains('open')) {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
        renderCartItems();
    } else if (cartSidebar) {
        renderCartItems();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCartItems();
}

function updateQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        saveCart();
        renderCartItems();
    }
}

function saveCart() {
    localStorage.setItem('sz_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const countElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countElements.forEach(el => {
        el.textContent = totalItems;
        // Animation effect
        el.classList.add('animate-pulse');
        setTimeout(() => el.classList.remove('animate-pulse'), 300);
    });
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (!container) return;

    container.innerHTML = '';
    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:var(--text-secondary); margin-top:20px;">Your cart is empty.</p>';
        if(subtotalEl) subtotalEl.textContent = '$0.00';
        return;
    }

    cart.forEach((item, index) => {
        const product = window.SportData.getProductById(item.id);
        if (!product) return;

        const price = product.salePrice || product.price;
        subtotal += price * item.quantity;

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item animate-fade-in';
        itemEl.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="cart-item-img">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${product.name}</h4>
                <div class="cart-item-variants">Size: ${item.size} | Color: ${item.color}</div>
                <div class="cart-item-price">$${price.toFixed(2)}</div>
                <div class="qty-control">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)"><i class="fas fa-plus"></i></button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
        `;
        container.appendChild(itemEl);
    });

    if(subtotalEl) {
        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    }
}

// --- WISHLIST LOGIC ---
function toggleWishlist(productId, btnElement = null) {
    const index = wishlist.indexOf(productId);
    const product = window.SportData.getProductById(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        if (btnElement) {
            btnElement.classList.remove('active');
            btnElement.innerHTML = '<i class="far fa-heart"></i>';
        }
        showToast('Removed', `${product.name} removed from wishlist.`, 'warning');
    } else {
        wishlist.push(productId);
        if (btnElement) {
            btnElement.classList.add('active');
            btnElement.innerHTML = '<i class="fas fa-heart"></i>';
        }
        showToast('Added to Wishlist', `${product.name} saved for later.`);
    }
    
    localStorage.setItem('sz_wishlist', JSON.stringify(wishlist));
    // Re-render if on wishlist page
    if (typeof renderWishlist === 'function') {
        renderWishlist();
    }
}

// --- UI UTILS ---
function createProductCard(product) {
    const price = product.salePrice || product.price;
    const hasSale = product.salePrice !== null;
    const isWishlisted = wishlist.includes(product.id);
    
    return `
        <div class="product-card scroll-reveal">
            ${product.isNew ? '<span class="badge badge-new">New</span>' : ''}
            ${hasSale ? '<span class="badge badge-sale">Sale</span>' : ''}
            
            <button class="action-btn wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${product.id}', this)">
                <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
            </button>
            
            <a href="product.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.src='https://placehold.co/400x400/12121A/FFFFFF?text=SportZone'">
            </a>
            
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <a href="product.html?id=${product.id}"><h3 class="product-title">${product.name}</h3></a>
                <div class="product-rating" style="color:var(--warning); font-size:0.9rem; margin-bottom:5px;">
                    <i class="fas fa-star"></i> ${product.rating} (${product.reviews})
                </div>
                
                <div class="product-price-row">
                    <div class="product-price ${hasSale ? 'has-sale' : ''}">
                        $${price.toFixed(2)}
                        ${hasSale ? `<span class="old-price">$${product.price.toFixed(2)}</span>` : ''}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart('${product.id}')" title="Add to Cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function showToast(title, message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    
    toast.innerHTML = `
        <i class="fas ${icon} fa-lg"></i>
        <div>
            <div style="font-weight:600; font-size:0.9rem;">${title}</div>
            <div style="font-size:0.8rem; color:var(--text-secondary);">${message}</div>
        </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3500);
}

function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}
