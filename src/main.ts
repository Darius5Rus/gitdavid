import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';


bootstrapApplication(App, {
  ...appConfig, // propaga los providers de appConfig (HttpClient)
  providers: [
    provideRouter(routes),       // añade tus rutas
    ...(appConfig.providers || []) // propaga los providers de appConfig dentro de providers
  ]
});
