/*
 * Product page
 * ------------
 * product.html?id=<product-id> renders any item from products.js.
 * With no id it falls back to the flagship Halo One. Unknown ids get a
 * friendly "not found" state instead of a broken page.
 */
(function () {
  'use strict';

  const B = window.B;
  const view = document.getElementById('product-view');
  const missing = document.getElementById('product-missing');
  if (!B || !view || !missing) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const product = requestedId ? B.getProduct(requestedId) : B.getProduct('halo-one');

  const metaDescription = document.getElementById('meta-description');

  function showMissing() {
    view.hidden = true;
    missing.hidden = false;
    document.title = 'Product not found | B';
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'We could not find that product. Browse the full B electronics collection instead.'
      );
    }
    B.setActiveNav('shop');
  }

  if (!product) {
    showMissing();
    return;
  }

  const $ = (selector, root) => (root || document).querySelector(selector);
  const esc = B.escapeHtml;

  document.title = product.name + ' — ' + product.categoryLabel + ' | B';
  if (metaDescription) {
    metaDescription.setAttribute(
      'content',
      product.name + ': ' + product.shortDescription + ' ' + product.tagline
    );
  }

  B.setActiveNav(product.id === 'halo-one' ? 'halo-one' : 'shop');

  const image = $('[data-product-image]');
  image.src = product.image;
  image.alt = product.imageAlt;

  $('[data-product-category]').textContent = product.categoryLabel;
  $('[data-product-name]').textContent = product.name;
  $('[data-product-tagline]').textContent = product.tagline;
  $('[data-product-price]').textContent = B.formatPrice(product.price);
  $('[data-product-rating]').textContent = product.rating.toFixed(1);
  $('[data-product-reviews]').textContent = '(' + product.reviews + ' reviews)';
  $('[data-product-description]').textContent = product.description;
  $('[data-product-stock]').textContent = product.stock;

  const crumb = $('[data-product-crumb]');
  if (crumb) crumb.textContent = product.name;

  const badge = $('[data-product-badge]');
  if (badge) {
    badge.textContent = product.badge || '';
    badge.hidden = !product.badge;
    badge.classList.toggle(
      'badge--accent',
      product.badge === 'New' || product.badge === 'Best seller'
    );
  }

  $('[data-product-highlights]').innerHTML = product.highlights
    .map((item) => '<li>' + esc(item) + '</li>')
    .join('');

  $('[data-product-specs]').innerHTML = product.specs
    .map(
      (row) =>
        '<div class="spec-list__row"><dt>' +
        esc(row[0]) +
        '</dt><dd>' +
        esc(row[1]) +
        '</dd></div>'
    )
    .join('');

  $('[data-product-box]').innerHTML = product.box
    .map((item) => '<li>' + esc(item) + '</li>')
    .join('');

  // Quantity and add-to-bag form
  const form = document.getElementById('add-to-bag-form');
  const quantityInput = document.getElementById('product-qty');
  const minusButton = $('[data-qty-minus]');
  const plusButton = $('[data-qty-plus]');
  const addButton = $('[data-product-add]');

  function clamp(value) {
    const number = Math.floor(Number(value));
    if (!Number.isFinite(number)) return 1;
    return Math.min(B.MAX_QTY, Math.max(1, number));
  }

  function setQty(value) {
    const qty = clamp(value);
    quantityInput.value = String(qty);
    minusButton.disabled = qty <= 1;
    plusButton.disabled = qty >= B.MAX_QTY;
    addButton.innerHTML =
      'Add to bag — <span data-product-add-price>' + B.formatPrice(product.price * qty) + '</span>';
    addButton.classList.remove('is-added');
    delete addButton.dataset.originalHtml;
  }

  minusButton.addEventListener('click', () => setQty(Number(quantityInput.value) - 1));
  plusButton.addEventListener('click', () => setQty(Number(quantityInput.value) + 1));
  quantityInput.addEventListener('change', () => setQty(quantityInput.value));
  quantityInput.addEventListener('blur', () => setQty(quantityInput.value));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const qty = clamp(quantityInput.value);
    setQty(qty);
    const added = B.addToCart(product.id, qty);
    if (added) B.flashAdded(addButton);
  });

  setQty(1);

  // "Pairs well with" — same category first, then the highest rated.
  const relatedGrid = document.getElementById('related-grid');
  if (relatedGrid) {
    const related = B.products
      .filter((item) => item.id !== product.id)
      .sort((a, b) => {
        const sameA = a.category === product.category ? 1 : 0;
        const sameB = b.category === product.category ? 1 : 0;
        return sameB - sameA || b.rating - a.rating;
      })
      .slice(0, 3);
    relatedGrid.innerHTML = related.map((item) => B.renderProductCard(item)).join('');
  }
})();
