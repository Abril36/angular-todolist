import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <--- CAMBIAMOS 'App' POR 'AppComponent'

bootstrapApplication(AppComponent, appConfig) // <--- USAMOS 'AppComponent' AQUÍ TAMBIÉN
  .catch((err) => console.error(err));