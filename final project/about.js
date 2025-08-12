const products = [
  { name: "Cool Water by Davidoff", price: "$25.50", image: "images/bottle1.png", discount: "-35%" },
  { name: "Diamonds Rose", price: "$25.50", image: "images/bottle2.png", discount: "-35%" },
  { name: "Hydrating Cream", price: "$18.00", image: "images/bottle3.png", discount: "-20%" },
  { name: "Vitamin C Serum", price: "$28.00", image: "images/bottle4.png", discount: "-15%" }
];
const container = document.getElementById('products-container');
function renderProducts(){
  container.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-thumb">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="price">${p.price}</div>
        <div class="discount">${p.discount || ''}</div>
      </div>
    `;
    container.appendChild(card);
  });
}
document.addEventListener('DOMContentLoaded', renderProducts);
