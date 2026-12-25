function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function updateCartCount(cart) {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(element => element.textContent = count);
}

function renderCart() {
  const cart = getCart();
  const cartItems = document.getElementById("cartItems");
  const emptyCart = document.getElementById("emptyCart");
  const summary = document.querySelector(".summary-card");

  cartItems.innerHTML = "";
  updateCartCount(cart);

  if (cart.length === 0) {
    emptyCart.classList.remove("hidden");
    summary.classList.add("hidden");
    return;
  }

  emptyCart.classList.add("hidden");
  summary.classList.remove("hidden");

  cart.forEach(item => {
    const row = document.createElement("article");
    row.className = "cart-row";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-product-info">
        <h3>${item.name}</h3>
        <p class="muted">${formatPrice(item.price)} each</p>
        <button class="text-button remove-button" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
      <div class="quantity-control">
        <button aria-label="Decrease quantity" data-action="decrease" data-id="${item.id}">−</button>
        <span>${item.quantity}</span>
        <button aria-label="Increase quantity" data-action="increase" data-id="${item.id}">+</button>
      </div>
      <strong class="line-price">${formatPrice(item.price * item.quantity)}</strong>
    `;
    cartItems.appendChild(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("subtotal").textContent = formatPrice(total);
  document.getElementById("total").textContent = formatPrice(total);
  document.getElementById("checkoutLink").classList.toggle("disabled-link", cart.length === 0);
}

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  let cart = getCart();
  const item = cart.find(product => product.id === id);

  if (action === "remove") {
    cart = cart.filter(product => product.id !== id);
  } else if (item && action === "increase") {
    item.quantity += 1;
  } else if (item && action === "decrease") {
    item.quantity -= 1;
    if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  }

  saveCart(cart);
  renderCart();
});

renderCart();
