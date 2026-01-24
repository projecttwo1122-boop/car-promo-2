import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DittofeedService } from '../services/dittofeed.service';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.scss']
})
export class HeroSectionComponent {
  @Input() heroImage: string = '';
  private dittofeedService = inject(DittofeedService);

  scrollToForm() {
    // Отслеживаем клик по главной CTA кнопке
    this.dittofeedService.track('cta_button_clicked', {
      buttonName: 'Подобрать автомобиль',
      location: 'hero_section',
      action: 'scroll_to_form'
    });

    const formElement = document.querySelector('.lead-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
