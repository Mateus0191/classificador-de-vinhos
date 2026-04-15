import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http'; // Importe aqui

export const appConfig: ApplicationConfig = {
  providers: [    
    provideHttpClient() 
  ]
};
