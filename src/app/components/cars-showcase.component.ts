import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DittofeedService } from '../services/dittofeed.service';

interface ProcessStep {
  number: string;
  icon: string; // Material Icons name
  title: string;
  description: string;
}

@Component({
  selector: 'app-cars-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cars-showcase.component.html',
  styleUrls: ['./cars-showcase.component.scss']
})
export class CarsShowcaseComponent {
  private dittofeedService = inject(DittofeedService);

  processSteps: ProcessStep[] = [
    {
      number: '01',
      icon: 'chat',
      title: 'Консультация',
      description: 'Обсуждаем ваши требования, бюджет и предпочтения по марке'
    },
    {
      number: '02',
      icon: 'fact_check',
      title: 'Анализ рынка',
      description: 'Находим лучшие предложения и проверяем юридическую чистоту'
    },
    {
      number: '03',
      icon: 'engineering',
      title: 'Техосмотр',
      description: 'Выезд на осмотр с диагностическим оборудованием'
    },
    {
      number: '04',
      icon: 'handshake',
      title: 'Оформление',
      description: 'Безопасная сделка с полным юридическим сопровождением'
    }
  ];

  scrollToForm() {
    // Отслеживаем клик по кнопке в секции процесса
    this.dittofeedService.track('cta_button_clicked', {
      buttonName: 'Подобрать автомобиль',
      location: 'process_section',
      action: 'scroll_to_form'
    });

    const formElement = document.querySelector('.lead-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

