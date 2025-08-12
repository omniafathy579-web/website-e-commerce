
let products = [
  { id: 1, name: "Hydrating Moisturizer", price: 250, image: "images/product1.jpg" },
  { id: 2, name: "Vitamin C Serum", price: 300, image: "images/product2.jpg" },
  { id: 3, name: "Gentle Face Wash", price: 200, image: "images/product3.jpg" }
];
function displayProducts() {
  const container = document.getElementById("productsContainer");
  container.innerHTML = "";

  products.forEach((product, index) => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">Price: ${product.price} EGP</p>
          <button class="btn btn-success" onclick="addToCart(${index})">Add to Cart</button>
          <button class="btn btn-danger" onclick="removeProduct(${index})">Remove</button>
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
function removeProduct(index) {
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
      displayProducts();
      Swal.fire('Deleted!', 'Your product has been deleted.', 'success');
    }
  })
  let count = 0;
const cartCount = document.getElementById("cart-count");
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-btn")) {
    count++;
    cartCount.textContent = count;
  }
});
}function removeProduct(name) {
    Swal.fire({
        title: `Remove ${name}?`,
        text: "This product will be removed from the list.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, remove it"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire("Removed!", `${name} has been removed.`, "success");
        }
    });
}

