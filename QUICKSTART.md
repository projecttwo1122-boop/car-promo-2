# 🚀 Quick Start Guide

## Запуск проекта за 3 шага

### 1. Установка зависимостей

```bash
cd car-promo-2
npm install
```

### 2. Настройка API

Откройте `src/environments/environment.ts` и укажите URL вашего car-api:

```typescript
export const environment = {
  production: false,
  API_URL: 'http://localhost:3000'  // Ваш car-api URL
};
```

### 3. Запуск

```bash
npm start
```

Откройте браузер: `http://localhost:4200`

---

## 📝 Что дальше?

### Кастомизация контента

1. **Изображения** - замените файлы в `public/`:
   - `image.png` - главное фото для Hero секции
   - `image copy.png` - дополнительное фото

2. **Тексты** - отредактируйте компоненты в `src/app/components/`:
   - `hero-section.component.html` - заголовок и подзаголовок
   - `what-we-do.component.ts` - преимущества
   - `why-us.component.ts` - манифест
   - `process.component.ts` - шаги работы
   - `footer.component.html` - контакты

3. **Цвета** - измените в `src/styles.scss` или в отдельных компонентах

### Production Build

```bash
npm run build
```

Файлы будут в `dist/car-promo-2/browser/`

### Деплой

Смотрите `DEPLOYMENT.md` для подробных инструкций по деплою на:
- Railway
- Docker
- Vercel
- Netlify

---

## 🎨 Структура проекта

```
car-promo-2/
├── src/
│   ├── app/
│   │   ├── components/      # Все компоненты
│   │   ├── pages/           # Страницы
│   │   ├── services/        # API сервисы
│   │   └── ...
│   ├── environments/        # Конфигурация
│   └── styles.scss          # Глобальные стили
├── public/                  # Статические файлы
├── README.md                # Полная документация
├── DEPLOYMENT.md            # Гайд по деплою
└── PROJECT_SUMMARY.md       # Описание проекта
```

---

## 🆘 Помощь

### Проблемы с запуском?

1. Убедитесь, что Node.js >= 18 установлен
2. Удалите `node_modules` и переустановите: `rm -rf node_modules && npm install`
3. Проверьте, что car-api запущен и доступен

### Нужна помощь?

- Читайте `README.md` для подробной документации
- Смотрите `PROJECT_SUMMARY.md` для обзора проекта
- Проверьте `DEPLOYMENT.md` для инструкций по деплою

---

## ✨ Готово!

Ваш премиальный кинематографический лендинг готов к работе! 🎉









