function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderCheckout() {
  const cart = getCart();
  const checkoutItems = document.getElementById("checkoutItems");
  const totalElement = document.getElementById("checkoutTotal");
  const form = document.getElementById("checkoutForm");

  checkoutItems.innerHTML = "";

  if (cart.length === 0) {
    form.innerHTML = '<h2>Your cart is empty</h2><p class="muted">Please add products before checkout.</p><a class="button button-primary" href="index.html">Browse products</a>';
    totalElement.textContent = formatPrice(0);
    return;
  }

  cart.forEach(item => {
    const line = document.createElement("div");
    line.className = "summary-line checkout-line";
    line.innerHTML = `<span>${item.name} × ${item.quantity}</span><strong>${formatPrice(item.price * item.quantity)}</strong>`;
    checkoutItems.appendChild(line);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalElement.textContent = formatPrice(total);
}

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  const cart = getCart();
  if (cart.length === 0) return;

  const name = document.getElementById("customerName").value.trim();
  if (!name) return;

  localStorage.removeItem("cart");
  document.getElementById("checkoutForm").classList.add("hidden");
  document.querySelector(".checkout-layout .summary-card").classList.add("hidden");

  const success = document.getElementById("orderSuccess");
  document.getElementById("successMessage").textContent = `Thank you, ${name}! Your demo order has been placed.`;
  success.classList.remove("hidden");
  document.querySelectorAll(".cart-count").forEach(element => element.textContent = "0");
});

renderCheckout();
