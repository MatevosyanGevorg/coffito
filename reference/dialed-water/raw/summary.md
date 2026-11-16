# Съёмка блока

Страница: https://www.dialedcoffee.com/ · «Dialed Performance Cold Brew Coffee | Functional Caffeine»
Блок: `section[data-gl-scene="water"]` · внутри 36 элементов
Снято: 2026-11-15 17:08 UTC · ширины: 1440, 390

Здесь то, что снимается автоматически. Это сырьё для разбора, а не сам разбор: числа ниже надо сверить с кодом блока и собрать в карточку.

## На чём сделано

- **GSAP 3.15.0** (лежит внутри сборки, прочитан через перехват) · плагины: ScrollTrigger · триггеров на странице 23, к блоку относятся 4
- Другие библиотеки на странице: lenis, Webflow, THREE r184
- класс lenis на <html>: плавная прокрутка Lenis включена
- **Lenis, настройки из кода** (проверь, что это он):
  - src/21_dialed-murex.vercel.app_app.js @1948: `{lerp:B,duration:I,easing:J,onStart:K,onUpdate:U}`
  - src/21_dialed-murex.vercel.app_app.js @3942: `{wheelMultiplier:1,touchMultiplier:1}`
  - src/21_dialed-murex.vercel.app_app.js @6013: `{wrapper:A=window,content:Q=document.documentElement,eventsTarget:B=A,smoothWheel:I=!0,syncTouch:J=!1,syncTouchLerp:K=0.075,touchInertiaExponent:U=1.7,duration:G,easing:Z,lerp:q=0.1,infinite:W=!1,orientation:C="vertical",gestureOrientation:N=C==="horizontal"?"both":"vertical",touchMultiplier:F=1,whe`
- Внутри блока: картинок 1, svg 1, видео 0, canvas 0, iframe 0

## Настройки GSAP из работающей страницы

Точные значения, которые сейчас действуют на ширине первого прохода. `[функция] …` — значение считается в коде: рядом начало этой функции, целиком читай в исходнике.

### Триггер 1 · внутри блока
- trigger: `(блок)`
- start: "[функция] ()=>`top-=${this.gl.sizes.height/2} bottom`" → 1642 px · end: "[функция] ()=>`bottom+=${this.gl.sizes.height/2} top`" → 4342 px · длина 2700 px = 3 экрана
- остальное: {invalidateOnRefresh: true, toggleActions: "play", anticipatePin: 0}
- считается в коде: start, end, onEnter, onEnterBack, onLeave, onLeaveBack, onRefresh — что делают обработчики on…, читай в исходнике
- анимации к триггеру не привязано: работает через функции или смену классов

### Триггер 2 · внутри блока
- trigger: `(блок)`
- start: "[функция] ()=>\"top top\"" → 2992 px · end: "[функция] ()=>`top+=${Math.max(this.bounds.height-this.gl.sizes.height, 0)} top`" → 2992 px · длина 0 px = 0 экрана
- остальное: {invalidateOnRefresh: true, scrub: true, toggleActions: "play", anticipatePin: 0}
- считается в коде: start, end
- анимация: одно движение на 1.2 с
- лента привязана к прокрутке: её 1.2 с растянуты на 0 px, то есть 1 с ленты = 0 px прокрутки

| когда, с | длит., с | что | из → в | плавность |
|---|---|---|---|---|
| — | 1.2 | (цель не элемент) | {scrollCameraOffset: 0, scrollCameraInverted: "[функция] ()=>Math.max(this.bounds.height-this.gl.sizes.height, 0)"} → {scrollCameraOffset: "[функция] ()=>Math.max(this.bounds.height-this.gl.sizes.height, 0)", scrollCameraInverted: 0} | none |

### Триггер 3 · внутри блока
- trigger: `(блок)`
- start: "[функция] ()=>`bottom top+=${this.gl.sizes.height-Math.max((this.gl.sizes.height-this.bounds.height)/2, 0)}`" → 2992 px · end: "[функция] ()=>`bottom+=${this.gl.sizes.height} top+=${this.gl.sizes.height-Math.max((this.gl.sizes.height-this.bounds.height)/2, 0)}`" → 3892 px · длина 900 px = 1 экрана
- остальное: {invalidateOnRefresh: true, scrub: true, refreshPriority: -99, toggleActions: "play", anticipatePin: 0}
- считается в коде: start, end
- анимация: одно движение на 1.2 с
- лента привязана к прокрутке: её 1.2 с растянуты на 900 px, то есть 1 с ленты = 750 px прокрутки

| когда, с | длит., с | что | из → в | плавность |
|---|---|---|---|---|
| — | 1.2 | (цель не элемент) | {y: 0} → {y: "[функция] ()=>-this.gl.sizes.height"} | none |

### Триггер 4 · внутри блока
- trigger: `(блок)`
- start: "[функция] ()=>`top-=${this.gl.sizes.height} top+=${Math.max((this.gl.sizes.height-this.bounds.height)/2, 0)}`" → 2092 px · end: "[функция] ()=>`top top+=${Math.max((this.gl.sizes.height-this.bounds.height)/2, 0)}`" → 2992 px · длина 900 px = 1 экрана
- остальное: {invalidateOnRefresh: true, scrub: true, refreshPriority: -100, toggleActions: "play", anticipatePin: 0}
- считается в коде: start, end
- анимация: одно движение на 1.2 с
- лента привязана к прокрутке: её 1.2 с растянуты на 900 px, то есть 1 с ленты = 750 px прокрутки

| когда, с | длит., с | что | из → в | плавность |
|---|---|---|---|---|
| — | 1.2 | (цель не элемент) | {y: "[функция] ()=>this.gl.sizes.height"} → {y: 0} | none |

## Замер движения, ширина 1440 px

Единица — экран (900 px). Ноль — момент, когда верх блока встал на верх экрана (прокрутка 2992 px). Минус — блок ещё не доехал. Съёмка шла с -1.2 по 1.2 экрана.
Блок: высота 900 px (1 экрана) · входит в экран на 2182 px · уходит на 3982 px · прокручивается: окно · шаг 90 px, 25 замеров · прокрутка при съёмке: ставилась напрямую.
Точность замера — один шаг: ±0.13 экрана. Расхождение с кодом в этих пределах — не расхождение.
Триггеров GSAP у блока на этой ширине: 4.

**Закрепления нет:** ни один элемент блока не стоит на месте дольше половины экрана.

**Движения внутри блока не замечено:** при прокрутке меняется только положение страницы.

**Сглаживание:** после одного шага колеса страница доезжает ещё ≈889 мс. Первое — плавная прокрутка (Lenis или своя), второе — запаздывание анимации (scrub с числом).

Кадры прохода (в скобках — место в экранах): shots/1440-01.jpg (-0.9) · shots/1440-02.jpg (-0.7) · shots/1440-03.jpg (-0.5) · shots/1440-04.jpg (-0.3) · shots/1440-05.jpg (-0.1) · shots/1440-06.jpg (0.1) · shots/1440-07.jpg (0.3) · shots/1440-08.jpg (0.5) · shots/1440-09.jpg (0.7) · shots/1440-10.jpg (0.9)

## Замер движения, ширина 390 px

Единица — экран (844 px). Ноль — момент, когда верх блока встал на верх экрана (прокрутка 2869 px). Минус — блок ещё не доехал. Съёмка шла с -2.47 по -2.47 экрана.
Блок: высота 796 px (0.94 экрана) · входит в экран на ? px · уходит на не ушёл за проход px · прокручивается: окно · шаг 108 px, 9 замеров · прокрутка при съёмке: колесом.
Точность замера — один шаг: ±0.17 экрана. Расхождение с кодом в этих пределах — не расхождение.
Триггеров GSAP у блока на этой ширине: 4.

**Закрепления нет:** ни один элемент блока не стоит на месте дольше половины экрана.

**Движения внутри блока не замечено:** при прокрутке меняется только положение страницы.

## CSS: переходы, анимации, липкие элементы, перспектива

- `(блок)` — transition: background-color, color 0.2s, 0.2s ease, ease

## Где искать код блока

Сохранено файлов: 57. Имена из разметки блока встречаются в 16 из них.

| Файл | Размер | Упоминаний блока | Какие имена | Признаки |
|---|---|---|---|---|
| src/21_dialed-murex.vercel.app_app.js | 1858 КБ | 234 | image×194, spacer×11, sans×10, serif×6, data-theme×5 | gsap×89, stagger×48, Observer×41, lenis×39, WebGLRenderer×35, scrollTrigger×29, scrub×10 |
| src/24_connect.facebook.net_321372652512462.js | 490 КБ | 98 | image×97, caps×1 | Observer×4, Flip×1 |
| src/26_cdn.shopyflow.io_shopyflow.js | 248 КБ | 38 | image×38 | Observer×3 |
| src/25_analytics.tiktok.com_main.MTAyNjc1NzVmMQ.js | 490 КБ | 17 | image×17 | Observer×43 |
| src/08_connect.facebook.net_fbevents.js | 422 КБ | 14 | image×14 | Observer×1, barba×1 |
| src/16_googletagmanager.com_js.js | 529 КБ | 11 | image×11 | Observer×5, IntersectionObserver×3, scrub×1 |
| src/02_cdn.prod.website-files.com_ob-dialed.webflow.shared.9a1fa4167.min.css | 123 КБ | 222 | image×55, serif×20, sans×19, title-block-w×15, btn-w×14 | cubic-bezier×2, lottie×1, @keyframes×1 |
| src/06_dialed-murex.vercel.app_app.css | 4 КБ | 11 | image×9, serif×2 | lottie×2 |

**Ветки в файлах, где упоминается блок** (файл целиком, не только код блока — проверь, что относится к нему):
- src/05_d3e54v103j8qbb.cloudfront.net_jquery-3.5.1.min.dc5e7f18c8.js: «меньше движения» — не обрабатывается · случайные значения — есть (в карточку диапазоном, а не числом из съёмки) · условия по ширине: нет · пересчёт при изменении окна — не видно
- src/08_connect.facebook.net_fbevents.js: «меньше движения» — не обрабатывается · случайные значения — есть (в карточку диапазоном, а не числом из съёмки) · условия по ширине: нет · пересчёт при изменении окна — не видно
- src/13_static-tracking.klaviyo.com_fender_analytics.591c389dd3e23.js: «меньше движения» — не обрабатывается · случайные значения — есть (в карточку диапазоном, а не числом из съёмки) · условия по ширине: нет · пересчёт при изменении окна — не видно
- src/16_googletagmanager.com_js.js: «меньше движения» — не обрабатывается · случайные значения — есть (в карточку диапазоном, а не числом из съёмки) · условия по ширине: нет · пересчёт при изменении окна — не видно
- src/20_analytics.tiktok.com_events.js: «меньше движения» — не обрабатывается · случайные значения — нет · условия по ширине: нет · пересчёт при изменении окна — не видно
- src/21_dialed-murex.vercel.app_app.js: «меньше движения» — есть ветка · случайные значения — есть (в карточку диапазоном, а не числом из съёмки) · условия по ширине: `(hover: none), (pointer: coarse)`, `(prefers-reduced-motion: reduce)`, `(pointer: coarse)`, `(max-width: 767px)`, `(hover: none)`, `(max-width: ${Z.breakpoint}px)`, `(pointer: fine)` · пересчёт при изменении окна — есть

**Точки перелома в стилях блока:** `@media screen and (max-width:767px)` (правил: 13) · `@media screen and (max-width:991px)` (правил: 6) · `@media screen and (max-width:479px)` (правил: 6)

Чтение кода: `node <папка скилла>/scripts/find.mjs --dir <эта папка>/src --names "имя1,имя2"`. В --names можно писать любую строку, например `function init(`. Стили блока вместе с условиями @media: добавь `--css`.

## Что снять не удалось

- часть файлов не успела скачаться за 15 с
- на ширине 390: страница не прокручивается (заставка, блокировка или прокрутка устроена по-своему)
- на ширине 390: страница не принимает прямую установку прокрутки, снимал колесом — это дольше
- на ширине 390: прокрутка остановилась раньше блока
- на ширине 390: 8 шагов подряд страница не прокручивается — движение, возможно, идёт по событиям колеса, а не по прокрутке
- не скачалось файлов: 1
- в триггерах есть значения, которые считаются в коде (start, end, onEnter, onEnterBack, onLeave, onLeaveBack, onRefresh) — формулы только в исходнике
- движение за курсором, перетаскивание и клики не проверялись
- плавность на глаз и поведение при быстрой прокрутке не оцениваются — это смотрит человек
