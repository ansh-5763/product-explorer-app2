async function fetchProducts() {
  try {
    let res = await fetch("https://dummyjson.com/products");
    let data = await res.json();

    displayProducts(data.products);
  } catch (error) {
    console.log("Error:", error);
  }
}

function displayProducts(products) {
  let container = document.getElementById("productContainer");
  container.innerHTML = "";

  products.map(product => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${product.thumbnail}" />
      <h3>${product.title}</h3>
      <p>₹${product.price}</p>
    `;

    container.appendChild(div);
  });
}

fetchProducts();