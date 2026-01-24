# Premium Auto Selection - Landing Page

Премиальный кинематографический лендинг для сервиса подбора автомобилей.

## 🎨 Особенности

- **Dark Cinematic Design** - темный кинематографический дизайн премиум-класса
- **Mobile-First** - оптимизирован для мобильных устройств
- **Smooth Animations** - плавные анимации с использованием CSS
- **Angular 20** - современный фреймворк с standalone компонентами
- **TypeScript** - типобезопасный код
- **SCSS** - мощные возможности стилизации
- **Integration with car-api** - интеграция с backend API
- **Dittofeed Analytics** - отслеживание событий и автоматизация email-маркетинга

## 🚀 Быстрый старт

### Установка зависимостей

```bash
npm install
```

### Разработка

```bash
npm start
```

Приложение будет доступно по адресу `http://localhost:4200`

### Production build

```bash
npm run build
```

Собранные файлы будут в папке `dist/car-promo-2/browser/`

## 📁 Структура проекта

```
src/
├── app/
│   ├── components/          # Переиспользуемые компоненты
│   │   ├── intro-loader.component.*
│   │   ├── hero-section.component.*
│   │   ├── what-we-do.component.*
│   │   ├── cars-showcase.component.*
│   │   ├── why-us.component.*
│   │   ├── process.component.*
│   │   ├── lead-form.component.*
│   │   └── footer.component.*
│   ├── pages/               # Страницы
│   │   └── home.page.*
│   ├── services/            # Сервисы
│   │   ├── api.service.ts
│   │   └── dittofeed.service.ts  # Интеграция с Dittofeed
│   ├── app.ts
│   ├── app.html
│   ├── app.scss
│   ├── app.config.ts
│   └── app.routes.ts
├── environments/            # Конфигурация окружений
│   ├── environment.ts
│   └── environment.prod.ts
├── styles.scss             # Глобальные стили
└── index.html
```

## 🎯 Секции лендинга

1. **Intro/Loader** - анимированный логотип при загрузке
2. **Hero Section** - полноэкранная секция с главным изображением
3. **What We Do** - 3 ключевых преимущества
4. **Cars Showcase** - витрина автомобилей из API
5. **Why Us** - манифест в стиле больших заголовков
6. **Process** - 3 шага работы
7. **Lead Form** - форма для сбора заявок
8. **Footer** - контакты и юридическая информация

## 🔧 Конфигурация

### API URL

Измените URL API в файлах окружений:

**development** (`src/environments/environment.ts`):
```typescript
export const environment = {
  production: false,
  API_URL: 'http://localhost:3000'
};
```

**production** (`src/environments/environment.prod.ts`):
```typescript
export const environment = {
  production: true,
  API_URL: 'https://your-api.railway.app',
  DITTOFEED_API_URL: 'https://your-dittofeed.railway.app',
  DITTOFEED_API_KEY: 'your-api-key'
};
```

### Dittofeed Analytics

Проект интегрирован с Dittofeed для отслеживания событий и автоматизации email-маркетинга.

**Отслеживаемые события:**
- `page_viewed` - просмотр страниц
- `form_viewed` - форма попала в viewport
- `form_started` - начало заполнения формы
- `lead_submitted` - успешная отправка формы
- `cta_button_clicked` - клики по CTA кнопкам
- `footer_link_clicked` - клики по ссылкам в футере
- `thank_you_page_viewed` - просмотр страницы благодарности

Подробнее см. [DITTOFEED_INTEGRATION.md](./DITTOFEED_INTEGRATION.md)

### Изображения

Замените изображения в папке `public/`:
- `image.png` - главное изображение для Hero секции
- `image copy.png` - дополнительное изображение

## 📱 Mobile-First подход

Все компоненты разработаны с учетом mobile-first:
- Адаптивная типографика с `clamp()`
- Гибкие сетки с CSS Grid/Flexbox
- Touch-friendly интерактивные элементы
- Оптимизированные анимации для мобильных устройств

## 🎨 Анимации

Все анимации используют:
- `cubic-bezier(0.4, 0, 0.2, 1)` для плавности
- CSS animations для производительности
- Задержки для последовательного появления элементов
- Оптимизация для 60fps

## 🌐 Деплой

### Railway

1. Создайте `railway.json`:
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run start:prod",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

2. Создайте `start.js` для production:
```javascript
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.static(path.join(__dirname, 'dist/car-promo-2/browser')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/car-promo-2/browser/index.html'));
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
```

3. Добавьте в `package.json`:
```json
"scripts": {
  "start:prod": "node start.js"
}
```

4. Установите express:
```bash
npm install express
```

5. Push в Railway

### Vercel / Netlify

Просто подключите репозиторий - они автоматически определят Angular проект.

## 📝 Лицензия

© 2025 Premium Auto Selection. Все права защищены.
