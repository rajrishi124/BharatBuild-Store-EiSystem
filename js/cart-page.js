/* =====================================================================
   BharatBuild Store — Standalone Cart Page Logic
   ===================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const contentEl = document.getElementById('cart-page-content');

  function renderCartPage() {
    let localCart = [];
    try {
      localCart = JSON.parse(localStorage.getItem('bb_cart')) || [];
    } catch (e) {
      localCart = [];
    }

    if (localCart.length === 0) {
      contentEl.innerHTML = `
        <div class="cart-page-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#E67E22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <h2>Your Cart is Empty</h2>
          <p>You haven't added any products to your cart yet.</p>
          <button class="btn-shop-now" onclick="window.location.href='product.html'">Browse Products</button>
        </div>`;
      return;
    }

    let itemsHTML = '';
    let totalMRP = 0;
    let totalDiscount = 0;
    let totalItems = 0;

    localCart.forEach(item => {
      const prod = findProduct(item._id);
      if (!prod) return;

      const qty = item.qty;
      const unit = UNIT_MAP[prod.category] || 'unit';
      const isOffer = !!prod.offerPrice;
      const displayPrice = isOffer ? prod.offerPrice : prod.retailPrice;
      const displayMRP = prod.retailPrice;
      
      const itemSubtotal = displayPrice * qty;
      const itemMRPVal = displayMRP * qty;
      
      totalMRP += itemMRPVal;
      totalItems += qty;
      
      if (isOffer) {
        totalDiscount += (displayMRP - displayPrice) * qty;
      }

      itemsHTML += `
        <div class="cart-page-item" data-id="${prod._id}">
          <div class="cart-page-item-img">
            <img src="${prod.imageUrl}" alt="${prod.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22><rect width=%2280%22 height=%2280%22 fill=%22%231a2e3d%22/><text x=%2250%%25%22 y=%2250%%25%22 text-anchor=%22middle%22 fill=%22%23555%22 font-size=%2210%22 dy=%22.3em%22>IMG</text></svg>'" />
          </div>
          <div class="cart-page-item-info">
            <span class="cart-page-item-title">${prod.title}</span>
            <div class="cart-page-item-price-row">
              <span class="cart-page-item-price">₹${displayPrice} / ${unit}</span>
              ${isOffer ? `<span class="cart-page-item-mrp">₹${displayMRP}</span>` : ''}
              ${isOffer ? `<span class="cart-page-item-off">${Math.round((displayMRP - displayPrice) / displayMRP * 100)}% OFF</span>` : ''}
            </div>
          </div>
          <div class="cart-page-item-qty">
            <button class="btn-qty-minus" data-id="${prod._id}">-</button>
            <span>${qty}</span>
            <button class="btn-qty-plus" data-id="${prod._id}">+</button>
          </div>
          <button class="btn-delete-item" data-id="${prod._id}" aria-label="Delete item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </div>`;
    });

    const totalAmount = totalMRP - totalDiscount;

    contentEl.innerHTML = `
      <div class="cart-layout">
        <!-- Left: Cart list -->
        <div class="cart-items-panel">
          ${itemsHTML}
        </div>

        <!-- Right: Summary & form -->
        <div class="cart-summary-panel">
          <div class="cart-summary-card">
            <h3>Price Details</h3>
            <div class="cart-summary-row">
              <span>Price (${totalItems} items)</span>
              <span>₹${totalMRP}</span>
            </div>
            <div class="cart-summary-row" style="color: #2ECC71;">
              <span>Discount</span>
              <span>-₹${totalDiscount}</span>
            </div>
            <div class="cart-summary-row">
              <span>Delivery Charges</span>
              <span style="color: #2ECC71;">FREE</span>
            </div>
            <div class="cart-summary-row" style="border-top: 1px dashed rgba(6, 22, 33, 0.1); margin-top: 1rem; padding-top: 1rem; font-weight: 800; font-size: 1.1rem; color: #1A2530;">
              <span>Total Amount</span>
              <span style="color: #E67E22;">₹${totalAmount}</span>
            </div>
          </div>

          <div class="cart-checkout-card">
            <h3>Checkout Details</h3>
            <form id="cart-checkout-form">
              <div class="quote-form-group">
                <div class="quote-item-field">
                  <label for="checkout-name">Full Name *</label>
                  <input type="text" id="checkout-name" class="quote-input" placeholder="Your Name" required />
                </div>
              </div>
              <div class="quote-form-group">
                <div class="quote-item-field">
                  <label for="checkout-phone">Phone Number *</label>
                  <input type="tel" id="checkout-phone" class="quote-input" placeholder="e.g. +91 9999999999" required />
                </div>
              </div>
              <div class="quote-form-group">
                <div class="quote-item-field">
                  <label for="checkout-address">Delivery Site Address *</label>
                  <input type="text" id="checkout-address" class="quote-input" placeholder="e.g. Teghra, Begusarai" required />
                </div>
              </div>
              <button type="submit" class="btn-place-inquiry">Place Order</button>
            </form>
          </div>
        </div>
      </div>`;

    // Bind quantity change events
    contentEl.querySelectorAll('.btn-qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        updateQty(btn.getAttribute('data-id'), -1);
      });
    });

    contentEl.querySelectorAll('.btn-qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        updateQty(btn.getAttribute('data-id'), 1);
      });
    });

    contentEl.querySelectorAll('.btn-delete-item').forEach(btn => {
      btn.addEventListener('click', () => {
        deleteItem(btn.getAttribute('data-id'));
      });
    });

    // Form Submission
    const checkoutForm = document.getElementById('cart-checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your order! We have received your order and will contact you within 24 hours.');
        
        // Clear cart
        localStorage.removeItem('bb_cart');
        if (typeof cart !== 'undefined') {
          cart = [];
        }
        if (typeof updateCartIcon === 'function') {
          updateCartIcon();
        }
        if (typeof renderCartDrawer === 'function') {
          renderCartDrawer();
        }
        renderCartPage();
      });
    }
  }

  function updateQty(productId, change) {
    let localCart = JSON.parse(localStorage.getItem('bb_cart')) || [];
    const idx = localCart.findIndex(item => item._id == productId);
    if (idx !== -1) {
      localCart[idx].qty += change;
      if (localCart[idx].qty <= 0) {
        localCart.splice(idx, 1);
      }
      localStorage.setItem('bb_cart', JSON.stringify(localCart));
      
      if (typeof cart !== 'undefined') {
        cart = localCart;
      }
      if (typeof updateCartIcon === 'function') {
        updateCartIcon();
      }
      if (typeof renderCartDrawer === 'function') {
        renderCartDrawer();
      }
      renderCartPage();
    }
  }

  function deleteItem(productId) {
    let localCart = JSON.parse(localStorage.getItem('bb_cart')) || [];
    localCart = localCart.filter(item => item._id != productId);
    localStorage.setItem('bb_cart', JSON.stringify(localCart));
    
    if (typeof cart !== 'undefined') {
      cart = localCart;
    }
    if (typeof updateCartIcon === 'function') {
      updateCartIcon();
    }
    if (typeof renderCartDrawer === 'function') {
      renderCartDrawer();
    }
    renderCartPage();
  }

  setTimeout(renderCartPage, 100);
});
