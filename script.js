// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// ===== NAVBAR SCROLL SHADOW =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50 ? '0 2px 24px rgba(0,0,0,0.08)' : 'none';
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    }
  });
});

// ===== CART STATE =====
let cart = [];
const productPrice = 500;
const productName = "LA'MITA Hair Oil";

// DOM elements
const cartBtn = document.getElementById('cartToggle');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.querySelector('.cart-count');
const qtyValue = document.getElementById('qtyValue');
const qtyDec = document.getElementById('qtyDec');
const qtyInc = document.getElementById('qtyInc');
const addToCartBtn = document.getElementById('addToCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const inquiryBtn = document.getElementById('inquiryBtn');

// Quantity controls
let currentQty = 1;
qtyDec.addEventListener('click', () => {
  if (currentQty > 1) { currentQty--; qtyValue.textContent = currentQty; }
});
qtyInc.addEventListener('click', () => {
  currentQty++; qtyValue.textContent = currentQty;
});

// Add to cart
addToCartBtn.addEventListener('click', () => {
  const qty = parseInt(qtyValue.textContent) || 1;
  addItemToCart(qty);
  // reset quantity to 1 after adding (optional)
  // currentQty = 1; qtyValue.textContent = 1;
});

function addItemToCart(qty = 1) {
  const existing = cart.find(item => item.name === productName);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ name: productName, price: productPrice, qty: qty });
  }
  updateCartUI();
  openCart(); // open sidebar after adding
}

// Update cart UI
function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color:var(--text-light); text-align:center; padding:40px 0;">Your cart is empty 🛒</p>`;
    cartTotalEl.textContent = 'KSh 0';
    return;
  }

  let html = '';
  let total = 0;
  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    html += `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>KSh ${item.price} × ${item.qty}</span>
        </div>
        <div class="cart-item-actions">
          <button onclick="changeQty(${index}, -1)">−</button>
          <span class="qty">${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
          <button onclick="removeItem(${index})" style="color:#d43f3f;"><i class="fas fa-trash-alt"></i></button>
        </div>
      </div>
    `;
  });
  cartItemsContainer.innerHTML = html;
  cartTotalEl.textContent = `KSh ${total}`;
}

// Global functions for inline onclick
window.changeQty = function(index, delta) {
  if (cart[index]) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    updateCartUI();
  }
};

window.removeItem = function(index) {
  cart.splice(index, 1);
  updateCartUI();
};

// Cart toggle
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.style.display = 'block';
}
function closeCartFn() {
  cartSidebar.classList.remove('open');
  cartOverlay.style.display = 'none';
}
cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartFn);
cartOverlay.addEventListener('click', closeCartFn);

// Checkout via WhatsApp
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty.');
    return;
  }
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const items = cart.map(i => `${i.name} ×${i.qty}`).join(', ');
  const message = `Hello, I'd like to order: ${items}. Total: KSh ${total}. Delivery to: [your location].`;
  const phone = '254728822221'; // 0728 822 221 with country code
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
});

// Inquiry button (phone)
inquiryBtn.addEventListener('click', () => {
  window.location.href = 'tel:0728822221';
});

// Also make contact inquiry button work
document.querySelector('.contact-info .btn-primary')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.location.href = 'tel:0728822221';
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.about-card, .benefit-card, .product-card, .contact-wrapper').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ===== HERO ENTRANCE =====
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero-content');
  const heroBottle = document.querySelector('.bottle-display');
  heroContent.style.opacity = '0';
  heroContent.style.transform = 'translateY(30px)';
  heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  heroBottle.style.opacity = '0';
  heroBottle.style.transform = 'scale(0.9)';
  heroBottle.style.transition = 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s';
  setTimeout(() => {
    heroContent.style.opacity = '1';
    heroContent.style.transform = 'translateY(0)';
    heroBottle.style.opacity = '1';
    heroBottle.style.transform = 'scale(1)';
  }, 200);
});

console.log('🌿 LA\'MITA Hair Care — vibrant & fully functional');