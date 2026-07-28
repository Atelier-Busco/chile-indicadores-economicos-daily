import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // ⚡ Angular 22 Natively Zoneless
    provideZonelessChangeDetection(),

    // 🧭 Router with Signal Input Binding
    provideRouter(
      routes,
      withComponentInputBinding(),
      withHashLocation()
    ),

    // 🌐 Native Fetch HTTP Client
    provideHttpClient(
      withFetch()
    )
  ]
};
