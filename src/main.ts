import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config'; // Importe sua configuração completa

bootstrapApplication(App, appConfig) // Use a configuração completa
  .catch(err => console.error(err));