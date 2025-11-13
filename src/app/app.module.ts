import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { VulnerabilitiesComponent } from './vulnerabilities/vulnerabilities.component';
const routes: Routes = [
  { path: '', redirectTo: '/vulnerabilities', pathMatch: 'full' },
  { path: 'vulnerabilities', component: VulnerabilitiesComponent },
  { path: '**', redirectTo: '/vulnerabilities' }
];
@NgModule({
  declarations: [AppComponent, VulnerabilitiesComponent],
  imports: [BrowserModule, HttpClientModule, RouterModule.forRoot(routes)],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
