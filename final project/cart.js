let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
function updateCartCount() {
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        countElement.textContent = cartItems.length;
    }
}
function addToCart(product) {
    cartItems.push(product);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
}
function removeFromCart(index) {
    cartItems.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
}
function showCart() {
    if (cartItems.length === 0) {
        Swal.fire("Your cart is empty!");
        return;
    }

    let cartHTML = "<ul style='text-align:left;'>";
    cartItems.forEach((item, index) => {
        cartHTML += `
            <li>
                <b>${item.name}</b> - ${item.price} 
                <button onclick="removeFromCart(${index}); showCart();" style="color:red;">Remove</button>
            </li>
        `;
    });
    cartHTML += "</ul>";

    Swal.fire({
        title: "🛒 Your Cart",
        html: cartHTML,
        showConfirmButton: false
    });
}
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    const cartIcon = document.getElementById("cartIcon");
    if (cartIcon) {
        cartIcon.addEventListener("click", (e) => {
            e.preventDefault();
            showCart();
        });
    }
});
