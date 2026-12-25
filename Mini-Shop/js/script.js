const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resultCount = document.getElementById("resultCount");
const emptyProducts = document.getElementById("emptyProducts");

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(element => {
    element.textContent = count;
  });
}

function displayProducts(items) {
  productGrid.innerHTML = "";

  items.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}">
        <span class="category-tag">${product.category}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <strong>₹${product.price.toLocaleString("en-IN")}</strong>
          <button class="button button-small button-primary" data-id="${product.id}">Add to cart</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });

  resultCount.textContent = `${items.length} product${items.length === 1 ? "" : "s"}`;
  emptyProducts.classList.toggle("hidden", items.length !== 0);
}

function filterProducts() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = products.filter(product => {
    const matchesName = product.name.toLowerCase().includes(searchText);
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  displayProducts(filtered);
}

productGrid.addEventListener("click", event => {
  if (!event.target.matches("button[data-id]")) return;

  const productId = Number(event.target.dataset.id);
  const selectedProduct = products.find(product => product.id === productId);
  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: selectedProduct.id, name: selectedProduct.name, price: selectedProduct.price, image: selectedProduct.image, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();

  event.target.textContent = "Added ✓";
  setTimeout(() => event.target.textContent = "Add to cart", 900);
});

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

displayProducts(products);
updateCartCount();
