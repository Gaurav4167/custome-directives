import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appUppercase]'
})
export class UppercaseDirective implements OnInit {

  constructor(private _elementRef: ElementRef) { }

  ngOnInit(): void {
    let value = this._elementRef.nativeElement.innerText.toUpperCase()
    this._elementRef.nativeElement.innerText = value
    this._elementRef.nativeElement.style.backgroundColor = 'green'
    this._elementRef.nativeElement.style.color = 'white'
    this._elementRef.nativeElement.style.padding = '5px'
  }

}


