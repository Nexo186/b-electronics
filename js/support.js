/*
 * Support page
 * ------------
 * 1. FAQ accordion (one panel open at a time, full keyboard support).
 * 2. Contact form with custom validation, inline errors and a success state.
 *    Validation runs in JavaScript — the form is marked novalidate on purpose.
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // FAQ accordion
  // ---------------------------------------------------------------------------
  const faqButtons = Array.from(document.querySelectorAll('.faq .accordion__trigger'));

  function setPanel(button, open) {
    button.setAttribute('aria-expanded', String(open));
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (panel) panel.hidden = !open;
  }

  faqButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const wasOpen = button.getAttribute('aria-expanded') === 'true';
      faqButtons.forEach((other) => setPanel(other, false));
      setPanel(button, !wasOpen);
    });

    button.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowDown') nextIndex = (index + 1) % faqButtons.length;
      if (event.key === 'ArrowUp') nextIndex = (index - 1 + faqButtons.length) % faqButtons.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = faqButtons.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      faqButtons[nextIndex].focus();
    });
  });

  // ---------------------------------------------------------------------------
  // Contact form
  // ---------------------------------------------------------------------------
  const form = document.getElementById('contact-form');
  if (!form) return;

  const successPanel = document.getElementById('form-success');
  const successTitle = document.getElementById('form-success-title');
  const resetButton = document.getElementById('send-another');
  const messageInput = document.getElementById('message');
  const messageCount = document.getElementById('message-count');

  const fieldOrder = ['name', 'email', 'order', 'topic', 'message', 'consent'];
  const rules = {
    name(value) {
      const text = value.trim();
      if (!text) return 'Please enter your full name.';
      if (text.length < 2) return 'Your name needs at least 2 characters.';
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
    order(value) {
      const text = value.trim();
      if (!text) return ''; // optional field
      if (!/^B-\d{4,6}$/i.test(text)) return 'Order numbers look like B-1234 (or leave this blank).';
      return '';
    },
    topic(value) {
      if (!value) return 'Choose a topic so we can route your message.';
      return '';
    },
    message(value) {
      const text = value.trim();
      if (!text) return 'Please write a short message.';
      if (text.length < 20) {
        return 'Tell us a little more — at least 20 characters (currently ' + text.length + ').';
      }
      if (text.length > 600) return 'Please keep your message under 600 characters.';
      return '';
    },
    consent() {
      const input = document.getElementById('consent');
      if (!input.checked) return 'Please tick the box so we can reply to you.';
      return '';
    }
  };

  const fields = {};
  fieldOrder.forEach((name) => {
    const input = form.elements[name];
    const error = form.querySelector('[data-error-for="' + name + '"]');
    if (input && error) fields[name] = { input: input, error: error };
  });

  let submitAttempted = false;

  function rawValue(name) {
    const input = fields[name].input;
    return input.type === 'checkbox' ? (input.checked ? 'on' : '') : input.value;
  }

  function showError(name, message) {
    const field = fields[name];
    const wrapper = field.input.closest('.field');
    const hasError = Boolean(message);
    field.error.textContent = message;
    field.input.setAttribute('aria-invalid', String(hasError));
    if (wrapper) wrapper.classList.toggle('has-error', hasError);
  }

  function validateField(name, show) {
    const message = rules[name](rawValue(name));
    if (show) showError(name, message);
    return !message;
  }

  function validateAll() {
    let firstInvalid = null;
    fieldOrder.forEach((name) => {
      const valid = validateField(name, true);
      if (!valid && !firstInvalid) firstInvalid = name;
    });
    return firstInvalid;
  }

  function updateCounter() {
    if (!messageInput || !messageCount) return;
    const length = messageInput.value.length;
    messageCount.textContent = length + ' / 600';
    messageCount.classList.toggle('is-near', length > 520);
  }

  fieldOrder.forEach((name) => {
    const field = fields[name];
    if (!field) return;
    const { input } = field;
    const eventName = input.tagName === 'SELECT' || input.type === 'checkbox' ? 'change' : 'blur';

    input.addEventListener(eventName, () => {
      input.dataset.touched = 'true';
      validateField(name, true);
    });

    const liveEvent = input.tagName === 'SELECT' || input.type === 'checkbox' ? 'change' : 'input';
    input.addEventListener(liveEvent, () => {
      if (name === 'message') updateCounter();
      if (submitAttempted || input.dataset.touched === 'true') {
        // While typing, keep the error message updated only if one is already shown.
        if (field.error.textContent) validateField(name, true);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitAttempted = true;

    const firstInvalid = validateAll();
    if (firstInvalid) {
      fields[firstInvalid].input.focus();
      return;
    }

    const firstName = fields.name.input.value.trim().split(/\s+/)[0];
    if (successTitle) {
      successTitle.textContent = 'Message sent — thanks, ' + firstName + '!';
    }

    form.reset();
    updateCounter();
    fieldOrder.forEach((name) => {
      showError(name, '');
      delete fields[name].input.dataset.touched;
    });
    submitAttempted = false;

    form.hidden = true;
    if (successPanel) {
      successPanel.hidden = false;
      successPanel.focus({ preventScroll: true });
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      if (successPanel) successPanel.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  updateCounter();
})();
