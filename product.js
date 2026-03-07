async function renderProduct() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
  const product = await response.json();

  const productListEl = document.querySelector(".product-list");


  productListEl.innerHTML = `
    <div class="targetproduct ${product.id}">
            <img class="targetproduct__img" src="${product.image}" alt="${product.title}">
        <div class="targetproduct__description--list">
        <div class="targetproduct__title">${product.title}</div>
        <div class="targetproduct__description">${product.description}</div>
        <div class="pricing">
        <div class="targetprice">$${product.price.toFixed(2)}</div>
        <button class="btn add__btn">Add To Cart</button>
        </div>
        </div>
    </div>`;
}

renderProduct();



