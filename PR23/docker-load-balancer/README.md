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

## Запуск через Docker

Сборка: 

```bash
docker compose up --build
docker compose up -d --build
```

Проверка их появления: 

```bash
docker ps
```

## Тестирование

### Проверка балансировки

```text
curl http://localhost
```

Ответы будут чередоваться с backend 1 на backend 2. 

```JSON
{
  "message": "Response from backend server",
  "server": "backend1",
  "port": "3000"
}
```

### Проверка отказоустойчивости

```
docker compose stop backend1
```

После этого все запросы обслуживаются backend 2

```
docker compose stop backend2
```

После этого все запросы обслуживаются backend 3

### Проверка логов

Все сервисы:

```
docker compose logs
```

Только Nginx:

```
docker compose logs nginx
```

Только backend:

```
docker compose logs backend1
```

### Завершение работы 

```
docker compose down
```