const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const wideLayout = matchMedia('(min-width: 768px)');
const journeyDesktop = matchMedia('(min-width: 900px) and (min-height: 580px) and (any-pointer: fine)');
const rail = document.querySelector('.rail');
const profile = document.querySelector('.profile');
const profileStage = profile.querySelector('.profile-sticky');
const profileArt = [...profile.querySelectorAll('.profile-bag')];
const collage = document.querySelector('.story-collage');
const storyPhotos = [...collage.querySelectorAll('.story-photo')];
const journey = document.querySelector('.journey');
const journeyStage = journey.querySelector('.journey-stage');
const journeyWindow = journey.querySelector('.journey-window');
const journeyTrack = journey.querySelector('.journey-track');
const journeyCards = [...journeyTrack.children];
const reviews = document.querySelector('.reviews');
const reviewLanes = reviews.querySelector('.reviews-lanes');
const journeyLead = 70;
const journeyRate = 1.6;
const clamp = value => Math.max(0, Math.min(1, value));
const smooth = value => {
  const amount = clamp(value);
  return amount * amount * (3 - 2 * amount);
};
let pending = false;
let needsMeasure = true;
let profileInView = false;
let profileTarget = 0;
let profileProgress = null;
let lastProfileFrame = 0;
let journeyTravel = 0;
let journeyLayout = [];
let lastJourneyOffset = NaN;

const storyObserver = new IntersectionObserver(([entry]) => {
  collage.classList.toggle('story-active', entry.isIntersecting);
});
storyObserver.observe(collage);
const railObserver = new IntersectionObserver(([entry]) => {
  rail.classList.toggle('rail-in-view', entry.isIntersecting);
});
railObserver.observe(rail);

const reviewsObserver = new IntersectionObserver(([entry]) => {
  reviews.classList.toggle('reviews-in-view', entry.isIntersecting);
});
reviewsObserver.observe(reviewLanes);

const bagOffsets = [
  [-67, -46, -9], [-47, -19, 7], [61, -45, 9], [68, 10, -6],
  [55, 35, 8], [-60, 43, -8], [-54, 26, 4], [48, 37, -5]
];

function configureMotion() {
  const enabled = !motionPreference.matches;
  rail.classList.toggle('rail-animated', enabled);
  reviews.classList.toggle('reviews-moving', enabled);
  reviewLanes.tabIndex = enabled ? -1 : 0;
  document.body.classList.toggle('profile-motion', enabled && wideLayout.matches);
  profileProgress = null;
  lastProfileFrame = 0;
  if (!enabled) {
    storyPhotos.forEach(photo => photo.style.removeProperty('--lift'));
    profileArt.forEach(bag => {
      bag.style.removeProperty('--dx');
      bag.style.removeProperty('--dy');
      bag.style.removeProperty('--scale');
      bag.style.removeProperty('--roll');
    });
  }
  measureJourney();
  requestUpdate();
}

function requestUpdate() {
  needsMeasure = true;
  queueFrame();
}

function queueFrame() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateScrollScenes);
}

function updateScrollScenes(time) {
  pending = false;
  if (motionPreference.matches) return;
  if (needsMeasure) measureScenes();
  advanceProfile(time);
}

function measureScenes() {
  needsMeasure = false;
  const height = innerHeight;
  const desktop = wideLayout.matches;
  const storyBounds = collage.getBoundingClientRect();
  const profileBounds = profile.getBoundingClientRect();
  const profileRun = desktop ? Math.max(0, profileBounds.height - profileStage.offsetHeight) : height * .12;
  profileTarget = clamp((height * .63 - profileBounds.top) / (height * .63 + profileRun));
  profileInView = profileBounds.top < height * 1.2 && profileBounds.bottom > -height * .18;
  if (profileProgress === null || !profileInView) {
    profileProgress = profileTarget;
    renderProfile(profileProgress);
  }
  if (storyBounds.top < height * 1.2 && storyBounds.bottom > -height * .2) {
    const progress = clamp((height - storyBounds.top) / (height * .97));
    storyPhotos.forEach((photo, index) => {
      const amount = smooth(progress * 1.44 - index * .088);
      const distance = desktop ? 40 + index * 12 : 12 + index * 3;
      photo.style.setProperty('--lift', ((1 - amount) * distance).toFixed(1) + 'px');
    });
  }
  renderJourney();
}

function measureJourney() {
  const travel = journeyTrack.offsetWidth - journeyWindow.clientWidth;
  journeyTravel = !motionPreference.matches && journeyDesktop.matches && travel > 1 ? travel : 0;
  journey.classList.toggle('journey-pinned', journeyTravel > 0);
  journeyWindow.tabIndex = journeyTravel ? -1 : 0;
  if (!journeyTravel) {
    journey.style.removeProperty('height');
    return;
  }
  const height = Math.ceil(journeyStage.offsetHeight + journeyTravel * journeyRate + journeyLead * 2);
  if (journey.style.height !== height + 'px') journey.style.height = height + 'px';
  journeyLayout = journeyCards.map(card => card.offsetLeft + card.offsetWidth / 2);
  lastJourneyOffset = NaN;
}

function renderJourney() {
  if (!journeyTravel) return;
  const top = journey.getBoundingClientRect().top;
  const start = Math.max(0, (-top - journeyLead) / journeyRate);
  const x = Math.min(journeyTravel, start);
  if (x === lastJourneyOffset) return;
  lastJourneyOffset = x;
  journeyTrack.style.setProperty('--journey-x', -x.toFixed(2) + 'px');
  const center = journeyWindow.clientWidth / 2;
  journeyCards.forEach((card, index) => {
    const place = (journeyLayout[index] - x - center) / center;
    const wave = Math.sin(place * 1.8 + index * 1.12);
    card.style.setProperty('--journey-lift', (wave * 15).toFixed(2) + 'px');
    card.style.setProperty('--journey-tilt', (wave * 2.4).toFixed(2) + 'deg');
  });
}

let journeyKeyboardFocus = false;
document.addEventListener('keydown', event => {
  if (event.key === 'Tab') journeyKeyboardFocus = true;
});
document.addEventListener('pointerdown', () => {
  journeyKeyboardFocus = false;
}, { passive: true });
journeyWindow.addEventListener('focusin', event => {
  const card = event.target.closest('.journey-card');
  if (!card || !journeyTravel || !journeyKeyboardFocus) return;
  const center = journeyLayout[journeyCards.indexOf(card)];
  const x = Math.max(0, Math.min(journeyTravel, center - journeyWindow.clientWidth / 2));
  const top = journey.getBoundingClientRect().top + scrollY;
  if (top - scrollY > 1 || Math.abs(top + journeyLead + x * journeyRate - scrollY) > 60) {
    window.scrollTo({ top: top + journeyLead + x * journeyRate, behavior: 'instant' });
  }
});

function advanceProfile(time) {
  if (!profileInView || Math.abs(profileTarget - profileProgress) < .0005) {
    lastProfileFrame = 0;
    if (profileProgress !== profileTarget) {
      profileProgress = profileTarget;
      renderProfile(profileProgress);
    }
    return;
  }
  const delta = lastProfileFrame ? Math.min(48, time - lastProfileFrame) : 16;
  lastProfileFrame = time;
  profileProgress += (profileTarget - profileProgress) * (1 - Math.exp(-delta / 116));
  renderProfile(profileProgress);
  queueFrame();
}

function renderProfile(progress) {
  // Spread and approach overlap so the change of direction has no hard edge.
  const spread = smooth(progress / .74);
  const approach = smooth((progress - .24) / .76);
  const strength = wideLayout.matches ? 1 : .46;
  profileArt.forEach((bag, index) => {
    const [x, y, rotation] = bagOffsets[index];
    const depth = index % 3 === 0 ? .57 : .44;
    bag.style.setProperty('--dx', ((spread - .36) * x * strength).toFixed(2) + 'px');
    bag.style.setProperty('--dy', ((spread - .36) * y * strength).toFixed(2) + 'px');
    bag.style.setProperty('--roll', (approach * rotation * strength).toFixed(2) + 'deg');
    bag.style.setProperty('--scale', (.86 + approach * depth * strength).toFixed(4));
  });
}

storyPhotos.forEach(photo => {
  const card = photo.querySelector('.story-card');
  const surface = photo.querySelector('.story-surface');
  let hovered = false;
  let focused = false;
  let pinned = false;
  let frame = 0;
  let pointer;

  function setCaption() {
    card.setAttribute('aria-expanded', String(hovered || focused || pinned));
  }

  function applyPointer() {
    frame = 0;
    if (!pointer || motionPreference.matches) return;
    const rect = photo.getBoundingClientRect();
    const x = clamp((pointer.x - rect.left) / rect.width) - .5;
    const y = clamp((pointer.y - rect.top) / rect.height) - .5;
    surface.style.setProperty('--pointer-x', (x * 22).toFixed(1) + 'px');
    surface.style.setProperty('--pointer-y', (y * 18).toFixed(1) + 'px');
    surface.style.setProperty('--tilt-x', (-y * 10).toFixed(1) + 'deg');
    surface.style.setProperty('--tilt-y', (x * 13).toFixed(1) + 'deg');
  }

  function settlePhoto() {
    photo.classList.remove('tracking');
    pointer = null;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    ['--pointer-x', '--pointer-y', '--tilt-x', '--tilt-y'].forEach(key => surface.style.removeProperty(key));
  }

  photo.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    setCaption();
  });
  photo.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motionPreference.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    photo.classList.add('tracking');
    if (!frame) frame = requestAnimationFrame(applyPointer);
  });
  photo.addEventListener('pointerleave', () => {
    hovered = false;
    settlePhoto();
    setCaption();
  });
  card.addEventListener('focus', () => {
    focused = card.matches(':focus-visible');
    setCaption();
  });
  card.addEventListener('blur', () => {
    focused = false;
    setCaption();
  });
  card.addEventListener('click', () => {
    pinned = !pinned;
    setCaption();
  });
  card.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    hovered = focused = pinned = false;
    settlePhoto();
    setCaption();
  });
  document.addEventListener('pointerdown', event => {
    if (!pinned || photo.contains(event.target)) return;
    pinned = false;
    setCaption();
  });
});

window.addEventListener('scroll', requestUpdate, { passive: true });
const journeyResize = new ResizeObserver(() => {
  measureJourney();
  requestUpdate();
});
journeyResize.observe(journeyStage);
journeyResize.observe(journeyTrack);
window.addEventListener('resize', requestUpdate);
motionPreference.addEventListener('change', configureMotion);
wideLayout.addEventListener('change', configureMotion);
journeyDesktop.addEventListener('change', configureMotion);
configureMotion();
