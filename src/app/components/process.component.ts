import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.scss']
})
export class ProcessComponent {
  steps = [
    {
      number: '01',
      title: 'ЗАЯВКА',
      description: 'Оставьте заявку и расскажите о ваших предпочтениях и бюджете',
      icon: '/3-promt-1.png'
    },
    {
      number: '02',
      title: 'ПОДБОР',
      description: 'Мы найдем и проверим автомобили, соответствующие вашим критериям',
      icon: '/3-promt-2.png'
    },
    {
      number: '03',
      title: 'ПОКУПКА',
      description: 'Организуем осмотр, проверку и оформление документов',
      icon: '/3-promt-3.png'
    }
  ];
}

