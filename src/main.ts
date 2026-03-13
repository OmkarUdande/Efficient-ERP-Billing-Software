import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideToastr } from 'ngx-toastr';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes), // Enable routing for the app
    ...appConfig.providers,
     provideToastr(), provideAnimationsAsync() // Register Toastr Service // Include existing configurations
  ]
}).catch((err) => console.error(err));








