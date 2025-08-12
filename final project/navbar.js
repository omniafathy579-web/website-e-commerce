function updateCartCount() {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    document.getElementById('cartCount').textContent = cartItems.length;
}
window.onload = updateCartCount;
function addToCart(name, price) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    cartItems.push({ name: name, price: price });
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
}
function updateCartCount() {
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    let cartCountElement = document.getElementById('cartCount');

    if (cartCountElement) {
        cartCountElement.textContent = cartItems.length;
    }
}
document.addEventListener("DOMContentLoaded", updateCartCount);
