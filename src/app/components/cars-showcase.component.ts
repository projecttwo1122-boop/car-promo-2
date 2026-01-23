import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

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
  processSteps: ProcessStep[] = [
    {
      number: '01',
      icon: 'assignment', // Заявка
      title: 'Заявка',
      description: 'Вы оставляете заявку с пожеланиями по автомобилю и бюджету'
    },
    {
      number: '02',
      icon: 'search', // Поиск
      title: 'Поиск',
      description: 'Мы подбираем варианты и проверяем историю каждого авто'
    },
    {
      number: '03',
      icon: 'build', // Диагностика
      title: 'Диагностика',
      description: 'Полная техническая проверка по 150+ пунктам'
    },
    {
      number: '04',
      icon: 'verified', // Сделка
      title: 'Сделка',
      description: 'Сопровождаем на всех этапах до передачи ключей'
    }
  ];

  scrollToForm() {
    const formElement = document.querySelector('.lead-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

