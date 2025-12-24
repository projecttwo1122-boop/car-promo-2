import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Car } from '../services/api.service';

@Component({
  selector: 'app-cars-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cars-showcase.component.html',
  styleUrls: ['./cars-showcase.component.scss']
})
export class CarsShowcaseComponent implements OnInit {
  private apiService = inject(ApiService);
  
  cars: Car[] = [];
  loading = true;

  ngOnInit() {
    this.loadCars();
  }

  loadCars() {
    this.apiService.getCars({ limit: 7 }).subscribe({
      next: (cars) => {
        this.cars = cars;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading cars:', error);
        // Если API недоступен, показываем моковые данные
        this.loadMockCars();
      }
    });
  }

  loadMockCars() {
    // Показываем пустой список, так как нет реальных данных
    this.cars = [];
    this.loading = false;
  }

  getCarImage(car: Car): string {
    if (car.images && car.images.length > 0) {
      return this.apiService.getImageUrl(car.images[0], car.id);
    }
    return '/placeholder-car.jpg';
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('ru-RU').format(price);
  }

  formatMileage(mileage: number): string {
    return new Intl.NumberFormat('ru-RU').format(mileage);
  }

  scrollToForm(carId?: number) {
    const formElement = document.querySelector('.lead-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
      // Можно передать carId в форму через сервис или event
    }
  }
}

