import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass']
})
export class AppComponent{

  title = 'udhaya-app';
 formData = {
    name: '',
    email: '',
    age: null,
    gender: '',
    course: '',
    agreement: false,
  };

  submitted = false;

  constructor(){
  
}

  onSubmit(form: any) {
    if (form.valid) {
      this.submitted = true;
    }
  }
}
