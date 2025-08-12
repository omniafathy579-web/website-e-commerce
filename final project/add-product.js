 const priceInput = document.getElementById("productPrice");
    const qtyInput = document.getElementById("productQty");
    const totalInput = document.getElementById("productTotal");
    const imageInput = document.getElementById("productImage");
    const previewImg = document.getElementById("previewImage");
    const previewDetails = document.getElementById("previewDetails");
    const proceedBtn = document.getElementById("proceedBtn");
    const checkoutForm = document.getElementById("checkoutForm");
    window.onload = function() {
    let productData = localStorage.getItem("selectedProduct");
    if (productData) {
        let product = JSON.parse(productData);
        document.getElementById("productName").value = product.name;
        document.getElementById("productPrice").value = product.price;
        localStorage.removeItem("selectedProduct");
    }
};
    function updateTotal() {
      const price = parseFloat(priceInput.value) || 0;
      const qty = parseInt(qtyInput.value) || 1;
      totalInput.value = (price * qty).toFixed(2);
    }

    priceInput.addEventListener("input", updateTotal);
    qtyInput.addEventListener("input", updateTotal);
    proceedBtn.addEventListener("click", () => {
      updateTotal();
      previewImg.src = imageInput.value;
      previewDetails.textContent = `Price: $${priceInput.value} × ${qtyInput.value} = $${totalInput.value}`;
      checkoutForm.style.display = "block";
    });
  