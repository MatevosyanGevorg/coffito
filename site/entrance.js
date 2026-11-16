const pageRoot = document.documentElement;
const calmMode = matchMedia('(prefers-reduced-motion: reduce)');
const revealItems = [...document.querySelectorAll('[data-reveal]')];

function reveal(element, immediate = false) {
  revealObserver.unobserve(element);
  if (immediate) element.removeAttribute('data-reveal');
  element.classList.add('is-revealed');
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) reveal(entry.target);
  });
}, { threshold: .06 });

function configureReveals() {
  revealObserver.disconnect();
  pageRoot.classList.toggle('reveal-enabled', !calmMode.matches);
  if (!calmMode.matches) {
    revealItems.filter(item => item.hasAttribute('data-reveal') &&
      !item.classList.contains('is-revealed')).forEach(item => revealObserver.observe(item));
  }
}

document.addEventListener('focusin', event => {
  const item = event.target.closest('[data-reveal]:not(.is-revealed)');
  if (item) reveal(item, true);
});
calmMode.addEventListener('change', configureReveals);
configureReveals();

function runIntro() {
  if (!pageRoot.classList.contains('intro-active')) return;
  const overlay = document.querySelector('.site-intro');
  const seed = overlay.querySelector('img');
  const target = document.querySelector('.header .brand img');
  const listeners = new AbortController();
  const { signal } = listeners;
  let transfer;
  let end;
  let rise;
  let arrival;

  function finish() {
    listeners.abort();
    clearTimeout(transfer);
    clearTimeout(end);
    arrival?.cancel();
    rise?.cancel();
    pageRoot.classList.remove('intro-active', 'intro-opening');
  }

  if (calmMode.matches || scrollY > 24 || document.hidden || !seed.animate) {
    finish();
    return;
  }
  window.addEventListener('wheel', finish, { passive: true, signal });
  overlay.addEventListener('pointerdown', finish, { passive: true, signal });
  window.addEventListener('scroll', () => { if (scrollY > 24) finish(); }, { passive: true, signal });
  window.addEventListener('resize', finish, { signal });
  window.addEventListener('pagehide', finish, { signal });
  window.addEventListener('keydown', event => {
    if (event.key === 'Tab' || event.key === 'Escape') finish();
  }, { signal });
  calmMode.addEventListener('change', finish, { signal });

  const wait = Math.max(0, 900 - performance.now());
  arrival = seed.animate([
    { opacity: 0, transform: 'scale(.82)' },
    { opacity: 1, transform: 'scale(1)' }
  ], { delay: wait, duration: 420, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });

  transfer = setTimeout(() => {
    const from = seed.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const dx = to.x + to.width / 2 - from.x - from.width / 2;
    const dy = to.y + to.height / 2 - from.y - from.height / 2;
    const scale = to.width / from.width;
    pageRoot.classList.add('intro-opening');
    rise = seed.animate([
      { transform: 'translate(0,0) scale(1)' },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')' }
    ], { duration: 810, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' });
    end = setTimeout(finish, 850);
  }, wait + 500);
}

runIntro();
