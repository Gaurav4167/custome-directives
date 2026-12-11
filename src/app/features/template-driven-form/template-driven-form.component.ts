import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-driven-form',
  templateUrl: './template-driven-form.component.html',
  styleUrls: ['./template-driven-form.component.scss']
})
export class TemplateDrivenFormComponent implements OnInit {

  constructor() { }

  @ViewChild('formRef') formRef !: NgForm
  ngOnInit(): void {
  }

  onChecked(eve : Event){

    console.log(this.formRef)
    
  }

  onSubmit(){
    console.log(this.formRef)
  }

}
