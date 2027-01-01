const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const filters = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product-card');
const cartButton = document.getElementById('cartButton');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const toast = document.getElementById('toast');
let cart = [];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2400);
}

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    products.forEach(product => {
      product.hidden = category !== 'all' && product.dataset.category !== category;
    });
  });
});

function openCart() {
  cartPanel.classList.add('open');
  cartPanel.setAttribute('aria-hidden', 'false');
  overlay.classList.add('show');
}
function hideCart() {
  cartPanel.classList.remove('open');
  cartPanel.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('show');
}
cartButton.addEventListener('click', openCart);
closeCart.addEventListener('click', hideCart);
overlay.addEventListener('click', hideCart);

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `₱${total.toLocaleString('en-PH', {minimumFractionDigits: 2})}`;
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is waiting for something cute. ♡</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <span><strong>${item.name}</strong><br>₱${item.price.toLocaleString('en-PH')} × ${item.quantity}</span>
      <button type="button" data-remove="${index}" aria-label="Remove ${item.name}">Remove</button>
    </div>`).join('');
  cartItems.querySelectorAll('[data-remove]').forEach(button => {
    button.addEventListener('click', () => {
      cart.splice(Number(button.dataset.remove), 1);
      renderCart();
    });
  });
}

document.querySelectorAll('.quick-add').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity += 1;
    else cart.push({name, price, quantity: 1});
    renderCart();
    showToast(`${name} added to your little bag! ♡`);
  });
});

document.getElementById('checkoutButton').addEventListener('click', () => {
  if (!cart.length) {
    showToast('Your bag is still empty. Pick a little something first!');
    return;
  }
  showToast('Demo checkout — connect a payment service to accept orders.');
});

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  if (!email) return;
  document.getElementById('formMessage').textContent = 'Yay! You are on the list. Watch your inbox for sunshine. ♡';
  event.target.reset();
});

document.getElementById('searchButton').addEventListener('click', () => {
  document.getElementById('shop').scrollIntoView({behavior: 'smooth'});
  showToast('Browse our little collection below!');
});

renderCart();
