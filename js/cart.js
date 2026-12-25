/*
 * Bag page
 * --------
 * Draws the saved bag, keeps totals and the free-shipping meter in sync,
 * and lets shoppers change quantities or remove lines.
 */
(function () {
  'use strict';

  const B = window.B;
  const layout = document.getElementById('cart-layout');
  const itemsRoot = document.getElementById('cart-items');
  const emptyState = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');
  const checkoutButton = document.getElementById('checkout-button');
  if (!B || !layout || !itemsRoot || !emptyState || !summary) return;

  const esc = B.escapeHtml;

  function lineMarkup(line) {
    const product = B.getProduct(line.id);
    if (!product) return '';
    const href = 'product.html?id=' + encodeURIComponent(product.id);
    const name = esc(product.name);

    return (
      '<article class="cart-item" data-cart-item="' + esc(product.id) + '">' +
        '<a class="cart-item__media" href="' + href + '" aria-label="View ' + name + ' details">' +
          '<img src="' + esc(product.image) + '" alt="' + esc(product.imageAlt) +
          '" width="1000" height="1000" loading="lazy" decoding="async">' +
        '</a>' +
        '<div class="cart-item__info">' +
          '<p class="cart-item__cat">' + esc(product.categoryLabel) + '</p>' +
          '<h2 class="cart-item__name"><a href="' + href + '">' + name + '</a></h2>' +
          '<p class="cart-item__tagline">' + esc(product.tagline) + '</p>' +
          '<div class="cart-item__controls">' +
            '<div class="qty-stepper qty-stepper--small">' +
              '<button type="button" data-cart-dec aria-label="Decrease quantity of ' + name + '"' +
                (line.qty <= 1 ? ' disabled' : '') + '>−</button>' +
              '<input type="number" value="' + line.qty + '" min="1" max="' + B.MAX_QTY +
                '" inputmode="numeric" data-cart-qty aria-label="Quantity of ' + name + '">' +
              '<button type="button" data-cart-inc aria-label="Increase quantity of ' + name + '"' +
                (line.qty >= B.MAX_QTY ? ' disabled' : '') + '>+</button>' +
            '</div>' +
            '<button class="link-button link-button--danger" type="button" data-cart-remove>Remove</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item__price">' +
          '<p class="cart-item__line-total">' + B.formatPrice(product.price * line.qty) + '</p>' +
          '<p class="cart-item__unit">' + B.formatPrice(product.price) + ' each</p>' +
        '</div>' +
      '</article>'
    );
  }

  function render(cart) {
    const safeCart = Array.isArray(cart) ? cart : B.getCart();
    const isEmpty = safeCart.length === 0;

    layout.classList.toggle('is-empty', isEmpty);
    itemsRoot.hidden = isEmpty;
    emptyState.hidden = !isEmpty;
    summary.hidden = isEmpty;

    if (isEmpty) {
      itemsRoot.innerHTML = '';
      return;
    }

    itemsRoot.innerHTML = safeCart.map(lineMarkup).join('');

    const count = B.cartCount(safeCart);
    const subtotal = B.cartSubtotal(safeCart);
    const shipping = B.getShipping(subtotal);
    const total = subtotal + shipping;
    const remaining = Math.max(0, B.FREE_SHIPPING_AT - subtotal);
    const progress = Math.min(100, Math.round((subtotal / B.FREE_SHIPPING_AT) * 100));

    const setText = (selector, value) => {
      const node = document.querySelector(selector);
      if (node) node.textContent = value;
    };

    setText('[data-summary-count]', String(count));
    setText('[data-summary-subtotal]', B.formatPrice(subtotal));
    setText('[data-summary-shipping]', shipping === 0 ? 'Free' : B.formatPrice(shipping));
    setText('[data-summary-total]', B.formatPrice(total));

    const meter = document.querySelector('[data-shipping-meter]');
    if (meter) {
      const fill = meter.querySelector('[data-shipping-fill]');
      const message = meter.querySelector('[data-shipping-message]');
      const track = meter.querySelector('.shipping-meter__track');
      if (fill) fill.style.width = progress + '%';
      if (track) track.setAttribute('aria-valuenow', String(progress));
      if (message) {
        message.textContent =
          remaining === 0
            ? 'Free shipping unlocked. Nicely done.'
            : 'Add ' + B.formatPrice(remaining) + ' more to unlock free shipping.';
      }
      meter.classList.toggle('is-complete', remaining === 0);
    }
  }

  itemsRoot.addEventListener('click', (event) => {
    const row = event.target.closest('[data-cart-item]');
    if (!row) return;
    const id = row.dataset.cartItem;
    const product = B.getProduct(id);

    if (event.target.closest('[data-cart-inc]')) {
      const input = row.querySelector('[data-cart-qty]');
      B.setCartQty(id, Number(input.value) + 1);
    } else if (event.target.closest('[data-cart-dec]')) {
      const input = row.querySelector('[data-cart-qty]');
      B.setCartQty(id, Number(input.value) - 1);
    } else if (event.target.closest('[data-cart-remove]')) {
      B.removeFromCart(id);
      if (product) B.showToast(product.name + ' removed from your bag.');
    }
  });

  itemsRoot.addEventListener('change', (event) => {
    const input = event.target.closest('[data-cart-qty]');
    if (!input) return;
    const row = input.closest('[data-cart-item]');
    if (row) B.setCartQty(row.dataset.cartItem, input.value);
  });

  window.addEventListener('b:cart-change', (event) => {
    render(event.detail && event.detail.cart);
  });

  // ---------------------------------------------------------------------------
  // Demo checkout dialog
  // ---------------------------------------------------------------------------
  const checkoutDialog = document.getElementById('checkout-dialog');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutSuccess = document.getElementById('checkout-success');
  const checkoutTotal = document.querySelector('[data-checkout-total]');
  const orderNumber = document.querySelector('[data-order-number]');

  if (checkoutDialog && checkoutForm && checkoutSuccess) {
    const checkoutFields = Array.from(checkoutForm.querySelectorAll('input[name]'));
    const checkoutOrder = ['name', 'email', 'address', 'city', 'zip', 'card', 'expiry', 'cvc'];
    let checkoutAttempted = false;

    const checkoutRules = {
      name(value) {
        const text = value.trim();
        if (!text) return 'Please enter the name for the order.';
        if (text.length < 2) return 'That name looks a little short.';
        return '';
      },
      email(value) {
        const text = value.trim();
        if (!text) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(text)) {
          return 'Enter a valid email address, like you@example.com.';
        }
        return '';
      },
      address(value) {
        const text = value.trim();
        if (!text) return 'Please enter a street address.';
        if (text.length < 5) return 'Please enter your full street address.';
        return '';
      },
      city(value) {
        const text = value.trim();
        if (!text) return 'Please enter a city.';
        if (text.length < 2) return 'That city name looks a little short.';
        return '';
      },
      zip(value) {
        const text = value.trim();
        if (!text) return 'Please enter a ZIP code.';
        if (!/^\d{5}(-\d{4})?$/.test(text)) return 'US ZIP codes are 5 digits, like 97209.';
        return '';
      },
      card(value) {
        const digits = value.replace(/\D/g, '');
        if (!digits) return 'Please enter the demo card number.';
        if (digits.length < 13 || digits.length > 19) {
          return 'Card numbers have 13 to 19 digits. Try 4242 4242 4242 4242.';
        }
        let sum = 0;
        let double = false;
        for (let i = digits.length - 1; i >= 0; i -= 1) {
          let digit = Number(digits[i]);
          if (double) {
            digit *= 2;
            if (digit > 9) digit -= 9;
          }
          sum += digit;
          double = !double;
        }
        if (sum % 10 !== 0) return 'That card number is not valid. Try 4242 4242 4242 4242.';
        return '';
      },
      expiry(value) {
        const text = value.trim();
        if (!text) return 'Please enter an expiry date.';
        const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(text);
        if (!match) return 'Use MM/YY, for example 12/29.';
        const month = Number(match[1]);
        const year = 2000 + Number(match[2]);
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;
        if (year < currentYear || (year === currentYear && month < currentMonth)) {
          return 'That card has expired. Use a future date.';
        }
        return '';
      },
      cvc(value) {
        const text = value.trim();
        if (!text) return 'Please enter the security code.';
        if (!/^\d{3,4}$/.test(text)) return 'The security code is 3 or 4 digits.';
        return '';
      }
    };

    function checkoutField(name) {
      const input = checkoutFields.find((field) => field.name === name);
      const error = checkoutForm.querySelector('[data-co-error="' + name + '"]');
      return { input: input, error: error };
    }

    function showCheckoutError(name, message) {
      const field = checkoutField(name);
      if (!field.input || !field.error) return;
      const wrapper = field.input.closest('.field');
      field.error.textContent = message;
      field.input.setAttribute('aria-invalid', String(Boolean(message)));
      if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
    }

    function validateCheckoutField(name, show) {
      const field = checkoutField(name);
      if (!field.input) return true;
      const message = checkoutRules[name](field.input.value);
      if (show) showCheckoutError(name, message);
      return !message;
    }

    function validateCheckout() {
      let firstInvalid = null;
      checkoutOrder.forEach((name) => {
        const valid = validateCheckoutField(name, true);
        if (!valid && !firstInvalid) firstInvalid = name;
      });
      return firstInvalid;
    }

    function resetCheckout() {
      checkoutAttempted = false;
      checkoutForm.reset();
      checkoutOrder.forEach((name) => {
        const field = checkoutField(name);
        if (field.input) delete field.input.dataset.touched;
        showCheckoutError(name, '');
      });
      checkoutForm.hidden = false;
      checkoutSuccess.hidden = true;
    }

    function formatCheckoutInput(input) {
      if (input.name === 'card') {
        const digits = input.value.replace(/\D/g, '').slice(0, 19);
        input.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
      } else if (input.name === 'expiry') {
        const digits = input.value.replace(/\D/g, '').slice(0, 4);
        input.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
      } else if (input.name === 'zip') {
        const digits = input.value.replace(/[^\d-]/g, '').slice(0, 10);
        input.value = digits.length > 5 ? digits.slice(0, 5) + '-' + digits.slice(6) : digits;
      } else if (input.name === 'cvc') {
        input.value = input.value.replace(/\D/g, '').slice(0, 4);
      }
    }

    checkoutFields.forEach((input) => {
      input.addEventListener('input', () => {
        formatCheckoutInput(input);
        if (input.dataset.touched === 'true' || checkoutAttempted) {
          validateCheckoutField(input.name, true);
        }
      });
      input.addEventListener('blur', () => {
        if (!input.value.trim()) return;
        input.dataset.touched = 'true';
        validateCheckoutField(input.name, true);
      });
    });

    checkoutForm.addEventListener('submit', (event) => {
      event.preventDefault();
      checkoutAttempted = true;
      const firstInvalid = validateCheckout();
      if (firstInvalid) {
        const field = checkoutField(firstInvalid);
        if (field.input) field.input.focus();
        return;
      }

      if (orderNumber) {
        orderNumber.textContent = 'B-' + String(Math.floor(1000 + Math.random() * 9000));
      }
      checkoutForm.hidden = true;
      checkoutSuccess.hidden = false;
      checkoutSuccess.focus({ preventScroll: true });
      checkoutDialog.scrollTop = 0;
      B.clearCart();
    });

    checkoutDialog.querySelectorAll('[data-checkout-close]').forEach((button) => {
      button.addEventListener('click', () => {
        if (typeof checkoutDialog.close === 'function') checkoutDialog.close();
        else checkoutDialog.removeAttribute('open');
      });
    });

    checkoutDialog.addEventListener('click', (event) => {
      if (event.target === checkoutDialog) {
        if (typeof checkoutDialog.close === 'function') checkoutDialog.close();
        else checkoutDialog.removeAttribute('open');
      }
    });

    checkoutDialog.addEventListener('close', resetCheckout);

    if (checkoutButton) {
      checkoutButton.addEventListener('click', () => {
        const cart = B.getCart();
        if (cart.length === 0) return;
        resetCheckout();
        const subtotal = B.cartSubtotal(cart);
        const shipping = B.getShipping(subtotal);
        if (checkoutTotal) checkoutTotal.textContent = B.formatPrice(subtotal + shipping);
        if (typeof checkoutDialog.showModal === 'function') checkoutDialog.showModal();
        else checkoutDialog.setAttribute('open', '');
        const firstField = checkoutFields[0];
        if (firstField) firstField.focus();
      });
    }
  }

  render(B.getCart());
})();
