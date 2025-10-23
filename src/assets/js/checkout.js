  function setAmount(value) {
    document.getElementById("donateAmount").value = value;
  }
const floatingCart = document.getElementById("floating-cart");
const cartPanel = document.getElementById("cart-panel");
const closeCart = document.getElementById("close-cart");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

let cart = {};

// Toggle cart panel
floatingCart.onclick = () => cartPanel.classList.toggle("open");
closeCart.onclick = () => cartPanel.classList.remove("open");

// Add items
document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const title = btn.dataset.title;
    const amount = parseInt(btn.dataset.amount);
    if (cart[title]) {
      cart[title].qty++;
    } else {
      cart[title] = { amount, qty: 1 };
    }
    updateCartUI();
  });
});

// Update Cart UI
function updateCartUI() {
  cartList.innerHTML = "";
  let total = 0;
  let count = 0;

  Object.keys(cart).forEach((title) => {
    const { amount, qty } = cart[title];
    total += amount * qty;
    count += qty;

    const li = document.createElement("li");
    li.innerHTML = `
        <div class="item-info">
          <strong>${title}</strong><br>
          <small>₹${amount}</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${title}', -1)">−</button>
          <span>${qty}</span>
          <button class="qty-btn" onclick="changeQty('${title}', 1)">+</button>
          <span class="delete-btn" onclick="removeItem('${title}')">&times;</span>
        </div>
      `;
    cartList.appendChild(li);
  });

  cartTotal.textContent = "₹" + total;
  cartCount.textContent = count;
}

// Quantity change
function changeQty(title, delta) {
  if (cart[title]) {
    cart[title].qty += delta;
    if (cart[title].qty <= 0) delete cart[title];
    updateCartUI();
  }
}

// Remove item
function removeItem(title) {
  delete cart[title];
  updateCartUI();
}

// Checkout
document.getElementById("checkout-btn").onclick = () => {
  if (Object.keys(cart).length === 0) {
    alert("Your donation cart is empty.");
  } else {
    const total = cartTotal.textContent;
    alert(`Thank you! Proceeding to donate ${total}.`);
    // Here you can integrate UPI or Razorpay checkout flow
  }
};
