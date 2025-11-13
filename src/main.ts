import { Component, importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Comp } from './app/com/comp/comp';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [Comp],
  template: `
    <h1>Aye Cibersecurity API</h1>
    <app-comp></app-comp>
  `,
})
export class App {
  name = 'Cris';
}

bootstrapApplication(App, {
  providers: [importProvidersFrom(HttpClientModule)],
});
