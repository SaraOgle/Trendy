// API Products: "https://fakestoreapi.com/products"

const API_URL = "https://fakestoreapi.com/products";
const productListEl = document.querySelector(".product-list");

let productData = [];


async function main() {
  const products = await fetch(API_URL);
  productData = await products.json();

  renderProducts(productData);
}

main();


function renderProducts(products) {
  productListEl.innerHTML = products
    .map((product) => productHTML(product))
    .join("");
}


function filterProducts(event) {
  const value = event.target.value;

  let sortedProducts = [...productData];

  if (value === "LOW_TO_HIGH") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (value === "HIGH_TO_LOW") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(sortedProducts);
}

function showProduct(id) {
  localStorage.setItem("id", id);
  window.location.href = `${window.location.origin}/product.html`;
}

function productHTML(product) {
  return `
    <div class="product"(${product.id})">
      <figure class="product__img--wrapper">
      <a href="product.html?id=${product.id}">
        <img class="product__img" src="${product.image}" alt="${product.title}">
        </a>
      </figure>
        <div class="product__title">${product.title}</div>
        <div class="price__add">
        <div class="product__price">$${product.price.toFixed(2)}</div>
        <button class="btn add__btn">Add To Cart</button>
      </div>
    </div>
  `;
}

function filterCategory(category) {
  const filteredProducts = productData.filter(product => product.category === category);

  renderProducts(filteredProducts);
}

function renderProducts(products) {
    productListEl.innerHTML = products
    .map(product => productHTML(product))
    .join("");
}













