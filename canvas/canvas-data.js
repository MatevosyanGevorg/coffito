window.CANVAS = {
  "brand": "Coffito",
  "subtitle": "Канвас проекта · кофейный бренд",
  "version": "1.8.0",
  "tabs": [
    {
      "id": "process",
      "type": "process",
      "title": "Путь проекта",
      "heading": "Coffito · кофейная витрина",
      "lead": "Coffito — витрина с упаковками, подбором вкуса, расчётом пропорций и корзиной.",
      "steps": [
        {
          "id": "brief",
          "nav": "Формат",
          "title": "Русскоязычная витрина с каталогом",
          "kicker": "Бриф · 15 ноября 2026",
          "body": [
            "Первая версия знакомит с Coffito и помогает выбрать кофе. Витрина, каталог и карточки работают на русском языке.",
            {
              "facts": [
                {
                  "label": "Формат",
                  "title": "Витрина",
                  "text": "Главная, каталог и карточки кофе."
                },
                {
                  "label": "Язык",
                  "title": "Русский",
                  "text": "Тексты, меню и описания на русском."
                },
                {
                  "label": "Знак",
                  "title": "Одно зерно",
                  "text": "Ищем выразительный силуэт."
                }
              ]
            }
          ],
          "side": {
            "title": "Бриф",
            "text": "Границы первой версии.",
            "links": [
              {
                "artifact": "brief"
              }
            ]
          }
        },
        {
          "id": "visual",
          "nav": "Визуальный тон",
          "title": "Берём коричневый и кремовый у Delta",
          "kicker": "Визуальный ориентир",
          "body": [
            "Delta задаёт контраст и масштаб. У Rashfa смотрим предметный свет, матовую бумагу и цветовые акценты упаковки; у Pangram Pangram — характер шрифтовой пары.",
            {
              "quote": "Их айдентика, их цвета мне очень нравятся.",
              "cite": "Пользователь, бриф"
            },
            {
              "images": [
                {
                  "src": "media/delta-story.jpg",
                  "caption": "Фотоистория · начало прохода",
                  "note": "Delta Cafés · положение при прокрутке",
                  "ar": "16/10",
                  "contain": false
                },
                {
                  "src": "media/rashfa-palette.jpg",
                  "caption": "Палитра и налив Rashfa",
                  "note": "Фрагмент присланного кейса",
                  "ar": "4/5",
                  "contain": false
                }
              ],
              "columns": 2
            }
          ],
          "side": {
            "title": "Визуальные материалы",
            "text": "Где проходит граница между основным и дополнительным референсом.",
            "links": [
              {
                "artifact": "references"
              },
              {
                "tab": "library",
                "section": "references",
                "title": "Открыть библиотеку"
              }
            ]
          }
        },
        {
          "id": "home",
          "nav": "Сцены главной",
          "title": "Сохраняем ленту, историю и разлёт пачек",
          "kicker": "Delta Cafés · главная",
          "body": [
            "Сразу под первым экраном движется лента пачек. Дальше история раскрывается через фотографии на тёмном поле. В блоке профиля упаковки расходятся и приближаются при прокрутке.",
            {
              "images": [
                {
                  "src": "media/delta-rail.jpg",
                  "caption": "Лента сразу после Hero",
                  "note": "Delta Cafés · цветовые поля и упаковки",
                  "ar": "16/10",
                  "contain": false
                },
                {
                  "src": "media/delta-profile-out.jpg",
                  "caption": "Вкусовой профиль · дальше",
                  "note": "Delta Cafés · упаковки крупнее и ближе к краям",
                  "ar": "16/10",
                  "contain": false
                }
              ],
              "columns": 2
            }
          ],
          "side": {
            "title": "Кадры Delta",
            "text": "История и профиль в двух положениях прокрутки.",
            "links": [
              {
                "tab": "gallery",
                "section": "motion-shots",
                "title": "Сравнить кадры"
              },
              {
                "artifact": "motion"
              }
            ]
          }
        },
        {
          "id": "pour",
          "nav": "Налив кофе",
          "title": "Забираем отклик струи у Dialed",
          "kicker": "Dialed Coffee · сцена налива",
          "body": [
            "На компьютере оригинал рисует налив отдельно от текста и реагирует на курсор. Для нашей сцены о приготовлении предложен собственный статичный кадр и локальное движение струи.",
            {
              "images": [
                {
                  "src": "media/dialed-pour.jpg",
                  "caption": "Сцена налива",
                  "note": "Dialed Coffee · WebGL-кадр",
                  "ar": "16/10",
                  "contain": false
                }
              ],
              "columns": 1
            }
          ],
          "side": {
            "title": "Устройство эффекта",
            "text": "Отдельно записано, что подтверждено в коде и на живой странице.",
            "links": [
              {
                "artifact": "motion"
              }
            ]
          }
        },
        {
          "id": "menu",
          "nav": "Навигация",
          "title": "Открываем меню как у Apocalypse",
          "kicker": "Apocalypse Coffee · навигация",
          "body": [
            "На компьютере — панель слева и затемнение страницы. На телефоне — раскрытие сверху с неровной кромкой. Крупные пункты с номерами входят по очереди; внутри ведём в реальные разделы своей витрины."
          ],
          "side": {
            "title": "Меню на двух экранах",
            "text": "Состояния и время появления строк.",
            "links": [
              {
                "tab": "gallery",
                "section": "menu",
                "title": "Сравнить компьютер и телефон"
              },
              {
                "artifact": "motion"
              },
              {
                "artifact": "routes"
              }
            ]
          }
        },
        {
          "id": "catalog",
          "nav": "Каталог",
          "title": "Показываем упаковки крупно, как в Products",
          "kicker": "Delta Cafés · каталог",
          "body": [
            "Спокойное кремовое поле, ритм крупной сетки, мягкие тени и название под каждой упаковкой. Лента и профиль ведут к этой же линейке.",
            {
              "images": [
                {
                  "src": "media/delta-products.jpg",
                  "caption": "Страница Products",
                  "note": "Delta Cafés · фильтры и выкладка",
                  "ar": "16/10",
                  "contain": false
                }
              ],
              "columns": 1
            }
          ],
          "side": {
            "title": "Каталог и переходы",
            "text": "Черновик структуры и вид страницы-референса.",
            "links": [
              {
                "artifact": "routes"
              },
              {
                "url": "https://deltacafes.com/en/products",
                "title": "Открыть Products",
                "main": false
              }
            ]
          }
        },
        {
          "id": "identity",
          "nav": "Имя и знак",
          "title": "Выбрали Coffito и знак «Складка»",
          "kicker": "Айдентика · 15 ноября 2026",
          "body": [
            "Остановились на варианте Б. Вертикальное зерно с изогнутой бороздой становится знаком Coffito.",
            {
              "images": [
                {
                  "src": "media/coffito-cut.svg",
                  "caption": "А. Разрез",
                  "note": "Вытянутый силуэт и диагональный надрез",
                  "ar": "1/1"
                },
                {
                  "src": "media/coffito-fold.svg",
                  "caption": "Б. Складка",
                  "note": "Вертикальное зерно и изогнутая борозда",
                  "ar": "1/1",
                  "mark": "picked"
                },
                {
                  "src": "media/coffito-contour.svg",
                  "caption": "В. Контур",
                  "note": "Контурное зерно с мягкой линией",
                  "ar": "1/1"
                },
                {
                  "src": "media/coffito-light.svg",
                  "caption": "Г. Просвет",
                  "note": "Широкое зерно с открытой бороздой",
                  "ar": "1/1"
                }
              ],
              "columns": 4
            }
          ],
          "side": {
            "title": "Варианты знака",
            "text": "Сравнение на кремовом и коричневом фоне.",
            "links": [
              {
                "artifact": "marks"
              },
              {
                "tab": "gallery",
                "section": "marks",
                "title": "Посмотреть знаки крупно"
              }
            ]
          }
        },
        {
          "id": "wireframes",
          "nav": "Каркасы",
          "title": "Связали главную, каталог и карточку",
          "kicker": "Структура · 15 ноября 2026",
          "body": [
            "Лента стоит сразу после первого экрана. Подбор вкуса и каталог открывают карточку выбранной позиции. В каркасах можно пройти этот маршрут, открыть меню и посмотреть состояния без результатов."
          ],
          "side": {
            "title": "Доска каркасов",
            "text": "Три страницы в одном окне.",
            "links": [
              {
                "artifact": "wireframes"
              },
              {
                "artifact": "routes"
              }
            ]
          }
        },
        {
          "id": "studio",
          "nav": "Пробный экран",
          "title": "Показали знак на упаковке и сайте",
          "kicker": "Пробное направление · 15 ноября 2026",
          "body": [
            "Кремовый текст на коричневом фоне, эспрессо в керамике и линейка из трёх упаковок. На пробном экране можно открыть меню, выбрать обжарку и посмотреть карточку кофе.",
            {
              "images": [
                {
                  "src": "media/coffito-cup-v1.jpg",
                  "caption": "Эспрессо в керамической чашке",
                  "note": "Фотография для первого экрана",
                  "ar": "3/2"
                },
                {
                  "src": "media/coffito-packs-v1.jpg",
                  "caption": "Упаковка со знаком «Складка»",
                  "note": "Крафтовый, терракотовый и оливковый образцы",
                  "ar": "3/2"
                }
              ],
              "columns": 2
            }
          ],
          "side": {
            "title": "Визуальное направление",
            "text": "Первый экран, линейка, палитра и шрифты.",
            "links": [
              {
                "artifact": "studio"
              },
              {
                "artifact": "studio-photos"
              }
            ]
          }
        },
        {
          "id": "site",
          "nav": "Витрина",
          "title": "Собрали главную, каталог и карточки",
          "kicker": "Первая сборка · 15 ноября 2026",
          "body": [
            "У каждого вкуса своя карточка. К ней ведут лента, каталог и подбор вкуса. При возврате в каталог сохраняется обжарка.",
            {
              "list": [
                "Сразу под первым экраном движется лента упаковок.",
                "Фотоистория раскрывается при прокрутке. Струя кофе откликается на курсор.",
                "В блоке профиля упаковки расходятся и приближаются при прокрутке."
              ]
            },
            {
              "button": {
                "artifact": "site"
              }
            }
          ],
          "side": {
            "title": "Готовая витрина",
            "text": "Превью сайта в канвасе и записи по сборке.",
            "links": [
              {
                "artifact": "site"
              },
              {
                "artifact": "site-notes"
              },
              {
                "tab": "gallery",
                "section": "site-assets",
                "title": "Снимки для главной"
              }
            ]
          }
        },
        {
          "id": "polish",
          "nav": "Доводка",
          "title": "Доработали движение и футер",
          "kicker": "Обратная связь · 15 ноября 2026",
          "body": [
            "Добавили заставку с зерном и проявление секций. Фотографии в истории получили подписи и отклик на указатель. Упаковки во вкусовом профиле двигаются с постепенным разгоном и остановкой.",
            {
              "images": [
                {
                  "src": "media/polish-after-intro-1440.jpg",
                  "caption": "Зерно на заставке",
                  "ar": "16/10"
                },
                {
                  "src": "media/polish-after-story-1440.jpg",
                  "caption": "Подпись в фотоистории",
                  "ar": "16/10"
                },
                {
                  "src": "media/polish-after-footer-1440.jpg",
                  "caption": "Новый футер",
                  "ar": "16/10"
                }
              ],
              "columns": 3
            }
          ],
          "side": {
            "title": "Обновлённая витрина",
            "text": "Живая версия, сравнение кадров и результаты проверок.",
            "links": [
              {
                "artifact": "site"
              },
              {
                "artifact": "polish"
              },
              {
                "tab": "gallery",
                "section": "polished-motion",
                "title": "Смотреть кадры крупно"
              }
            ]
          }
        },
        {
          "id": "brew-and-catalog",
          "nav": "Чашка и каталог",
          "title": "Добавили сравнение и калькулятор",
          "kicker": "Расширение витрины · 15 ноября 2026",
          "body": [
            "Лента следует за прокруткой и листается вручную. На главной можно рассчитать пропорции, в каталоге сравнить вкусы и способы заваривания, а в карточке посмотреть шкалу вкуса и рецепт.",
            {
              "images": [
                {
                  "src": "media/coffito-lab-home-1440.jpg",
                  "caption": "Собери свою чашку",
                  "note": "Калькулятор на главной",
                  "ar": "16/10"
                },
                {
                  "src": "media/coffito-lab-compare-1440.jpg",
                  "caption": "Сравни три вкуса",
                  "note": "Сравнение в каталоге",
                  "ar": "16/10"
                },
                {
                  "src": "media/coffito-lab-flavour-1440.jpg",
                  "caption": "Вкус в чашке",
                  "note": "Характер и послевкусие в карточке",
                  "ar": "16/10"
                }
              ],
              "columns": 3
            }
          ],
          "side": {
            "title": "Опробовать на витрине",
            "text": "Живая версия, фотографии и разбор присланных библиотек.",
            "links": [
              {
                "artifact": "site"
              },
              {
                "artifact": "brew-and-catalog"
              },
              {
                "tab": "gallery",
                "section": "brew-results",
                "title": "Посмотреть экраны"
              }
            ]
          }
        },
        {
          "id": "cart-and-motion",
          "nav": "Корзина и движение",
          "title": "Добавили корзину и обновили движение",
          "kicker": "Правки по обратной связи · 15 ноября 2026",
          "body": [
            "Вернули непрерывную ленту. В калькуляторе плавно прокручиваются цифры. В профиле один переключатель вкуса и карточка кофе.",
            "Корзина открывается из шапки, а счётчик обновляется после добавления или изменения количества.",
            "После добавления кофе появляется уведомление с кнопкой «Открыть корзину». В самой корзине можно очистить все позиции сразу.",
            {
              "images": [
                {
                  "src": "media/coffito-cart-catalog-1440.jpg",
                  "caption": "Карточки каталога",
                  "note": "Формат упаковки, обжарка и добавление в корзину",
                  "ar": "16/10"
                },
                {
                  "src": "media/coffito-cart-brew-1440.jpg",
                  "caption": "Пропорции для эспрессо",
                  "note": "Калькулятор с закреплённым размером фото",
                  "ar": "16/10"
                },
                {
                  "src": "media/coffito-cart-drawer-390.jpg",
                  "caption": "Корзина",
                  "note": "Позиции и количество",
                  "ar": "9/20"
                }
              ],
              "columns": 3
            }
          ],
          "side": {
            "title": "Обновлённая витрина",
            "text": "Корзина, калькулятор и переходы.",
            "links": [
              {
                "artifact": "site"
              },
              {
                "artifact": "cart-and-motion"
              },
              {
                "tab": "gallery",
                "section": "cart-motion-frames",
                "title": "Снимки экранов"
              }
            ]
          }
        },
        {
          "id": "flavour-journey",
          "nav": "Вкус и прокрутка",
          "title": "Добавили ленту о вкусе кофе",
          "kicker": "Правки по обратной связи · 17 ноября 2026",
          "body": [
            "На месте «Как заварить Coffito» пять карточек о вкусе. На широком экране вертикальная прокрутка ведёт ленту вбок, а карточки слегка поднимаются и наклоняются. На телефоне лента листается пальцем.",
            "Исправили граммы и миллилитры в калькуляторе, смягчили оба ползунка и закрепили размеры их блоков. В корзине количество меняется в одном овальном контроле, а иконка удаляет позицию.",
            {
              "images": [
                { "src": "media/coffito-journey-scene-1440.jpg", "caption": "Лента в движении", "ar": "16/10" },
                { "src": "media/coffito-journey-brew-390.jpg", "caption": "Расчёт для френч-пресса", "ar": "9/19" },
                { "src": "media/coffito-journey-cart-390.jpg", "caption": "Количество и удаление в корзине", "ar": "9/19" }
              ],
              "columns": 3
            }
          ],
          "side": {
            "title": "Витрина и референсы",
            "links": [
              { "artifact": "site" },
              { "url": "https://deltacafes.com/en", "title": "Delta Cafés · прокрутка" },
              { "url": "https://apocalypsecoffee.com/", "title": "Apocalypse Coffee · горизонтальная лента" }
            ]
          }
        },
        {
          "id": "coffito-reviews",
          "nav": "Отзывы и переходы",
          "title": "Добавили отзывы и объединили шапку с первым экраном",
          "kicker": "Правки по обратной связи · 17 ноября 2026",
          "body": [
            "Навигация расположена поверх первого экрана. Волна у ленты упаковок продолжает её фон, а верхний край футера повторяет волну на самой фотографии.",
            "Добавили карточки «Свежесть» и «Вода». На месте калькулятора на главной теперь примеры отзывов. На широком экране движутся две вертикальные колонки, на телефоне — одна горизонтальная лента.",
            {
              "images": [
                { "src": "media/coffito-reviews-hero-1440.jpg", "caption": "Прозрачная шапка и переход к упаковкам", "ar": "16/10" },
                { "src": "media/coffito-reviews-section-1440.jpg", "caption": "Отзывы в двух колонках", "ar": "16/10" },
                { "src": "media/coffito-reviews-section-390.jpg", "caption": "Горизонтальная лента на телефоне", "ar": "9/19" },
                { "src": "media/coffito-reviews-footer-390.jpg", "caption": "Волнистый край фотографии футера", "ar": "9/19" }
              ],
              "columns": 2
            }
          ],
          "side": {
            "title": "Витрина и референс",
            "links": [
              { "artifact": "site" },
              { "url": "https://apocalypsecoffee.com/", "title": "Apocalypse Coffee · лента отзывов" }
            ]
          }
        }
      ]
    },
    {
      "id": "gallery",
      "type": "gallery",
      "title": "Картинки",
      "heading": "Айдентика, фотографии и референсы",
      "lead": "Нажми на изображение, чтобы открыть его крупно.",
      "groups": [
        {
          "id": "cart-motion-frames",
          "nav": "Корзина и движение",
          "title": "Каталог, корзина и подбор",
          "columns": 2,
          "images": [
            {
              "src": "media/coffito-cart-catalog-1440.jpg",
              "caption": "Карточки каталога",
              "note": "Формат упаковки, обжарка и добавление в корзину",
              "ar": "16/10"
            },
            {
              "src": "media/coffito-cart-brew-1440.jpg",
              "caption": "Пропорции для эспрессо",
              "note": "Калькулятор с закреплённым размером фото",
              "ar": "16/10"
            },
            {
              "src": "media/coffito-cart-drawer-390.jpg",
              "caption": "Корзина",
              "note": "Позиции и количество",
              "ar": "9/20"
            },
            {
              "src": "media/coffito-cart-picker-390.jpg",
              "caption": "Подбор вкуса",
              "note": "Три положения и карточка рекомендации",
              "ar": "9/20"
            }
          ]
        },
        {
          "id": "brew-results",
          "nav": "Чашка и каталог",
          "title": "Калькулятор, вкусы и карточки",
          "columns": 3,
          "images": [
            {
              "src": "media/coffito-lab-home-1440.jpg",
              "caption": "Собери свою чашку",
              "note": "Калькулятор на главной",
              "ar": "16/10"
            },
            {
              "src": "media/coffito-lab-compare-1440.jpg",
              "caption": "Сравни три вкуса",
              "note": "Сравнение в каталоге",
              "ar": "16/10"
            },
            {
              "src": "media/coffito-lab-flavour-1440.jpg",
              "caption": "Вкус в чашке",
              "note": "Характер и послевкусие в карточке",
              "ar": "16/10"
            },
            {
              "src": "media/coffito-lab-home-390.jpg",
              "caption": "Калькулятор на телефоне",
              "note": "Узкий экран",
              "ar": "9/20"
            },
            {
              "src": "media/coffito-workshop.jpg",
              "caption": "Воронка и весы",
              "note": "ImageGen",
              "ar": "4/5"
            },
            {
              "src": "media/coffito-notes-cacao.jpg",
              "caption": "Какао и фундук",
              "note": "Вкусовые ассоциации",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-notes-berries.jpg",
              "caption": "Смородина и жасмин",
              "note": "Вкусовые ассоциации",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-notes-citrus.jpg",
              "caption": "Апельсин и чёрный чай",
              "note": "Вкусовые ассоциации",
              "ar": "1/1"
            }
          ]
        },
        {
          "id": "polished-motion",
          "nav": "Доводка движения",
          "title": "После правок",
          "columns": 3,
          "images": [
            {
              "src": "media/polish-after-intro-1440.jpg",
              "caption": "Зерно на заставке",
              "ar": "16/10"
            },
            {
              "src": "media/polish-after-intro-flight-1440.jpg",
              "caption": "Переход к первому экрану",
              "ar": "16/10"
            },
            {
              "src": "media/polish-after-story-1440.jpg",
              "caption": "Подпись в фотоистории",
              "ar": "16/10"
            },
            {
              "src": "media/polish-after-profile-1440.jpg",
              "caption": "Вкусовой профиль",
              "ar": "16/10"
            },
            {
              "src": "media/polish-after-footer-1440.jpg",
              "caption": "Новый футер",
              "ar": "16/10"
            }
          ]
        },
        {
          "id": "site-packs",
          "nav": "Упаковки линейки",
          "title": "Три упаковки Coffito",
          "columns": 3,
          "images": [
            {
              "src": "media/coffito-oat.webp",
              "caption": "Какао и орех",
              "ar": "3/4",
              "contain": true
            },
            {
              "src": "media/coffito-clay.webp",
              "caption": "Ягоды и цветы",
              "ar": "3/4",
              "contain": true
            },
            {
              "src": "media/coffito-olive.webp",
              "caption": "Цитрус и чай",
              "ar": "3/4",
              "contain": true
            }
          ]
        },
        {
          "id": "site-assets",
          "nav": "Кадры для главной",
          "title": "История и налив",
          "columns": 3,
          "images": [
            {
              "src": "media/coffito-story-sorting.jpg",
              "caption": "Отбор зелёных зёрен",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-story-roaster.jpg",
              "caption": "Ростер",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-story-beans.jpg",
              "caption": "Обжаренные зёрна",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-story-scales.jpg",
              "caption": "Взвешивание зёрен",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-story-grounds.jpg",
              "caption": "Кофе в портафильтре",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-story-cup.jpg",
              "caption": "Чашка в руках",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-pour.jpg",
              "caption": "Налив кофе",
              "ar": "3/2"
            }
          ]
        },
        {
          "id": "studio-photos",
          "nav": "Фотографии Coffito",
          "title": "Первый кадр и пробные упаковки",
          "columns": 2,
          "images": [
            {
              "src": "media/coffito-cup-v1.jpg",
              "caption": "Эспрессо в керамической чашке",
              "note": "Фотография для первого экрана",
              "ar": "3/2"
            },
            {
              "src": "media/coffito-packs-v1.jpg",
              "caption": "Упаковка со знаком «Складка»",
              "note": "Крафтовый, терракотовый и оливковый образцы",
              "ar": "3/2"
            }
          ]
        },
        {
          "id": "marks",
          "nav": "Знаки Coffito",
          "title": "Одно зерно в четырёх вариантах",
          "columns": 4,
          "images": [
            {
              "src": "media/coffito-cut.svg",
              "caption": "А. Разрез",
              "note": "Вытянутый силуэт и диагональный надрез",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-fold.svg",
              "caption": "Б. Складка",
              "note": "Вертикальное зерно и изогнутая борозда",
              "ar": "1/1",
              "mark": "picked"
            },
            {
              "src": "media/coffito-contour.svg",
              "caption": "В. Контур",
              "note": "Контурное зерно с мягкой линией",
              "ar": "1/1"
            },
            {
              "src": "media/coffito-light.svg",
              "caption": "Г. Просвет",
              "note": "Широкое зерно с открытой бороздой",
              "ar": "1/1"
            }
          ]
        },
        {
          "id": "motion-shots",
          "nav": "Движение Delta",
          "title": "История, профиль и лента",
          "text": "Два положения прокрутки для истории и профиля.",
          "columns": 2,
          "images": [
            {
              "src": "media/delta-story.jpg",
              "caption": "Фотоистория · начало прохода",
              "note": "Delta Cafés · положение при прокрутке",
              "ar": "16/10",
              "contain": false
            },
            {
              "src": "media/delta-story-out.jpg",
              "caption": "Фотоистория · глубже",
              "note": "Delta Cafés · крупные фото по слоям",
              "ar": "16/10",
              "contain": false
            },
            {
              "src": "media/delta-profile.jpg",
              "caption": "Вкусовой профиль · начало",
              "note": "Delta Cafés · первый кадр",
              "ar": "16/10",
              "contain": false
            },
            {
              "src": "media/delta-profile-out.jpg",
              "caption": "Вкусовой профиль · дальше",
              "note": "Delta Cafés · упаковки крупнее и ближе к краям",
              "ar": "16/10",
              "contain": false
            },
            {
              "src": "media/delta-rail.jpg",
              "caption": "Лента сразу после Hero",
              "note": "Delta Cafés · цветовые поля и упаковки",
              "ar": "16/10",
              "contain": false
            }
          ]
        },
        {
          "id": "catalog",
          "nav": "Delta Products",
          "title": "Сетка и масштаб упаковок",
          "columns": 2,
          "images": [
            {
              "src": "media/delta-products.jpg",
              "caption": "Страница Products",
              "note": "Delta Cafés · фильтры и выкладка",
              "ar": "16/10",
              "contain": false
            },
            {
              "src": "media/delta-range.jpg",
              "caption": "Каталожная сетка ниже",
              "note": "Delta Cafés · ритм ассортимента",
              "ar": "16/10",
              "contain": false
            }
          ]
        },
        {
          "id": "menu",
          "nav": "Меню Apocalypse",
          "title": "Открытое меню на двух экранах",
          "columns": 2,
          "images": [
            {
              "src": "media/apocalypse-menu.jpg",
              "caption": "Меню на компьютере",
              "note": "Apocalypse Coffee · 1440 px",
              "ar": "16/10",
              "contain": false
            },
            {
              "src": "media/apocalypse-menu-mobile.jpg",
              "caption": "Меню на телефоне",
              "note": "Apocalypse Coffee · 390 px",
              "ar": "9/20",
              "contain": true
            }
          ]
        },
        {
          "id": "packaging",
          "nav": "Упаковка и налив",
          "title": "Rashfa и Dialed: предметные кадры",
          "columns": 2,
          "images": [
            {
              "src": "media/rashfa-packaging.jpg",
              "caption": "Упаковка Rashfa",
              "note": "Фрагмент присланного кейса",
              "ar": "4/5",
              "contain": false
            },
            {
              "src": "media/rashfa-palette.jpg",
              "caption": "Палитра и налив Rashfa",
              "note": "Фрагмент присланного кейса",
              "ar": "4/5",
              "contain": false
            },
            {
              "src": "media/dialed-pour.jpg",
              "caption": "Сцена налива",
              "note": "Dialed Coffee · WebGL-кадр",
              "ar": "16/10",
              "contain": false
            },
            {
              "src": "media/rashfa-overview.jpg",
              "caption": "Кейс Rashfa целиком",
              "note": "Обзор; крупные детали в соседних кадрах",
              "ar": "3/4",
              "contain": true
            }
          ]
        }
      ]
    },
    {
      "id": "library",
      "type": "library",
      "title": "Библиотека",
      "heading": "Референсы Coffito",
      "lead": "У каждого источника своя роль в проекте.",
      "groups": [
        {
          "id": "references",
          "nav": "Источники",
          "title": "Сайты и айдентика",
          "columns": 3,
          "filters": [
            {
              "id": "visual",
              "title": "Визуальный тон"
            },
            {
              "id": "motion",
              "title": "Движение"
            },
            {
              "id": "catalog",
              "title": "Витрина и меню"
            }
          ],
          "cards": [
            {
              "title": "Delta Cafés · главная",
              "small": "Главный ориентир",
              "image": {
                "src": "media/delta-home.jpg",
                "caption": "Главная Delta",
                "note": "Основной визуальный референс",
                "ar": "16/10",
                "contain": false
              },
              "tags": [
                "visual"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Тёмный коричневый, кремовый текст и выразительный первый кадр."
                }
              ],
              "links": [
                {
                  "url": "https://deltacafes.com/en",
                  "title": "Открыть Delta",
                  "main": true
                }
              ]
            },
            {
              "title": "Delta Cafés · лента",
              "small": "Первый блок после Hero",
              "image": {
                "src": "media/delta-rail.jpg",
                "caption": "Лента сразу после Hero",
                "note": "Delta Cafés · цветовые поля и упаковки",
                "ar": "16/10",
                "contain": false
              },
              "tags": [
                "motion"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Горизонтальная лента упаковок на цветных площадках."
                }
              ],
              "links": [
                {
                  "url": "https://deltacafes.com/en",
                  "title": "Открыть Delta",
                  "main": true
                }
              ]
            },
            {
              "title": "Delta Cafés · история",
              "small": "Движение при прокрутке",
              "image": {
                "src": "media/delta-story-out.jpg",
                "caption": "Фотоистория · глубже",
                "note": "Delta Cafés · крупные фото по слоям",
                "ar": "16/10",
                "contain": false
              },
              "tags": [
                "motion"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Крупный заголовок и фото, которые собирают историю вокруг текста."
                }
              ],
              "links": [
                {
                  "url": "https://deltacafes.com/en",
                  "title": "Открыть Delta",
                  "main": true
                }
              ]
            },
            {
              "title": "Delta Cafés · профиль",
              "small": "Движение при прокрутке",
              "image": {
                "src": "media/delta-profile-out.jpg",
                "caption": "Вкусовой профиль · дальше",
                "note": "Delta Cafés · упаковки крупнее и ближе к краям",
                "ar": "16/10",
                "contain": false
              },
              "tags": [
                "motion"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Разлёт и приближение пачек вокруг читаемого центра."
                }
              ],
              "links": [
                {
                  "url": "https://deltacafes.com/en",
                  "title": "Открыть Delta",
                  "main": true
                }
              ]
            },
            {
              "title": "Delta Cafés · Products",
              "small": "Подача каталога",
              "image": {
                "src": "media/delta-products.jpg",
                "caption": "Страница Products",
                "note": "Delta Cafés · фильтры и выкладка",
                "ar": "16/10",
                "contain": false
              },
              "tags": [
                "catalog"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Большие упаковки, кремовый фон, минимум деталей вокруг товара."
                }
              ],
              "links": [
                {
                  "url": "https://deltacafes.com/en/products",
                  "title": "Открыть Products",
                  "main": true
                }
              ]
            },
            {
              "title": "Apocalypse Coffee",
              "small": "Меню",
              "image": {
                "src": "media/apocalypse-menu.jpg",
                "caption": "Меню на компьютере",
                "note": "Apocalypse Coffee · 1440 px",
                "ar": "16/10",
                "contain": false
              },
              "tags": [
                "motion",
                "catalog"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Боковое меню, нумерованный список, затемнение и отдельное раскрытие на телефоне."
                }
              ],
              "links": [
                {
                  "url": "https://apocalypsecoffee.com/",
                  "title": "Открыть оригинал",
                  "main": true
                }
              ]
            },
            {
              "title": "Dialed Coffee",
              "small": "Налив кофе",
              "image": {
                "src": "media/dialed-pour.jpg",
                "caption": "Сцена налива",
                "note": "Dialed Coffee · WebGL-кадр",
                "ar": "16/10",
                "contain": false
              },
              "tags": [
                "motion"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Выразительный поток кофе; отдельная сцена, которая реагирует на курсор."
                }
              ],
              "links": [
                {
                  "url": "https://www.dialedcoffee.com/",
                  "title": "Открыть оригинал",
                  "main": true
                }
              ]
            },
            {
              "title": "Rashfa Coffee",
              "small": "Упаковка и предметная съёмка",
              "image": {
                "src": "media/rashfa-packaging.jpg",
                "caption": "Упаковка Rashfa",
                "note": "Фрагмент присланного кейса",
                "ar": "4/5",
                "contain": false
              },
              "tags": [
                "visual"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Фактура бумаги, сочетание упаковок и тёплый направленный свет."
                }
              ],
              "links": [
                {
                  "url": "https://www.behance.net/gallery/253670883/Rashfa-Coffee-brand-identity",
                  "title": "Открыть Behance",
                  "main": true
                }
              ]
            },
            {
              "title": "Pangram Pangram",
              "small": "Типографический ориентир",
              "tags": [
                "visual"
              ],
              "meta": [
                {
                  "label": "Для Coffito",
                  "text": "Сопоставить характер крупного заголовка и спокойный наборный текст. Кириллица и лицензия — условия выбора."
                }
              ],
              "links": [
                {
                  "url": "https://pangrampangram.com/",
                  "title": "Открыть каталог шрифтов",
                  "main": true
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "materials",
      "type": "materials",
      "title": "Материалы",
      "heading": "Бриф и рабочие материалы",
      "groups": [
        {
          "id": "cart-and-motion",
          "nav": "Корзина и движение",
          "title": "Корзина и анимации витрины",
          "files": [
            {
              "artifact": "site"
            },
            {
              "artifact": "cart-and-motion"
            }
          ]
        },
        {
          "id": "brew-and-catalog",
          "nav": "Чашка и каталог",
          "title": "Сравнение, рецепты и референсы",
          "files": [
            {
              "artifact": "site"
            },
            {
              "artifact": "brew-and-catalog"
            }
          ]
        },
        {
          "id": "polished-site",
          "nav": "Доводка",
          "title": "Правки по обратной связи",
          "files": [
            {
              "artifact": "site"
            },
            {
              "artifact": "polish"
            }
          ]
        },
        {
          "id": "website",
          "nav": "Витрина",
          "title": "Витрина и материалы сборки",
          "files": [
            {
              "artifact": "site"
            },
            {
              "artifact": "site-notes"
            }
          ]
        },
        {
          "id": "studio-kit",
          "nav": "Визуальное направление",
          "title": "Пробный экран и фотографии",
          "files": [
            {
              "artifact": "studio"
            },
            {
              "artifact": "studio-photos"
            }
          ]
        },
        {
          "id": "concept",
          "nav": "Знак и каркасы",
          "title": "Имя, знак и структура",
          "files": [
            {
              "artifact": "marks"
            },
            {
              "artifact": "wireframes"
            }
          ]
        },
        {
          "id": "decision",
          "nav": "Бриф и этапы",
          "title": "Решения и следующий этап",
          "files": [
            {
              "artifact": "brief"
            },
            {
              "artifact": "stages"
            },
            {
              "artifact": "routes"
            }
          ]
        },
        {
          "id": "research",
          "nav": "Референсы и движение",
          "title": "Результаты разбора",
          "files": [
            {
              "artifact": "references"
            },
            {
              "artifact": "motion"
            }
          ]
        }
      ]
    }
  ],
  "artifacts": {
    "brief": {
      "title": "Бриф витрины",
      "kind": "Подтверждённые вводные",
      "file": "docs/brief.html"
    },
    "stages": {
      "title": "Этапы работы",
      "kind": "План",
      "file": "docs/stages.html"
    },
    "routes": {
      "title": "Маршруты витрины",
      "kind": "Черновик",
      "file": "docs/routes.html"
    },
    "references": {
      "title": "Что берём из референсов",
      "kind": "Разбор",
      "file": "docs/references.html"
    },
    "motion": {
      "title": "Как двигаются сцены",
      "kind": "Разбор движения",
      "file": "docs/motion.html"
    },
    "marks": {
      "title": "Четыре знака Coffito",
      "kind": "Варианты",
      "file": "docs/marks.html"
    },
    "wireframes": {
      "title": "Каркасы витрины",
      "kind": "Интерактивная доска",
      "file": "docs/wireframes.html"
    },
    "studio": {
      "title": "Визуальное направление Coffito",
      "kind": "Пробный экран и компоненты",
      "file": "docs/studio.html"
    },
    "studio-photos": {
      "title": "Фотографии и промпты",
      "kind": "ImageGen",
      "file": "docs/studio-photos.html"
    },
    "site": {
      "title": "Открыть сайт Coffito",
      "kind": "Рабочая витрина",
      "file": "../index.html"
    },
    "site-notes": {
      "title": "Сцены и фотографии витрины",
      "kind": "Материалы сборки",
      "file": "docs/site-build.html"
    },
    "polish": {
      "title": "Анимации и футер до и после",
      "kind": "Доводка интерфейса",
      "file": "docs/polish.html"
    },
    "brew-and-catalog": {
      "title": "Сравнение и рецепты Coffito",
      "kind": "Обновление витрины",
      "file": "docs/brew-and-catalog.html"
    },
    "cart-and-motion": {
      "title": "Корзина и плавные переходы",
      "kind": "Обновление витрины",
      "file": "docs/cart-and-motion.html"
    }
  }
};
