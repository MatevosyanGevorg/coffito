const navigation = document.querySelector('#navigation');
const detail = document.querySelector('#detail');
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.coffee-card');
const filterStatus = document.querySelector('#filter-status');
const coffees = {
  cocoa: { title: 'Какао и орех', roast: 'Тёмная', notes: 'Какао и фундук', brew: 'Эспрессо или гейзерная кофеварка', pack: 'oat' },
  berry: { title: 'Ягоды и цветы', roast: 'Светлая', notes: 'Смородина и жасмин', brew: 'Воронка или фильтр-кофеварка', pack: 'clay' },
  citrus: { title: 'Цитрус и чай', roast: 'Средняя', notes: 'Апельсин и чёрный чай', brew: 'Воронка или френч-пресс', pack: 'olive' }
};

document.querySelector('.menu-button').addEventListener('click', () => navigation.showModal());
navigation.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => navigation.close());
});

filters.forEach(filter => {
  filter.addEventListener('click', () => {
    const selected = filter.dataset.filter;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    let visibleCount = 0;
    cards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.roast !== selected;
      if (!card.hidden) visibleCount++;
    });
    filterStatus.textContent = 'Позиций в каталоге: ' + visibleCount;
  });
});

document.querySelectorAll('[data-coffee]').forEach(button => {
  button.addEventListener('click', () => {
    const { title, roast, notes, brew, pack } = coffees[button.dataset.coffee];
    document.querySelector('#detail-title').textContent = title;
    document.querySelector('#detail-roast').textContent = roast;
    document.querySelector('#detail-notes').textContent = notes;
    document.querySelector('#detail-brew').textContent = brew;
    const image = document.querySelector('#detail-image');
    image.className = 'pack pack-' + pack;
    image.setAttribute('aria-label', 'Упаковка «' + title + '»');
    detail.showModal();
  });
});

[navigation, detail].forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
});
