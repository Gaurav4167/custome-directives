import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCardNumber]'
})
export class CreditCardNumberDirective {

  constructor(private _elementRef : ElementRef<HTMLInputElement>) { }

  @HostListener('input', ['$event'])
  creditCardConfigration(eve : Event){
    let inputControl  = eve.target as HTMLInputElement
    let value = inputControl.value.replace(/\s+/g, '')

    if(value.length > 16){
      value = value.substring(0, 16)
    }

    value = this.formationCredtCard(value)
    inputControl.value = value
  }

  formationCredtCard(data : string){
    let arr : Array<string> = []

    for(let i = 0; i<data.length; i += 4){
      arr.push(data.slice(i, i + 4))
    }

    return arr.join(' ')
  }

}
