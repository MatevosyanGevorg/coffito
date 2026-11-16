(() => {
  const storageKey = 'coffito-cart-v1';
  const maxQuantity = 99;
  const items = JSON.parse(document.querySelector('#cart-catalog').textContent);
  const bySlug = new Map(items.map(item => [item.slug, item]));
  const panel = document.querySelector('#site-cart');
  const trigger = document.querySelector('.cart-trigger');
  const badge = trigger.querySelector('.cart-badge');
  const list = panel.querySelector('[data-cart-items]');
  const empty = panel.querySelector('[data-cart-empty]');
  const summary = panel.querySelector('[data-cart-summary]');
  const totalLabel = panel.querySelector('[data-cart-total]');
  const status = document.querySelector('[data-cart-status]');
  const toast = document.querySelector('.cart-toast');
  const toastItem = toast.querySelector('[data-toast-item]');
  const hasPopover = typeof toast.showPopover === 'function';
  const template = document.querySelector('#cart-item');
  const addButtons = document.querySelectorAll('[data-cart-add]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const close = panel.querySelector('.cart-close');
  let closeTimer;
  let badgeMotion;
  const quantityMotions = new WeakMap();
  let toastTimer;
  let toastHideTimer;
  let toastSource;
  let keepToast;
  let cart = Object.create(null);

  function readCart() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey));
      const normalized = Object.create(null);
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        for (const [slug, quantity] of Object.entries(value)) {
          if (bySlug.has(slug) && Number.isInteger(quantity) && quantity > 0) {
            normalized[slug] = Math.min(quantity, maxQuantity);
          }
        }
      }
      return normalized;
    } catch {
      return cart;
    }
  }

  function newRow(item) {
    const row = template.content.firstElementChild.cloneNode(true);
    row.dataset.cartSlug = item.slug;
    const photo = row.querySelector('[data-cart-photo]');
    photo.classList.add('tone-' + item.tone);
    photo.href = item.href;
    photo.setAttribute('aria-label', 'Открыть «' + item.name + '»');
    photo.querySelector('img').src = item.image;
    const name = row.querySelector('[data-cart-name]');
    name.href = item.href;
    name.textContent = item.name;
    row.querySelector('[data-cart-meta]').textContent = 'В зёрнах · 250 г';
    row.querySelector('.quantity').setAttribute('aria-label', 'Количество: ' + item.name);
    row.querySelector('[data-cart-action="minus"]').setAttribute('aria-label', 'Уменьшить количество: ' + item.name);
    row.querySelector('[data-cart-action="plus"]').setAttribute('aria-label', 'Увеличить количество: ' + item.name);
    row.querySelector('[data-cart-action="remove"]').setAttribute('aria-label', 'Убрать из корзины: ' + item.name);
    return row;
  }

  function render() {
    const total = Object.values(cart).reduce((sum, value) => sum + value, 0);
    const focused = document.activeElement;
    const tracked = focused?.closest('[data-cart-slug]');
    badge.hidden = total === 0;
    badge.textContent = total > 99 ? '99+' : String(total);
    trigger.setAttribute('aria-label', total ? 'Корзина, упаковок: ' + total : 'Корзина');
    totalLabel.textContent = total;
    list.hidden = summary.hidden = total === 0;
    empty.hidden = total > 0;
    addButtons.forEach(button => {
      const item = bySlug.get(button.dataset.cartAdd);
      const quantity = cart[item.slug] || 0;
      button.querySelector('span').textContent = quantity ? 'В корзине · ' + quantity : 'В корзину';
      button.classList.toggle('in-cart', quantity > 0);
      button.setAttribute('aria-label', quantity ?
        'В корзине: ' + quantity + '. Добавить ещё: ' + item.name : 'В корзину: ' + item.name);
      button.disabled = quantity >= maxQuantity;
    });

    list.querySelectorAll('[data-cart-slug]').forEach(row => {
      if (!cart[row.dataset.cartSlug]) row.remove();
    });
    for (const [slug, quantity] of Object.entries(cart)) {
      let row = Array.from(list.children).find(child => child.dataset.cartSlug === slug);
      if (!row) {
        row = newRow(bySlug.get(slug));
        list.append(row);
      }
      const counter = row.querySelector('[data-cart-quantity]');
      if (counter.textContent !== String(quantity)) {
        const previous = Number(counter.textContent);
        counter.textContent = quantity;
        quantityMotions.get(counter)?.cancel();
        if (previous && !calm.matches) {
          quantityMotions.set(counter, counter.animate([
            { opacity: .4, transform: 'translateY(' + (quantity > previous ? 5 : -5) + 'px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], { duration: 320, easing: 'cubic-bezier(.22,.8,.25,1)' }));
        }
      }
      row.querySelector('[data-cart-action="plus"]').disabled = quantity >= maxQuantity;
    }

    if (!total) hideToast();
    if (panel.open && !total && (tracked || summary.contains(focused))) {
      empty.querySelector('a').focus({ preventScroll: true });
    } else if (panel.open && tracked && (!tracked.isConnected || focused.disabled)) {
      (list.querySelector('[data-cart-action="minus"]') || close).focus();
    }
  }

  function saveCart() {
    try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch {}
    render();
  }

  function change(slug, delta = 0, remove = false) {
    const item = bySlug.get(slug);
    if (!item) return;
    cart = readCart();
    const previous = cart[slug] || 0;
    const quantity = remove ? 0 : Math.min(maxQuantity, Math.max(0, previous + delta));
    if (previous === quantity) return;
    if (quantity) cart[slug] = quantity;
    else delete cart[slug];
    saveCart();
    status.textContent = quantity ? item.name + ' в корзине: ' + quantity : item.name + ' убран из корзины';
    if (delta > 0 && !calm.matches && typeof badge.animate === 'function') {
      badgeMotion?.cancel();
      badgeMotion = badge.animate(
        [{ transform:'scale(.78)' }, { transform:'scale(1.21)', offset:.6 }, { transform:'scale(1)' }],
        { duration: 330, easing:'cubic-bezier(.22,1,.36,1)' }
      );
    }
    return quantity;
  }

  function scheduleToastDismissal() {
    clearTimeout(toastTimer);
    if (!keepToast && toast.classList.contains('is-visible') && !toast.matches(':hover, :focus-within')) {
      toastTimer = setTimeout(hideToast, 8000);
    }
  }

  function hideToast(immediate = false) {
    if (toast.hidden) return;
    clearTimeout(toastTimer);
    clearTimeout(toastHideTimer);
    if (toast.contains(document.activeElement)) {
      const target = toastSource?.isConnected && !toastSource.disabled ? toastSource : trigger;
      target.focus({ preventScroll: true });
    }
    toast.classList.remove('is-visible');
    toast.inert = true;
    const finish = () => {
      if (hasPopover) toast.hidePopover();
      toast.hidden = true;
    };
    if (immediate || calm.matches) finish();
    else toastHideTimer = setTimeout(finish, 260);
  }

  function showToast(item, quantity, source, fromKeyboard) {
    if (toastSource !== source) {
      hideToast(true);
      if (hasPopover) source.after(toast);
    }
    clearTimeout(toastHideTimer);
    toastSource = source;
    keepToast = fromKeyboard;
    toastItem.textContent = item.name + ' · ' + quantity + ' в корзине';
    toast.inert = false;
    if (toast.hidden) {
      toast.hidden = false;
      if (hasPopover) toast.showPopover();
      void toast.offsetWidth;
    }
    toast.classList.add('is-visible');
    scheduleToastDismissal();
  }

  function closeCart(immediate = false) {
    if (!panel.open) return;
    clearTimeout(closeTimer);
    if (immediate || calm.matches) {
      panel.close();
      panel.classList.remove('is-closing');
      return;
    }
    panel.classList.add('is-closing');
    closeTimer = setTimeout(() => closeCart(true), 290);
  }

  function openCart() {
    hideToast(true);
    cart = readCart();
    render();
    panel.showModal();
    close.focus();
  }

  trigger.addEventListener('click', openCart);
  toast.querySelector('.cart-toast-open').addEventListener('click', openCart);
  toast.querySelector('.cart-toast-close').addEventListener('click', () => hideToast());
  toast.addEventListener('pointerenter', () => clearTimeout(toastTimer));
  toast.addEventListener('pointerleave', scheduleToastDismissal);
  toast.addEventListener('focusin', () => clearTimeout(toastTimer));
  toast.addEventListener('focusout', () => queueMicrotask(scheduleToastDismissal));
  toast.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideToast();
  });
  close.addEventListener('click', () => closeCart());
  panel.querySelector('.cart-continue').addEventListener('click', () => closeCart());
  panel.querySelector('.cart-clear').addEventListener('click', () => {
    cart = Object.create(null);
    saveCart();
    status.textContent = 'Корзина очищена';
  });
  panel.addEventListener('cancel', event => {
    event.preventDefault();
    closeCart();
  });
  panel.addEventListener('click', event => {
    if (event.target.closest('a[href]')) closeCart(true);
    if (event.target !== panel) return;
    const box = panel.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) closeCart();
  });

  list.addEventListener('click', event => {
    const action = event.target.closest('[data-cart-action]');
    if (!action) return;
    const slug = action.closest('[data-cart-slug]').dataset.cartSlug;
    change(slug, action.dataset.cartAction === 'plus' ? 1 : -1, action.dataset.cartAction === 'remove');
  });
  addButtons.forEach(button => button.addEventListener('click', event => {
    const slug = button.dataset.cartAdd;
    const quantity = change(slug, 1);
    if (quantity) showToast(bySlug.get(slug), quantity, button, event.detail === 0);
  }));
  window.addEventListener('pagehide', () => hideToast(true));
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      cart = readCart();
      render();
    }
  });
  window.addEventListener('pageshow', () => {
    cart = readCart();
    render();
  });
  cart = readCart();
  render();
})();
