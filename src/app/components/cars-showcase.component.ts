import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface GalleryItem {
  image: string;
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
  galleryItems: GalleryItem[] = [
    {
      image: '/3-promt-1.png',
      title: 'Полная диагностика',
      description: 'Проверяем каждый автомобиль по 150+ пунктам перед покупкой'
    },
    {
      image: '/3-promt-2.png',
      title: 'Юридическая чистота',
      description: 'Проверка истории, залогов, ограничений и документов'
    },
    {
      image: '/3-promt-3.png',
      title: 'Техническая экспертиза',
      description: 'Компьютерная диагностика и осмотр квалифицированным механиком'
    },
    {
      image: '/3-promt-4.png',
      title: 'Помощь в сделке',
      description: 'Сопровождение на всех этапах: от осмотра до передачи авто'
    }
  ];

  scrollToForm() {
    const formElement = document.querySelector('.lead-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

