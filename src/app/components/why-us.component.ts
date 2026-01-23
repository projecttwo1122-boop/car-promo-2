import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-us.component.html',
  styleUrls: ['./why-us.component.scss']
})
export class WhyUsComponent {
  manifests = [
    'БЕЗ СЛУЧАЙНЫХ МАШИН',
    'ПРОВЕРЕННОЕ СОСТОЯНИЕ',
    'ПЕРСОНАЛЬНЫЙ ОТБОР',
    'ЮРИДИЧЕСКАЯ ЧИСТОТА',
    'ЭКОНОМИЯ ВРЕМЕНИ'
  ];
}









