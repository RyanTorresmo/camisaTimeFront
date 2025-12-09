import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { CamisaComponent } from './models/camisa/camisa.component';
import { ChuteiraComponent } from './models/chuteira/chuteira.component';
import { HomeComponent } from './models/home/home.component';
import { NavbarComponent } from './models/navbar/navbar.component';
import { FooterComponent } from './models/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    CamisaComponent,
    ChuteiraComponent,
    HomeComponent,
    NavbarComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}