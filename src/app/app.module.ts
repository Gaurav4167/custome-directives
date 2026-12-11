import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DPracticeComponent } from './features/dpractice/dpractice.component';
import { LowercaseDirective } from './core/directives/lowercase/lowercase.directive';
import { UppercaseDirective } from './core/directives/uppercase/uppercase.directive';
import { AdharNumberDirective } from './core/directives/adharNumber/adhar-number.directive';
import { CreditCardNumberDirective } from './core/directives/creditCard/credit-card-number.directive';
import { FilterPipe } from './core/pipes/filter/filter.pipe';
import { ProductPipeComponent } from './features/product-pipe/product-pipe.component';

import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button';
import { TemplateDrivenFormComponent } from './features/template-driven-form/template-driven-form.component';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox'
// import {MatButtonModule} from '@angular/material/button'



@NgModule({
  declarations: [
    AppComponent,
    DPracticeComponent,
    LowercaseDirective,
    UppercaseDirective,
    AdharNumberDirective,
    CreditCardNumberDirective,

    FilterPipe,
    ProductPipeComponent,
    TemplateDrivenFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatRadioModule,
    MatCheckboxModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    // MatFormFieldModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
