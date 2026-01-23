import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="legal-page">
      <div class="container">
        <a routerLink="/" class="back-link">
          <span class="material-icons-outlined">arrow_back</span>
          На главную
        </a>
        
        <h1 class="page-title">Политика конфиденциальности</h1>
        <p class="last-updated">Дата последнего обновления: 23 января 2026 г.</p>

        <div class="content">
          <section>
            <h2>1. Общие положения</h2>
            <p>Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта Premium Auto (далее — «Сайт»).</p>
            <p>Используя Сайт и предоставляя свои персональные данные, Пользователь выражает согласие с условиями настоящей Политики.</p>
          </section>

          <section>
            <h2>2. Собираемые данные</h2>
            <p>Мы можем собирать следующие персональные данные:</p>
            <ul>
              <li>Имя и фамилия</li>
              <li>Контактный телефон</li>
              <li>Адрес электронной почты</li>
              <li>Предпочтения по автомобилям и бюджет</li>
              <li>Данные об использовании сайта (cookies, IP-адрес)</li>
            </ul>
          </section>

          <section>
            <h2>3. Цели обработки данных</h2>
            <p>Персональные данные обрабатываются в следующих целях:</p>
            <ul>
              <li>Обработка заявок на подбор автомобиля</li>
              <li>Связь с пользователем для консультации</li>
              <li>Улучшение качества обслуживания</li>
              <li>Отправка информационных сообщений (с согласия пользователя)</li>
              <li>Выполнение требований законодательства</li>
            </ul>
          </section>

          <section>
            <h2>4. Защита данных</h2>
            <p>Мы принимаем необходимые организационные и технические меры для защиты персональных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.</p>
            <p>Доступ к персональным данным имеют только уполномоченные сотрудники, которые обязаны соблюдать конфиденциальность.</p>
          </section>

          <section>
            <h2>5. Передача данных третьим лицам</h2>
            <p>Мы не передаём персональные данные третьим лицам, за исключением случаев:</p>
            <ul>
              <li>Наличия согласия пользователя</li>
              <li>Требований законодательства РФ</li>
              <li>Необходимости для оказания услуг (партнёры, подрядчики)</li>
            </ul>
          </section>

          <section>
            <h2>6. Cookies</h2>
            <p>Сайт использует файлы cookies для улучшения пользовательского опыта, анализа трафика и персонализации контента. Вы можете отключить cookies в настройках браузера.</p>
          </section>

          <section>
            <h2>7. Права пользователя</h2>
            <p>Пользователь имеет право:</p>
            <ul>
              <li>Получить информацию об обработке своих данных</li>
              <li>Требовать исправления неточных данных</li>
              <li>Требовать удаления своих данных</li>
              <li>Отозвать согласие на обработку данных</li>
            </ul>
          </section>

          <section>
            <h2>8. Контакты</h2>
            <p>По вопросам, связанным с обработкой персональных данных, вы можете связаться с нами:</p>
            <ul>
              <li>Email: privacy&#64;premiumauto.ru</li>
              <li>Телефон: +7 (999) 999-99-99</li>
            </ul>
          </section>

          <section>
            <h2>9. Изменения политики</h2>
            <p>Мы оставляем за собой право вносить изменения в настоящую Политику. Актуальная версия всегда доступна на данной странице.</p>
          </section>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .legal-page {
      min-height: 100vh;
      padding: 2rem 0 4rem;
      background: var(--bg-primary);
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.875rem;
      margin-bottom: 2rem;
      transition: color 0.3s ease;

      &:hover {
        color: var(--brand-red);
      }

      .material-icons-outlined {
        font-size: 1.25rem;
      }
    }

    .page-title {
      font-size: clamp(1.75rem, 5vw, 2.5rem);
      font-weight: 600;
      color: var(--text-primary);
      margin: 0 0 0.5rem;
    }

    .last-updated {
      color: var(--text-secondary);
      font-size: 0.875rem;
      margin: 0 0 3rem;
    }

    .content {
      section {
        margin-bottom: 2.5rem;

        &:last-child {
          margin-bottom: 0;
        }
      }

      h2 {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-primary);
        margin: 0 0 1rem;
      }

      p {
        font-size: 1rem;
        line-height: 1.7;
        color: var(--text-secondary);
        margin: 0 0 1rem;

        &:last-child {
          margin-bottom: 0;
        }
      }

      ul {
        margin: 0 0 1rem;
        padding-left: 1.5rem;

        li {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;

          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }

    @media (max-width: 768px) {
      .legal-page {
        padding: 1.5rem 0 3rem;
      }

      .container {
        padding: 0 1.5rem;
      }
    }
  `]
})
export class PrivacyPage {}
