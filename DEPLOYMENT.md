# Deployment Guide - car-promo-2

## 🚀 Railway Deployment

### 1. Подготовка

Убедитесь, что все файлы на месте:
- ✅ `railway.json` - конфигурация Railway
- ✅ `start.js` - production сервер
- ✅ `Dockerfile` - для Docker деплоя
- ✅ `package.json` - с скриптом `start:prod`

### 2. Настройка Environment Variables

В Railway Dashboard добавьте переменные окружения:

```
NODE_ENV=production
API_URL=https://your-car-api.railway.app
```

### 3. Deploy

```bash
# Инициализация Railway (если еще не сделано)
railway login
railway init

# Deploy
railway up
```

Railway автоматически:
1. Установит зависимости (`npm ci`)
2. Соберет production build (`npm run build`)
3. Запустит сервер (`npm run start:prod`)

### 4. Проверка

После деплоя откройте URL приложения и проверьте:
- ✅ Intro loader работает
- ✅ Hero секция отображается
- ✅ Автомобили загружаются из API
- ✅ Форма отправляет данные
- ✅ Все анимации плавные

## 🐳 Docker Deployment

### Build

```bash
docker build -t car-promo-2 .
```

### Run

```bash
docker run -p 3001:3001 \
  -e API_URL=https://your-car-api.railway.app \
  car-promo-2
```

## 🌐 Vercel / Netlify Deployment

### Vercel

1. Подключите репозиторий
2. Vercel автоматически определит Angular проект
3. Добавьте environment variable: `API_URL`

### Netlify

1. Подключите репозиторий
2. Build command: `npm run build`
3. Publish directory: `dist/car-promo-2/browser`
4. Добавьте environment variable: `API_URL`

## 📝 Post-Deployment Checklist

- [ ] API URL правильно настроен
- [ ] Изображения загружаются
- [ ] Форма отправляет данные на backend
- [ ] Мобильная версия работает корректно
- [ ] Все анимации плавные
- [ ] SEO meta tags настроены
- [ ] Favicon отображается
- [ ] HTTPS работает
- [ ] Нет ошибок в консоли

## 🔧 Troubleshooting

### Проблема: Изображения не загружаются

**Решение:** Проверьте, что:
1. Файлы `image.png` и `image copy.png` находятся в папке `public/`
2. API_URL правильно настроен
3. car-api возвращает корректные пути к изображениям

### Проблема: Форма не отправляет данные

**Решение:** Проверьте:
1. API_URL доступен
2. car-api принимает POST запросы на `/lead`
3. CORS настроен на backend

### Проблема: Белый экран после деплоя

**Решение:**
1. Проверьте логи: `railway logs`
2. Убедитесь, что build прошел успешно
3. Проверьте, что `start.js` правильно указывает на dist папку

## 📊 Monitoring

### Railway Logs

```bash
railway logs
```

### Performance

Используйте Google Lighthouse для проверки:
- Performance
- Accessibility
- Best Practices
- SEO

Целевые показатели:
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 95

## 🔄 CI/CD

Railway автоматически деплоит при каждом push в main ветку.

Для настройки других веток:
```bash
railway environment create staging
railway link --environment staging
```

## 📞 Support

При возникновении проблем:
1. Проверьте логи Railway
2. Убедитесь, что car-api работает
3. Проверьте environment variables
4. Обратитесь к документации Railway









