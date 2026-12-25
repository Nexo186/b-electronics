/*
 * Home page: fill the featured-products grid from the shared catalogue.
 */
(function () {
  'use strict';

  const grid = document.getElementById('featured-grid');
  if (!grid || !window.B || !Array.isArray(window.B.products)) return;

  const featured = window.B.products.filter((product) => product.featured).slice(0, 4);
  grid.innerHTML = featured.map((product) => window.B.renderProductCard(product)).join('');
})();
