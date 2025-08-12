function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please fill in both fields!',
        });
    } else {
        if (email === "omnia123@gmail.com" && password === "123456") {
            Swal.fire({
                icon: 'success',
                title: 'Login Successful!',
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.location.href = "home.html";
            });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Invalid email or password',
            });
        }
    }
}
let products = [
  {
    id: 1,
    name: "Hydrating Moisturizer",
    price: 250,
    image: "images/product1.jpg"
  },
  {
    id: 2,
    name: "Vitamin C Serum",
    price: 300,
    image: "images/product2.jpg"
  },
  {
    id: 3,
    name: "Gentle Face Wash",
    price: 200,
    image: "images/product3.jpg"
  }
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
          <p class="card-text">Price: ${product.price} $</p>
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
    confirmButtonColor: '#e96682',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!'
  }).then((result) => {
    if (result.isConfirmed) {
      products.splice(index, 1); 
      displayProducts(); 
      Swal.fire('Deleted!', 'Your product has been deleted.', 'success');
    }
  })
  card.innerHTML = `
  <img src="${product.image}" alt="${product.name}">
  <h3>${product.name}</h3>
  <p>Price: ${product.price} $</p>
  <div class="product-buttons">
    <button onclick="addToCart('${product.name}')">Add to Cart</button>
    <button onclick="removeFromCart('${product.name}')">Remove</button>
  </div>
`;
}
const swiper = new Swiper(".mySwiper", {
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
    });
window.onload = displayProducts;

