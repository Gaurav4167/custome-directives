import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appLowercase]'
})
export class LowercaseDirective implements OnInit {

  constructor(private elementRef: ElementRef) {

  }

  ngOnInit(): void {
    //toLowerCase conversion
    let value = this.elementRef.nativeElement.innerText.toLowerCase()
    this.elementRef.nativeElement.innerText = value
    console.log(value)
    
    this.elementRef.nativeElement.style.backgroundColor = 'red'
    this.elementRef.nativeElement.style.padding = '10px'
  }

  toLowerCase() {

  }


}
