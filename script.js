const products = [
    { id: 1, name: "Wireless Headphones", price: 1200, image: "https://via.placeholder.com/200x150?text=Headphones" },
    { id: 2, name: "Smart Watch", price: 2500, image: "https://via.placeholder.com/200x150?text=Smart+Watch" },
    { id: 3, name: "Backpack", price: 800, image: "https://via.placeholder.com/200x150?text=Backpack" },
    { id: 4, name: "Sneakers", price: 1500, image: "https://via.placeholder.com/200x150?text=Sneakers" }
];

let cart = [];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

function renderProducts() {
    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsContainer.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });
    cartCount.textContent = cart.length;
    cartTotal.textContent = total;
}

document.getElementById("checkout-btn").addEventListener("click", () => {
    alert("Thank you for shopping with QuickCart! 🛒");
    cart = [];
    updateCart();
});

renderProducts();
