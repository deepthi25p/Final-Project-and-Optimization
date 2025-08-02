let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const total = document.getElementById('total');

  if (!cartItems || !total) return;

  cartItems.innerHTML = '';
  let sum = 0;

  cart.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      ${item.name} - $${item.price}
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
    sum += item.price;
  });

  total.textContent = sum;
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Checkout complete! Thank you.");
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
  updateCartCount();
}

function updateCartCount() {
  const count = document.getElementById('cart-count');
  if (count) {
    count.textContent = cart.length;
  }
}
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  updateCartCount();
});
