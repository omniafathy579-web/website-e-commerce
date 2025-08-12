let products = [
  { id: 1, name: "Hydrating Moisturizer", price: 60, image: "product1.jpg" },
  { id: 2, name: "Vitamin C Serum", price: 70, image: "product2.jpg" },
  { id: 3, name: "Gentle Face Wash", price: 30, image: "product3.jpg" },
  { id: 4, name: "Aloe Vera Gel", price: 40, image: "product4.jpg" },
  { id: 5, name: "SPF 50 Sunscreen", price: 45, image: "product5.jpg" },
  { id: 6, name: "Hyaluronic Acid Serum", price: 50, image: "product6.jpg" },
  { id: 7, name: "Night Repair Cream", price: 65, image: "product7.jpg" },
  { id: 8, name: "Exfoliating Scrub", price: 30, image: "product8.jpg" },
  { id: 9, name: "Brightening Toner", price: 55, image: "product9.jpg" },
  { id: 10, name: "Cleanser", price: 40, image: "product10.jpg" },
  { id: 11, name: "La Roche-Posay Effaclar Gel", price: 45, image: "product11.jpg" },
  { id: 12, name: "Cetaphil Gentle Skin Cleanser", price: 55, image: "product12.jpg" }

];
function selectProduct(name, price) {
    localStorage.setItem("selectedProduct", JSON.stringify({ name, price }));
    window.location.href = "add-product.html"; 
}
function displayProducts(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    products.forEach(product => {
        const productCard = document.createElement("div");
        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: $${product.price}</p>
            <img src="${product.image}" alt="${product.name}" width="100">
            <button onclick="addToForm('${product.name}', ${product.price}, '${product.image}')">Add to Form</button>
        `;
        container.appendChild(productCard);
    });
}
function addToForm(name, price, image) {
    const selectedProduct = { name, price, image };
    localStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));
    window.location.href = "add-product.html";
}
function displayProducts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  products.forEach((product, index) => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">Price: ${product.price} $</p>
          <button class="btn btn-success" onclick="addToCart(${index})">Add to Cart</button>
          <button class="btn btn-danger" onclick="removeProduct(${index}, '${containerId}')">Remove</button>
        </div>
      </div>
    `;
  });
}
function addToCart(index) {
  Swal.fire({
    icon: 'success',
    title: `${products[index].name} added to cart!`,
    showConfirmButton: false,
    timer: 1200
  });
}
function removeProduct(index, containerId) {
  Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!'
  }).then((result) => {
    if (result.isConfirmed) {
      products.splice(index, 1);
      displayProducts(containerId);
      Swal.fire('Deleted!', 'Your product has been deleted.', 'success');
    }
  })
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
function updateCartCount() {
    document.getElementById('cartCount').textContent = cartItems.length;
}
function addToCart(name, price, image) {
    cartItems.push({ name, price, image });
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
    Swal.fire({
        icon: 'success',
        title: 'Added to Cart!',
        text: `${name} has been added.`,
        timer: 1500,
        showConfirmButton: false
    });
}
function displayProducts() {
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';

    products.forEach(product => {
        container.innerHTML += `
        <div class="col-md-4">
            <div class="card mb-3">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">$${product.price}</p>
                    <button class="btn btn-primary" onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">Add to Cart</button>
                </div>
            </div>
        </div>
        `;
    });
}
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    displayProducts();
});

  
}
