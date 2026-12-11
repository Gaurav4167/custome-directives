import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dpractice',
  templateUrl: './dpractice.component.html',
  styleUrls: ['./dpractice.component.scss']
})
export class DPracticeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
   num !:string 

  onEnterAadhr(eve : Event){
    this.num = (eve.target as HTMLInputElement).value.replace(/[^0-9]/g, '')
  }

}
