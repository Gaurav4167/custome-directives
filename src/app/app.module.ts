import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DPracticeComponent } from './features/dpractice/dpractice.component';
import { LowercaseDirective } from './core/directives/lowercase/lowercase.directive';
import { UppercaseDirective } from './core/directives/uppercase/uppercase.directive';
import { AdharNumberDirective } from './core/directives/adharNumber/adhar-number.directive';
import { CreditCardNumberDirective } from './core/directives/creditCard/credit-card-number.directive';

@NgModule({
  declarations: [
    AppComponent,
    DPracticeComponent,
    LowercaseDirective,
    UppercaseDirective,
    AdharNumberDirective,
    CreditCardNumberDirective
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
