let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cartItems.length;
    }
}
updateCartCount();
function addToCart(product) {
    cartItems.push(product);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
}
function removeFromCart(index) {
    cartItems.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
    showCart(); 
}
function showCart() {
    if (cartItems.length === 0) {
        Swal.fire("Cart is empty", "", "info");
        return;
    }

    let html = `<ul style="list-style:none;padding:0">`;
    cartItems.forEach((item, index) => {
        html += `
            <li style="margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;">
                <span>${item.name} - $${item.price}</span>
                <button onclick="removeFromCart(${index})" style="background:red;color:white;border:none;padding:3px 6px;cursor:pointer;">Remove</button>
            </li>
        `;
    });
    html += `</ul>`;

    Swal.fire({
        title: "Your Cart",
        html: html,
        showConfirmButton: false
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const cartIcon = document.querySelector('.nav-link[href="cart.html"]');
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            showCart();
        });
    }
});

document.querySelector('.nav-link[href="cart.html"]').addEventListener('click', function(event) {
    event.preventDefault();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        Swal.fire('Cart is empty!');
        return;
    }

    let cartHTML = cart.map((item, index) => `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <img src="${item.image}" width="50">
            <span>${item.name} - $${item.price}</span>
            <button onclick="removeFromCart(${index})" style="margin-left:auto;">❌</button>
        </div>
    `).join('');

    Swal.fire({
        title: 'Your Cart',
        html: cartHTML,
        showConfirmButton: false
    });
});
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    Swal.close();
}

