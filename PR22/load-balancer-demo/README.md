# Практическая работа №22. Балансировка нагрузки в веб-приложениях

## Установка зависимостей

Перейдите в директорию проекта:

```bash
cd load-balancer-demo
```

Установите зависимости:

```bash
npm install
```

## Запуск через Docker

```bash
docker compose up -d
docker ps
```

## Тестирование

### Проверка балансировки через Nginx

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
docker stop load-balancer-demo-backend1-1
```

После этого все запросы обслуживаются backend 2


### Завершение работы 

```
docker compose down
```