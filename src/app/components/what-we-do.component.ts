import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-what-we-do',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './what-we-do.component.html',
  styleUrls: ['./what-we-do.component.scss']
})
export class WhatWeDoComponent {
  statements = [
    {
      title: 'ПЕРСОНАЛЬНЫЙ ПОДБОР',
      text: 'Мы не продаем случайные машины. Каждый автомобиль проходит тщательный отбор под ваши требования и бюджет.'
    },
    {
      title: 'ПРОВЕРКА И ГАРАНТИЯ',
      text: 'Полная диагностика, проверка истории и юридическая чистота. Вы получаете автомобиль в идеальном состоянии.'
    },
    {
      title: 'ЭКОНОМИЯ ВРЕМЕНИ',
      text: 'Забудьте о бесконечных просмотрах и торгах. Мы делаем всю работу за вас — от поиска до оформления.'
    }
  ];
}
