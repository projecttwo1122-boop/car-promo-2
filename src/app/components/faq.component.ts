import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="faq-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">ЧАСТЫЕ ВОПРОСЫ</h2>
          <p class="section-subtitle">Ответы на популярные вопросы о нашей работе</p>
        </div>

        <div class="faq-list">
          <div class="faq-item" 
               *ngFor="let item of faqItems; let i = index"
               [class.active]="item.isOpen"
               [attr.data-index]="i">
            <button class="faq-question" (click)="toggle(i)">
              <span class="question-text">{{ item.question }}</span>
              <span class="question-icon">
                <span class="icon-line"></span>
                <span class="icon-line vertical"></span>
              </span>
            </button>
            <div class="faq-answer">
              <p>{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .faq-section {
      padding: 15vh 0;
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 90%;
        max-width: 1200px;
        height: 1px;
        background: linear-gradient(90deg,
          transparent 0%,
          rgba(185, 28, 28, 0.3) 50%,
          transparent 100%
        );
      }
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .section-title {
      font-size: clamp(1.75rem, 5vw, 2.5rem);
      font-weight: 600;
      letter-spacing: 0.02em;
      color: var(--text-primary);
      margin: 0 0 0.75rem;
    }

    .section-subtitle {
      font-size: 1rem;
      font-weight: 300;
      color: var(--text-secondary);
      margin: 0;
    }

    .faq-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .faq-item {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 8px;
      overflow: hidden;
      opacity: 0;
      animation: fadeIn 0.6s ease forwards;
      
      @for $i from 0 through 10 {
        &[data-index="#{$i}"] {
          animation-delay: #{$i * 0.1}s;
        }
      }
      
      &.active {
        border-color: rgba(185, 28, 28, 0.3);
        
        .faq-answer {
          max-height: 300px;
          padding: 0 1.5rem 1.5rem;
        }
        
        .icon-line.vertical {
          transform: rotate(90deg);
          opacity: 0;
        }
      }
    }

    .faq-question {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1.5rem;
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      transition: all 0.3s ease;
      
      &:hover {
        background: rgba(255, 255, 255, 0.02);
      }
    }

    .question-text {
      font-size: 1rem;
      font-weight: 500;
      color: var(--text-primary);
    }

    .question-icon {
      position: relative;
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }

    .icon-line {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 12px;
      height: 2px;
      background: var(--brand-red);
      transform: translate(-50%, -50%);
      transition: all 0.3s ease;
      
      &.vertical {
        transform: translate(-50%, -50%) rotate(90deg);
      }
    }

    .faq-answer {
      max-height: 0;
      padding: 0 1.5rem;
      overflow: hidden;
      transition: all 0.3s ease;
      
      p {
        font-size: 0.9375rem;
        font-weight: 300;
        line-height: 1.7;
        color: var(--text-secondary);
        margin: 0;
      }
    }

    @keyframes fadeIn {
      to {
        opacity: 1;
      }
    }

    @media (max-width: 768px) {
      .faq-section {
        padding: 10vh 0;
      }
      
      .container {
        padding: 0 1.5rem;
      }
      
      .faq-question {
        padding: 1.25rem;
      }
      
      .question-text {
        font-size: 0.9375rem;
      }
    }
  `]
})
export class FaqComponent {
  faqItems: FaqItem[] = [
    {
      question: 'Как проходит проверка автомобиля?',
      answer: 'Мы выезжаем на осмотр с профессиональным диагностическим оборудованием. Проверяем кузов толщиномером, сканируем электронику, осматриваем ходовую часть на подъёмнике и тестируем автомобиль на ходу.',
      isOpen: false
    },
    {
      question: 'Что входит в стоимость подбора?',
      answer: 'В стоимость входит: поиск вариантов, проверка истории по базам, выезд на осмотр с диагностикой, торг с продавцом, сопровождение сделки и помощь с оформлением документов.',
      isOpen: false
    },
    {
      question: 'В каких городах вы работаете?',
      answer: 'Мы работаем по всей России. Основной офис в Москве, но мы выезжаем на осмотр в любой город. Для удалённых регионов организуем доставку автомобиля.',
      isOpen: false
    },
    {
      question: 'Можете ли вы помочь с кредитом или лизингом?',
      answer: 'Да, мы сотрудничаем с несколькими банками и лизинговыми компаниями. Поможем подобрать оптимальные условия финансирования и оформить документы.',
      isOpen: false
    },
    {
      question: 'Что если автомобиль не понравится?',
      answer: 'Мы показываем только те автомобили, которые прошли нашу проверку. Если вариант не подошёл — продолжаем поиск без дополнительной оплаты до тех пор, пока не найдём идеальный для вас.',
      isOpen: false
    }
  ];

  toggle(index: number) {
    this.faqItems[index].isOpen = !this.faqItems[index].isOpen;
  }
}
