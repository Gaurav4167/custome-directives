
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appAdharNumber]'
})
export class AdharNumberDirective {

  constructor(private _elementRef: ElementRef<HTMLInputElement>) { }

  @HostListener('input', ['$event'])
  aadharNumber(eve: Event) {
    let inputControl = eve.target as HTMLInputElement
    // console.log(inputControl)
    let value = inputControl.value.replace(/\s+/g,'' )

    // console.log(value)
    if (value.length > 12) {
      value = value.substring(0, 12)
    }


    value = this.transformValue(value)
    console.log(value)
    this._elementRef.nativeElement.value = value

  }

  transformValue(data: string): string {
    let chunkArrs: string[] = []

    for (let i = 0; i < data.length; i += 4) {
      let v = data.slice(i, i + 4)

      chunkArrs.push(v)
    }
    return chunkArrs.join(' ')
  }


}
