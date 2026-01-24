# 🔌 Интеграция Dittofeed с car-promo-2

Dittofeed успешно интегрирован в проект car-promo-2 для отслеживания событий и автоматизации email-маркетинга.

## ✅ Что было сделано

1. **Установлен пакет** `@dittofeed/sdk-web`
2. **Создан сервис** `DittofeedService` для работы с SDK
3. **Настроены переменные окружения** для Dittofeed URL и API ключа
4. **Интегрировано отслеживание событий** в форму лида (`LeadFormComponent`)
5. **Инициализация SDK** при старте приложения

## 📋 Конфигурация

### Переменные окружения

Файлы `src/environments/environment.ts` и `src/environments/environment.prod.ts` содержат:

```typescript
export const environment = {
  // ...
  DITTOFEED_API_URL: 'https://dittofeed-production-13d1.up.railway.app',
  DITTOFEED_API_KEY: 'D9KvYZArBXzEckjAgJgRwBZP0nd74DJ6DatluzpjQ6D='
};
```

## 🎯 Отслеживаемые события

### События навигации

#### 1. `page_viewed`
Отправляется при просмотре любой страницы сайта.

**Свойства события:**
- `path` - Путь страницы (например, `/`, `/thank-you`)
- `page` - Название страницы (`home`, `thank-you`, `privacy`, `terms`)

### События взаимодействия с формой

#### 2. `form_viewed`
Отправляется когда форма попадает в область видимости (viewport).

**Свойства события:**
- `source` - Источник (`car-promo-2`)
- `location` - Расположение формы (`lead_form_section`)

#### 3. `form_started`
Отправляется когда пользователь начинает заполнять форму (первый фокус или ввод в любое поле).

**Свойства события:**
- `source` - Источник (`car-promo-2`)
- `firstField` - Первое поле, с которым началось взаимодействие (`name`, `phone`, `messenger`, `budget`, `comment`)

#### 4. `lead_submitted`
Отправляется при успешной отправке формы лида.

**Свойства пользователя (traits):**
- `name` - Имя пользователя
- `phone` - Телефон
- `email` - Email (если указан messenger)

**Свойства события (properties):**
- `source` - Источник (`car-promo-2`)
- `budget` - Бюджет (если указан)
- `messenger` - Предпочтительный мессенджер
- `hasComment` - Наличие комментария
- `carId` - ID автомобиля (если указан)

#### 5. `lead_submission_failed`
Отправляется при ошибке отправки формы.

**Свойства события:**
- `source` - Источник
- `error` - Сообщение об ошибке

### События кликов по CTA

#### 6. `cta_button_clicked`
Отправляется при клике на кнопки призыва к действию.

**Свойства события:**
- `buttonName` - Название кнопки (`Подобрать автомобиль`)
- `location` - Расположение кнопки (`hero_section`, `process_section`)
- `action` - Действие (`scroll_to_form`)

### События футера

#### 7. `footer_link_clicked`
Отправляется при клике на ссылки в футере.

**Свойства события:**
- `linkType` - Тип ссылки (`legal`)
- `linkName` - Название ссылки (`privacy`, `terms`)
- `source` - Источник (`car-promo-2`)

### События страниц

#### 8. `thank_you_page_viewed`
Отправляется при просмотре страницы благодарности.

**Свойства события:**
- `source` - Источник (`car-promo-2`)
- `page` - Название страницы (`thank-you`)

## 🔧 Использование DittofeedService

### Инициализация
SDK автоматически инициализируется при старте приложения в `app.ts`.

### Отслеживание событий

```typescript
import { DittofeedService } from './services/dittofeed.service';

// Идентификация пользователя
this.dittofeedService.identify('user123', {
  name: 'Иван Иванов',
  phone: '+79991234567',
  email: 'ivan@example.com'
});

// Отправка события
this.dittofeedService.track('button_clicked', {
  buttonName: 'Заказать звонок',
  page: 'home'
});

// Идентификация + событие
this.dittofeedService.identifyAndTrack(
  'user123',
  'purchase_completed',
  { name: 'Иван', email: 'ivan@example.com' },
  { amount: 50000, currency: 'RUB' }
);
```

## 📧 Настройка автоматизаций в Dittofeed

1. Откройте Dittofeed Admin UI: `https://dittofeed-production-13d1.up.railway.app`
2. Перейдите в **Journeys** → **Create Journey**
3. Настройте триггер:
   - **Event:** `lead_submitted`
   - **Condition:** (опционально) фильтры по свойствам
4. Добавьте действие:
   - **Action:** Send Email
   - **Template:** Выберите или создайте шаблон
   - **Delay:** 0 (отправить сразу) или установите задержку

## 🧪 Тестирование

1. Запустите приложение: `npm start`
2. Откройте консоль браузера (F12)
3. Заполните и отправьте форму лида
4. Проверьте в консоли сообщение: `Dittofeed initialized successfully`
5. Проверьте в Dittofeed Admin UI → **Events** наличие события `lead_submitted`

## 🔍 Отладка

Если события не отправляются:

1. Проверьте консоль браузера на наличие ошибок
2. Убедитесь, что `DITTOFEED_API_URL` и `DITTOFEED_API_KEY` настроены правильно
3. Проверьте Network tab в DevTools - должны быть запросы к `/api/public/apps/batch`
4. Убедитесь, что Dittofeed сервер доступен и работает

## 📝 Примечания

- SDK автоматически генерирует anonymous ID для пользователей без userId
- События отправляются асинхронно и батчами для оптимизации
- Используйте метод `flush()` для принудительной отправки всех накопленных событий перед закрытием страницы (если нужно)
