const panel = document.querySelector('#site-menu');
const opener = document.querySelector('.menu-trigger');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let closeTimer;

function closeMenu(immediate = false) {
  if (!panel.open) return;
  clearTimeout(closeTimer);
  document.body.classList.remove('nav-shift');
  if (immediate || reducedMotion.matches) {
    panel.close();
    panel.classList.remove('is-closing');
    return;
  }
  panel.classList.add('is-closing');
  closeTimer = setTimeout(() => closeMenu(true), 320);
}

opener.addEventListener('click', () => {
  panel.classList.remove('is-closing');
  panel.showModal();
  document.body.classList.add('nav-shift');
});
panel.querySelector('.nav-close').addEventListener('click', () => closeMenu());
panel.addEventListener('cancel', event => {
  event.preventDefault();
  closeMenu();
});
panel.addEventListener('click', event => {
  if (event.target !== panel) return;
  const box = panel.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) closeMenu();
});
panel.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => closeMenu(true));
});

const filters = [...document.querySelectorAll('[data-filter]')];
const knownFilters = new Set(['dark', 'light', 'medium']);
const normalizedFilter = value => knownFilters.has(value) ? value : 'all';
const filterHash = value => value === 'all' ? '' : '#roast=' + value;

if (filters.length) {
  const cards = document.querySelectorAll('.catalog-card');
  const count = document.querySelector('.result-count');
  const activeCardAnimations = new Map();
  const defaultLinks = new Map(Array.from(document.querySelectorAll('[data-product-link]'),
    link => [link, link.getAttribute('href')]));
  const currentFilter = () => normalizedFilter(new URLSearchParams(location.hash.slice(1)).get('roast'));

  function renderFilter(selected) {
    let visible = 0;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
    cards.forEach(card => {
      card.hidden = selected !== 'all' && selected !== card.dataset.roast;
      if (!card.hidden) visible++;
    });
    defaultLinks.forEach((address, link) => {
      link.href = address + (selected === 'all' ? '' : '?from=' + selected);
    });
    count.textContent = visible + (visible === 1 ? ' позиция' : ' позиции');
  }

  function changeFilter(selected) {
    const animate = !reducedMotion.matches && typeof Element.prototype.animate === 'function';
    const before = new Map();
    if (animate) {
      cards.forEach(card => { if (!card.hidden) before.set(card, card.getBoundingClientRect()); });
    }
    activeCardAnimations.forEach(animation => animation.cancel());
    activeCardAnimations.clear();
    renderFilter(selected);
    if (!animate) return;

    const visibleCards = Array.from(cards).filter(card => !card.hidden);
    const after = visibleCards.map(card => card.getBoundingClientRect());
    visibleCards.forEach((card, index) => {
      const from = before.get(card);
      const to = after[index];
      const dx = from ? from.left - to.left : 0;
      const dy = from ? from.top - to.top : 16;
      if (from && !dx && !dy) return;
      const animation = card.animate([
        { transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: from ? 1 : .25 },
        { transform: 'translate(0,0)', opacity: 1 }
      ], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });
      activeCardAnimations.set(card, animation);
      animation.addEventListener('finish', () => activeCardAnimations.delete(card), { once: true });
    });
  }

  filters.forEach(button => button.addEventListener('click', () => {
    const next = button.dataset.filter;
    if (currentFilter() === next) return;
    history.pushState(null, '', location.pathname + location.search + filterHash(next));
    changeFilter(next);
  }));
  window.addEventListener('hashchange', () => renderFilter(currentFilter()));
  window.addEventListener('popstate', () => renderFilter(currentFilter()));
  window.addEventListener('pageshow', () => renderFilter(currentFilter()));
  renderFilter(currentFilter());
}

const backToCatalog = document.querySelector('[data-catalog-back]');
if (backToCatalog) {
  const from = normalizedFilter(new URLSearchParams(location.search).get('from'));
  backToCatalog.href += filterHash(from);
}

function updateRangeTrack(input) {
  const fraction = (input.valueAsNumber - Number(input.min)) / (Number(input.max) - Number(input.min));
  input.parentElement.style.setProperty('--range-progress', fraction * 100 + '%');
}

const tastePicker = document.querySelector('[data-taste-picker]');
if (tastePicker) {
  const choices = JSON.parse(tastePicker.querySelector('[data-taste-config]').textContent);
  const slider = tastePicker.querySelector('.taste-range');
  const positions = [...tastePicker.querySelectorAll('.taste-positions span')];
  const result = tastePicker.querySelector('.taste-result');
  const name = result.querySelector('[data-taste-name]');
  const notes = result.querySelector('[data-taste-notes]');
  const packs = [...result.querySelectorAll('.taste-pack-layer')];
  const lines = result.querySelector('.taste-lines');
  let textFade;
  let selected = -1;

  function updateTaste(animate = false) {
    const index = slider.valueAsNumber;
    if (index === selected) return;
    selected = index;
    const choice = choices[index];
    positions.forEach((position, i) => position.classList.toggle('selected', i === index));
    packs.forEach((pack, i) => pack.classList.toggle('is-current', i === index));
    slider.setAttribute('aria-valuetext', choice.mood);
    updateRangeTrack(slider);
    name.textContent = choice.name;
    notes.textContent = choice.notes;
    result.href = choice.href;
    result.className = 'taste-result tone-' + choice.tone;
    if (animate && !reducedMotion.matches && lines.animate) {
      const opacity = Math.min(.76, Number(getComputedStyle(lines).opacity));
      textFade?.cancel();
      textFade = lines.animate([{ opacity }, { opacity: 1 }], { duration: 270, easing: 'ease-out' });
    }
  }

  slider.addEventListener('input', () => updateTaste(true));
  window.addEventListener('pageshow', () => updateTaste());
  updateTaste();
}

const amountFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
const formatAmount = (amount, unit) => amountFormat.format(amount) + ' ' + unit;

function rollingAmount(element) {
  const accessible = document.createElement('span');
  accessible.className = 'sr-only';
  const visual = document.createElement('span');
  visual.className = 'amount-visual';
  visual.setAttribute('aria-hidden','true');
  const unitLabel = document.createElement('span');
  unitLabel.className = 'amount-unit';
  visual.append(unitLabel);
  element.replaceChildren(visual, accessible);
  const cells = [];
  let previous;

  function draw(amount, unit, animate) {
    const next = [...amountFormat.format(amount)];
    accessible.textContent = formatAmount(amount, unit);
    unitLabel.textContent = unit;
    const direction = amount >= previous ? 1 : -1;
    previous = amount;
    while (cells.length > next.length) {
      const cell = cells.shift();
      cell.animation?.cancel();
      cell.box.remove();
    }
    while (cells.length < next.length) {
      const box = document.createElement('span');
      const glyph = document.createElement('span');
      box.className = 'amount-cell';
      glyph.className = 'amount-glyph';
      box.append(glyph);
      visual.prepend(box);
      cells.unshift({ box, glyph });
    }
    cells.forEach((cell,index) => {
      const glyph = next[index];
      const old = cell.glyph.textContent;
      if (old === glyph) return;
      const position = getComputedStyle(cell.glyph).transform;
      const opacity = getComputedStyle(cell.glyph).opacity;
      cell.animation?.cancel();
      cell.box.querySelectorAll('.amount-out').forEach(node => node.remove());
      cell.glyph.textContent = glyph;
      cell.box.classList.toggle('is-punctuation', glyph === ',');
      if (!animate || reducedMotion.matches || !cell.glyph.animate || !old) {
        cell.animation?.finish();
        return;
      }
      const outgoing = cell.glyph.cloneNode();
      outgoing.classList.add('amount-out');
      outgoing.textContent = old;
      cell.box.append(outgoing);
      const options = { duration: 420, easing: 'cubic-bezier(.22,.8,.25,1)' };
      const depart = outgoing.animate([
        { transform: position, opacity },
        { transform:'translateY(' + (-direction * 65) + '%)', opacity:0 }
      ], options);
      cell.animation = cell.glyph.animate([
        { transform:'translateY(' + (direction * 65) + '%)', opacity:0 },
        { transform:'translateY(0)', opacity:1 }
      ], options);
      const removeOutgoing = () => {
        depart.cancel();
        outgoing.remove();
      };
      cell.animation.addEventListener('finish', removeOutgoing, { once:true });
      cell.animation.addEventListener('cancel', removeOutgoing, { once:true });
    });
  }

  return draw;
}

document.querySelectorAll('[data-brew-lab]').forEach(lab => {
  const methods = JSON.parse(lab.querySelector('[data-brew-config]').textContent);
  const range = lab.querySelector('input[type=range]');
  const radios = lab.querySelectorAll('input[type=radio]');
  const field = name => lab.querySelector('[data-' + name + ']');
  const amounts = new Map(methods.map(method => [method.id, method.initial]));
  let method = methods.find(item => item.id === lab.querySelector('input:checked').value);
  const inputAmount = rollingAmount(field('input-value'));
  const coffeeAmount = rollingAmount(field('first-amount'));
  const liquidAmount = rollingAmount(field('second-amount'));

  function updateAmounts(animate = false, announce = false) {
    const amount = range.valueAsNumber;
    amounts.set(method.id, amount);
    const value = formatAmount(amount, method.unit);
    const coffee = formatAmount(amount * method.coffeeFactor, method.firstUnit);
    const liquid = formatAmount(amount * method.liquidFactor, method.secondUnit);
    range.setAttribute('aria-valuetext', value);
    updateRangeTrack(range);
    inputAmount(amount,method.unit,animate);
    coffeeAmount(amount * method.coffeeFactor,method.firstUnit,animate);
    liquidAmount(amount * method.liquidFactor,method.secondUnit,animate);
    if (announce) {
      field('brew-announcement').textContent = method.name + '. ' + method.firstLabel + ': ' + coffee +
        '. ' + method.secondLabel + ': ' + liquid + '.';
    }
  }

  function useMethod(next, announce = false) {
    method = next;
    range.min = method.min;
    range.max = method.max;
    range.step = method.step;
    range.value = amounts.get(method.id);
    field('input-label').textContent = method.inputLabel;
    field('min').textContent = formatAmount(method.min, method.unit);
    field('max').textContent = formatAmount(method.max, method.unit);
    field('first-label').textContent = method.firstLabel;
    field('second-label').textContent = method.secondLabel;
    field('grind').textContent = method.grind;
    field('time').textContent = method.time;
    field('temperature').textContent = method.temperature;
    field('hint').textContent = method.hint;
    updateAmounts(announce,announce);
    if (announce && !reducedMotion.matches && Element.prototype.animate) {
      lab.querySelector('.brew-hint').animate([
        { opacity: .48, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  }

  radios.forEach(radio => radio.addEventListener('change', () => {
    if (radio.checked) useMethod(methods.find(item => item.id === radio.value), true);
  }));
  range.addEventListener('input', () => updateAmounts(true));
  range.addEventListener('change', () => updateAmounts(true,true));
  useMethod(method);
});

const backTop = document.querySelector('.back-top');
let topFrame = 0;
function updateBackTop() {
  topFrame = 0;
  const distance = document.documentElement.scrollHeight - innerHeight;
  backTop.classList.toggle('is-visible', distance > 100 && scrollY >= distance * .48);
}
function scheduleBackTop() {
  if (!topFrame) topFrame = requestAnimationFrame(updateBackTop);
}
window.addEventListener('scroll', scheduleBackTop, { passive: true });
window.addEventListener('resize', scheduleBackTop);
window.addEventListener('pageshow', scheduleBackTop);
backTop.addEventListener('click', event => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  if (event.detail === 0) document.querySelector('.header .brand').focus({ preventScroll: true });
});
updateBackTop();

const wheelMotion = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
let wheelFrame = 0;
let wheelTarget = 0;
let wheelPosition = 0;
let lastWheelScroll = 0;
let lastWheelTime = 0;

function stopWheelMotion() {
  cancelAnimationFrame(wheelFrame);
  wheelFrame = lastWheelTime = 0;
}

function scrollOnFrame(time) {
  if (!wheelMotion.matches || scrollY !== lastWheelScroll || document.querySelector('dialog[open]')) {
    stopWheelMotion();
    return;
  }
  // Limit both the outstanding distance and the time step after a stalled frame.
  const delta = lastWheelTime ? Math.min(time - lastWheelTime, 32) : 16;
  const edge = document.documentElement.scrollHeight - innerHeight;
  wheelTarget = Math.max(0, Math.min(wheelTarget, edge));
  const step = (wheelTarget - wheelPosition) * (1 - Math.exp(-delta / 95));
  const maxStep = innerHeight * 3 * delta / 1000;
  wheelPosition += Math.max(-maxStep, Math.min(step, maxStep));
  const settled = Math.abs(wheelTarget - wheelPosition) < 1;
  window.scrollTo({ top: settled ? wheelTarget : wheelPosition, behavior: 'instant' });
  lastWheelScroll = scrollY;
  lastWheelTime = time;
  if (settled) stopWheelMotion();
  else wheelFrame = requestAnimationFrame(scrollOnFrame);
}

function smoothWheel(event) {
  if (!wheelMotion.matches || !event.cancelable || event.defaultPrevented || event.ctrlKey ||
      event.metaKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
      event.target.closest('dialog, input:not([type="range"]), select, textarea') ||
      document.querySelector('dialog[open]')) {
    stopWheelMotion();
    return;
  }
  const limit = Math.min(900, innerHeight);
  const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  const amount = Math.max(-limit, Math.min(event.deltaY * units, limit));
  if (wheelFrame && scrollY !== lastWheelScroll) stopWheelMotion();
  if (!wheelFrame) wheelTarget = wheelPosition = lastWheelScroll = scrollY;
  if (amount * (wheelTarget - wheelPosition) < 0) wheelTarget = wheelPosition;
  const distance = Math.max(-limit, Math.min(wheelTarget + amount - wheelPosition, limit));
  wheelTarget = wheelPosition + distance;
  event.preventDefault();
  if (!wheelFrame) wheelFrame = requestAnimationFrame(scrollOnFrame);
}

window.addEventListener('wheel', smoothWheel, { passive: false });
window.addEventListener('pointerdown', stopWheelMotion, { passive: true });
window.addEventListener('keydown', stopWheelMotion);
window.addEventListener('pagehide', stopWheelMotion);
window.addEventListener('blur', stopWheelMotion);
wheelMotion.addEventListener('change', stopWheelMotion);

const siteRoot = new URL('../',document.currentScript.src);
let navigationTimer = 0;
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.altKey || event.shiftKey || reducedMotion.matches) return;
  const link = event.target.closest('a[href]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const destination = new URL(link.href);
  if (destination.protocol !== siteRoot.protocol || destination.host !== siteRoot.host ||
      !destination.pathname.startsWith(siteRoot.pathname) ||
      !/\/(?:index\.html)?$/.test(destination.pathname) ||
      (destination.pathname === location.pathname && destination.search === location.search)) return;
  event.preventDefault();
  clearTimeout(navigationTimer);
  document.documentElement.classList.add('site-exiting');
  navigationTimer = setTimeout(() => location.assign(destination.href), 200);
});
window.addEventListener('pageshow', event => {
  clearTimeout(navigationTimer);
  document.documentElement.classList.remove('site-exiting');
  if (event.persisted && !reducedMotion.matches) {
    document.querySelector('.site-page').animate([{opacity:.55},{opacity:1}], {duration:310,easing:'ease-out'});
  }
});

document.querySelectorAll('[data-comparison]').forEach(comparison => {
  const panels = comparison.querySelectorAll('[data-compare-view]');
  let animations = [];
  comparison.querySelectorAll('input[type=radio]').forEach(radio => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      animations.forEach(animation => animation.cancel());
      animations = [];
      panels.forEach(panel => {
        panel.hidden = panel.dataset.compareView !== radio.value;
        if (!panel.hidden && !reducedMotion.matches && panel.animate) {
          animations.push(panel.animate([
            { opacity: .25, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], { duration: 350, easing: 'cubic-bezier(.22,1,.36,1)' }));
        }
      });
    });
  });
  document.querySelector('[data-open-comparison]').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    comparison.querySelector('h2').focus({ preventScroll: true });
    comparison.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });
});
