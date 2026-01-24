import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';
import { DittofeedSdk } from '@dittofeed/sdk-web';

@Injectable({ providedIn: 'root' })
export class DittofeedService {
  private isBrowser: boolean;
  private initialized = false;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  /**
   * Инициализация Dittofeed SDK
   * Должна быть вызвана один раз при старте приложения
   * 
   * @returns Promise<void>
   */
  async initialize(): Promise<void> {
    if (!this.isBrowser || this.initialized) {
      return;
    }

    const apiUrl = environment.DITTOFEED_API_URL;
    const apiKey = environment.DITTOFEED_API_KEY;

    if (!apiUrl || !apiKey) {
      console.warn('Dittofeed: API URL or API Key not configured. Dittofeed tracking disabled.');
      return;
    }

    try {
      // Для self-hosted версии используем host и writeKey
      // writeKey должен быть в формате "Basic <api_key>" или просто api_key
      const writeKey = apiKey.startsWith('Basic ') ? apiKey : `Basic ${apiKey}`;
      
      await DittofeedSdk.init({
        writeKey: writeKey,
        host: apiUrl, // Для self-hosted версии
      });
      this.initialized = true;
      console.log('Dittofeed initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Dittofeed:', error);
    }
  }

  /**
   * Идентифицировать пользователя в Dittofeed
   * 
   * @param userId Уникальный идентификатор пользователя
   * @param traits Свойства пользователя (email, phone, name и т.д.)
   * @example
   * ```typescript
   * dittofeedService.identify('user123', {
   *   name: 'Иван Иванов',
   *   email: 'ivan@example.com',
   *   phone: '+79991234567'
   * });
   * ```
   */
  identify(userId: string, traits?: Record<string, any>): void {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      DittofeedSdk.identify({
        userId: userId,
        traits: traits || {},
      });
    } catch (error) {
      console.error('Dittofeed identify error:', error);
    }
  }

  /**
   * Отправить событие в Dittofeed
   * 
   * @param event Название события
   * @param properties Свойства события
   * @param userId Опциональный идентификатор пользователя (если не указан, используется anonymous ID)
   * @example
   * ```typescript
   * dittofeedService.track('button_clicked', {
   *   buttonName: 'Заказать звонок',
   *   page: 'home'
   * }, 'user123');
   * ```
   */
  track(event: string, properties?: Record<string, any>, userId?: string): void {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      const trackData: any = {
        event: event,
        properties: properties || {},
      };
      
      if (userId) {
        trackData.userId = userId;
      }
      
      DittofeedSdk.track(trackData);
    } catch (error) {
      console.error('Dittofeed track error:', error);
    }
  }

  /**
   * Идентифицировать пользователя и отправить событие
   * @param userId Уникальный идентификатор пользователя
   * @param event Название события
   * @param traits Свойства пользователя
   * @param properties Свойства события
   */
  identifyAndTrack(
    userId: string,
    event: string,
    traits?: Record<string, any>,
    properties?: Record<string, any>
  ): void {
    this.identify(userId, traits);
    this.track(event, properties, userId);
  }

  /**
   * Сбросить anonymous ID (для logout)
   */
  reset(): void {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      DittofeedSdk.resetAnonymousId();
    } catch (error) {
      console.error('Dittofeed reset error:', error);
    }
  }

  /**
   * Принудительно отправить все накопленные события
   */
  async flush(): Promise<void> {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      await DittofeedSdk.flush();
    } catch (error) {
      console.error('Dittofeed flush error:', error);
    }
  }
}
