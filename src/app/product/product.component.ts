import { Component, OnInit } from '@angular/core';
import { CartserviceService } from '../cartservice/cartservice.service';
import { Injectable } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.sass']
})
export class ProductComponent implements OnInit {

   products = [
    { id: 1, name: 'Laptop' },
    { id: 2, name: 'Headphone' },
    { id: 3, name: 'Keyboard' },
  ];

  constructor(private cartserviceService: CartserviceService) {}

  addToCart(product: any) {
    this.cartserviceService.addToCart(product);
  }

  ngOnInit(): void {
    
  }
}
