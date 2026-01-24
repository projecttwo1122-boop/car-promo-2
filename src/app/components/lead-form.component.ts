import { Component, inject, AfterViewInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService, LeadData } from '../services/api.service';
import { DittofeedService } from '../services/dittofeed.service';

declare global {
  interface Window {
    smartCaptcha: {
      render: (container: string | HTMLElement, options: {
        sitekey: string;
        callback?: (token: string) => void;
        hl?: string;
      }) => number;
      reset: (widgetId: number) => void;
      getResponse: (widgetId: number) => string;
    };
  }
}

@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './lead-form.component.html',
  styleUrls: ['./lead-form.component.scss']
})
export class LeadFormComponent implements AfterViewInit, OnDestroy {
  private apiService = inject(ApiService);
  private router = inject(Router);
  private dittofeedService = inject(DittofeedService);
  private isBrowser: boolean;
  private formStarted = false; // Флаг начала заполнения формы
  private formViewed = false; // Флаг просмотра формы

  // Яндекс SmartCaptcha ключ
  private readonly CAPTCHA_SITEKEY = 'ysc1_ZIUl0NBMS0boqIsQ47Wj1aSebS0Ug7sPejdr2Ycn0a1ca71c';
  
  private captchaWidgetId: number | null = null;
  captchaToken: string = '';
  captchaError = false;
  captchaEnabled = false; // Капча включена только если указан ключ

  formData: LeadData = {
    name: '',
    phone: '',
    messenger: '',
    budget: '',
    comment: ''
  };

  submitting = false;
  submitted = false;
  error = false;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    // Капча включена только если указан реальный ключ
    this.captchaEnabled = this.CAPTCHA_SITEKEY.length > 0 && !this.CAPTCHA_SITEKEY.includes('Замените');
  }

  ngAfterViewInit() {
    if (this.isBrowser && this.captchaEnabled) {
      this.initCaptcha();
    }

    // Отслеживаем когда форма попадает в viewport
    if (this.isBrowser) {
      this.trackFormView();
    }
  }

  private trackFormView() {
    const formElement = document.querySelector('.lead-form-section');
    if (!formElement) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.formViewed) {
          this.formViewed = true;
          this.dittofeedService.track('form_viewed', {
            source: 'car-promo-2',
            location: 'lead_form_section'
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(formElement);
  }

  onFieldFocus(fieldName: string) {
    if (!this.formStarted) {
      this.formStarted = true;
      this.dittofeedService.track('form_started', {
        source: 'car-promo-2',
        firstField: fieldName
      });
    }
  }

  onFieldChange(fieldName: string, value?: string) {
    const normalizedValue = value ?? '';
    if (!this.formStarted && normalizedValue.length > 0) {
      this.formStarted = true;
      this.dittofeedService.track('form_started', {
        source: 'car-promo-2',
        firstField: fieldName
      });
    }
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  private initCaptcha() {
    // Ждём загрузки скрипта капчи
    const checkCaptcha = setInterval(() => {
      if (window.smartCaptcha) {
        clearInterval(checkCaptcha);
        this.renderCaptcha();
      }
    }, 100);

    // Таймаут на случай если скрипт не загрузится
    setTimeout(() => clearInterval(checkCaptcha), 10000);
  }

  private renderCaptcha() {
    const container = document.getElementById('captcha-container');
    if (container && window.smartCaptcha) {
      this.captchaWidgetId = window.smartCaptcha.render(container, {
        sitekey: this.CAPTCHA_SITEKEY,
        callback: (token: string) => {
          this.captchaToken = token;
          this.captchaError = false;
        },
        hl: 'ru'
      });
    }
  }

  onSubmit() {
    if (!this.formData.name || !this.formData.phone) {
      return;
    }

    // Проверяем капчу только если она включена
    if (this.captchaEnabled && !this.captchaToken) {
      this.captchaError = true;
      return;
    }

    this.submitting = true;
    this.error = false;
    this.captchaError = false;

    // Добавляем токен капчи к данным (если есть)
    const dataToSend: LeadData = {
      ...this.formData,
    };
    
    if (this.captchaToken) {
      dataToSend.captchaToken = this.captchaToken;
    }

    this.apiService.submitLead(dataToSend).subscribe({
      next: (response) => {
        this.submitting = false;
        
        // Отслеживаем успешную отправку формы в Dittofeed
        const userId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this.dittofeedService.identifyAndTrack(
          userId,
          'lead_submitted',
          {
            name: this.formData.name,
            phone: this.formData.phone,
            email: this.formData.messenger || undefined,
          },
          {
            source: 'car-promo-2',
            budget: this.formData.budget || undefined,
            messenger: this.formData.messenger || undefined,
            hasComment: !!this.formData.comment,
            carId: this.formData.carId,
          }
        );
        
        // Редирект на страницу "Спасибо"
        this.router.navigate(['/thank-you']);
      },
      error: (error) => {
        console.error('Error submitting lead:', error);
        this.error = true;
        this.submitting = false;
        
        // Отслеживаем ошибку отправки формы
        this.dittofeedService.track('lead_submission_failed', {
          source: 'car-promo-2',
          error: error.message || 'Unknown error',
        });
        
        // Сброс капчи при ошибке
        if (this.captchaEnabled) {
          this.resetCaptcha();
        }
      }
    });
  }

  private resetCaptcha() {
    if (this.captchaWidgetId !== null && window.smartCaptcha) {
      window.smartCaptcha.reset(this.captchaWidgetId);
      this.captchaToken = '';
    }
  }
}









