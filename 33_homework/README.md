# Gulp Starter — автоматизація фронтенду

Навчальний вебпроєкт, що демонструє п'ять вимог завдання: компіляцію SCSS, оновлення браузера в реальному часі, вендорні префікси, читабельний CSS із source maps і мінімізацію стилів.

## Технології

- Gulp 5 — запуск та організація завдань;
- Dart Sass + gulp-sass — компіляція SCSS у CSS;
- BrowserSync — локальний сервер і автоматичне оновлення;
- PostCSS + Autoprefixer — вендорні префікси;
- gulp-sourcemaps — source maps для налагодження;
- gulp-clean-css — мінімізація CSS;
- HTML, SCSS, JavaScript.

## Вимоги

Встановлений Node.js LTS та npm. Перевір версії командами:

```bash
node -v
npm -v
```

## Встановлення і запуск

1. Відкрий папку проєкту у VS Code.
2. Відкрий термінал у цій папці.
3. Встанови залежності:

   ```bash
   npm install
   ```

4. Запусти режим розробки:

   ```bash
   npm run dev
   ```

Gulp створить вихідні файли та запустить BrowserSync на `http://localhost:3000`. Зміни в `src/scss/`, `src/js/` або `index.html` будуть відслідковуватися автоматично.

## Production-збірка

```bash
npm run build
```

Команда очищає згенеровані файли й створює `dist/css/main.css` (читабельний CSS із source map), `dist/css/main.min.css` (мінімізований CSS) і `dist/js/main.js`. Обидва CSS-файли мають різні імена, тому не перезаписують один одного. Для розробки використовуйте `npm run dev`, а для перевірки production-збірки — `npm run build`.

## Структура

```text
.
├── index.html
├── gulpfile.js
├── package.json
├── README.md
├── src/
│   ├── scss/main.scss
│   └── js/main.js
└── dist/
    ├── css/
    └── js/
```

## Що автоматизовано у gulpfile.js

- `styles` — компіляція SCSS, Autoprefixer, source maps, оновлення стилів у браузері;
- `minifyStyles` — стиснення CSS через clean-css;
- `scripts` — копіювання JavaScript у `dist/js` та оновлення браузера;
- `clean` — очищення згенерованих файлів;
- `build` — запуск чистки та production-збірки;
- default task — збірка і запуск BrowserSync з file watchers.

## Публікація на GitHub Pages

GitHub Pages не запускає Node.js/Gulp на сервері. Спочатку виконай `npm run build` локально, перевір, що `index.html` посилається на наявні файли в `dist/`, а потім закоміть `index.html`, `dist/`, `src/`, `gulpfile.js`, `package.json` і README. На GitHub відкрий **Settings → Pages**, вибери гілку `main` і папку `/ (root)`, потім збережи налаштування. Після публікації GitHub покаже URL сторінки.

Перед публікацією рекомендується використовувати окрему production-конфігурацію, яка зберігає і читабельний, і мінімізований CSS під різними іменами.
