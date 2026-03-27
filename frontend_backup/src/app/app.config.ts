import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http'; // Importe aqui

export const appConfig: ApplicationConfig = {
  providers: [
    // ... outros providers como provideRouter
    provideHttpClient() // Adicione esta linha
  ]
};
