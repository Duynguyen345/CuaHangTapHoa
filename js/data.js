// Mock Product Data for SportZone

const products = [
    // SHOES
    {
        id: "s1",
        name: "Aero Glide Pro Running Shoes",
        category: "shoes",
        price: 129.99,
        salePrice: null,
        image: "assets/products/shoe1.webp",
        rating: 4.8,
        reviews: 124,
        isNew: true,
        colors: ["Black/Neon", "White/Blue"],
        sizes: ["7", "8", "9", "10", "11"],
        description: "Experience weightless running with the Aero Glide Pro. Featuring our revolutionary foam tech for maximum energy return."
    },
    {
        id: "s2",
        name: "Court Master Basketball Kicks",
        category: "shoes",
        price: 149.99,
        salePrice: 119.99,
        image: "assets/products/shoe2.webp",
        rating: 4.9,
        reviews: 89,
        isNew: false,
        colors: ["Red/Black", "White/Gold"],
        sizes: ["8", "9", "10", "11", "12"],
        description: "Dominate the court with unmatched ankle support and grip. The Court Master is designed for explosive movements."
    },
    {
        id: "s3",
        name: "Trail Blazer Hikers",
        category: "shoes",
        price: 109.99,
        salePrice: null,
        image: "assets/products/shoe3.webp",
        rating: 4.6,
        reviews: 56,
        isNew: false,
        colors: ["Olive/Orange"],
        sizes: ["8", "9", "10", "11"],
        description: "Waterproof, durable, and ready for any terrain. Your perfect companion for outdoor adventures."
    },
    {
        id: "s4",
        name: "Velocity Sprint Spikes",
        category: "shoes",
        price: 89.99,
        salePrice: null,
        image: "assets/products/shoe4.webp",
        rating: 4.7,
        reviews: 42,
        isNew: true,
        colors: ["Neon Green"],
        sizes: ["7", "8", "9", "10"],
        description: "Ultra-lightweight sprint spikes designed to shave seconds off your personal best."
    },

    // CLOTHING
    {
        id: "c1",
        name: "Pro-Fit Compression Tee",
        category: "clothing",
        price: 34.99,
        salePrice: null,
        image: "assets/products/cloth1.webp",
        rating: 4.5,
        reviews: 210,
        isNew: false,
        colors: ["Black", "Navy", "Grey"],
        sizes: ["S", "M", "L", "XL"],
        description: "Breathable compression wear that supports your muscles and wicks away sweat during intense workouts."
    },
    {
        id: "c2",
        name: "Aero Track Pants",
        category: "clothing",
        price: 54.99,
        salePrice: 44.99,
        image: "assets/products/cloth2.webp",
        rating: 4.7,
        reviews: 132,
        isNew: false,
        colors: ["Black", "Grey"],
        sizes: ["M", "L", "XL", "XXL"],
        description: "Lightweight, flexible track pants perfect for warmups or casual athletic wear."
    },
    {
        id: "c3",
        name: "Thermal Running Jacket",
        category: "clothing",
        price: 89.99,
        salePrice: null,
        image: "assets/products/cloth3.webp",
        rating: 4.8,
        reviews: 78,
        isNew: true,
        colors: ["Neon Yellow", "Black"],
        sizes: ["S", "M", "L", "XL"],
        description: "Stay warm and visible on your winter runs with this reflective, windproof jacket."
    },
    {
        id: "c4",
        name: "Elite Performance Shorts",
        category: "clothing",
        price: 29.99,
        salePrice: 24.99,
        image: "assets/products/cloth4.webp",
        rating: 4.6,
        reviews: 156,
        isNew: false,
        colors: ["Black", "Blue", "Red"],
        sizes: ["S", "M", "L", "XL"],
        description: "Four-way stretch shorts with built-in liner for maximum mobility and comfort."
    },

    // ACCESSORIES
    {
        id: "a1",
        name: "HydraMax Smart Bottle",
        category: "accessories",
        price: 39.99,
        salePrice: null,
        image: "assets/products/acc1.webp",
        rating: 4.4,
        reviews: 89,
        isNew: true,
        colors: ["Matte Black", "Silver"],
        sizes: ["32oz"],
        description: "Keeps drinks cold for 24 hours. Features a smart LED indicator to remind you to hydrate."
    },
    {
        id: "a2",
        name: "Pro Grip Weightlifting Gloves",
        category: "accessories",
        price: 24.99,
        salePrice: 19.99,
        image: "assets/products/acc2.webp",
        rating: 4.6,
        reviews: 312,
        isNew: false,
        colors: ["Black/Red"],
        sizes: ["M", "L", "XL"],
        description: "Protect your hands and improve your grip with these genuine leather lifting gloves."
    },
    {
        id: "a3",
        name: "Aero Dynamic Backpack",
        category: "accessories",
        price: 59.99,
        salePrice: null,
        image: "assets/products/acc3.webp",
        rating: 4.9,
        reviews: 145,
        isNew: true,
        colors: ["Black", "Camo"],
        sizes: ["Standard"],
        description: "Spacious backpack with a dedicated shoe compartment and water-resistant finish."
    },
    {
        id: "a4",
        name: "Cooling Sport Towel",
        category: "accessories",
        price: 14.99,
        salePrice: 9.99,
        image: "assets/products/acc4.webp",
        rating: 4.3,
        reviews: 67,
        isNew: false,
        colors: ["Blue", "Green", "Grey"],
        sizes: ["Standard"],
        description: "Instantly cools when wet. Perfect for intense gym sessions or hot outdoor runs."
    },

    // EQUIPMENT
    {
        id: "e1",
        name: "Adjustable Smart Dumbbells (Pair)",
        category: "equipment",
        price: 199.99,
        salePrice: 179.99,
        image: "assets/products/equip1.webp",
        rating: 4.8,
        reviews: 423,
        isNew: false,
        colors: ["Black/Silver"],
        sizes: ["5-52 lbs"],
        description: "Replace a full rack of weights with these compact, adjustable dumbbells. Switch weights in seconds."
    },
    {
        id: "e2",
        name: "Pro Yoga Mat 6mm",
        category: "equipment",
        price: 49.99,
        salePrice: null,
        image: "assets/products/equip2.webp",
        rating: 4.7,
        reviews: 289,
        isNew: false,
        colors: ["Purple", "Teal", "Black"],
        sizes: ["Standard"],
        description: "Extra thick, eco-friendly TPE mat provides superior cushioning for your joints during yoga or pilates."
    },
    {
        id: "e3",
        name: "Resistance Band Set Pro",
        category: "equipment",
        price: 29.99,
        salePrice: 22.99,
        image: "assets/products/equip3.webp",
        rating: 4.6,
        reviews: 512,
        isNew: false,
        colors: ["Multi"],
        sizes: ["5 Levels"],
        description: "Set of 5 premium latex bands with handles, door anchor, and ankle straps for a full-body workout anywhere."
    },
    {
        id: "e4",
        name: "Core Ab Roller",
        category: "equipment",
        price: 19.99,
        salePrice: null,
        image: "assets/products/equip4.webp",
        rating: 4.5,
        reviews: 178,
        isNew: true,
        colors: ["Black/Neon"],
        sizes: ["Standard"],
        description: "Ultra-wide wheel design for stability, featuring ergonomic grips and a free knee pad."
    }
];

// Helper functions for data
function getProductById(id) {
    return products.find(p => p.id === id);
}

function getFeaturedProducts(limit = 8) {
    // Return some new and some highly rated items
    return products.sort((a, b) => b.rating - a.rating).slice(0, limit);
}

function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}

// Global functions to export
window.SportData = {
    products,
    getProductById,
    getFeaturedProducts,
    getProductsByCategory
};
