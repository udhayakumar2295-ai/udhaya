import { Component, OnInit,SimpleChanges,Input } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.sass']
})
export class ChildComponent implements OnInit {

 @Input() name: string = '';
  greeting: string = '';

  constructor() {
    console.log('Constructor - name:', this.name); // name is likely undefined here
  }

  ngOnInit(): void {
    console.log('ngOnInit - name:', this.name);
    this.greeting = `Hello, ${this.name}!`;
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges - name:', changes['name']?.currentValue);
    this.greeting = `Hello, ${this.name}!`;
  }

}
