/*
 * B shared behaviour
 * ---------------------
 * Loaded on every page after products.js. Handles:
 * - the localStorage bag and its header counter
 * - toasts, mobile navigation and active links
 * - reusable product-card markup for the home, shop and product pages
 */
(function () {
  'use strict';

  const B = (window.B = window.B || {});
  const STORAGE_KEY = 'b-cart-v1';
  const MAX_QTY = 10;
  const FREE_SHIPPING_AT = 75;
  const SHIPPING_FLAT = 8;

  const money = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  const icons = {
    check:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 6.8"/></svg>',
    plus:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.9 6.4.9-4.7 4.5 1.2 6.4-5.7-3.1-5.7 3.1 1.2-6.4L2.8 9.6l6.4-.9L12 2.8Z"/></svg>'
  };

  function getProduct(id) {
    return (B.products || []).find((product) => product.id === id);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function clampQty(value) {
    const number = Math.floor(Number(value));
    if (!Number.isFinite(number)) return 1;
    return Math.min(MAX_QTY, Math.max(1, number));
  }

  function normalizeCart(raw) {
    if (!Array.isArray(raw)) return [];
    const merged = new Map();
    raw.forEach((item) => {
      if (!item || typeof item.id !== 'string' || !getProduct(item.id)) return;
      const qty = Number(item.qty);
      if (!Number.isFinite(qty) || qty < 1) return;
      const next = (merged.get(item.id) || 0) + Math.floor(qty);
      merged.set(item.id, Math.min(MAX_QTY, next));
    });
    return Array.from(merged, ([id, qty]) => ({ id, qty }));
  }

  function readCart() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeCart(JSON.parse(raw)) : [];
    } catch (error) {
      return [];
    }
  }

  function cartCount(cart) {
    return (cart || readCart()).reduce((total, item) => total + item.qty, 0);
  }

  function cartSubtotal(cart) {
    return (cart || readCart()).reduce((total, item) => {
      const product = getProduct(item.id);
      return product ? total + product.price * item.qty : total;
    }, 0);
  }

  function getShipping(subtotal) {
    if (subtotal <= 0) return 0;
    return subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FLAT;
  }

  let toastTimer = null;

  function showToast(message, options) {
    const settings = options || {};
    const region = document.getElementById('toast-region');
    if (!region) return;

    region.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');

    const icon = document.createElement('span');
    icon.className = 'toast__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = icons.check;

    const text = document.createElement('span');
    text.className = 'toast__msg';
    text.textContent = message;

    toast.append(icon, text);

    if (settings.link) {
      const link = document.createElement('a');
      link.className = 'toast__link';
      link.href = settings.link;
      link.textContent = settings.linkText || 'View';
      toast.append(link);
    }

    region.appendChild(toast);
    window.requestAnimationFrame(() => toast.classList.add('is-visible'));

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      window.setTimeout(() => toast.remove(), 260);
    }, settings.duration || 4200);
  }

  function updateCartUI(cart, options) {
    const settings = options || {};
    const safeCart = cart || readCart();
    const count = cartCount(safeCart);

    document.querySelectorAll('[data-cart-count]').forEach((badge) => {
      badge.textContent = String(count);
    });

    document.querySelectorAll('a[href="cart.html"]').forEach((link) => {
      link.classList.toggle('has-items', count > 0);
      link.setAttribute(
        'aria-label',
        count === 0
          ? 'Shopping bag, empty'
          : 'Shopping bag, ' + count + (count === 1 ? ' item' : ' items')
      );
    });

    if (settings.bump) {
      document.querySelectorAll('.cart-link__count').forEach((badge) => {
        badge.classList.remove('is-bumped');
        void badge.offsetWidth;
        badge.classList.add('is-bumped');
      });
    }
  }

  function emitCartChange(cart, options) {
    window.dispatchEvent(
      new CustomEvent('b:cart-change', { detail: { cart: cart, options: options || {} } })
    );
  }

  function saveCart(cart, options) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      showToast('Your browser blocked local storage, so the bag could not be saved.');
    }
    updateCartUI(cart, options);
    emitCartChange(cart, options);
  }

  function addToCart(id, qty) {
    const product = getProduct(id);
    if (!product) return false;

    const amount = clampQty(qty == null ? 1 : qty);
    const cart = readCart();
    const line = cart.find((item) => item.id === id);

    if (line) {
      if (line.qty >= MAX_QTY) {
        showToast('You can add up to ' + MAX_QTY + ' of each item per bag.');
        return false;
      }
      const room = MAX_QTY - line.qty;
      const added = Math.min(room, amount);
      line.qty += added;
      saveCart(cart, { bump: true });
      if (added < amount) {
        showToast('Bag limit reached — ' + product.name + ' quantity set to ' + MAX_QTY + '.');
      } else {
        showToast(product.name + ' added to your bag.', { link: 'cart.html', linkText: 'View bag' });
      }
      return true;
    }

    cart.push({ id: id, qty: amount });
    saveCart(cart, { bump: true });
    showToast(product.name + ' added to your bag.', { link: 'cart.html', linkText: 'View bag' });
    return true;
  }

  function setCartQty(id, qty) {
    const cart = readCart();
    const line = cart.find((item) => item.id === id);
    if (!line) return;
    line.qty = clampQty(qty);
    saveCart(cart);
  }

  function removeFromCart(id) {
    const cart = readCart().filter((item) => item.id !== id);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function renderProductCard(product) {
    const accentBadge = product.badge === 'New' || product.badge === 'Best seller';
    const badge = product.badge
      ? '<span class="badge' + (accentBadge ? ' badge--accent' : '') + '">' +
        escapeHtml(product.badge) + '</span>'
      : '';
    const name = escapeHtml(product.name);
    const href = 'product.html?id=' + encodeURIComponent(product.id);

    return (
      '<article class="product-card" data-product-card="' + escapeHtml(product.id) + '">' +
        '<a class="product-card__media" href="' + href + '" aria-label="View ' + name + ' details">' +
          '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.imageAlt) +
          '" width="1000" height="1000" loading="lazy" decoding="async">' +
          badge +
        '</a>' +
        '<div class="product-card__body">' +
          '<div class="product-card__meta">' +
            '<span>' + escapeHtml(product.categoryLabel) + '</span>' +
            '<span class="rating" aria-label="Rated ' + product.rating + ' out of 5 from ' +
              product.reviews + ' reviews"><span class="rating__star" aria-hidden="true">' +
              icons.star + '</span>' + product.rating.toFixed(1) +
              ' <span class="rating__count">(' + product.reviews + ')</span></span>' +
          '</div>' +
          '<h3 class="product-card__title"><a href="' + href + '">' + name + '</a></h3>' +
          '<p class="product-card__tagline">' + escapeHtml(product.tagline) + '</p>' +
          '<div class="product-card__footer">' +
            '<p class="price">' + formatPrice(product.price) + '</p>' +
            '<button class="btn btn--small btn--ink product-card__add" type="button" data-add-to-cart="' +
              escapeHtml(product.id) + '" aria-label="Add ' + name + ' to bag">Add to bag ' +
              icons.plus + '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function formatPrice(value) {
    return money.format(Number(value) || 0);
  }

  function flashAdded(button) {
    if (!button) return;
    if (button._addedTimer) window.clearTimeout(button._addedTimer);
    if (!button.dataset.originalHtml) button.dataset.originalHtml = button.innerHTML;
    button.classList.add('is-added');
    button.innerHTML = 'Added to bag ' + icons.check;
    button._addedTimer = window.setTimeout(() => {
      button.innerHTML = button.dataset.originalHtml;
      button.classList.remove('is-added');
    }, 1400);
  }

  function setActiveNav(target) {
    document.querySelectorAll('[data-nav]').forEach((link) => {
      const isActive = link.dataset.nav === target;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function refreshCartUI() {
    const cart = readCart();
    updateCartUI(cart, { bump: true });
    emitCartChange(cart, { bump: true });
  }

  function initMobileMenu() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    if (!toggle || !menu) return;

    function setMenu(open, returnFocus) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
      if (open) {
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus({ preventScroll: true });
      } else if (returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener('click', () => setMenu(menu.hidden, false));

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false, false));
    });

    document.addEventListener('click', (event) => {
      if (menu.hidden) return;
      if (menu.contains(event.target) || toggle.contains(event.target)) return;
      setMenu(false, false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) setMenu(false, true);
    });

    const desktop = window.matchMedia('(min-width: 961px)');
    const handleChange = (event) => {
      if (event.matches && !menu.hidden) setMenu(false, false);
    };
    if (typeof desktop.addEventListener === 'function') desktop.addEventListener('change', handleChange);
    else if (typeof desktop.addListener === 'function') desktop.addListener(handleChange);
  }

  function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initQuickAdd() {
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-add-to-cart]');
      if (!button) return;
      const added = addToCart(button.dataset.addToCart, Number(button.dataset.qty || 1));
      if (added) flashAdded(button);
    });
  }

  function initShared() {
    const page = document.body.dataset.page || 'home';
    setActiveNav(page === 'product' ? 'halo-one' : page);

    document.querySelectorAll('[data-year]').forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });

    updateCartUI(readCart());
    initMobileMenu();
    initHeader();
    initQuickAdd();

    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEY || event.key === null) refreshCartUI();
    });
  }

  Object.assign(B, {
    STORAGE_KEY: STORAGE_KEY,
    MAX_QTY: MAX_QTY,
    FREE_SHIPPING_AT: FREE_SHIPPING_AT,
    SHIPPING_FLAT: SHIPPING_FLAT,
    icons: icons,
    getProduct: getProduct,
    getCart: readCart,
    addToCart: addToCart,
    setCartQty: setCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    cartCount: cartCount,
    cartSubtotal: cartSubtotal,
    getShipping: getShipping,
    formatPrice: formatPrice,
    escapeHtml: escapeHtml,
    renderProductCard: renderProductCard,
    showToast: showToast,
    flashAdded: flashAdded,
    setActiveNav: setActiveNav,
    updateCartUI: updateCartUI,
    refreshCartUI: refreshCartUI
  });

  initShared();
})();
