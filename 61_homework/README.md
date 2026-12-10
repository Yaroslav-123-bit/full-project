Запустити сервер:

npm start

Сервер працює за адресою:

http://localhost:3000

Для режиму розробки:

npm run dev

API-маршрути

Головний маршрут

Метод

Шлях

Опис

GET

/

Головний маршрут

Користувачі

Усі маршрути потребують заголовка Authorization.

Метод

Шлях

Опис

GET

/users

Отримання користувачів

POST

/users

Створення користувача

GET

/users/:userId

Отримання користувача за ID

PUT

/users/:userId

Оновлення користувача

DELETE

/users/:userId

Видалення користувача

Для POST і PUT обов'язкові поля username та password.

Статті

Усі маршрути потребують заголовка Authorization.

Метод

Шлях

Опис

GET

/articles

Отримання статей

POST

/articles

Створення статті

GET

/articles/:articleId

Отримання статті за ID

PUT

/articles/:articleId

Оновлення статті

DELETE

/articles/:articleId

Видалення статті

Сесії

Метод

Шлях

Опис

POST

/logout

Завершення поточної сесії
