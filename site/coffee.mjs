export const coffees = [
  {
    slug: 'cacao',
    name: 'Какао и орех',
    roast: 'dark',
    notes: 'Какао · фундук',
    mood: 'Мягкий и плотный',
    description: 'Плотная чашка с мягким вкусом какао и ореховым послевкусием. В эспрессо раскрывается насыщеннее, а с молоком напоминает горячий шоколад.',
    brew: 'Эспрессо или гейзерная кофеварка',
    primaryBrew: 'espresso',
    character: 'Бархатистый и насыщенный',
    profile: { body: 5, acidity: 1, sweetness: 3 },
    finish: 'Фундук и сухое какао',
    tone: 'oat',
    color: '#d3a879'
  },
  {
    slug: 'berries',
    name: 'Ягоды и цветы',
    roast: 'light',
    notes: 'Смородина · жасмин',
    mood: 'Ягодный и лёгкий',
    description: 'Лёгкая чашка, в которой сначала чувствуется смородина, а по мере остывания появляется тонкий аромат жасмина.',
    brew: 'Воронка или фильтр-кофеварка',
    primaryBrew: 'filter',
    character: 'Лёгкий и ароматный',
    profile: { body: 2, acidity: 4, sweetness: 3 },
    finish: 'Цветочный аромат и чёрная смородина',
    tone: 'clay',
    color: '#a45134'
  },
  {
    slug: 'citrus',
    name: 'Цитрус и чай',
    roast: 'medium',
    notes: 'Апельсин · чёрный чай',
    mood: 'Свежий и терпкий',
    description: 'Сочный апельсин в начале и лёгкая чайная терпкость в послевкусии. Во френч-прессе вкус получается мягче, в воронке ярче.',
    brew: 'Воронка или френч-пресс',
    primaryBrew: 'press',
    character: 'Сочный и терпкий',
    profile: { body: 3, acidity: 3, sweetness: 4 },
    finish: 'Апельсиновая цедра и чёрный чай',
    tone: 'olive',
    color: '#626042'
  }
];

export const roasts = {
  dark: 'Тёмная',
  light: 'Светлая',
  medium: 'Средняя'
};

export const tasteDimensions = {
  acidity: 'Кислотность',
  body: 'Плотность',
  sweetness: 'Сладость'
};

export const brewMethods = [
  {
    id: 'filter', name: 'Воронка', inputLabel: 'Количество воды', unit: 'мл',
    min: 150, max: 600, step: 25, initial: 250, coffeeFactor: 15 / 250, liquidFactor: 1,
    firstLabel: 'Молотый кофе', secondLabel: 'Вода', firstUnit: 'г', secondUnit: 'мл',
    grind: 'Средний', time: 'Около 3 мин', temperature: '92–94 °C',
    hint: 'Промой бумажный фильтр. Сначала смочи весь кофе и дай ему раскрыться, затем вливай остальную воду небольшими порциями.'
  },
  {
    id: 'press', name: 'Френч-пресс', inputLabel: 'Количество воды', unit: 'мл',
    min: 150, max: 750, step: 25, initial: 250, coffeeFactor: 16 / 250, liquidFactor: 1,
    firstLabel: 'Молотый кофе', secondLabel: 'Вода', firstUnit: 'г', secondUnit: 'мл',
    grind: 'Крупный', time: '4 мин', temperature: '92–96 °C',
    hint: 'Залей кофе водой и перемешай. Через четыре минуты плавно опусти поршень и разлей кофе по чашкам.'
  },
  {
    id: 'espresso', name: 'Эспрессо', inputLabel: 'Доза кофе', unit: 'г',
    min: 14, max: 22, step: 0.5, initial: 18, coffeeFactor: 1, liquidFactor: 2,
    firstLabel: 'Молотый кофе', secondLabel: 'Вес напитка', firstUnit: 'г', secondUnit: 'г',
    grind: 'Мелкий', time: '25–35 с', temperature: 'Около 93 °C',
    hint: 'Подбирай дозу под корзину. Для отправной пропорции 1:2 останови пролив, когда напиток весит вдвое больше молотого кофе.'
  }
];
