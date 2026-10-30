# ДЗ 28.1 — повнофункціональний слайдер

У проєкті є дві незалежні реалізації слайдера на чистому JavaScript:

- `prototype/` — конструктор-функція, методи прототипу та наслідування через `Object.create`.
- `classes/` — класи `BaseSlider` і `TouchSlider`, наслідування через `extends` та `super()`.

## Запуск

1. Розпакуйте архів.
2. Відкрийте `prototype/index.html` або `classes/index.html` у браузері.
3. Рекомендовано запускати через розширення **Live Server** у VS Code. Зовнішні фото завантажуються з Unsplash, тому для них потрібен інтернет.

## Функціональність обох версій

- попередній/наступний слайд, циклічна навігація;
- автоматична прокрутка та кнопка паузи/відновлення;
- індикатори створюються динамічно;
- навігація клавішами ← та →, коли фокус на області слайдів;
- свайп на сенсорному екрані та перетягування мишею через Pointer Events;
- пауза при наведенні миші та відновлення після відведення;
- пауза, коли вкладка браузера прихована;
- адаптивна верстка, доступні підписи кнопок і підтримка `prefers-reduced-motion`;
- метод `destroy()` прибирає таймери та основні слухачі подій.

## Конфігурація

В обох `script.js` є об'єкт `sliderConfig`:

| Параметр | Тип | Значення за замовчуванням | Призначення |
|---|---|---:|---|
| `interval` | number | `5000` | Інтервал автопрокрутки в мілісекундах |
| `autoplay` | boolean | `true` | Запускати автопрокрутку після ініціалізації |
| `showIndicators` | boolean | `true` | Показувати індикатори |
| `pauseOnHover` | boolean | `true` | Ставити на паузу при наведенні |
| `keyboard` | boolean | `true` | Дозволити клавіші ← та → |
| `swipe` | boolean | `true` | Увімкнути свайп і drag |
| `swipeThreshold` | number | `45` | Мінімальна горизонтальна відстань жесту в пікселях |
| `resumeAfterHover` | boolean | `true` | Відновлювати autoplay після відведення курсора |

Наприклад, щоб вимкнути індикатори й встановити інтервал 3 секунди:

```js
const sliderConfig = {
  interval: 3000,
  autoplay: true,
  showIndicators: false,
  pauseOnHover: true,
  keyboard: true,
  swipe: true,
  swipeThreshold: 45,
  resumeAfterHover: true
};
```

## Архітектура

### Версія з прототипами
`Slider` містить спільну поведінку. Методи `next`, `previous`, `goTo`, `play`, `pause` оголошені в `Slider.prototype`. `TouchSlider` викликає `Slider.call(this, ...)`, отримує прототип `Slider.prototype` через `Object.create` і додає Pointer Events.

### Версія з класами
`BaseSlider` містить спільну поведінку. `TouchSlider extends BaseSlider` додає Pointer Events, а `super()` викликає конструктор базового класу. Метод `destroy()` перевизначено так, щоб спочатку прибрати слухачі жестів, а потім викликати `super.destroy()`.

### Динамічна генерація
HTML містить лише контейнер `[data-slider]`. Слайди, кнопки навігації, кнопка паузи, лічильник та індикатори створюються методом `_build()` з JavaScript.

## GitHub: дві окремі гілки

Якщо домашня робота 27.1 вже є в репозиторії, спочатку закомітьте поточні зміни. Далі створіть дві гілки з окремими версіями:

```bash
# 1. Перейдіть у корінь свого репозиторію та перевірте стан
git status
git add .
git commit -m "Complete homework 27.1 slider"

# 2. Гілка з прототипами: скопіюйте вміст prototype/ у корінь проєкту
git switch -c homework-28-prototypes
# Перенесіть файли з prototype/ у корінь репозиторію, потім:
git add .
git commit -m "Add prototype-based slider with inheritance"
git push -u origin homework-28-prototypes

# 3. Поверніться до базової гілки, наприклад main, і створіть гілку класів
git switch main
git switch -c homework-28-classes
# Перенесіть файли з classes/ у корінь репозиторію, потім:
git add .
git commit -m "Add class-based slider with inheritance"
git push -u origin homework-28-classes
```

Якщо це новий репозиторій, спочатку ініціалізуйте Git (`git init`), створіть перший коміт і під'єднайте remote через `git remote add origin <URL-репозиторію>`. Назва основної гілки може бути `main` або іншою — використовуйте фактичну назву зі свого репозиторію.

> Примітка: код підготовлено, але результати виконання у вашому браузері або GitHub не заявляються. Перед здачею перевірте обидві версії вручну.
