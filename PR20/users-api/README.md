# Практическая работа №20. Работа с NoSQL СУБД на примере MongoDB

Сущность пользователя содержит следующие поля:

| Поле       | Тип       |
| ---------- | --------- |
| id         | Integer   |
| first_name | String    |
| last_name  | String    |
| age        | Integer   |
| created_at | Timestamp |
| updated_at | Timestamp |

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
MongoDB connected
Server started
http://localhost:3000
```

После запуска API будет доступно по адресу:

```text
http://localhost:3000
```

## Тестирование

### POST Создание пользователя

```text
http://localhost:3000/api/users
```

```JSON
{
    "first_name": "Карина",
    "last_name": "Нестеренко",
    "age": 18
}
```

### GET все пользователи

```text
http://localhost:3000/api/users
```

### GET один пользователь

```text
http://localhost:3000/api/users/1
```

### PATCH Обновление пользователя

```text
http://localhost:3000/api/users/1
```

### DELETE Удаление пользователя

```text
http://localhost:3000/api/users/1
```