/* =====================================================================
   BharatBuild Store — app.js
   Pure Vanilla JavaScript SPA with hash-based routing
   ===================================================================== */

'use strict';

/* =====================================================================
   1. STATE
   ===================================================================== */
let cart = [];
let isCartOpen = false;

/* =====================================================================
   2. DOM REFERENCES
   ===================================================================== */
const appEl           = document.getElementById('app');
const cartDrawerEl    = document.getElementById('cart-drawer');
const cartOverlayEl   = document.getElementById('cart-overlay');
const cartBodyEl      = document.getElementById('cart-body');
const cartFooterEl    = document.getElementById('cart-footer');
const cartCountLabel  = document.getElementById('cart-count-label');
const cartToggleEl    = document.getElementById('cart-toggle');
const productModalEl  = document.getElementById('product-modal');
const hamburgerEl     = document.getElementById('hamburger');
const navLinksEl      = document.getElementById('nav-links');
const cartIconEmpty   = document.getElementById('cart-icon-empty');
const cartIconFilled  = document.getElementById('cart-icon-filled');
const cartBadgeEl     = document.getElementById('cart-badge');

/* =====================================================================
   3. CART PERSISTENCE & SYNC
   ===================================================================== */
function loadCart() {
  try {
    cart = JSON.parse(localStorage.getItem('bb_cart')) || [];
  } catch (e) {
    cart = [];
  }
}

function saveCart() {
  localStorage.setItem('bb_cart', JSON.stringify(cart));
}

function onCartChanged() {
  saveCart();
  updateCartIcon();
  renderCartDrawer();
}

/* =====================================================================
   4. CART STATE ACTIONS
   ===================================================================== */
function addToCart(productId) {
  const product = findProduct(productId);
  if (!product || !product.inStock) return;

  const existing = cart.find(i => i._id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  onCartChanged();
}

function removeFromCart(productId) {
  const existing = cart.find(i => i._id === productId);
  if (!existing) return;
  if (existing.qty === 1) {
    cart = cart.filter(i => i._id !== productId);
  } else {
    existing.qty -= 1;
  }
  onCartChanged();
}

function getItemQty(productId) {
  const item = cart.find(i => i._id === productId);
  return item ? item.qty : 0;
}

function getTotalItems() {
  return cart.reduce((s, i) => s + i.qty, 0);
}

function getTotalPrice() {
  return cart.reduce((s, i) => s + (i.offerPrice || i.retailPrice) * i.qty, 0);
}

function getTotalMRP() {
  return cart.reduce((s, i) => s + i.retailPrice * i.qty, 0);
}

/* =====================================================================
   5. CART ICON UPDATE
   ===================================================================== */
function updateCartIcon() {
  const total = getTotalItems();
  if (total === 0) {
    cartIconEmpty.style.display = 'block';
    cartIconFilled.style.display = 'none';
    cartBadgeEl.style.display = 'none';
  } else {
    cartIconEmpty.style.display = 'none';
    cartIconFilled.style.display = 'block';
    cartBadgeEl.style.display = 'flex';
    cartBadgeEl.textContent = total;
  }
}

/* =====================================================================
   6. CART DRAWER RENDER
   ===================================================================== */
function openCart() {
  isCartOpen = true;
  cartDrawerEl.classList.add('open');
  cartOverlayEl.classList.add('visible');
  renderCartDrawer();
  closeMenu();
}

function closeCart() {
  isCartOpen = false;
  cartDrawerEl.classList.remove('open');
  cartOverlayEl.classList.remove('visible');
}

function renderCartDrawer() {
  const total = getTotalItems();
  const totalPrice = getTotalPrice();
  const totalMRP = getTotalMRP();
  const totalSaved = totalMRP - totalPrice;

  // Update count label
  cartCountLabel.textContent = total > 0 ? `(${total} ${total === 1 ? 'Product' : 'Products'})` : '';

  if (cart.length === 0) {
    cartBodyEl.innerHTML = `
      <div class="cart-drawer__empty">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
        </svg>
        <p>Your cart is empty</p>
        <span>Add products to get started</span>
      </div>`;
    cartFooterEl.style.display = 'none';
    return;
  }

  let itemsHTML = cart.map(item => {
    const price = item.offerPrice || item.retailPrice;
    const priceHTML = item.offerPrice
      ? `<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
           <span class="cart-item__price">₹ ${item.offerPrice}</span>
           <span style="text-decoration:line-through;color:#555;font-size:0.75rem;">₹ ${item.retailPrice}</span>
           <span style="background:#E67E22;color:#fff;font-size:0.63rem;font-weight:700;border-radius:3px;padding:1px 4px;">
             ${Math.round((1 - item.offerPrice / item.retailPrice) * 100)}% OFF
           </span>
         </div>`
      : `<p class="cart-item__price">₹ ${item.retailPrice} <span>/ unit</span></p>`;

    return `
      <div class="cart-item">
        <div class="cart-item__img">
          <img src="${item.imageUrl}" alt="${item.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2256%22 height=%2256%22><rect width=%2256%22 height=%2256%22 fill=%22%231a2e3d%22/><text x=%2250%%25%22 y=%2250%%25%22 text-anchor=%22middle%22 fill=%22%23555%22 font-size=%228%22 dy=%22.3em%22>IMG</text></svg>'" />
        </div>
        <div class="cart-item__info">
          <p class="cart-item__title">${item.title}</p>
          ${priceHTML}
        </div>
        <div class="cart-item__qty">
          <button onclick="removeFromCart('${item._id}')" aria-label="Decrease">−</button>
          <span>${item.qty}</span>
          <button onclick="addToCart('${item._id}')" aria-label="Increase">+</button>
        </div>
      </div>`;
  }).join('');

  cartBodyEl.innerHTML = `
    <div class="cart-drawer__items">${itemsHTML}</div>
    <div class="cart-drawer__summary">
      <h4 class="cart-summary__title">Price Details</h4>
      <div class="cart-summary__row">
        <span>Total MRP (${total} items)</span>
        <span>₹ ${totalMRP}</span>
      </div>
      ${totalSaved > 0 ? `<div class="cart-summary__row"><span>Discount</span><span style="color:#27ae60;font-weight:600;">− ₹ ${totalSaved}</span></div>` : ''}
      <div class="cart-summary__row">
        <span>Shipping Fee</span>
        <span class="cart-summary__free">Free</span>
      </div>
      <div class="cart-summary__row cart-summary__total">
        <span>Total Amount</span>
        <span>₹ ${totalPrice}</span>
      </div>
    </div>`;

  cartFooterEl.style.display = 'flex';
  cartFooterEl.innerHTML = `
    <div class="cart-footer__total">
      <span>₹ ${totalPrice}</span>
      <small>${total} item${total > 1 ? 's' : ''}</small>
    </div>
    <button class="cart-footer__checkout" onclick="window.location.href='cart.html'">Inquire / Checkout</button>`;
}

/* =====================================================================
   7. PAGE RENDERERS
   ===================================================================== */

/* ---- HOME ---- */
function renderHome() {
  appEl.innerHTML = `
    <div class="home-container">
      <header class="hero-section">
        <div class="hero-content">
          <img src="images/logo.png" alt="BharatBuild Store Logo" class="hero-logo" />
          <h1 class="hero-title">Build with <span>Strength &amp; Reliability</span></h1>
          <p class="hero-subtitle">
            BharatBuild Store provides premium grade Cement, TMT Steel Rebars, and heavy-duty
            construction materials for your toughest projects.
          </p>
          <div class="hero-buttons">
            <button class="btn-primary" onclick="window.location.href='product.html'">View Our Products</button>
            <button class="btn-secondary" onclick="window.location.href='quote.html'">Request a Quote</button>
          </div>
        </div>
        <div class="industrial-accent top-right"></div>
        <div class="industrial-accent bottom-left"></div>
      </header>

      <section id="products" class="features-section">
        <div class="feature-card" style="cursor: pointer;" onclick="window.location.href='product.html#Cement'">
          <h3>High-Grade Cement</h3>
          <p>Top quality Portland Cement ensuring durable foundations and long-lasting strength for any structural requirement.</p>
        </div>
        <div class="feature-card" style="cursor: pointer;" onclick="window.location.href='product.html#TMT'">
          <h3>TMT Steel Rods</h3>
          <p>Earthquake-resistant Thermo Mechanically Treated (TMT) bars providing maximum tensile strength and flexibility.</p>
        </div>
        <div class="feature-card" style="cursor: pointer;" onclick="window.location.href='product.html#Stone'">
          <h3>Construction Aggregates</h3>
          <p>Premium grade sand, crushed stone, and gravel meticulously sourced for all your raw concrete blending needs.</p>
        </div>
        <div class="feature-card" style="cursor: pointer;" onclick="window.location.href='product.html#Paint'">
          <h3>Premium Wall Paints</h3>
          <p>Exquisite range of interior & exterior emulsions, primers, and wall finishes from top brands for a vibrant home.</p>
        </div>
      </section>

      <!-- ===== FAQ SECTION ===== -->
      <section class="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-container">
          <div class="faq-item">
            <div class="faq-question">What types of construction materials do you supply? <span class="arrow">▼</span></div>
            <div class="faq-answer">We supply premium grade Portland Cement (OPC 43/53 & PPC), TMT steel rebars (8mm–16mm), fine/coarse river sand, crushed granite aggregates (10mm/20mm), bricks (red clay & fly ash), waterproofing compounds, and premium interior/exterior wall paints.</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">Do you provide doorstep delivery, and what are the charges? <span class="arrow">▼</span></div>
            <div class="faq-answer">Yes, we provide fast doorstep delivery directly to your site across Begusarai and surrounding regions. Transport charges depend on order quantity and distance, but bulk TMT steel orders exceeding 10 Metric Tons qualify for free delivery.</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">Can I modify or cancel my order after it has been placed? <span class="arrow">▼</span></div>
            <div class="faq-answer">Orders can be modified or cancelled before dispatch from our warehouse. Since cement and aggregates are dispatched quickly to maintain schedule, please contact our support team immediately at +91 9999999999 for any changes.</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">Do you offer special bulk pricing for commercial projects? <span class="arrow">▼</span></div>
            <div class="faq-answer">Absolutely! We specialize in bulk logistics and offer discounted trade rates for contractors, builders, and large commercial projects. Please use the "Get a Quote" option or call us directly to get wholesale pricing.</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">How can I check the availability of specific paint shades or steel brands? <span class="arrow">▼</span></div>
            <div class="faq-answer">While our catalog lists standard products in stock, you can inquire about specific custom paint shades or structural materials by opening the product detail modal and clicking "Inquire Now" or calling us.</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">What payment methods do you accept for orders? <span class="arrow">▼</span></div>
            <div class="faq-answer">We accept cash on delivery, bank transfers (IMPS/NEFT/RTGS), UPI payments, and all major debit/credit cards. For corporate billing accounts, commercial terms can be discussed with our finance department.</div>
          </div>
        </div>
      </section>
    </div>`;
}

/* ---- OFFERS ---- */
function renderOffers() {
  appEl.innerHTML = `
    <div class="offers-page-container">
      <div class="offers-header">
        <h1>Exclusive <span>Offers</span></h1>
        <p>Limited-time deals on premium construction materials. Build more, spend less.</p>
      </div>
      <div class="offers-grid">
        <div class="offer-card">
          <div class="offer-badge">10% OFF</div>
          <h3>Bulk Cement Orders</h3>
          <p>Order 500+ bags of Portland Cement (OPC 53) and immediately receive a flat 10% discount on the total material cost.</p>
          <button class="claim-btn" onclick="alert('Offer claimed! Call us at +91 9999999999 to place your bulk order.')">Claim Offer</button>
        </div>
        <div class="offer-card">
          <div class="offer-badge highlight">FREE DELIVERY</div>
          <h3>TMT Rebar Transport</h3>
          <p>Secured free trucking and site delivery on all TMT Steel Rod orders exceeding 10 Metric Tons within city limits.</p>
          <button class="claim-btn" onclick="alert('Offer claimed! Call us at +91 9999999999 to place your bulk order.')">Claim Offer</button>
        </div>
        <div class="offer-card">
          <div class="offer-badge">COMBO DEAL</div>
          <h3>Foundation Pack</h3>
          <p>Purchase Cement, Sand, and Crushed Aggregates together in bulk and receive complimentary Waterproofing Compound buckets.</p>
          <button class="claim-btn" onclick="alert('Offer claimed! Call us at +91 9999999999 to place your bulk order.')">Claim Offer</button>
        </div>
      </div>
    </div>`;
}



/* ---- GALLERY ---- */
function renderGallery() {
  appEl.innerHTML = `
    <div class="gallery-page-container">
      <h1>Product <span>Gallery</span></h1>
      <div class="gallery-layout">
        <div class="gallery-text">
          <h2>Our Recent Projects &amp; Deliveries</h2>
          <p>Explore our curated gallery showcasing on-site material drops, massive inventory stocks,
          and the sheer scale of BharatBuild Store's daily operations.</p>
          <p>From fleets of heavy-duty trucks moving premium river sand, to our vast cement warehouses,
          we ensure complete transparency and robust supply chain handling.</p>
        </div>
        <div class="gallery-image-placeholder">
          <span>[ Space for Main Gallery Image / Slider ]</span>
        </div>
      </div>
    </div>`;
}

/* =====================================================================
   8. ROUTER
   ===================================================================== */
function navigateTo(page) {
  window.location.hash = page;
}

function route() {
  // Bypass router if we are on a standalone page (about, quote, products)
  const path = window.location.pathname.toLowerCase();
  if (path.includes('about') || path.includes('quote') || path.includes('product') || path.includes('cart') || path.includes('partner')) {
    return;
  }
  const hash = (window.location.hash || '#home').replace('#', '').toLowerCase().trim();

  switch (hash) {
    case 'home':
    case '':
      renderHome(); break;
    case 'offers':
      renderOffers(); break;
    case 'gallery':
      renderGallery(); break;
    default:
      renderHome();
  }

  // Scroll to top on page change
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile menu on navigation
  closeMenu();
}

/* =====================================================================
   9. HAMBURGER / MOBILE MENU
   ===================================================================== */
function closeMenu() {
  hamburgerEl.classList.remove('open');
  navLinksEl.classList.remove('open');
}

/* =====================================================================
   10. INIT
   ===================================================================== */
function init() {
  // Set copyright year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Load cart from localStorage
  loadCart();

  // Hash-based router
  window.addEventListener('hashchange', route);
  route(); // render initial page

  // Cart toggle
  cartToggleEl.addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  cartOverlayEl.addEventListener('click', closeCart);

  // Hamburger toggle
  hamburgerEl.addEventListener('click', () => {
    hamburgerEl.classList.toggle('open');
    navLinksEl.classList.toggle('open');
  });

  // Close menu on scroll
  window.addEventListener('scroll', () => {
    if (navLinksEl.classList.contains('open')) closeMenu();
  });

  // Update cart icon on load
  updateCartIcon();

  // FAQ Accordion click and click-away listener
  document.addEventListener('click', e => {
    const questionEl = e.target.closest('.faq-question');
    if (questionEl) {
      const itemEl = questionEl.parentElement;
      const isActive = itemEl.classList.contains('active');
      
      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // Toggle the clicked one
      if (!isActive) {
        itemEl.classList.add('active');
      }
    } else {
      // Close all if clicked outside
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
