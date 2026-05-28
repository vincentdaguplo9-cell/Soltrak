const products = [
  {
    id: 1,
    name: 'Monocrystalline Solar Panel 550W',
    category: 'Solar Panels',
    price: 12500,
    oldPrice: 14500,
    badge: 'Best Seller',
    image: 'images/products/solar-panel-550w.jpg',
    desc: 'High-efficiency monocrystalline panel with 21.5% conversion rate. Perfect for residential and commercial installations.'
  },
  {
    id: 2,
    name: 'Polycrystalline Solar Panel 450W',
    category: 'Solar Panels',
    price: 9800,
    badge: 'Popular',
    image: 'images/products/solar-panel-450w.jpg',
    desc: 'Reliable polycrystalline panel with excellent performance in various weather conditions.'
  },
  {
    id: 3,
    name: '5kW Grid-Tie Inverter',
    category: 'Inverters',
    price: 28500,
    oldPrice: 32000,
    badge: 'Sale',
    image: 'images/products/inverter-5kw.jpg',
    desc: 'Smart grid-tie inverter with MPPT technology. Maximizes energy harvest from your solar array.'
  },
  {
    id: 4,
    name: '3kW Off-Grid Inverter Charger',
    category: 'Inverters',
    price: 22000,
    badge: '',
    image: 'images/products/inverter-3kw.jpg',
    desc: 'Pure sine wave inverter with built-in charger. Ideal for off-grid and backup power systems.'
  },
  {
    id: 5,
    name: 'Lithium Battery 5.12kWh',
    category: 'Batteries',
    price: 45000,
    badge: 'New',
    image: 'images/products/lithium-battery.jpg',
    desc: 'High-capacity LiFePO4 battery with 6000+ cycle life. Reliable energy storage for your solar system.'
  },
  {
    id: 6,
    name: 'Gel Battery 200Ah',
    category: 'Batteries',
    price: 18500,
    badge: '',
    image: 'images/products/gel-battery.jpg',
    desc: 'Maintenance-free deep cycle gel battery. Durable and safe for solar energy storage.'
  },
  {
    id: 7,
    name: 'Solar Charge Controller 60A MPPT',
    category: 'Accessories',
    price: 8500,
    badge: '',
    image: 'images/products/charge-controller.jpg',
    desc: 'Advanced MPPT charge controller with LCD display. Maximizes charging efficiency from solar panels.'
  },
  {
    id: 8,
    name: 'Solar Mounting Kit (Roof)',
    category: 'Accessories',
    price: 6500,
    badge: '',
    image: 'images/products/mounting-kit.jpg',
    desc: 'Complete roof mounting kit with aluminum rails and stainless steel hardware. Fits most panel sizes.'
  },
  {
    id: 9,
    name: 'Solar Water Pump 2HP',
    category: 'Solar Pumps',
    price: 32000,
    oldPrice: 38000,
    badge: 'Sale',
    image: 'images/products/water-pump.jpg',
    desc: 'DC solar water pump for agricultural and domestic use. Runs directly from solar panels.'
  },
  {
    id: 10,
    name: 'Solar Street Light 100W',
    category: 'Lighting',
    price: 4500,
    badge: '',
    image: 'images/products/street-light.jpg',
    desc: 'All-in-one solar street light with motion sensor. Automatic dusk-to-dawn operation.'
  },
  {
    id: 11,
    name: 'Complete Solar Kit 1.5kW',
    category: 'Solar Kits',
    price: 78000,
    oldPrice: 95000,
    badge: 'Best Value',
    image: 'images/products/solar-kit-1-5kw.jpg',
    desc: 'Complete residential solar kit with panels, inverter, battery, and accessories. Everything you need.'
  },
  {
    id: 12,
    name: 'Solar Cable 6mm² (50m roll)',
    category: 'Accessories',
    price: 2800,
    badge: '',
    image: 'images/products/solar-cable.jpg',
    desc: 'High-quality UV-resistant solar cable with MC4 connectors. TUV certified.'
  }
];

let cart = JSON.parse(localStorage.getItem('solarCart')) || [];

function saveCart() {
  localStorage.setItem('solarCart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCartPage();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  renderCartPage();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.innerHTML = `✅ ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? products
    : products.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-image">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover;">
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-price-row">
          <div class="product-price">
            ₱${p.price.toLocaleString()}
            ${p.oldPrice ? `<span class="old-price">₱${p.oldPrice.toLocaleString()}</span>` : ''}
          </div>
          <button class="btn-add-cart" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCartPage() {
  const container = document.getElementById('cartContainer');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Browse our products and add items you'd like to purchase.</p>
        <a href="products.html" class="btn btn-primary">Browse Products</a>
      </div>
    `;
    return;
  }

  const total = getCartTotal();

  container.innerHTML = `
    <div class="cart-items">
      ${cart.map(item => {
        const p = products.find(pr => pr.id === item.id);
        return `
          <div class="cart-item">
            <div class="cart-item-image"><img src="${p ? p.image : ''}" alt="${p ? p.name : 'Product'}" style="width:100%; height:100%; object-fit:cover;"></div>
            <div class="cart-item-info">
              <h3>${p ? p.name : 'Unknown'}</h3>
              <p>${p ? p.category : ''}</p>
            </div>
            <div class="cart-item-price">₱${(p ? p.price * item.qty : 0).toLocaleString()}</div>
            <div class="cart-item-qty">
              <button onclick="updateQty(${item.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQty(${item.id}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
          </div>
        `;
      }).join('')}
    </div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="cart-summary-row">
        <span>Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} items)</span>
        <span>₱${total.toLocaleString()}</span>
      </div>
      <div class="cart-summary-row">
        <span>Shipping</span>
        <span>Free</span>
      </div>
      <div class="cart-summary-row total">
        <span>Total</span>
        <span>₱${total.toLocaleString()}</span>
      </div>
      <button class="btn btn-primary" onclick="checkout()">Proceed to Checkout</button>
    </div>
  `;
}

function checkout() {
  const modal = document.getElementById('checkoutModal');
  if (modal) {
    modal.classList.add('open');
  }
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  if (modal) {
    modal.classList.remove('open');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  // Render products on products page
  renderProducts();

  // Render cart on cart page
  renderCartPage();

  // Checkout form
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your order! We will contact you within 24 hours to confirm your purchase.');
      cart = [];
      saveCart();
      closeCheckoutModal();
      renderCartPage();
    });
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your message! We will get back to you within 24 hours.');
      contactForm.reset();
    });
  }
});
