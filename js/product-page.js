/* =====================================================================
   BharatBuild Store — Standalone Products Page Logic
   ===================================================================== */

'use strict';

/* =====================================================================
   1. STATE & GLOBAL CONFIG
   ===================================================================== */
let cart = [];
let activeCategory = 'Cement';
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
  refreshProductButtons();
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
   7. PRICE & CARD ACTION HTML HELPERS
   ===================================================================== */
function buildPriceHTML(product) {
  if (product.offerPrice) {
    const pct = Math.round((1 - product.offerPrice / product.retailPrice) * 100);
    return `
      <div class="price-row">
        <span class="price-offer">₹ ${product.offerPrice}</span>
        <span class="price-retail-strike">₹ ${product.retailPrice}</span>
        <span class="off-badge">${pct}% OFF</span>
      </div>`;
  }
  return `<div class="price-row"><span class="price-retail">₹ ${product.retailPrice || product.price}</span></div>`;
}

function buildCardAction(product) {
  if (!product.inStock) {
    return `<button class="view-more-btn" disabled>Out of Stock</button>`;
  }
  const qty = getItemQty(product._id);
  if (qty === 0) {
    return `<button class="view-more-btn" onclick="event.stopPropagation(); addToCart('${product._id}')">Add to Cart</button>`;
  }
  return `
    <div class="qty-control" onclick="event.stopPropagation()">
      <button onclick="event.stopPropagation(); removeFromCart('${product._id}')">−</button>
      <span>${qty}</span>
      <button onclick="event.stopPropagation(); addToCart('${product._id}')">+</button>
    </div>`;
}

/* =====================================================================
   8. DYNAMIC PRODUCTS CATALOG RENDERING
   ===================================================================== */
function renderProducts() {
  const categories = Object.keys(PRODUCTS_DATA);

  const sidebarHTML = categories.map(cat => `
    <div class="sidebar-item ${cat === activeCategory ? 'active' : ''}"
         onclick="setActiveCategory('${cat}')">${cat}</div>`
  ).join('');

  appEl.innerHTML = `
    <div class="product-page-container">
      <div class="product-header">
        <h1>Our Core <span>Products</span></h1>
        <p>Select a category to view the premium grade materials available.</p>
      </div>
      <div class="product-layout">
        <div class="product-sidebar" id="product-sidebar">${sidebarHTML}</div>
        <div class="product-content-area" id="product-content">
          ${renderProductGrid(activeCategory)}
        </div>
      </div>
    </div>`;
}

function renderProductGrid(category) {
  const products = PRODUCTS_DATA[category] || [];
  const cards = products.map(prod => {
    const outOfStockBadge = !prod.inStock ? `<div class="sold-out-badge">Sold Out</div>` : '';
    const imgFilter = prod.inStock ? '' : 'grayscale(100%) opacity(70%) blur(1px)';

    return `
      <div class="product-card" data-product-id="${prod._id}"
           onclick="openProductModal('${prod._id}', '${category}')">
         <div class="product-image-placeholder">
          ${outOfStockBadge}
          <img src="${prod.imageUrl}" alt="${prod.title}"
               style="filter:${imgFilter}"
               onerror="this.style.display='none'" />
        </div>
        <div class="product-card-body">
          <h3 class="product-name">${prod.title}</h3>
          <p class="product-desc">${prod.desc}</p>
          <div onclick="event.stopPropagation()" class="card-action-area">
            ${buildPriceHTML(prod)}
            ${buildCardAction(prod)}
          </div>
        </div>
      </div>`;
  }).join('');

  return `
    <h2 class="category-title">${category}</h2>
    <div class="product-grid">${cards}</div>`;
}

function setActiveCategory(cat) {
  activeCategory = cat;
  // Update sidebar active state
  document.querySelectorAll('.sidebar-item').forEach(el => {
    el.classList.toggle('active', el.textContent.trim() === cat);
  });
  // Refresh content area
  const contentEl = document.getElementById('product-content');
  if (contentEl) contentEl.innerHTML = renderProductGrid(cat);

  // Sync back to URL hash (without scrolling)
  if (window.location.hash.replace('#', '') !== cat) {
    history.replaceState(null, null, '#' + cat);
  }
}

function refreshProductButtons() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    const productId = card.getAttribute('data-product-id');
    if (!productId) return;
    const product = findProduct(productId);
    if (!product) return;
    const actionEl = card.querySelector('.card-action-area');
    if (actionEl) actionEl.innerHTML = buildCardAction(product);
  });
}

/* =====================================================================
   9. PRODUCT DETAILS MODAL
   ===================================================================== */
function openProductModal(productId, category) {
  const product = findProduct(productId);
  if (!product) return;
  const unit = UNIT_MAP[category] || 'unit';

  const priceSectionHTML = product.offerPrice
    ? `<span style="color:#E67E22;font-weight:800;font-size:1.3rem;">₹ ${product.offerPrice}</span>
       <span style="text-decoration:line-through;color:#999;font-size:1rem;">₹ ${product.retailPrice}</span>
       <span style="background:#E67E22;color:#fff;font-size:0.75rem;font-weight:700;border-radius:4px;padding:2px 7px;">
          ${Math.round((1 - product.offerPrice / product.retailPrice) * 100)}% OFF
       </span>
       <span style="color:#888;font-size:0.85rem;">/ ${unit}</span>`
    : `<span style="color:#1A2530;font-weight:800;font-size:1.3rem;">₹ ${product.retailPrice || product.price} / ${unit}</span>`;

  const outOfStockBadge = !product.inStock
    ? `<div style="position:absolute;top:0;left:0;background:#e0e0e0;color:#555;padding:4px 8px;font-size:12px;font-weight:bold;border-bottom-right-radius:4px;z-index:2;">Sold Out</div>`
    : '';

  const imgFilter = product.inStock ? '' : 'filter: grayscale(100%) opacity(70%) blur(1px);';

  const btnHTML = !product.inStock
    ? `<button class="pd-btn-cart" disabled>Out of Stock</button>`
    : `<button class="pd-btn-cart" id="modal-cart-btn" onclick="handleModalAddToCart('${product._id}')">Add to Cart</button>`;

  productModalEl.innerHTML = `
    <div class="pd-overlay" id="pd-overlay-bg" onclick="closeProductModal()">
      <div class="pd-modal-box" onclick="event.stopPropagation()">
        <button class="pd-close-btn" onclick="closeProductModal()">&times;</button>
        <div class="pd-modal-content">
          <div class="pd-left-panel">
            <div class="pd-image-wrapper" style="position:relative;">
              ${outOfStockBadge}
              <img src="${product.imageUrl}"
                   alt="${product.title}"
                   style="width:100%;height:100%;object-fit:cover;${imgFilter}"
                   onerror="this.parentElement.innerHTML='<span style=color:#94a3b8;font-weight:500;>No Image</span>'" />
            </div>
            <h2 class="pd-product-name">${product.title}</h2>
            <div class="pd-product-price">${priceSectionHTML}</div>
          </div>
          <div class="pd-right-panel">
            <h3 class="pd-desc-title">Product Description</h3>
            <p class="pd-desc-text">${product.desc}</p>
            <span class="pd-unit-badge">Unit: per ${unit}</span>
            <div class="pd-action-buttons">
              ${btnHTML}
              <button class="pd-btn-inquire" onclick="alert('Our team will call you within 24 hours for this inquiry.')">Inquire Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  productModalEl.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function handleModalAddToCart(productId) {
  addToCart(productId);
  const btn = document.getElementById('modal-cart-btn');
  if (btn) {
    btn.textContent = 'Added to Cart ✓';
    btn.classList.add('added');
    btn.disabled = true;
    setTimeout(() => {
      if (btn) {
        btn.textContent = 'Add to Cart';
        btn.classList.remove('added');
        btn.disabled = false;
      }
    }, 2000);
  }
}

function closeProductModal() {
  productModalEl.innerHTML = '';
  productModalEl.style.display = 'none';
  document.body.style.overflow = '';
}

// Close modal with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (productModalEl.style.display !== 'none') closeProductModal();
    else if (isCartOpen) closeCart();
  }
});

/* =====================================================================
   10. MOBILE MENU
   ===================================================================== */
function closeMenu() {
  hamburgerEl.classList.remove('open');
  navLinksEl.classList.remove('open');
}

/* =====================================================================
   11. HASH ROUTING & INITIALIZATION
   ===================================================================== */
function route() {
  const hash = (window.location.hash || '').replace('#', '').trim();
  const validCategories = Object.keys(PRODUCTS_DATA);
  const matchedCat = validCategories.find(c => c.toLowerCase() === hash.toLowerCase());
  
  if (matchedCat) {
    setActiveCategory(matchedCat);
  } else {
    setActiveCategory(validCategories[0]);
  }
}

function init() {
  // Set copyright year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Load and display cart
  loadCart();
  updateCartIcon();
  
  // Render products structure
  renderProducts();

  // Handle active category based on URL hash
  window.addEventListener('hashchange', route);
  route();

  // Cart drawer toggles
  cartToggleEl.addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  cartOverlayEl.addEventListener('click', closeCart);

  // Hamburger toggles
  hamburgerEl.addEventListener('click', () => {
    hamburgerEl.classList.toggle('open');
    navLinksEl.classList.toggle('open');
  });

  // Close menu on scroll
  window.addEventListener('scroll', () => {
    if (navLinksEl.classList.contains('open')) closeMenu();
  });
}

document.addEventListener('DOMContentLoaded', init);
