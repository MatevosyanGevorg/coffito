import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brewMethods, coffees, roasts, tasteDimensions } from './coffee.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const asset = (base, name) => base + 'canvas/media/' + name;
const homePath = base => base + 'index.html';
const catalogPath = base => base + 'coffee/index.html';
const productPath = (base, coffee) => base + 'coffee/' + coffee.slug + '/index.html';
const label = (base, light = false) => `<a class="brand${light ? ' brand-footer' : ''}" href="${homePath(base)}" aria-label="Coffito — главная"><img src="${asset(base, 'coffito-fold.svg')}" alt="" width="34" height="34"><span aria-hidden="true">Coffito</span></a>`;
const sectionLink = (base, id, current) => (current === 'home' ? '' : homePath(base)) + '#' + id;
const formatAmount = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
const basketIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 9h18l-2.2 10.5H5.2L3 9ZM8 9l3-5m5 5-3-5m-3 9v3m4-3v3"/></svg>';
const removeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10.5v6m4-6v6"/></svg>';
const topIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';

const cartAdd = coffee => `<button type="button" class="button product-add" data-cart-add="${coffee.slug}" aria-label="В корзину: ${coffee.name}"><span>В корзину</span></button>`;

function links(base, page) {
  return [
    { href: homePath(base), name: 'Главная', current: page === 'home' ? 'page' : '' },
    { href: catalogPath(base), name: 'Весь кофе', current: page === 'catalog' ? 'page' : page === 'product' ? 'location' : '' },
    { href: sectionLink(base, 'story', page), name: 'О Coffito' },
    { href: sectionLink(base, 'profile', page), name: 'Найти свой вкус' }
  ];
}

function header(base) {
  return `<header class="header" id="top">
  <div class="container header-inner">
    <button class="menu-trigger" type="button" aria-haspopup="dialog" aria-controls="site-menu"><span class="burger" aria-hidden="true"></span> Меню</button>
    ${label(base)}
    <button class="cart-trigger" type="button" aria-label="Корзина" aria-haspopup="dialog" aria-controls="site-cart">${basketIcon}<span class="cart-badge" hidden aria-hidden="true">0</span></button>
  </div>
</header>`;
}

function menu(base, page) {
  return `<dialog class="nav-panel" id="site-menu" aria-labelledby="menu-title">
  <div class="nav-head"><h2 id="menu-title">Меню</h2><button type="button" class="icon-button nav-close" aria-label="Закрыть меню">×</button></div>
  <nav aria-label="Основная навигация">
    ${links(base, page).map(({href, name, current}, i) =>
      `<a href="${href}" style="--i:${i}"${current ? ` aria-current="${current}"` : ''}><span>${name}</span><small aria-hidden="true">0${i+1}</small></a>`).join('\n    ')}
  </nav>
  <a href="${sectionLink(base, 'profile', page)}" class="button button-dark nav-cta">Подобрать кофе</a>
</dialog>`;
}

function footer(base, page) {
  return `<footer class="footer${page === 'home' ? ' footer--wave' : ''}">
  <div class="footer-background"${page === 'home' ? ` style="--footer-edge: url('data:image/svg+xml,${encodeURIComponent(waveSvg())}')"` : ''}>
    <img class="footer-photo" src="${asset(base,'coffito-footer.jpg')}" width="1536" height="1024" loading="lazy" alt="">
  </div>
  <div class="container footer-inner">
    <div class="footer-panel" data-reveal>
      <div class="footer-brand-wrap">${label(base, true)}</div>
      <nav class="footer-nav" aria-label="Разделы Coffito">
        <div class="footer-group">
          <h2>Бренд</h2>
          <a href="${sectionLink(base,'story',page)}">О Coffito</a>
          <a href="${sectionLink(base,'brew',page)}">Из чего складывается вкус</a>
          <a href="${sectionLink(base,'reviews',page)}">Отзывы</a>
          <a href="${sectionLink(base,'profile',page)}">Найти свой вкус</a>
        </div>
        <div class="footer-group">
          <h2>Линейка</h2>
          <a href="${catalogPath(base)}">Весь кофе</a>
          ${coffees.map(coffee=>`<a href="${productPath(base,coffee)}">${coffee.name}</a>`).join('\n          ')}
        </div>
      </nav>
    </div>
  </div>
</footer>`;
}

function cart(base) {
  const items = coffees.map(coffee => ({
    slug: coffee.slug, name: coffee.name, tone: coffee.tone, notes: coffee.notes,
    image: asset(base,'coffito-'+coffee.tone+'.webp'), href: productPath(base,coffee)
  }));
  return `<dialog class="cart-panel" id="site-cart" aria-labelledby="cart-title">
    <div class="cart-head"><h2 id="cart-title">Корзина</h2><button class="icon-button cart-close" type="button" aria-label="Закрыть корзину">×</button></div>
    <div class="cart-empty" data-cart-empty><span class="cart-empty-icon">${basketIcon}</span><p id="cart-empty-message">Корзина пока пуста.</p><a class="button button-dark" href="${catalogPath(base)}" aria-describedby="cart-empty-message">Выбрать кофе</a></div>
    <ul class="cart-items" data-cart-items hidden></ul>
    <div class="cart-summary" data-cart-summary hidden>
      <p>Всего упаковок <strong data-cart-total>0</strong></p>
      <button class="button button-dark cart-continue" type="button">Продолжить просмотр</button>
      <button class="cart-clear" type="button">Очистить корзину</button>
    </div>
  </dialog>
  <span class="sr-only" role="status" data-cart-status></span>
  <aside class="cart-toast" popover="manual" aria-label="Уведомление корзины" hidden>
    <div class="cart-toast-copy"><strong>Добавлено в корзину</strong><p data-toast-item></p></div>
    <button class="button button-dark cart-toast-open" type="button" aria-haspopup="dialog" aria-controls="site-cart">Открыть корзину</button>
    <button class="cart-toast-close" type="button" aria-label="Закрыть уведомление">×</button>
  </aside>
  <template id="cart-item"><li class="cart-item">
    <a class="cart-item-photo" data-cart-photo><img alt="" width="425" height="693"></a>
    <div>
      <a class="cart-item-name" data-cart-name></a><p class="cart-item-meta" data-cart-meta></p>
      <div class="cart-row-actions">
        <div class="quantity" role="group"><button type="button" data-cart-action="minus">−</button><span data-cart-quantity></span><button type="button" data-cart-action="plus">+</button></div>
        <button type="button" class="cart-remove" data-cart-action="remove" title="Убрать из корзины">${removeIcon}</button>
      </div>
    </div>
  </li></template>
  <script type="application/json" id="cart-catalog">${JSON.stringify(items)}</script>`;
}

function layout({ base, page, title, description, content }) {
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#2d1d15">
  <title>${title}</title>
  <link rel="icon" href="${asset(base,'coffito-fold.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${base}site/site.css">
  ${page === 'home' ? `<script>
    const coffitoNavigation = performance.getEntriesByType('navigation')[0]?.type;
    let coffitoOpeningSeen = false;
    try { coffitoOpeningSeen = sessionStorage.getItem('coffito-opening') === 'seen'; } catch {}
    if ((!location.hash || location.hash === '#top') && !matchMedia('(prefers-reduced-motion: reduce)').matches &&
        coffitoNavigation !== 'back_forward' && (coffitoNavigation === 'reload' || !coffitoOpeningSeen)) {
      document.documentElement.classList.add('intro-active');
      document.documentElement.classList.add('intro-played');
      try { sessionStorage.setItem('coffito-opening', 'seen'); } catch {}
      window.setTimeout(() => document.documentElement.classList.remove('intro-active', 'intro-opening'), 4000);
    }
  </script>` : ''}
  <script defer src="${base}site/site.js"></script>
  <script defer src="${base}site/entrance.js"></script>
  <script defer src="${base}site/cart.js"></script>
  ${page === 'home' ? `<script defer src="${base}site/motion.js"></script>` : ''}
</head>
<body class="page-${page}">
  ${page === 'home' ? `<div class="site-intro" aria-hidden="true"><img src="${asset(base,'coffito-fold.svg')}" width="120" height="120" alt=""></div>` : ''}
  <a class="skip" href="#main">К содержанию</a>
  <div class="site-page">
    ${header(base)}
    ${content}
    ${footer(base,page)}
  </div>
  <button class="back-top" type="button" aria-label="Вернуться наверх">${topIcon}</button>
  ${menu(base,page)}
  ${cart(base)}
</body>
</html>
`;
}

function bag(base, coffee, priority = 'lazy') {
  return `<img class="bag bag-${coffee.tone}" src="${asset(base,'coffito-'+coffee.tone+'.webp')}" width="425" height="693" alt="" loading="${priority}">`;
}

function rail(base) {
  const group = (copy = false) => `<div class="rail-group"${copy ? ' aria-hidden="true"' : ''}>
    ${coffees.map(coffee => `<a class="rail-tile tone-${coffee.tone}" href="${productPath(base,coffee)}"${copy ? ' tabindex="-1"' : ''} style="--tile-color:${coffee.color}">
      ${bag(base, coffee)}<span>${coffee.name}</span>
    </a>`).join('\n    ')}
  </div>`;
  return `<section class="rail" aria-label="Линейка Coffito">
    <div class="rail-window" role="region" aria-label="Упаковки Coffito, горизонтальная лента" tabindex="0" data-reveal><div class="rail-track">${group()}${group(true)}${group(true)}</div></div>
  </section>`;
}

function rangeControl(attributes, progress) {
  return `<div class="range-control" style="--range-progress:${progress}%">
    <span class="range-track" aria-hidden="true"></span><input type="range" ${attributes}>
  </div>`;
}

function brewLab(base, coffee) {
  const id = 'recipe';
  const method = brewMethods.find(item => item.id === coffee.primaryBrew);
  const amount = (factor, unit) => formatAmount.format(method.initial * factor) + ' ' + unit;
  return `<section id="${id}" class="brew-section-detail" aria-labelledby="${id}-title">
    <div class="brew-lab" data-brew-lab data-reveal>
      <h2 id="${id}-title">Как заварить</h2>
      <p class="brew-intro">Стартовые пропорции для «${coffee.name}». Их можно пересчитать под свою порцию.</p>
      <div class="brew-layout">
        <div>
          <fieldset class="brew-methods">
            <legend>Способ заваривания</legend>
            ${brewMethods.map(item => `<label><input type="radio" name="${id}-method" value="${item.id}"${item === method ? ' checked' : ''}><span>${item.name}</span></label>`).join('')}
          </fieldset>
          <div class="brew-adjust">
            <label for="${id}-amount" data-input-label>${method.inputLabel}</label>
            <output for="${id}-amount" class="brew-readout" aria-live="off" data-input-value>${method.initial} ${method.unit}</output>
            ${rangeControl(`id="${id}-amount" min="${method.min}" max="${method.max}" step="${method.step}" value="${method.initial}" aria-valuetext="${method.initial} ${method.unit}"`, (method.initial - method.min) / (method.max - method.min) * 100)}
            <span class="brew-endpoint" data-min>${method.min} ${method.unit}</span><span class="brew-endpoint" data-max>${method.max} ${method.unit}</span>
          </div>
        </div>
        <div>
          <div class="brew-measures">
            <div><span data-first-label>${method.firstLabel}</span><strong data-first-amount>${amount(method.coffeeFactor,method.firstUnit)}</strong></div>
            <div><span data-second-label>${method.secondLabel}</span><strong data-second-amount>${amount(method.liquidFactor,method.secondUnit)}</strong></div>
          </div>
          <dl class="brew-facts"><div><dt>Помол</dt><dd data-grind>${method.grind}</dd></div><div><dt>Время</dt><dd data-time>${method.time}</dd></div><div><dt>Температура</dt><dd data-temperature>${method.temperature}</dd></div></dl>
          <p class="brew-hint" data-hint>${method.hint}</p>
        </div>
      </div>
      <span class="sr-only" data-brew-announcement role="status"></span>
      <script type="application/json" data-brew-config>${JSON.stringify(brewMethods)}</script>
    </div>
  </section>`;
}

const intensity = ['Едва заметная', 'Низкая', 'Средняя', 'Высокая', 'Выраженная'];

function tasteMetrics(coffee) {
  return `<dl class="taste-metrics">
    ${Object.entries(tasteDimensions).map(([key, title]) => {
      const level = coffee.profile[key];
      return `<div><dt>${title}</dt><dd><span class="meter" aria-hidden="true">${Array.from({length:5},(_,i)=>`<i${i<level?' class="filled"':''}></i>`).join('')}</span><span>${intensity[level-1]}</span></dd></div>`;
    }).join('')}
  </dl>`;
}

const photos = [
  ['sorting', 'Зелёное зерно', 'Вкус начинается задолго до обжарки.'],
  ['roaster', 'В ростере', 'Время и температура меняют аромат зерна.'],
  ['beans', 'После обжарки', 'Тепло высвобождает ароматы, которые мы узнаём в чашке.'],
  ['scales', 'Точный вес', 'Одна и та же пропорция помогает повторить удачную чашку.'],
  ['grounds', 'Помол для эспрессо', 'Мелкий помол замедляет прохождение воды.'],
  ['cup', 'Первая чашка', 'Попробуй кофе сразу и после небольшого остывания.']
];

function waveSvg(edge) {
  const attributes = edge ? `class="section-wave section-wave--${edge}" aria-hidden="true" focusable="false"` : 'xmlns="http://www.w3.org/2000/svg"';
  return `<svg ${attributes} viewBox="0 0 1200 80" preserveAspectRatio="none"><path fill="currentColor" d="M0 38 Q48 43 84 31 T161 35 T247 27 T339 37 T418 32 T513 52 T601 43 T686 33 T772 39 T860 24 T961 35 T1049 28 T1131 41 Q1164 49 1200 38 V80 H0Z"/></svg>`;
}

function flavourJourney(base) {
  const filterCoffee = coffees.find(coffee => coffee.primaryBrew === 'filter');
  const chapters = [
    ['coffito-story-sorting.jpg', 'Зерно', 'У каждого зерна свой характер. В чашке он может прозвучать как орех, смородина или апельсиновая цедра.'],
    ['coffito-story-roaster.jpg', 'Обжарка', 'Светлая обжарка подчёркивает ягодные и цветочные ноты. Тёмная даёт более плотный вкус с оттенками какао.'],
    ['coffito-story-beans.jpg', 'Свежесть', 'Целые зёрна дольше сохраняют аромат. Попробуй смолоть ровно столько, сколько нужно для одной чашки.'],
    ['coffito-story-grounds.jpg', 'Помол', 'Для эспрессо нужен мелкий помол. Для френч-пресса — крупный, чтобы напиток легче отделялся от гущи.'],
    ['coffito-workshop.jpg', 'Вода', 'Вкус воды чувствуется и в кофе. Для начала попробуй свежую фильтрованную воду и сравни две чашки с одной пропорцией.'],
    ['coffito-pour.jpg', 'Пропорции', 'Соотношение кофе и воды меняет насыщенность чашки. Для воронки можно начать с 15 г кофе на 250 мл воды.', productPath(base,filterCoffee) + '#recipe', 'Рассчитать пропорции'],
    ['coffito-story-cup.jpg', 'Послевкусие', 'Попробуй кофе сразу и чуть позже. Когда чашка остывает, проще различить сладость, кислотность и аромат.', '#profile', 'Подобрать вкус']
  ];
  return `<section class="journey" id="brew" aria-labelledby="journey-title">
    <div class="journey-stage">
      ${waveSvg('top')}
      <div class="container journey-head" data-reveal><h2 id="journey-title">Из чего складывается <em>вкус</em></h2></div>
      <div class="journey-window" role="region" aria-label="Этапы, которые влияют на вкус кофе" tabindex="0">
        <div class="journey-track">${chapters.map(([image, title, description, url, link]) => `<article class="journey-card">
          <img src="${asset(base,image)}" width="512" height="512" alt="" decoding="async">
          <div class="journey-copy"><h3>${title}</h3><p>${description}</p>${url ? `<a class="text-link" href="${url}">${link}</a>` : ''}</div>
        </article>`).join('')}</div>
      </div>
      ${waveSvg('bottom')}
    </div>
  </section>`;
}

function reviews(base) {
  const samples = [
    ['Какао и орех', 'В эспрессо сначала чувствуется какао, а потом остаётся вкус фундука. С молоком получается мягче, почти как горячий шоколад.'],
    ['Цитрус и чай', 'Во френч-прессе апельсин стал мягче, зато в конце отчётливо чувствуется чёрный чай.'],
    ['Ягоды и цветы', 'Первые пару глотков напомнили чёрную смородину. Жасмин появился, когда чашка немного остыла.'],
    ['Какао и орех', 'Попробовал в гейзерной кофеварке. Вкус плотный, а после глотка остаётся приятная ореховая сухость.'],
    ['Цитрус и чай', 'Заварила в воронке. Сначала яркая апельсиновая цедра, через пару минут вкус становится терпким.'],
    ['Ягоды и цветы', 'Завариваю в воронке. Кофе получается лёгким, с заметной кислинкой. Мне больше всего нравится без молока.'],
    ['Какао и орех', 'Из трёх вкусов для капучино выбрала этот. Даже с молоком легко узнать какао.'],
    ['Цитрус и чай', 'Пила и горячим, и уже почти холодным. В остывшей чашке чайная нота заметнее всего.']
  ];
  const group = (entries, copy = false) => `<div class="reviews-group"${copy ? ' aria-hidden="true"' : ''}>${entries.map(([coffee, quote]) => `
    <figure class="review-card"><span class="review-quote" aria-hidden="true">“</span><blockquote>${quote}</blockquote><figcaption>${coffee}</figcaption></figure>`).join('')}
  </div>`;
  const lane = (entries, direction) => `<div class="reviews-lane reviews-lane--${direction}"><div class="reviews-track">${group(entries)}${group(entries,true)}</div></div>`;
  return `<section class="reviews" id="reviews" aria-labelledby="reviews-title">
    <div class="container reviews-grid">
      <div class="reviews-copy" data-reveal>
        <h2 id="reviews-title">Кофе глазами<br><em>других</em></h2>
        <div class="reviews-actions">
          <a class="button button-cream" href="${catalogPath(base)}">Смотреть кофе</a>
        </div>
      </div>
      <div class="reviews-lanes" id="reviews-lanes" role="region" aria-label="Лента отзывов" tabindex="0">
        ${lane(samples.filter((_, index) => index % 2 === 0), 'up')}
        ${lane(samples.filter((_, index) => index % 2 === 1), 'down')}
        ${lane(samples, 'across')}
      </div>
    </div>
    ${waveSvg('reviews')}
  </section>`;
}

function home(base) {
  return `<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="container hero-inner">
      <div class="hero-copy"><h1 id="hero-title">Твоё утро.<br><em>Твой вкус.</em></h1><p>Какао, ягоды или цитрус — у каждого утра свой характер. Найди его в чашке Coffito.</p>
      <div class="hero-actions"><a class="button button-cream" href="${catalogPath(base)}">Смотреть кофе</a><a class="hero-taste-link" href="#profile">Найти свой вкус</a></div></div>
      <div class="hero-collection" aria-label="Три вкуса Coffito">
        ${coffees.map(coffee => `<a class="hero-pack hero-pack--${coffee.tone}" href="${productPath(base,coffee)}" aria-label="${coffee.name}">${bag(base,coffee,'eager')}<span>${coffee.notes}</span></a>`).join('')}
      </div>
    </div>
    ${waveSvg('rail')}
  </section>
  ${rail(base)}
  <section class="story" id="story" aria-labelledby="story-title">
    <div class="container">
      <h2 id="story-title" data-reveal>От зерна<br>к чашке</h2>
      <div class="story-collage">
        <svg class="story-lines" viewBox="0 0 1200 680" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <g><path d="M-80 341C97 96 270 135 475 255S827 642 1278 113"/><path d="M-78 550C138 632 300 182 553 124S940 144 1297 475"/></g>
          <g><path d="M82-42C358 14 138 539 493 574S1056 434 1275 598"/><path d="M1118-54C966 73 979 332 815 481S427 813 176 550"/></g>
        </svg>
        <p data-reveal>У каждой чашки свой путь. Обжарка меняет характер зерна, а помол, вода и время решают, каким этот характер будет в чашке. Coffito предлагает три отправные точки для своих экспериментов.</p>
        ${photos.map(([id,caption,description],index)=>`<figure class="story-photo photo-${id}" data-reveal style="--reveal-order:${index%3}">
          <div class="story-surface">
            <button class="story-card" type="button" aria-label="${caption}" aria-expanded="false" aria-controls="caption-${id}"><img src="${asset(base,'coffito-story-'+id+'.jpg')}" width="512" height="512" loading="lazy" alt=""></button>
            <figcaption class="story-caption" id="caption-${id}"><strong>${caption}</strong><span>${description}</span></figcaption>
          </div>
        </figure>`).join('\n        ')}
      </div>
    </div>
  </section>
  ${flavourJourney(base)}
  ${reviews(base)}
  <section class="profile" id="profile" aria-labelledby="profile-title">
    <div class="profile-sticky">
      <div class="profile-art" aria-hidden="true">${Array.from({length:8}, (_,i)=>`<div class="profile-bag">${bag(base,coffees[i%coffees.length])}</div>`).join('')}</div>
      <div class="profile-copy" data-reveal>
        <h2 id="profile-title">Какой у тебя<br>кофейный вкус?</h2>
        <p>Выбери, чего хочется от чашки.</p>
        <div class="taste-picker" data-taste-picker>
          ${rangeControl(`class="taste-range" min="0" max="2" step="1" value="0" aria-label="Характер кофе" aria-valuetext="${coffees[0].mood}"`, 0)}
          <div class="taste-positions" aria-hidden="true"><span class="selected">Плотный</span><span>Ягодный</span><span>Свежий</span></div>
          <a class="taste-result tone-${coffees[0].tone}" href="${productPath(base,coffees[0])}">
            <span class="taste-pack">${coffees.map((coffee, index) => `<span class="taste-pack-layer${index === 0 ? ' is-current' : ''}">${bag(base,coffee,'eager')}</span>`).join('')}</span>
            <span class="taste-lines"><strong data-taste-name>${coffees[0].name}</strong><span data-taste-notes>${coffees[0].notes}</span><small>Посмотреть кофе</small></span>
          </a>
          <script type="application/json" data-taste-config>${JSON.stringify(coffees.map(coffee=>({
            name:coffee.name, notes:coffee.notes, mood:coffee.mood, tone:coffee.tone,
            href:productPath(base,coffee)
          })))}</script>
        </div>
      </div>
    </div>
  </section>
</main>`;
}

function productCard(base, coffee) {
  return `<article class="catalog-card" data-roast="${coffee.roast}" data-reveal>
    <a href="${productPath(base, coffee)}" data-product-link>
      <span class="product-art tone-${coffee.tone}">${bag(base,coffee,'eager')}</span>
      <span class="product-caption"><small class="product-roast">${roasts[coffee.roast]} обжарка</small><strong>${coffee.name}</strong><span>${coffee.notes}</span></span>
    </a>
    <div class="product-purchase"><span>В зёрнах · 250 г</span>${cartAdd(coffee)}</div>
  </article>`;
}

function comparison(base) {
  return `<section class="comparison" id="compare" aria-labelledby="compare-title" data-comparison data-reveal>
    <div class="compare-heading">
      <div><h2 id="compare-title" tabindex="-1">Сравни три вкуса</h2><p>Как отличаются чашки в линейке Coffito.</p></div>
      <fieldset class="brew-methods compare-switch">
        <legend>Что сравниваем</legend>
        <label><input type="radio" name="compare-view" value="taste" checked><span>По вкусу</span></label>
        <label><input type="radio" name="compare-view" value="brew"><span>По завариванию</span></label>
      </fieldset>
    </div>
    <div class="compare-grid">
      ${coffees.map(coffee=> {
        const method = brewMethods.find(item=>item.id === coffee.primaryBrew);
        return `<article class="compare-card tone-${coffee.tone}">
          <a class="compare-name" data-product-link href="${productPath(base,coffee)}">${coffee.name}</a>
          <div data-compare-view="taste">
            <p class="compare-notes">${coffee.notes}</p>
            ${tasteMetrics(coffee)}
          </div>
          <div data-compare-view="brew" hidden>
            <p class="compare-notes">${method.name}</p>
            <dl class="taste-metrics"><div><dt>Помол</dt><dd>${method.grind}</dd></div><div><dt>Время</dt><dd>${method.time}</dd></div><div><dt>Температура</dt><dd>${method.temperature}</dd></div></dl>
          </div>
          <a class="compare-open" data-product-link href="${productPath(base,coffee)}" aria-label="Открыть «${coffee.name}»">Открыть кофе</a>
        </article>`;
      }).join('\n')}
    </div>
  </section>`;
}

function catalog(base) {
  return `<main id="main" class="catalog">
    <div class="container">
      <header class="catalog-head" data-reveal><h1>Весь кофе</h1><p>Три вкуса Coffito. Выбирай по обжарке или по тому, что хочется почувствовать в чашке.</p></header>
      <div class="catalog-controls" data-reveal>
        <div class="filters" role="group" aria-label="Обжарка">
          <button type="button" data-filter="all" aria-pressed="true">Вся линейка</button>
          ${Object.entries(roasts).map(([id,name])=>`<button type="button" data-filter="${id}" aria-pressed="false">${name}</button>`).join('')}
        </div>
        <div class="catalog-side"><p class="result-count" role="status" aria-live="polite">3 позиции</p><a class="catalog-compare-link" data-open-comparison href="#compare">Сравнить вкусы</a></div>
      </div>
      <div class="catalog-grid">${coffees.map(coffee=>productCard(base,coffee)).join('\n')}</div>
      ${comparison(base)}
    </div>
  </main>`;
}

function product(base, coffee) {
  return `<main id="main" class="detail">
    <div class="container">
      <a class="text-link product-back" data-catalog-back data-reveal href="${catalogPath(base)}">Весь кофе</a>
      <div class="detail-grid">
        <div class="detail-art tone-${coffee.tone}" role="img" aria-label="Упаковка кофе «${coffee.name}»" data-reveal>${bag(base,coffee,'eager')}</div>
        <div class="detail-main" data-reveal style="--reveal-order:1">
          <h1>${coffee.name}</h1>
          <p class="detail-description">${coffee.description}</p>
          <dl><div><dt>Вкусовые ноты</dt><dd>${coffee.notes}</dd></div><div><dt>Обжарка</dt><dd>${roasts[coffee.roast]}</dd></div><div><dt>Формат</dt><dd>В зёрнах · 250 г</dd></div></dl>
          <div class="detail-actions">${cartAdd(coffee)}<a class="button button-outline" href="#recipe">Как заварить</a><a class="text-link" href="#flavour">Вкус в чашке</a></div>
        </div>
      </div>
      <section class="flavour" id="flavour" aria-labelledby="flavour-title">
        <div class="flavour-copy" data-reveal>
          <h2 id="flavour-title">Вкус в чашке</h2>
          <p class="flavour-character">${coffee.character}</p>
          ${tasteMetrics(coffee)}
          <p class="flavour-finish"><strong>Послевкусие</strong> ${coffee.finish}</p>
          <p class="flavour-finish"><strong>Способы заваривания</strong> ${coffee.brew}</p>
        </div>
        <figure class="flavour-photo" data-reveal style="--reveal-order:1">
          <img src="${asset(base,'coffito-notes-'+coffee.slug+'.jpg')}" width="724" height="724" loading="lazy" alt="Вкусовые ассоциации: ${coffee.notes}">
          <figcaption>${coffee.notes}</figcaption>
        </figure>
      </section>
      ${brewLab(base,coffee)}
      <section class="related" aria-labelledby="related-title">
        <h2 id="related-title" data-reveal>Попробуй другой вкус</h2>
        <div class="catalog-grid">${coffees.filter(item=>item!==coffee).map(item=>productCard(base,item)).join('\n')}</div>
      </section>
    </div>
  </main>`;
}

async function emit(file, html) {
  const path = join(root,file);
  await mkdir(dirname(path),{recursive:true});
  await writeFile(path,html);
}

await emit('index.html',layout({base:'./',page:'home',title:'Coffito · Кофе на твой вкус',description:'Познакомься с Coffito и найди свой вкус: какао и орех, ягоды и цветы, цитрус и чай.',content:home('./')}));
await emit('coffee/index.html',layout({base:'../',page:'catalog',title:'Весь кофе · Coffito',description:'Каталог Coffito. Три вкуса кофе в зёрнах.',content:catalog('../')}));
for (const coffee of coffees) {
  await emit('coffee/'+coffee.slug+'/index.html',layout({base:'../../',page:'product',title:coffee.name+' · Coffito',description:coffee.description,content:product('../../',coffee)}));
}
await emit('404.html',layout({
  base:'./',page:'missing',title:'Страница не найдена · Coffito',description:'Вернись к линейке Coffito.',
  content:`<main id="main" class="missing container" data-reveal><h1>Страница не найдена</h1><p>Посмотри, какие вкусы есть в каталоге Coffito.</p><a href="./coffee/index.html" class="button button-dark">Весь кофе</a></main>`
}));
