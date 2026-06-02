# Практическая работа №21. Кэширование с использованием Redis

## Установка зависимостей

Перейдите в директорию проекта:

```bash
cd users-api
```

Установите зависимости:

```bash
npm install
```

## Запуск приложения

Запустите сервер:

```bash
node server.js
```

При успешном запуске в консоли появятся сообщения:

```text
PostgreSQL connected
Tables synchronized
Server started
http://localhost:3000
```

После запуска API будет доступно по адресу:

```text
http://localhost:3000
```

## Тестирование

### POST Регистрация пользователя

Content-Type: application/json

```text
/api/auth/register
```

```JSON
{
  "username": "user1",
  "password": "123456"
}
```

### POST Авторизация

```
/api/auth/login
```

Content-Type: application/json

```JSON
{
  "username": "admin",
  "password": "123456"
}
```

### POST Создание товара

```
/api/products
```

Authorization: Bearer <token>
Content-Type: application/json

```JSON
{
  "name": "Ноутбук",
  "price": 75000,
  "description": "Игровой ноутбук"
}
```

### GET Получить все товары

```
/api/products
```

Authorization: Bearer <token>

Первый запрос:

```
{
  "source": "server"
}
```

Повторный запрос:

```
{
  "source": "cache"
}
```

### GET Получить товар по id
 
```
/api/products/1
```

Authorization: Bearer <token>


### PUT Обновить товар

```
/api/products/1
```

Authorization: Bearer <token>
Content-Type: application/json

```
{
  "price": 80000
}
```

### DELETE Удалить товар

```
/api/products/1
```

Authorization: Bearer <token>

### GET Получить список пользователей

```
/api/users
```

Authorization: Bearer <admin_token>

### GET Получить пользователя по id

```
/api/users/1
```

Authorization: Bearer <admin_token>

### PUT Изменить пользователя

```
/api/users/2
```

Authorization: Bearer <admin_token>
Content-Type: application/json

```
{
  "role": "admin"
}
```

### DELETE Заблокировать пользователя

Authorization: Bearer <admin_token>

```
/api/users/2
```
