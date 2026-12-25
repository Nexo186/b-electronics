/*
 * Shop page: live search, category filters and sorting.
 * The catalogue comes from products.js, so there is only one list to maintain.
 */
(function () {
  'use strict';

  const B = window.B;
  const grid = document.getElementById('product-grid');
  if (!grid || !B || !Array.isArray(B.products)) return;

  const products = B.products;
  const searchInput = document.getElementById('shop-search');
  const searchClear = document.getElementById('search-clear');
  const sortSelect = document.getElementById('shop-sort');
  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  const clearButtons = Array.from(document.querySelectorAll('[data-clear-filters]'));
  const countLabel = document.getElementById('results-count');
  const emptyState = document.getElementById('shop-empty');
  const emptyMessage = document.getElementById('empty-message');

  const categories = ['all'].concat(
    Array.from(new Set(products.map((product) => product.category)))
  );

  const params = new URLSearchParams(window.location.search);
  const requestedCategory = (params.get('category') || '').toLowerCase();

  const state = {
    query: '',
    category: categories.includes(requestedCategory) ? requestedCategory : 'all',
    sort: 'featured'
  };

  function matchesQuery(product) {
    const terms = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return true;
    const haystack = [
      product.name,
      product.categoryLabel,
      product.tagline,
      product.shortDescription,
      product.description
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  }

  function matchesCategory(product) {
    return state.category === 'all' || product.category === state.category;
  }

  function sortProducts(list) {
    const sorted = list.slice();
    switch (state.sort) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
  }

  function syncUrl() {
    const next = new URLSearchParams();
    if (state.category !== 'all') next.set('category', state.category);
    const query = next.toString();
    const url = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
    window.history.replaceState(null, '', url);
  }

  function updateChips() {
    chips.forEach((chip) => {
      const category = chip.dataset.filter;
      chip.setAttribute('aria-pressed', String(category === state.category));
      const counter = chip.querySelector('[data-filter-count]');
      if (counter) {
        const total = products.filter(
          (product) => matchesQuery(product) && (category === 'all' || product.category === category)
        ).length;
        counter.textContent = String(total);
      }
    });
  }

  function updateClearButtons() {
    const dirty = state.query !== '' || state.category !== 'all' || state.sort !== 'featured';
    clearButtons.forEach((button) => {
      button.hidden = !dirty;
    });
    if (searchClear) searchClear.hidden = state.query === '';
  }

  function emptyMessageFor() {
    const chunk = state.query ? '“' + state.query.trim() + '”' : 'those filters';
    const where =
      state.category === 'all'
        ? ''
        : ' in ' + (chips.find((chip) => chip.dataset.filter === state.category)?.firstChild.textContent.trim() || state.category);
    return 'Nothing in the workshop matches ' + chunk + where + '. Try a broader word or reset the filters.';
  }

  function render() {
    const visible = sortProducts(products.filter((product) => matchesQuery(product) && matchesCategory(product)));

    updateChips();
    updateClearButtons();

    grid.innerHTML = visible.map((product) => B.renderProductCard(product)).join('');
    grid.hidden = visible.length === 0;

    if (emptyState) {
      emptyState.hidden = visible.length !== 0;
      if (emptyMessage) emptyMessage.textContent = emptyMessageFor();
    }

    if (countLabel) {
      if (state.query === '' && state.category === 'all') {
        countLabel.innerHTML = 'Showing all <strong>' + products.length + '</strong> products';
      } else if (visible.length === 1) {
        countLabel.innerHTML = 'Showing <strong>1</strong> of ' + products.length + ' products';
      } else {
        countLabel.innerHTML =
          'Showing <strong>' + visible.length + '</strong> of ' + products.length + ' products';
      }
    }
  }

  function resetFilters() {
    state.query = '';
    state.category = 'all';
    state.sort = 'featured';
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'featured';
    syncUrl();
    render();
    if (searchInput) searchInput.focus();
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value.trim();
      render();
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      state.query = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      render();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      render();
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.category = chip.dataset.filter;
      syncUrl();
      render();
    });
  });

  clearButtons.forEach((button) => button.addEventListener('click', resetFilters));

  if (sortSelect) sortSelect.value = state.sort;
  render();
})();
