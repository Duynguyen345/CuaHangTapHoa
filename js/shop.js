// Shop Page Logic

document.addEventListener('DOMContentLoaded', () => {
    initShop();
});

let currentProducts = [];

function initShop() {
    // 1. Check URL parameters for initial category
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    
    if (categoryParam) {
        const radio = document.querySelector(`input[name="category"][value="${categoryParam}"]`);
        if (radio) radio.checked = true;
    }

    // 2. Initial Render
    filterAndRenderProducts();

    // 3. Attach Event Listeners to Filters
    document.querySelectorAll('input[name="category"]').forEach(el => {
        el.addEventListener('change', filterAndRenderProducts);
    });

    document.querySelectorAll('input[name="price"]').forEach(el => {
        el.addEventListener('change', filterAndRenderProducts);
    });

    document.getElementById('filter-sale').addEventListener('change', filterAndRenderProducts);
    document.getElementById('filter-new').addEventListener('change', filterAndRenderProducts);
    
    document.getElementById('sort-select').addEventListener('change', () => {
        sortProducts();
        renderShopProducts();
    });
}

function filterAndRenderProducts() {
    // Get filter values
    const category = document.querySelector('input[name="category"]:checked').value;
    const priceRange = document.querySelector('input[name="price"]:checked').value;
    const onSale = document.getElementById('filter-sale').checked;
    const isNew = document.getElementById('filter-new').checked;

    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search') ? urlParams.get('search').toLowerCase() : '';

    // Filter array
    currentProducts = window.SportData.products.filter(p => {
        // Search
        if (searchQuery) {
            const matchName = p.name.toLowerCase().includes(searchQuery);
            const matchCategory = p.category.toLowerCase().includes(searchQuery);
            if (!matchName && !matchCategory) return false;
        }

        // Category
        if (category !== 'all' && p.category !== category) return false;

        // Price
        const price = p.salePrice || p.price;
        if (priceRange === 'under50' && price >= 50) return false;
        if (priceRange === '50to100' && (price < 50 || price > 100)) return false;
        if (priceRange === 'over100' && price <= 100) return false;

        // Special
        if (onSale && !p.salePrice) return false;
        if (isNew && !p.isNew) return false;

        return true;
    });

    sortProducts();
    renderShopProducts();
}

function sortProducts() {
    const sortValue = document.getElementById('sort-select').value;

    currentProducts.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;

        if (sortValue === 'price-low') return priceA - priceB;
        if (sortValue === 'price-high') return priceB - priceA;
        if (sortValue === 'rating') return b.rating - a.rating;
        
        // default 'featured' - sort by rating and reviews combination
        return (b.rating * b.reviews) - (a.rating * a.reviews);
    });
}

function renderShopProducts() {
    const container = document.getElementById('shop-products');
    const countEl = document.getElementById('results-count');
    
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');

    if (searchQuery) {
        countEl.textContent = `Found ${currentProducts.length} results for "${searchQuery}"`;
    } else {
        countEl.textContent = `Showing ${currentProducts.length} products`;
    }
    
    container.innerHTML = '';

    if (currentProducts.length === 0) {
        container.innerHTML = `
            <div class="no-results animate-fade-in">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-secondary); margin-bottom: 20px;"></i>
                <h3 style="margin-bottom: 10px;">No products found</h3>
                <p>Try adjusting your filters or search query.</p>
                <button class="btn btn-outline" style="margin-top: 20px;" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    container.innerHTML = currentProducts.map(p => window.createProductCard(p)).join('');
    
    // Re-init scroll reveals
    if (typeof setupScrollAnimations === 'function') {
        setupScrollAnimations();
    }
}

function resetFilters() {
    document.querySelector('input[name="category"][value="all"]').checked = true;
    document.querySelector('input[name="price"][value="all"]').checked = true;
    document.getElementById('filter-sale').checked = false;
    document.getElementById('filter-new').checked = false;
    document.getElementById('sort-select').value = 'featured';
    filterAndRenderProducts();
}
