/* =====================================================================
   BharatBuild Store — Standalone Quote Page Logic
   ===================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('quote-items-container');
  const btnAdd = document.getElementById('btn-add-row');
  const form = document.getElementById('quote-form');

  let rowIndex = 0;

  // Add a new row to the quote item list
  function addQuoteRow() {
    rowIndex++;
    const rowId = `quote-row-${rowIndex}`;

    const rowHTML = `
      <div class="quote-item-row" id="${rowId}">
        <div class="quote-item-field">
          <label for="cat-${rowId}">Category *</label>
          <select id="cat-${rowId}" class="quote-select quote-category-select" required>
            <option value="" disabled selected>Select Category</option>
            ${Object.keys(PRODUCTS_DATA).map(cat => `<option value="${cat}">${cat}</option>`).join('')}
          </select>
        </div>
        <div class="quote-item-field">
          <label for="prod-${rowId}">Product *</label>
          <select id="prod-${rowId}" class="quote-select quote-product-select" required disabled>
            <option value="" disabled selected>Select Product</option>
          </select>
        </div>
        <div class="quote-item-field">
          <label for="qty-${rowId}">Quantity *</label>
          <input type="number" id="qty-${rowId}" class="quote-input" min="1" value="1" required />
        </div>
        <button type="button" class="btn-remove-row" aria-label="Remove item">×</button>
      </div>`;

    container.insertAdjacentHTML('beforeend', rowHTML);

    const newRow = document.getElementById(rowId);
    const catSelect = newRow.querySelector('.quote-category-select');
    const prodSelect = newRow.querySelector('.quote-product-select');
    const btnRemove = newRow.querySelector('.btn-remove-row');

    // Handle Category change to populate Products list
    catSelect.addEventListener('change', () => {
      const selectedCat = catSelect.value;
      const products = PRODUCTS_DATA[selectedCat] || [];

      // Enable and populate product dropdown
      prodSelect.disabled = false;
      prodSelect.innerHTML = `<option value="" disabled selected>Select Product</option>` +
        products.map(p => `<option value="${p.title}">${p.title} (${p.offerPrice ? '₹' + p.offerPrice : '₹' + p.retailPrice})</option>`).join('');
    });

    // Handle removing the row
    btnRemove.addEventListener('click', () => {
      // Allow removal only if there is more than 1 row remaining
      if (container.querySelectorAll('.quote-item-row').length > 1) {
        newRow.remove();
      } else {
        alert('Your quote request must include at least one product.');
      }
    });
  }

  // Add the first row on load
  addQuoteRow();

  // Add new rows on click
  btnAdd.addEventListener('click', addQuoteRow);

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Show confirmation pop-up
    alert('Thank you! We will go through your order within 24 hours.');

    // Reset the form
    form.reset();
    container.innerHTML = '';
    addQuoteRow();
  });
});
